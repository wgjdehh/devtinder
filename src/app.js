//creating server
const express=require("express");
const app=express();
//hendling request
app.use("/test",(req,res)=>{
res.send("hello ugiu server");
});
app.use("/he",(req,res)=>{
res.send("hello hdfsserver");
});
//creating callback
app.listen(3000,()=>{
    console.log("server is successfully on port 3000");
});
