const express=require("express");
const app=express();
const ExpressError=require("./ExpressError");

// app.use((req,res,next)=>{
//     // let{x}=req.query;
//     // console.log(x);
//     console.log("middleware1");
//     next();
//     console.log("middleware3")
// })
// app.use((req,res,next)=>{
//     console.log("middleware2");
//     next();
// })

// app.use((req,res,next)=>{
//     req.time=new Date(Date.now()).toString();
//     console.log(req.method,req.hostname,req.path,req.time);
//     next();
// })

const check=("/api",(req,res,next)=>{
    let{token}=req.query;
    if(token=="giveaccess"){
        next();
    }
    throw new ExpressError(401,"ACCESS DENIED");
});

app.get("/api",check,(req,res)=>{
    res.send("data");
})

app.get("/",(req,res)=>{
    console.log("root");
    res.send("root");
})

app.get("/err",(req,res)=>{
    abcd=abc;
})

app.use((err,req,res,next)=>{
    console.log("err");
    next(err);
})
app.use((err,req,res,next)=>{
    console.log("err2");
    res.send(err);
})

app.use((req,res)=>{
    res.status(404).send("page not found");
})

app.listen(8080,()=>{
    console.log("server is listening to port 8080");
});