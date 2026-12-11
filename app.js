const express = require("express");
const app = express();
const path = require("path");
app.set("view engine", "ejs");
const port = 3000;
app.get("/profile", (req, res) => {
  res.render("profile", {
    student: { name: "Prince", level:"year 2",email: "ishipi200@gmail.com" },
    coursecode: "cs80452",
  });
});


const students = [ 
  { id: 1, fullName: 'Alice Uwase', email: 'alice@example.com', level: 2 }, 
  { id: 2, fullName: 'Eric Mugabo', email: 'eric@example.com', level: 3 }, 
  { id: 3, fullName: 'Grace Ineza', email: 'grace@example.com', level: 1 } 
]; 
 
app.get('/students', (req, res) => { 
  res.render('students', { students }); 
});
app.locals.appName='Exercises';
app.locals.date=new Date();
app.listen(3000, () => {
  console.log(`app running on http://localhost:${3000}`);
});
