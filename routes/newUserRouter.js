const express = require('express')
const {middleware,messages,onClick} = require('../controllers/messageControllers')
 
const router = express.Router({ mergeParams: true });
router.use(express.urlencoded({ extended: true }));
router.get('/',(req,res)=>{
    const { userId } = req.params;
    console.log(userId)
    const user = messages.find((message)=> message.id.toString() === userId)
    res.render('user', { user: user })
}) 
module.exports = router;