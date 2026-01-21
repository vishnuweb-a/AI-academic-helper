const express =  require('express');

const router = express.Router();
const multer = require('multer');
const path = require('path');

const Upload = require('./../controller/upload');
const Question = require('./../controller/question');


// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");   // saves to uploads folder
  },
  filename: (req, file, cb) => {
    cb(null,file.originalname);
  },
});

const uploadMiddleware = multer({ storage,  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files allowed"), false);
    }
  } });


router.get('/upload',(req,res)=>{
  res.render('upload');
})
router.get('/chat',(req,res)=>{


res.render("chat", {
  question: "",
  answer: "📄 Syllabus uploaded successfully. Ask a question!"
});

});


router.post('/upload',uploadMiddleware.single('file'),Upload.upload);
router.get("/debug", (req, res) => {
  console.log("DEBUG HIT");
  console.log("GLOBAL TEXT LENGTH:", global.syllabusText?.length);

  if (!global.syllabusText || global.syllabusText.length === 0) {
    return res.send("❌ No syllabus text in memory yet");
  }
  console.log(global.syllabusText);

  res.send(global.syllabusText.slice(0, 1000));
});


router.post('/chat',Question.answer);













module.exports = router;
