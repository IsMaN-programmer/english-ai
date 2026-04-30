import cors from "cors";
import dotenv from "dotenv";
import express from "express";
 
dotenv.config();
 
const app = express();
const port = Number(process.env.API_PORT || 8787);
const model = process.env.GEMINI_MODEL || "gemini-1.5-flash";
 
app.use(cors());
app.use(express.json({ limit: "1mb" }));
 
app.get("/api/health", (_request, response) => {
  response.json({ ok: true, geminiConfigured: Boolean(process.env.GEMINI_API_KEY) });
});
 
app.post("/api/gemini-feedback", async (request, response) => {
  const apiKey = process.env.GEMINI_API_KEY;
 
  if (!apiKey) {
    response.status(200).json({
      score: 8,
      comment:
        "Демо-режим: добавьте GEMINI_API_KEY в .env, чтобы получать реальные комментарии Gemini AI.",
    });
    return;
  }
 
  const { category, phrase, transcript } = request.body;
  const prompt = [
    "Ты ИИ-тренер по фонетике английского языка.",
    "Оцени произношение по шкале 0-10 и дай короткий комментарий на русском.",
    `Категория: ${category || "слова"}.`,
    `Фраза для повторения: ${phrase || "think"}.`,
    `Текст/заметка пользователя: ${transcript || "аудио не приложено, дай учебную рекомендацию"}.`,
    'Верни JSON строго в формате: {"score":8,"comment":"..."}.',
  ].join("\n");
 
  try {
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.35, responseMimeType: "application/json" },
        }),
      }
    );
 
    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text();
      response.status(502).json({ score: 0, comment: `Gemini API error: ${errorText}` });
      return;
    }
 
    const data = await geminiResponse.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(text);
 
    response.json({
      score: Math.max(0, Math.min(10, Number(parsed.score || 0))),
      comment: String(parsed.comment || "Gemini вернул пустой комментарий."),
    });
  } catch (error) {
    response.status(500).json({
      score: 0,
      comment: `Не удалось получить ответ ИИ: ${error instanceof Error ? error.message : "unknown error"}`,
    });
  }
});
 
app.listen(port, () => {
  console.log(`Gemini proxy API running on http://localhost:${port}`);
});
