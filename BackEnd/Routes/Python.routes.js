const express = require("express")
const router = express.Router()

router.get('/GestorUsuariosPy',(req,res) =>{
    res.render('Python/GestorUsuarios',{
        Titulo: 'GestorDeUsuarios',
        mainWidth : 490
    })
})

module.exports = router