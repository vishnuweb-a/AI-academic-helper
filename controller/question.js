const { askGemini } = require("./../sevices/aiservices");

exports.answer = async (req, res) => {
  try {
    const { question } = req.body;
    console.log("QUESTION:", question);

    if (!question) {
      return res.render("chat", {
        question: "",
        answer: "❌ Question is missing",
      });
    }

    if (!global.syllabusText || global.syllabusText.length === 0) {
      return res.render("chat", {
        question,
        answer: "📄 Please upload a syllabus PDF first.",
      });
    }

    const answerGem = await askGemini(question, global.syllabusText);
    console.log("ANSWER:", answerGem);

    res.render("chat", {
      question: question,
      answer: answerGem,
    });

  } catch (err) {
    console.error("CHAT CONTROLLER ERROR:", err.message);

    res.render("chat", {
      question: req.body.question || "",
      answer: "⚠️ Something went wrong. Try again.",
    });
  }
};
