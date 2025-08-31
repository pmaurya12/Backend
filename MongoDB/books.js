 const mongoose = require('mongoose');
 main().then((res)=>{
     console.log("connection successful");
 })
 .catch(err => console.log(err));
 
 async function main() {
   await mongoose.connect('mongodb://127.0.0.1:27017/amazon ');
 }

 const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:{
        type:String,
        default:"unknown"
    },
    price:{
        type:Number,
        min:[1,"Price is too low"]
    },
    category:{
        type:String,
        enum:["fiction","non-fiction"]
    }
 });

 const Book=mongoose.model("Book",bookSchema);

 Book.findByIdAndUpdate("68a2bf2259153a5ab48df13d",{price:-500},{runValidators:true}).then((res)=>{
    console.log(res);
 }).catch((err)=>{
    console.log(err.errors.price.properties.message);
 })

//  let book1=new Book({
//     title:"Maths",
//     price:1200
//  });

//  book1.save().then((res)=>{
//     console.log(res);
//  }).catch((err)=>{
//     console.log(err);
//  });