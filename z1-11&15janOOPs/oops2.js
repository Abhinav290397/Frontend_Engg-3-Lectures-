//Inheritance in js
//eg1.
class Animal{
    constructor(leg,tail){
        this.leg = leg;
        this.tail = tail;
    }
    speaks(){
        console.log("speaks");
    }
}

class Dog extends Animal{
    constructor(breed,name,color){
        super(4,true);        //super keyword will call the constructor of immediate parent class.
        this.breed = breed;
        this.name = name;
        this.color = color;
    }
    speaks(){
        console.log("barks");
    }
}

const myDog = new Dog("Indian Spitz", "Tommy","White")
console.log(myDog);

//eg2.
class Person{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
}
class Student extends Person{
    constructor(name,age,email,module){
        super(name,age);
        this.email = email;
        this.module = module;
    }
}
class Teacher extends Student{
    constructor(name,age,email,modules){
        super(name,age,email,modules[0]);
        this.email = email;
        this.modules = modules;
    }
}
const s = new Student("Abhinav",25,"a.gmail.com","F3");
console.log(s);

const t = new Teacher("Acciojob",4,"accio@gmail.com",["F3","F4"]);
console.log(t);

//Private property of class.(Refer Dec Lec.).

//"static" keyword in Js - In Js 'static' works same as that in Java. It allows us to call the static methods/properties of class without creating the object of that class.
class operations{
    static sum(a,b){
        return a+b;
    }

    static mul(a,b){
        return a*b;
    }
} 

//const x = new operations();
console.log(operations.sum(7,5));
console.log(operations.mul(7,5));