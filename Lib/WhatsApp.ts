
export async function sendWhatsAppMessage(
  to: string,
  message: string
) {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    throw new Error("WhatsApp configuration is missing.");
  }

  const recipient = to.replace(/\D/g, "");
  const text = message.trim();

  if (!recipient || !text) {
    throw new Error("Recipient and message are required.");
  }

  if (recipient.length < 8 || recipient.length > 15) {
    throw new Error("Invalid WhatsApp recipient number.");
  }

  if (text.length > 4096) {
    throw new Error("WhatsApp message is too long.");
  }

  const response = await fetch(
    `https://graph.facebook.com/v26.0/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipient,
        type: "text",
        text: {
          preview_url: false,
          body: text,
        },
      }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    console.error("WhatsApp API error:", result);
    throw new Error(
      result.error?.message || "WhatsApp message sending failed."
    );
  }

  return {
    success: true,
    messageId: result.messages?.[0]?.id ?? null,
  };
}
