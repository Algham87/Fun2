import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { getSupabaseAdmin } from "@/Lib/SupabaseAdmin";

export const runtime = "nodejs";

// ==========================================
// 1. VERIFY META WEBHOOK SIGNATURE
// ==========================================

function isValidSignature(
  rawBody: string,
  signature: string | null
): boolean {
  const appSecret = process.env.META_APP_SECRET;

  if (!appSecret || !signature) {
    return false;
  }

  const expected =
    "sha256=" +
    createHmac("sha256", appSecret)
      .update(rawBody)
      .digest("hex");

  try {
    const expectedBuffer = Buffer.from(expected);
    const signatureBuffer = Buffer.from(signature);

    if (expectedBuffer.length !== signatureBuffer.length) {
      return false;
    }

    return timingSafeEqual(expectedBuffer, signatureBuffer);
  } catch {
    return false;
  }
}

// ==========================================
// 2. VERIFY WEBHOOK URL WITH META (GET)
// ==========================================

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN;

  if (
    mode === "subscribe" &&
    verifyToken &&
    token === verifyToken &&
    challenge
  ) {
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json(
    { error: "Webhook verification failed" },
    { status: 403 }
  );
}

// ==========================================
// 3. EXTRACT MESSAGE TEXT
// ==========================================

function getMessageBody(message: any): string | null {
  if (message.type === "text") {
    return message.text?.body?.trim() ?? null;
  }

  if (message.type === "button") {
    return message.button?.text?.trim() ?? null;
  }

  if (message.type === "interactive") {
    return (
      message.interactive?.button_reply?.title?.trim() ??
      message.interactive?.list_reply?.title?.trim() ??
      null
    );
  }

  return null;
}

// ==========================================
// 4. SAVE INCOMING MESSAGE
// ==========================================

async function saveIncomingMessage(
  supabase: ReturnType<typeof getSupabaseAdmin>,
  message: any,
  profileName: string | null,
  entry: any,
  change: any
) {
  const phone = String(message.from ?? "").replace(/\D/g, "");
  const messageId = String(message.id ?? "");
  const messageBody = getMessageBody(message);

  if (!phone || !messageId) {
    console.warn("WhatsApp message missing phone or message ID.");
    return;
  }

  const timestamp = message.timestamp
    ? new Date(Number(message.timestamp) * 1000).toISOString()
    : new Date().toISOString();

  // Save inbound message. Duplicate message IDs are ignored.
  const { error: saveError } = await supabase
    .from("whatsapp_messages")
    .upsert(
      {
        wa_message_id: messageId,
        from_phone: phone,
        profile_name: profileName,
        message_type: message.type ?? "unknown",
        message_body: messageBody,
        wa_timestamp: timestamp,
        raw_payload: {
          entry,
          change,
          message,
        },
        direction: "inbound",
        processing_status: "received",
      },
      {
        onConflict: "wa_message_id",
        ignoreDuplicates: true,
      }
    );

  if (saveError) {
    console.error("Incoming message save error:", saveError);
    throw new Error("Unable to save incoming WhatsApp message.");
  }

  // Only text-supported messages are added to the AI queue.
  if (!messageBody) {
    console.log("Message saved, but no supported text was found:", messageId);
    return;
  }

  // Add a pending AI job. Existing jobs are not overwritten.
  const { error: jobError } = await supabase
    .from("whatsapp_ai_jobs")
    .upsert(
      {
        wa_message_id: messageId,
        from_phone: phone,
        status: "pending",
        error_message: null,
      },
      {
        onConflict: "wa_message_id",
        ignoreDuplicates: true,
      }
    );

  if (jobError) {
    console.error("AI queue insert error:", jobError);
    throw new Error("Unable to add WhatsApp message to AI queue.");
  }

  console.log("WhatsApp message queued:", messageId);
}

// ==========================================
// 5. RECEIVE INCOMING META EVENTS (POST)
// ==========================================

export async function POST(request: NextRequest) {
  // Read the original body for signature verification.
  const rawBody = await request.text();
  const signature = request.headers.get("x-hub-signature-256");

  if (!isValidSignature(rawBody, signature)) {
    return NextResponse.json(
      { error: "Invalid webhook signature" },
      { status: 401 }
    );
  }

  let payload: any;

  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  // Ignore events that are not WhatsApp Business Account events.
  if (payload.object !== "whatsapp_business_account") {
    return NextResponse.json({ received: true }, { status: 200 });
  }

  try {
    const supabase = getSupabaseAdmin();

    for (const entry of payload.entry ?? []) {
      for (const change of entry.changes ?? []) {
        const value = change.value ?? {};
        const contacts = value.contacts ?? [];
        const messages = value.messages ?? [];

        for (const message of messages) {
          const contact = contacts.find(
            (item: any) => item.wa_id === message.from
          );

          const profileName = contact?.profile?.name ?? null;

          await saveIncomingMessage(
            supabase,
            message,
            profileName,
            entry,
            change
          );
        }
      }
    }

    // Respond quickly. AI processing will be handled by a separate worker.
    return NextResponse.json(
      { received: true, queued: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("WhatsApp webhook error:", error);

    // A server error allows Meta to retry the event.
    return NextResponse.json(
      { error: "Unable to process webhook event" },
      { status: 500 }
    );
  }
}