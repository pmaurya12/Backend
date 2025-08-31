// function PersonMaker(name,age){
//     const person={
//         name:name,
//         age:age,
//         talk(){
//             console.log(`Hi,my name is ${this.name}`);
//         }
//     }
//     return person;
// };
// let p1=PersonMaker("adam",25);
// let p2=PersonMaker("eve",25);

// function PersonMaker(name,age){
//     this.name=name;
//     this.age=age;
    
// };
// PersonMaker.prototype.talk=function(){
//     console.log(`hi..my name is ${this.name}`);
// }

class PersonMaker{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    talk(){
        console.log(`hi , my name is ${this.name}`);
    }
} 

let p1=new PersonMaker("adam",25);
let p2=new PersonMaker("eve",25);