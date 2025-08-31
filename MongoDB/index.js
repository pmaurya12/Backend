const mongoose = require('mongoose');
main().then((res)=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number
}); 

const User=mongoose.model("User",userSchema);

User.findByIdAndDelete("68a0bb5e43130d7b312919ba").then((res)=>{
  console.log(res);
});

// User.findOneAndUpdate({name:"bruce"},{age:36},{new:true}).then(res=>{
//   console.log(res);
// }).catch(err=>{
//   console.log(err);
// });

// User.findOne({age:{$gt:47}}).then((res)=>{
//   console.log(res);
// }).catch((err)=>{
//   console.log(err);
// });

// User.insertMany([
//   {name:"tony",email:"tony@gmail.com",age:50},
//   {name:"bruce",email:"bruce@gmail.com",age:47},
//   {name:"peter",email:"peter@gmail.com",age:30},
// ]).then((res)=>{
//   console.log(res);
// });

// const user2=new User({
//   name:"eve",
//   email:"eve@yahoo.in",
//   age:43
// });
// user2.save().then((res)=>{
//   console.log(res);
// }).catch((err)=>{
//   console.log(err);
// });