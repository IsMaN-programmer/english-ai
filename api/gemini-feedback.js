export default async function handler(req, res) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-1.5-flash";

  if (!apiKey) {
    res.status(200).json({
      score: 8,
      comment:
        "Демо-режим: добавьте GEMINI_API_KEY в переменные окружения Vercel, чтобы получать реальные комментарии Gemini AI.",
    });
    return;
  }

  const { category, phrase, transcript } = req.body || {};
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
      res.status(502).json({ score: 0, comment: `Gemini API error: ${errorText}` });
      return;
    }

    const data = await geminiResponse.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const parsed = JSON.parse(text);

    res.json({
      score: Math.max(0, Math.min(10, Number(parsed.score || 0))),
      comment: String(parsed.comment || "Gemini вернул пустой комментарий."),
    });
  } catch (error) {
    res.status(500).json({
      score: 0,
      comment: `Не удалось получить ответ ИИ: ${error instanceof Error ? error.message : "unknown error"}`,
    });
  }
}
