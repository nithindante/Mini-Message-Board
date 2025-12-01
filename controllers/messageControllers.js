

const messages = [
  {
    id:1,
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    id:2,
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

function onClick(user)
{
  console.log(user)
  
}
async function middleware(req,res) {
    try {
        messages.push({ text: req.body.name, user: req.body.message, added: new Date() , id: 3})
        res.redirect("/")
      
    } catch (error) {
    console.error("Error retrieving author:", error);
    res.status(500).send("Internal Server Error");
    }
}

module.exports = { middleware,messages,onClick };