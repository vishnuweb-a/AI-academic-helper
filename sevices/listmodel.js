const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const LIST_MODELS_URL =
  "https://generativelanguage.googleapis.com/v1/models?key=" +
  GEMINI_API_KEY;

(async () => {
  try {
    const response = await fetch(LIST_MODELS_URL);
    const data = await response.json();

    console.log("AVAILABLE MODELS:");
    data.models.forEach((m) => {
      console.log("-", m.name, "| supports generateContent:", m.supportedGenerationMethods);
    });
  } catch (err) {
    console.error("MODEL LIST ERROR:", err.message);
  }
})();
