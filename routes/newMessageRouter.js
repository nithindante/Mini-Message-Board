const express = require('express')
const {middleware} = require('../controllers/messageControllers')
const router = express.Router()
router.use(express.urlencoded({ extended: true }));
router.get('/',(req,res)=>{
    res.render('form')  
}) 
router.post('/', middleware)
module.exports = router;