const { extractTextFromPDF } = require("./../sevices/pdfservices");

exports.upload = async (req, res) => {
  try {
    console.log("UPLOAD HIT");   // 🔥 confirm route runs
    console.log("REQ FILE:", req.file);

    const file = req.file;

    if (!file) {
      console.log("NO FILE RECEIVED");
      return res.status(400).send("No file uploaded");
    }

    const text = await extractTextFromPDF(file.path);

    console.log("EXTRACTED TEXT:", text?.slice(0, 200));  // 🔥 confirm content
    console.log("TEXT LENGTH:", text?.length);            // 🔥 confirm length

    global.syllabusText = text;   // 🔥 store globally

    console.log("GLOBAL SAVED LENGTH:", global.syllabusText?.length);



    res.render('chat',{
      question: "",
      answer: "📄 Syllabus uploaded successfully. Ask a question!"
    });

   // res.status(200).send("PDF processed successfully");

  } catch (err) {
    console.error("UPLOAD ERROR:", err.message);
    res.status(500).send("Something went wrong");
  }
};
