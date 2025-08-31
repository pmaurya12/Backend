const mongoose=require("mongoose");
const Chat=require("./models/chat.js");


main().then(()=>{
    console.log("connection successful");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let chats=[
    {
        from:"rohit",
        to:"sharma",
        msg:"hi",
        created_at:new Date()
    },
    {
        from:"rohit",
        to:"sharma",
        msg:"hello",
        created_at:new Date()
    },
    {
        from:"shikhar",
        to:"sharma",
        msg:"bye",
        created_at:new Date()
    },
    {
        from:"dhawan",
        to:"sharma",
        msg:"tata",
        created_at:new Date()
    },
    {
        from:"bingo",
        to:"sharma",
        msg:"see you",
        created_at:new Date()
    }
];
Chat.insertMany(chats);