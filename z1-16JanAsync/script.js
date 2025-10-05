//Asysnc Js - When Js is not sync,called async js.

//sync Js.
console.log(1);
console.log(2);
console.log(3);

//sync Js
console.log("a");
setTimeout(() => {
    console.log("b");
},1000);
console.log("c");


//setInterval function
let x = setInterval(() => {
    console.log("Hii",new Date());
},1000);                //Ye fn. har 1000ms bad chalta rahega.

//setTimeOut function
let y = setTimeout(() => {
    console.log("Bye",new Date());
},3000);                               //3000 ms baad chalega ye fn.


document.getElementById("btn").addEventListener("click",() => {
    clearInterval(x);
    clearTimeout(y);
});