
//eg1
let a1 = 10;
let b1 = a1;
console.log(a1,b1);
b1 = 20;
console.log(a1,b1);

//eg2
/*let obj1 = {                 //obj1 = #200
    x : 20
};

let obj2 = obj1;               //obj2 = obj1 => obj2 = #200

console.log(obj1 === obj2);
obj2.x = 95;
console.log(obj1.x);  //95*/



// CLONING/COPY.

//A.Shallow Clone/Copy - If your cloned object has some sort of reference with old object.

//1.Using Assignment Operator(==).
let Obj1 = {
    a : 10,
    b : {
        c : 100,
    },
};

let Obj2 = Obj1;  //Here as we used assignment operator,Obj2 will get 100% reference of Obj1.
console.log("Nassau county",Obj1===Obj2);

Obj2.a = 7754;

console.log("New Wales",Obj1,Obj2, Obj1 === Obj2);


//2.Using Spread Operator(...)
let Objx = {
    a : 95,
    b : {
        c : 1.02,
    },
};
let Obj3 = {
    ...Objx,   //Here as we used spread operator,Obj2 will get little bit of reference of Obj1.
}                               /*Spread opreator can give deep clone if we dont use nested objects. */
console.log("Spreadddd",Objx,Obj3, Objx === Obj3);
Obj3.a = 990;
console.log("bijnore",Objx,Obj3, Obj3 === Objx);


//B.Deep Clone/Copy - When the cloned object does not have any reference at all with old object.
//Deep clone achieved using JSON. stringify and JSON. parse.
let Obz1 = {
    x : 121,
    y : {
        z : 722,
    },
};

let str = JSON.stringify(Obz1); //str = {"x":121,"y":{"z":722}}
 
let Obz2 = JSON.parse(str);
console.log("REsult",Obz1 === Obz2);

//eg.
let arr1 = [1,2,7,5];
let arr2 = [...arr1];
console.log("skyz",arr2 == arr1);
