import express from "express";
const app=express()

app.get("/",(req,res)=>{
    res.send("Yo mota bhai");
})

app.get("/profile",(req,res)=>{
    res.send("Yo mota bhai from profile");
})


app.get("/profile/:username",(req,res)=>{
    res.send(`Yo mota bhai from ${req.params.username}`);
})

app.listen(3000);