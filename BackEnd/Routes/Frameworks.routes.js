const express = require("express")
const router = express.Router()

router.get('/Componetizer',(req,res) =>{
    res.redirect('/Frameworks/Componetizer/introduction/about');
})

router.get('/Componetizer/*x',(req,res) =>{
    const tab = req.params.x ? req.params.x : []
    console.log(tab)

    res.render('Frameworks/Componetizer',{
        Titulo: 'Componetizer',
        mainWidth : 600,
        Section: tab
    })
})

module.exports = router