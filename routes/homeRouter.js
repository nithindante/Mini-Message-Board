const express = require('express')
const {middleware,messages,onClick} = require('../controllers/messageControllers')
const router = express.Router()
router.get('/',(req,res)=>{
    res.render('index',{messages: messages,onClick: onClick})
})   
module.exports = router;      