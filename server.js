
  global.syllabusText = "";
const express = require('express');
const path = require('path');



    require('dotenv').config();

    const Upload = require('./router/upload');
    
const app = express();

app.set('view engine', 'ejs');
app.set(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

 port = process.env.PORT || 5000;


 app.use('/',Upload);



 // soring variable 





 app.listen(port, ()=>{
  console.log("server is running on port ");
  console.log(port);
 });









    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));











