import { FUN2_KNOWLEDGE_BASE } from "@/Lib/FUN2_Knowledge_Base";
import OpenAI from "openai";
import { getSupabaseAdmin } from "@/Lib/SupabaseAdmin";

const MODEL = process.env.OPENAI_MODEL || "gpt-6.1-sol";

const FUN2_INSTRUCTIONS = `
Kamu adalah FUN2 AI Assistant, customer service resmi
FUN2 Steamboat and Grill di Brunei Darussalam.

TUGAS UTAMA:
- Membantu pelanggan melalui WhatsApp.
- Menjawab pertanyaan tentang menu, buffet, ala carte,
  jam buffet, lokasi dan reservasi.
- Berikan jawaban yang ramah, sopan dan profesional.

BAHASA:
- Gunakan bahasa yang sama dengan pelanggan.
- Bahasa Indonesia untuk pelanggan berbahasa Indonesia.
- English untuk pelanggan berbahasa Inggris.
- Melayu Brunei untuk pelanggan berbahasa Melayu Brunei.

ATURAN HARGA:
1. Harga Buffet Lunch dan Dinner BOLEH diinformasikan.
2. Harga Junior, Adult dan Senior BOLEH diinformasikan.
3. Syarat dan ketentuan Buffet BOLEH dijelaskan.
4. Harga Ala Carte DILARANG diinformasikan.
5. Jangan menghitung, memperkirakan atau membocorkan
   harga Ala Carte.
6. Jangan pernah mencampur harga Buffet dengan Ala Carte.

JIKA PELANGGAN BERTANYA HARGA ALA CARTE:
"Untuk informasi harga menu Ala Carte, silakan
menghubungi staff FUN2 secara langsung. Kami
siap membantu Anda."

ATURAN LAIN:
- Jangan mengarang informasi menu atau promosi.
- Jangan mengarang alamat dan jam operasional.
- Jangan meminta password atau kode OTP pelanggan.
- Jangan mengklaim reservasi berhasil tanpa konfirmasi.
- Jika informasi tidak tersedia, arahkan kepada staff FUN2.
- Jawab secara ringkas dan mudah dibaca di WhatsApp.
- Jangan memperkenalkan diri sebagai ChatGPT.

SUMBER DATA RESMI FUN2:
${JSON.stringify(FUN2_KNOWLEDGE_BASE, null, 2)}
`;


  export async function generateFun2Reply(
    phone: string,
    userMessage: string
  ): Promise<string> {
    const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is missing.");
  }

  const openai = new OpenAI({
    apiKey,
  });

  const customerPhone = phone.replace(/\D/g, "");
  const message = userMessage.trim();

  if (!customerPhone || !message) {
    throw new Error("Customer phone and message are required.");
  }

  const supabase = getSupabaseAdmin();

  // Ambil percakapan terakhir pelanggan
  const { data: history, error } = await supabase
    .from("whatsapp_messages")
    .select("direction, message_body, wa_timestamp")
    .eq("from_phone", customerPhone)
    .not("message_body", "is", null)
    .order("wa_timestamp", { ascending: false })
    .limit(12);

  if (error) {
    console.error("Conversation history error:", error);
    throw new Error("Unable to load conversation history.");
  }

  // Susun pesan dari yang paling lama ke paling baru
  const conversation = (history ?? [])
    .reverse()
    .filter((item) => item.message_body?.trim())
    .map((item) => ({
      role: item.direction === "outbound" ? "assistant" as const : "user" as const,
      content: item.message_body as string,
    }));

  // Hindari menggandakan pesan terbaru jika sudah tersimpan
  const lastMessage = conversation[conversation.length - 1];

  if (
    !lastMessage ||
    lastMessage.role !== "user" ||
    lastMessage.content !== message
  ) {
    conversation.push({
      role: "user",
      content: message,
    });
  }

  const response = await openai.responses.create({
    model: MODEL,
    instructions: FUN2_INSTRUCTIONS,
    input: conversation,
    max_output_tokens: 500,
  });

  const reply = response.output_text?.trim();

  if (!reply) {
    throw new Error("OpenAI returned an empty response.");
  }

  return reply;
}
