import express from 'express'

const app=express()

app.get('/',(req,res)=>{
    res.send("Hello world how are you!")
})

app.listen(2000,()=>{
    console.log("server is running on localhost 2000");
})