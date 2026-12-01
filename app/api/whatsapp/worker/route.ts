
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/Lib/SupabaseAdmin";
import { generateFun2Reply } from "@/Lib/Fun2AI";
import { sendWhatsAppMessage } from "@/Lib/WhatsApp";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  // 1. Lindungi worker dengan CRON_SECRET.
  const cronSecret = process.env.CRON_SECRET;
  const authorization = request.headers.get("authorization");

  if (
    !cronSecret ||
    authorization !== `Bearer ${cronSecret}`
  ) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const supabase = getSupabaseAdmin();

  // 2. Ambil satu pekerjaan dari antrean secara aman.
  const { data: jobs, error: claimError } = await supabase.rpc(
    "claim_whatsapp_ai_job"
  );

  if (claimError) {
    console.error("Worker claim error:", claimError);

    return NextResponse.json(
      { error: "Unable to claim job" },
      { status: 500 }
    );
  }

  const job = jobs?.[0];

  if (!job) {
    return NextResponse.json({
      success: true,
      message: "No pending jobs",
    });
  }

  const messageId = job.wa_message_id;
  const phone = job.from_phone;

  // Melacak apakah WhatsApp sudah menerima pesan.
  let messageWasSent = false;

  try {
    // 3. Cari pesan pelanggan.
    const { data: incoming, error: messageError } = await supabase
      .from("whatsapp_messages")
      .select("message_body, profile_name, wa_timestamp")
      .eq("wa_message_id", messageId)
      .eq("direction", "inbound")
      .maybeSingle();

    if (messageError || !incoming?.message_body) {
      throw new Error(
        messageError?.message || "Incoming message not found."
      );
    }

    // 4. Tandai pesan sedang diproses.
    const { error: processingError } = await supabase
      .from("whatsapp_messages")
      .update({
        processing_status: "processing",
      })
      .eq("wa_message_id", messageId);

    if (processingError) {
      throw new Error(processingError.message);
    }

    // 5. Hasilkan jawaban menggunakan FUN2 AI.
    const reply = await generateFun2Reply(
      phone,
      incoming.message_body
    );

    if (!reply?.trim()) {
      throw new Error("FUN2 AI returned an empty reply.");
    }

    // 6. Tandai pekerjaan sedang dalam proses pengiriman.
    const { error: sendingError } = await supabase
      .from("whatsapp_ai_jobs")
      .update({
        status: "sending",
        locked_at: new Date().toISOString(),
      })
      .eq("wa_message_id", messageId);

    if (sendingError) {
      throw new Error(sendingError.message);
    }

    // 7. Kirim balasan ke WhatsApp pelanggan.
    const sent = await sendWhatsAppMessage(phone, reply);

    // Setelah fungsi pengiriman berhasil, jangan otomatis kirim ulang.
    messageWasSent = true;

    if (!sent.messageId) {
      throw new Error(
        "WhatsApp accepted the request but returned no message ID."
      );
    }

    // 8. Simpan status bahwa pesan sudah dikirim.
    const { error: sentStatusError } = await supabase
      .from("whatsapp_ai_jobs")
      .update({
        status: "sent",
        locked_at: null,
      })
      .eq("wa_message_id", messageId);

    if (sentStatusError) {
      throw new Error(sentStatusError.message);
    }

    // 9. Simpan balasan AI ke riwayat WhatsApp.
    const { error: saveReplyError } = await supabase
      .from("whatsapp_messages")
      .upsert(
        {
          wa_message_id: sent.messageId,
          from_phone: phone,
          profile_name: incoming.profile_name ?? null,
          message_type: "text",
          message_body: reply,
          wa_timestamp: new Date().toISOString(),
          raw_payload: {
            source: "FUN2 AI Worker",
            reply_to: messageId,
          },
          direction: "outbound",
          processing_status: "completed",
          reply_to_message_id: messageId,
        },
        {
          onConflict: "wa_message_id",
          ignoreDuplicates: true,
        }
      );

    if (saveReplyError) {
      throw new Error(
        `Reply sent, but saving history failed: ${saveReplyError.message}`
      );
    }

    // 10. Tandai pesan masuk selesai diproses.
    const { error: incomingUpdateError } = await supabase
      .from("whatsapp_messages")
      .update({
        processing_status: "completed",
      })
      .eq("wa_message_id", messageId);

    if (incomingUpdateError) {
      throw new Error(incomingUpdateError.message);
    }

    // 11. Tandai pekerjaan selesai.
    const { error: completeError } = await supabase
      .from("whatsapp_ai_jobs")
      .update({
        status: "completed",
        completed_at: new Date().toISOString(),
        locked_at: null,
        error_message: null,
      })
      .eq("wa_message_id", messageId);

    if (completeError) {
      throw new Error(completeError.message);
    }

    return NextResponse.json({
      success: true,
      message: "WhatsApp reply sent successfully.",
      processed: messageId,
    });

  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Unknown worker error";

    console.error(
      "WhatsApp worker error:",
      messageId,
      errorMessage
    );

    // 12. Tentukan status berdasarkan hasil pengiriman.
    let nextStatus: string;

    if (messageWasSent) {
      // Jangan kirim ulang jika WhatsApp sudah menerima pesan.
      nextStatus = "sent_needs_review";
    } else if (job.attempts >= 3) {
      nextStatus = "failed";
    } else {
      nextStatus = "pending";
    }

    // 13. Simpan status pekerjaan.
    const { error: jobUpdateError } = await supabase
      .from("whatsapp_ai_jobs")
      .update({
        status: nextStatus,
        locked_at: null,
        error_message: errorMessage.slice(0, 1000),
      })
      .eq("wa_message_id", messageId);

    if (jobUpdateError) {
      console.error(
        "Unable to update job status:",
        jobUpdateError
      );
    }

    // 14. Simpan status pesan masuk.
    const { error: messageUpdateError } = await supabase
      .from("whatsapp_messages")
      .update({
        processing_status: nextStatus,
      })
      .eq("wa_message_id", messageId);

    if (messageUpdateError) {
      console.error(
        "Unable to update incoming message status:",
        messageUpdateError
      );
    }

    return NextResponse.json(
      {
        success: false,
        messageId,
        status: nextStatus,
        error: errorMessage,
      },
      { status: 500 }
    );
  }
}
