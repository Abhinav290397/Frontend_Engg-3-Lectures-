//1.call() Method - Using this method we can change the value of 'this' keyword,means 'this' will started pointing to our desired object.

/*
The call() method is a predefined JavaScript method. 
It can be used to invoke (call) a method with an owner object as an argument (parameter). 
With call() , an object can use a method belonging to another object. 
OR
Agar koi function ya value h kisi object me or hame vo use karni h kisi alag fn. me to ham uss fn. ko -
-call karenge "call" method use karke or uss object ko as a argument pass kar denge. */

//eg1-
//We want to print the value of 'a' by using the fn function.
let obj = {
    a : 10,
}
function fn(){
    console.log("cyanne",this.a); //"this" keyword points to the window object. => window.a => And there is no 'a' inside window,hence we get undefined.
}
fn(); //This will give undefined.

//To print value of 'a' we have to use call() method, we dont have call fn directly.
fn.call(obj);

//eg2-
let obj1 = {
    b : 75,
    fun(){
        console.log(this.b);
        console.log(this.a);
    }
};
obj1.fun(); 

//eg3-
let Obj1 = {
    a : "el banco esta cerrado"
}
let Obj2 = {
    b : 70,
    Fn(){
        console.log(this.b);
        console.log(this.a);
    }
}
//Obj2.Fn();//gives undefined.
Obj2.Fn.call(Obj1);                //functionName.call(desired object context)


//In above we are using call method with functions which doesnot have arguments.Now discuss about functions having arguments.
let Obj3 = {
    a : "yo quero una mesa para tres personas,por favor y una ensalada de pescado",
    b : 24
}
function f1(a,b,c,){
console.log(a,b,c,this);
}
f1(10,11,12);
f1.call(Obj3,1,2,3);



//2.apply() Method - It is do the same task as that of .call() method. But .apply() is syntactical sugar over .call() method.

//The call() method takes arguments separately.
//The apply() method takes arguments as an array.

//The apply() method is very handy if you want to use an array instead of an argument list.

//The apply() method accepts arguments in an array:

let arr = [1,2,3];
let obz = {
    a:525,
}
function fan(a,b,c){
    console.log(a,b,c,this);
}

fan(arr[0],arr[1],arr[2]);
fan(...arr);

fan.call(obz,arr[0],arr[1],arr[2]);    //These 3 lines do the same work.
fan.call(obz,...arr);
fan.apply(obz,arr);
//Basically fan.call(obz,...arr); = fan.apply(obz,arr);

//eg from gfg
let student = {
    details: function () {
        return this.name + this.class;
    }
}
let stud1 = {
    name: "Dinesh",
    class: "11th",
}
let stud2 = {
    name: "Vaibhav",
    class: "11th",
}
 
let x = student.details.apply(stud2);
console.log(x);



//bind() Method - It is giving us the new function (copy of function) that is having definition of our function and 'this' keyword point towards Object.
function fin(a,b,c){
    console.log(a,b,c,this);
}
let Obzect = {
    a : 299,
}
const f2 = fin.bind(Obzect); //we called bind function with fin and stored it in f2 variable.
f2();                            //here f2() = fin.call(Obzect) => (both are doing same task). => It means when we do f2(), internally fin.call(Obzect) will happen. Hence there is just syntactical difference b/w the two.
f2(11,22,33);           