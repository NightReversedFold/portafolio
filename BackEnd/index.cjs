const bodyParser = require('body-parser')
const express = require("express")
const path = require('path')

const gameRouter = require('./Routes/Games.routes.js')
const pythonRouter = require('./Routes/Python.routes.js')
const frameworkRouter = require('./Routes/Frameworks.routes.js')

const app = express()

app.use(express.static(path.join(__dirname,'..','/Client')));
app.use(bodyParser.json())

app.set("view engine","ejs")

app.use('/Games',gameRouter)
app.use('/Python',pythonRouter)
app.use('/Frameworks',frameworkRouter)

app.get("/",(req,res)=>{
    res.render("index",{
        Titulo: "Inicio",
        mainWidth : 490
    })
})

app.listen(3000,()=>{
    console.log("lol")
})