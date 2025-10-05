///Prototypical Inheritance - We can access the property of another object in our object.
let obj1 = {
    firstNmae:"Sam",
};
let obj2 = {
    firstNmae:"Ram",
    city : "Columbia",
    getDetails(){
        console.log(`Hi my name is ${this.firstNmae}, I am from ${this.city}`);
    },
};
console.log(obj1.city); //It will give undefined becoz city is not a property of obj1.

obj1.__proto__ = obj2; //It means the obj1 can inherit the property of obj2.  obj2 cant access properties of obj1 becoz prototypical inheritance is unidirectional.
console.log(obj1.city); //We are able to access city in obj1,while city is property of obj2,This is becoz of prototypical inheritance.

obj1.getDetails();
obj2.getDetails();


///POLYFILLS.  - It means writting our own method which may or maynot present in browser.

/*Map Function.
arr.__proto__  points towards  'Array.prototype'  where Map method is stored.
*/
//delete keyword. - It will delete the things.
//eg1.
let obz = {
    a:45,
}
console.log(obz);
delete obz.a;
console.log(obz);

//*eg2. deleting Map.
//delete Array.prototype.map; //This will delete the map from our browser.

let arr = [2,7,9,8];
/*arr.map((item) =>{      //Here we are unable to use map method becoz we already deleted it above and get the error.
    console.log(item);
});*/

/*What is map?
map is a function of array which takes a callback function. 
It gives us a new array and it does not modify old array.
*/

//POLLYFILLS OF VARIOUS METHODS IN JS.

//1. POLLYFILL OF map method().

//First we have to delete the existing map method() from the browser and then creating our own.

//This will delete the map from the browser.
delete Array.prototype.map; 

//Now creating our own map method()
Array.prototype.MyMap = function(userPassedFn){ //userPassedFn = variable to catch the callback function.
    let res = [];
    for(let i=0;i<this.length;i++){ //this.length = length of array with which our map method is called.
        const newEle = userPassedFn(this[i],i,this); //this[i] = current element, this = current array. Foe every iteration logic written userPassedFn will apply on each element and stores in newEle variable.
        res.push(newEle);
    }
    return res;
}

let Arr = [2,3,7,5,1];
let newArr = Arr.MyMap((ele,index,array) =>{
    re
}
)
console.log(newArr);
