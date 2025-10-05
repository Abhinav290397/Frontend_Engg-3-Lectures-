/*Todays topic-
Polyfills of - 
1.Filter method
2.Reduce method
3.call, apply and bind,
*/

//Pollyfill of Filter Method.
/*Filter method - 
It is the method of array. 
It gives us a new array.
Length of new array can be less than the length of old array. */

//eg. of filter method.
let Arr = [1711,210,130,15,250,136];
const newArr = Arr.filter((item) => item >= 200);
console.log(newArr);

//2.POLLYFILL OF filter method().

//It means now in-built filter method is deleted from the browswe.Now we cant use it. We have to implement our own.
delete Array.prototype.filter;                

//Creating polyfill of filter method.
Array.prototype.myFilter = function(userPassedFunc){
    const res = []; //This is the array which filter function will return.
    for(let i=0;i<this.length;i++){   //this.length = length of array with which filter function is called.
        if(userPassedFunc(this[i],i,this)){ //here we are checking each element that it fits in the condition provided by user function.
            res.push(this[i]);
        }
    }
    return res;
};
let age = [17,21,13,15,25,36];
const voters = age.myFilter((item) => item >= 18);
console.log(voters);
