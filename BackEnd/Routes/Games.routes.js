const express = require("express")
const router = express.Router()

router.get('/Ludo',(req,res) =>{
    res.render('Games/Ludo',{
        Titulo: 'Ludo',
        mainWidth : 490
    })
})

module.exports = router