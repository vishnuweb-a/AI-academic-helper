const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash-lite:generateContent?key=" +
  GEMINI_API_KEY;

console.log("GEMINI KEY LOADED:", GEMINI_API_KEY?.slice(0, 5));

const askGemini = async (question, syllabusText) => {
  const prompt = `
You are a syllabus-based academic chatbot.
Answer ONLY from the syllabus.
If not found, reply: "Not found in syllabus."

Syllabus:
${syllabusText}

Question:
${question}
`;

  const response = await fetch(GEMINI_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    console.error("GEMINI RAW ERROR:", data);
    throw new Error("Gemini API request failed");
  }

  return data.candidates[0].content.parts[0].text;
};


// 🔥 TEMP TEST
  module.exports ={ askGemini };
