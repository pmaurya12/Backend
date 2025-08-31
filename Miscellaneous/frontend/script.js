class Person{
    constructor(name,age){
        console.log("person class constructor");
        this.name=name;
        this.age=age;
    }
    talk(){
        console.log(`hi , i am ${this.name}`);
    }
}
class Student extends Person{
    constructor(name,age,marks){
        console.log("student class constructor");
        super(name,age);
        this.marks=marks;
    }
    talk(){
        console.log(`hello , i am ${this.name}`);
    }
}
class Teacher extends Person{
    constructor(name,age,marks){
        super(name,age);
        this.subject=subject;
    }
}
 let stu1=new Student("adam",25,95);