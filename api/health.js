export default function handler(req, res) {
  res.json({ ok: true, geminiConfigured: Boolean(process.env.GEMINI_API_KEY) });
}
