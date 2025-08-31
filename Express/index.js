const express = require('express');
const app=express();
console.dir(app);
let port=8080;
app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
});
// app.use((req,res)=>{
//     console.log("request received");
//     let code="<h1>Hello World !</h1>";
//     res.send(code);
// });
app.get("/",(req,res)=>{
    res.send("you are on root");
});
app.get("/apple",(req,res)=>{
    res.send("you are eating apple");
});
app.get("/mango",(req,res)=>{
    res.send("you are eating mango");
});
app.post("/",(req,res)=>{
    res.send("you are on root");
});
app.get("/:username/:id",(req,res)=>{
    let {username,id}=req.params;
    res.send(`welcome to the page of @${username}`);
});
app.get("/search",(req,res)=>{
    let {q}=req.query;
    if(!q){
        res.send("nothing searched");
    }
    res.send(`search results :${q}`);
});
app.get("/*path",(req,res)=>{
    res.send("you are going wrong");
});

