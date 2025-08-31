for(let i=2;i<process.argv.length;i++){
    console.log("hello",process.argv[i]);
}
// const someValue=require("./fruits");
// console.log(someValue);

import {sum} from "./math.js";

console.log(sum(3,4));