//PROMISES
/*
A promise is a representation of upcoming completion or failure of an async event(a task)-
-that will happen in future and its resulting value.

Promise has 2 things-
1.state-
2.Resulting value.

Promise-
1.pending => undefined
2.fulfilled => desired result.
3.failed => error result.*/

//Promise Class - Any instance of Promise class will give us access to the promise. The promise class will takes the callback function.
//const p1 = new Promise() -> We must write our callback fun directly in Promise arguments.

/*const p1 = new Promise((resolve,reject) => {            //Here resolve,reject are just variableNames.                           
    console.log("Hello from milky-way galaxy");           //sync code
    const x = true;
    if(x){
        resolve("This promise has been resolved"); 
        //setTimeout(() =>{
        //    resolve("This promise has been resolved"); 
        //},300);
    }
    else{
        reject("This promise has been rejected"); 
    }
    console.log("Una mesa para dos personas y una ensalda con pescado"); //sync code
});  //Everything in promise is sync in nature and only the resolve and reject are async in nature(just like setTimeOut() function),hence ececute only after the execution of sync code.
//console.log(p1);

//if condition is false(x = false in above case), this error will come.
//Promises.js:25 Uncaught (in promise) This promise has been rejected


//1-'.then()' function. => 
//This function is associated with resolve. We can acces the value of resolve using 'then()' function.
//'then()' will execute only when promise will fulfilled.

p1.then((data) =>{         //here data = value inside resolve i.e "This promise has been resolved".
    console.log(data);
});

for(let i=0;i<1000;i++){
    console.log("some sync code");
}*/


//Eg2.  //execution flow -> promise starts running-> Hello printed,vegeta printed and promise resolved(yet not captued by .then() block ), then freeza printed -> Namik goes task/event queue -> p2.then captures resolved promise(goes to micro-task queue) -> for loop printed -> p2.then() printed -> Namik printed
/*const p2 = new Promise(function Prom(res,rej){
    console.log("Hello");
    const x = true;
    if(x){
        console.log("Vegeta");
        res("This promise has been resolved");
    }
    else{
        rej("This promise has been rejected");
    }
    console.log("Freeza");
});

setTimeout(function sto(){   //async code (runs only after the running of sync code) (goes to event queue -low priority).
    console.log("Namik");
},500);

p2.then(function fun(data){  // async code (runs only after the running of sync code) (goes to micro-task queue -high priority).
    console.log(data);
});

for(let i=0;i<5;i++){  //runs immedieately
    console.log(i);
}*/


//Eg3.
/*const p = new Promise(function Func(resolve,reject){
    console.log("Before Promise");
    const x = true;
    if(x){
        setTimeout(function air(){
            console.log("inside condition");
            resolve("Your promise is now resolved.")
        },3000);
    }
    else{
        reject("Your promise is rejected.")
    }
    console.log("Promise Ended");
});

setTimeout(function timer(){
    console.log("Inside setTime function2");
},3000);

p.then(function fan(data){
    console.log(data);
});

for(let i=0;i<3;i++){
    console.log(i);
}*/


//2- '.catch()' function.
//When the promise is not fulfilled,.catch() function will access the value of reject and the error(which came above) will not come. 
/*const p3 = new Promise(function Prom(res,rej){
    const x = false;
    if(x){
        res("This promise has been resolved");
    }
    else{
        rej("This promise has been rejected");
    }
});*/

/*p3.catch((data) =>{      //This will only run when promise fails,i.e false condition.
    console.log(data);
});*/

//Or we can write.
/*p3.then((data) =>{
    console.log(data);
}).catch((data) =>{
    console.log(data);
});*/


/*

The microtask queue and the event queue (also known as the task queue) are not the same. They are both part of JavaScript’s event loop, but they have different priorities.
Microtask Queue: This queue is where promises (and some other operations like MutationObserver callbacks) are handled. The microtask queue has a higher priority than the event queue. 
This means that after each task, the JavaScript engine checks the microtask queue and executes all the tasks in the queue before moving on to the next task in the event queue.
 The callbacks registered with then() on a Promise are added to the microtask queue.

Event (Task) Queue: This queue handles most asynchronous APIs, like setTimeout, setInterval, and event handlers like click events. The callbacks from these APIs are added to the event queue.
So, after each task in the event queue, the engine checks the microtask queue and processes all the tasks there before moving on to the next task in the event queue. 
If a microtask adds more microtasks, the engine keeps processing them until the microtask queue is empty. Only then does it move on to the next task in the event queue. 
This is why a Promise (microtask) resolves before a setTimeout (task) callback runs.
 */