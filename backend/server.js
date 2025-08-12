const express = require("express")
const dot = require("dotenv")
const mongoose = require("mongoose")
const bodyparser= require("body-parser")



const app = express()

const PORT = process.env.PORT ||5050

app.get('/',(req,res)=>{
    res.send("welcome.... to the node.js ...")
    res.ends()
})

dot.config()
mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("connected sucessfully")
})
.catch((error)=>{
    console.log(`${error}`)
})


app.listen(PORT,()=>{
    console.log(`Server started at ${PORT}`)
})