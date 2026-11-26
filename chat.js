module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const message = req.body && req.body.message;
  if (typeof message !== "string" || !message.trim() || message.length > 2000) {
    return res.status(400).json({ error: "Pesan tidak valid" });
  }
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "AI belum dikonfigurasi" });
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5.5",
        instructions: "Kamu adalah AI Assistant di website personal milik Yazid. Jawab dalam bahasa Indonesia dengan ramah, jelas, ringkas, dan sesuai usia remaja. Jangan mengaku sebagai manusia. Jika tidak tahu, katakan tidak tahu.",
        input: message,
        max_output_tokens: 500
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: "Layanan AI gagal merespons." });
    const reply = (data.output || []).flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text).join("\n");
    return res.status(200).json({ reply: reply || "AI belum menghasilkan jawaban." });
  } catch {
    return res.status(502).json({ error: "Tidak dapat menghubungi AI saat ini." });
  }
};
