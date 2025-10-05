//Bubbling and Capturing - It tells the propagation of an event in the nested elements.

/*
Basically addEventListener takes 3 arguments -> Event,callback function and a truthy or falsy value(which is hidden).
The default 3rd argument in this function is false.

capturing - In this 3rd argument is true. When the event propagates from outside to target,
 it triggers the parent and grand parent of target while moving towards target,this is called capturing.

bubbling - In this 3rd argument is false. When the event propagates from outside to target, 
it triggers the target but when it comes outside after triggering the target it triggers the parent and grand parent of target as well,this is called bubbling .

The event does not pass to the parallel divs.
*/
const GP = document.getElementById("grand-parent");
const P = document.getElementById("parent");
const C = document.getElementById("children");

//Default
/*GP.addEventListener("click",() => {
    console.log("Grand Parent");
});

P.addEventListener("click",() => {
    console.log("Parent");
});

C.addEventListener("click",() => {
    console.log("Child");
});*/

//eg1.
/*GP.addEventListener("click",() => {
    console.log("Grand Parent");
},true);

P.addEventListener("click",() => {
    console.log("Parent");
},true);

C.addEventListener("click",() => {
    console.log("Child");
},true);*/

//eg2.
/*GP.addEventListener("click",() => {
    console.log("Grand Parent");
},false);

P.addEventListener("click",() => {
    console.log("Parent");
},true);

C.addEventListener("click",() => {
    console.log("Child");
},true);*/


//stopPropagation() Method - In this the event will unable to to propagate to further divs.

//eg1.
/*GP.addEventListener("click",() => {
    console.log("Grand Parent");
},false);

P.addEventListener("click",(e) => {
    e.stopPropagation();   //As we use stopPropagation() method in this div, the event will unable to propagate to next div.
    console.log("Parent");  
},false);

C.addEventListener("click",() => {
    console.log("Child");
},false);*/

//eg2.
GP.addEventListener("click",() => {
    console.log("Grand Parent");
},false);

P.addEventListener("click",() => {
    console.log("Parent");
},false);

C.addEventListener("click",(e) => {
    e.stopPropagation();
    console.log("Child");
},false);



