
import { NextRequest, NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { getSupabaseAdmin } from "@/Lib/SupabaseAdmin";

export const runtime = "nodejs";

// Verify Meta webhook signature
function isValidSignature(
  rawBody: string,
  signature: string | null
): boolean {
  const appSecret = process.env.META_APP_SECRET;

  if (!appSecret || !signature) return false;

  const expected =
    "sha256=" +
    createHmac("sha256", appSecret)
      .update(rawBody)
      .digest("hex");

  try {
    return timingSafeEqual(
      Buffer.from(expected),
      Buffer.from(signature)
    );
  } catch {
    return false;
  }
}

// Meta uses GET to verify the webhook URL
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

// Meta sends incoming WhatsApp events using POST
export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-hub-signature-256");

    if (!isValidSignature(rawBody, signature)) {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 401 }
      );
    }

    const payload = JSON.parse(rawBody);

    if (payload.object !== "whatsapp_business_account") {
      return NextResponse.json({ received: true });
    }

    // Connect to Supabase using server-side credentials
    const supabase = getSupabaseAdmin();

    for (const entry of payload.entry ?? []) {
      for (const change of entry.changes ?? []) {
        const value = change.value ?? {};

        const contacts = value.contacts ?? [];
        const messages = value.messages ?? [];

        for (const message of messages) {
          const contact = contacts.find(
            (item: { wa_id?: string }) =>
              item.wa_id === message.from
          );

          let messageBody: string | null = null;

          if (message.type === "text") {
            messageBody = message.text?.body ?? null;
          } else if (message.type === "button") {
            messageBody = message.button?.text ?? null;
          } else if (message.type === "interactive") {
            messageBody =
              message.interactive?.button_reply?.title ??
              message.interactive?.list_reply?.title ??
              null;
          }

          const timestamp = message.timestamp
            ? new Date(
                Number(message.timestamp) * 1000
              ).toISOString()
            : null;

          const { error } = await supabase
            .from("whatsapp_messages")
            .upsert(
              {
                wa_message_id: message.id,
                from_phone: message.from,
                profile_name: contact?.profile?.name ?? null,
                message_type: message.type ?? "unknown",
                message_body: messageBody,
                wa_timestamp: timestamp,
                raw_payload: {
                  entry,
                  change,
                  message,
                },
              },
              {
                onConflict: "wa_message_id",
                ignoreDuplicates: true,
              }
            );

          if (error) {
            console.error("Supabase insert error:", error);

            return NextResponse.json(
              { error: "Failed to save WhatsApp message" },
              { status: 500 }
            );
          }
        }
      }
    }

    return NextResponse.json(
      { received: true },
      { status: 200 }
    );
  } catch (error) {
    console.error("WhatsApp webhook error:", error);

    return NextResponse.json(
      { error: "Internal webhook error" },
      { status: 500 }
    );
  }
}
