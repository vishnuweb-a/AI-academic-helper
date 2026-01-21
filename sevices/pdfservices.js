const fs = require("fs");
const pdfParse = require("pdf-parse");

exports.extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);   // ✅ works in v1.1.1
    return data.text;
  } catch (err) {
    console.error("PDF parse error:", err.message);
    throw new Error("Failed to extract text from PDF");
  }
};
