const express = require("express");
const homeRouter = require("./routes/homeRouter");
const {messages} = require('./controllers/messageControllers')
const newMessageRouter = require("./routes/newMessageRouter")
const newUserRouter = require('./routes/newUserRouter')
const path = require("node:path");
const app = express();
const PORT = 3000;
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));
app.use('/',homeRouter)
app.use('/new',newMessageRouter)
app.use('/:userId',newUserRouter)

// app.get('/:userId',(req, res) => {
//   // Access the userId parameter
//   const userId = req.params.userId;
//   const user = messages.find((message)=> message.id.toString() === userId)
//   res.render('user',{user:user});
// })

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});