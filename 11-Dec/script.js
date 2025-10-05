//Today's Topic
/*1.bind...
2.our own structured clone.
3.Prototype */

//bind() Method ....continued..
//Eg.
let obj = {
    a : 22,
};
function test(a,b,c){
    console.log(a,b,c,this);
}

//Remember..The functional definition of f1,f2,f3,f4 is same as that of test() function,means these all functions are identical as that of test();

//case1 - No arguments in bind function.
const fn1 = test.bind(obj);
fn1(500,600,1000);               // Here fn1(500,600,1000)  =  test.call(obj,500,600,1000)

//case2 -  1 argument in bind function.
const fn2 = test.bind(obj,"Abhinav");  //This "Abhinav" is treated as an argument for test function(a = "Abhinav"), a is now fixed, and now fn2() will accepts only 2 args. b and c.
fn2(25,97);                           //Here fn2() =  test.call(obj,"Abhinav")

//case3 -  2 argument in bind function.
const fn3 = test.bind(obj,"BlueYonder","BNY Mellon"); //In this a and b (a = "BlueYonder",b = "BNY Mellon")) are fixed,And now fn3() will take only 1 argument.
fn3(990);

//case4 -  3 argument in bind function.
const fn4 = test.bind(obj,"como estas","buenos dias","buenos noches"); //In this a,b,c (a = "como estas",b = "buenos dias" , c = "buenos noches") are fixed,And now fn4() will not take any argument.
fn4();



//STRUCTURED CLONE.(This is just for interview purpose only).

const deepClone = (x) =>{
    //check wheather x is an object or not.
    const Type = typeof x;
    if(Type != "object" || x === null){
        return x;
    }
    if(Array.isArray(x)){      //Checking if the x is an array.
        return x.map((item) => deepClone(item)); //It means we already have an array(so no need to convert) and we directly use map method to iterate on array and calling deepclone function on each element.
    }
    //logic for creating deepclone.
    const ArrVersionOfObj = Object.entries(x); //This function will convert our object into array and return it. Eg. obj = {a:10,b:200,c:{d:95}}  =>  arr = [['a',10],['b',200],['c',{d:95}]]
    const deepCloneArr = ArrVersionOfObj.map((item) => [item[0] , deepClone(item[1])]);  //Now on array we use map method to traverse and calling deepClone function for each 1th element of array.
    const newObj = Object.fromEntries(deepCloneArr);    //This function will convert our array into object.
    return newObj;  //This deepClone function will return object.
    
}
let Obj ={
    a : 10,
    b : 200,
    c : {
        d : 95,
    },
}
const val = deepClone(Obj);     
val.c.d = 7;
console.log(Obj);
console.log(val);      

/*Imp. points to remember-
1.let a = null;  It means a is meant for storing an object.
2.Object.entries(obj) This function will convert our object into array.
3.Object.fromEntries(Arr) This function will convert our array into object.

4.let arr = [2,7,9,67];
console.log(typeof arr); //This will give object,which is wrong.To avoid this we have a function to check the type of Array.
Array.isArray(arr);
 */