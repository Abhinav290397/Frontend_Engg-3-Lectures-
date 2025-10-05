//Asynsc and Await. -await makes the Js engine to wait for the promise either resolve or reject.
//                   While async keyword tells the function that it might have async code.


/*console.log("code started");
const prom = () => {
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("The Promise is resolved.")
        },3000);
    });
}

async function fun(){
    console.log("Cassinie");
    const x = await prom();  //In this we use await,Here the Js engine wait until the promise get resolved.
    console.log(x);          //If we dont use await then Js engine will move forward without waiting for promise to get resolved and we will get pending promise.
    console.log("Persiverence");
    console.log("Charandrayan-3");
}
fun();*/

//fetch() function using async-await-

/*fetch("https://dummyjson.com/products").then((response) => {  //fetch using promise chaining,
    return response.json();
}).then((data) => {
    console.log(data);
}).catch((error) => {
    console.log(error);
});*/

/*async function getData(){   //fetch() using async-await.
    const response = await fetch("https://dummyjson.com/products"); //fetch returns the promise,so we wait for it using await.
    const data = await response.json(); //.json() function also returns promise so we also wait for that using await.
    console.log(data);
}
getData();*/



//Promise chaining v/s Async-await-
//1.Async-await provide us the linear code,while there is nesting in promise chaining.
//2.In Async-await we handle rejection of promise using try-catch block while in promise chaining we handle this using then-catch block



//try-catch block in Async-await. -> If the promise is rejected the error will come,we handle that error using try-catch block.
/*const prom = () => {
    return new Promise((res,rej) => {
        setTimeout(() => {
            rej("Your promise is failed");
        },3000);
    });
}

async function info(){
    try{
    console.log("We are inside info func.");
    const a = await prom();
    console.log(a);
    console.log("Cadillac");
    }
    catch(error){
        console.log(error);
        console.log("Escallade");
    }
    finally{ //The code in finally block will always run regardless.(either promise resolve or reject).
        console.log("The code in finally block will always run regardless.");
    }
}
info();*/


//Now discuss the advantages of async-await chaining over promise chaining.
//Eg-1
function step1(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            console.log("Step-1...");
            let data = {step1: "Boil water..."};
            res(data);
        },2000);
    });
}
function step2(data){
    return new Promise((res,rej) => {
        setTimeout(() => {
            console.log("Step-2...");
            data = {...data,step2:"Put Maggie in that..."};
            rej(data);
        },2800);
    });
}
function step3(data){
    return new Promise((res,rej) => {
        setTimeout(() => {
            console.log("Step-3...");
            data = {...data,step3:"Cook the maggie"};
            res(data);
        },1500);
    });
}

//via Promise chaining.
/*step1().then((data1) => {
   // console.log(data1);
    return step2(data1);
}).then((data2) => {
   // console.log(data2);
    return step3(data2);
}).then((data3) => {
    console.log(data3);
}).catch((error) => {
    console.log(error);
})*/

//via async await.
/*async function func(){
    try{
    let data1 = await step1();
    let data2 = await step2(data1);
    let data3 = await step3(data2);
    console.log(data3);
    }
    catch(error){
        console.log(error);
    }
}
func();*/

//Eg-2
function greet(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("Hii..Welcome in restraunt");
        },3000);
    });
}
function giveMenu(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("Here is menu,pls order the food..");
        },500);
    })
}
function askOrder(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("What is your order");
        },1200);
    });
}
function giveFood(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("Here is your food..")
        },2800);
    });
}
function billing(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("Here is your bill..");
        },800);
    });
}
function bye(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("bye,visit again....");
        },1500);
    });
}
/*greet().then((data) => {  //Promise chaining.
    console.log(data);
    return giveMenu();
}).then((data) => {
    console.log(data);
    return askOrder();
}).then((data) => {
    console.log(data);
    return giveFood();
}).then((data) => {
    console.log(data);
    return billing();
}).then((data) => {
    console.log(data);
    return bye();
}).then((data) => {
    console.log(data);
});*/


async function fun(){
    try{
        let d1 = await greet();
    console.log(d1);

    let d2 = await giveMenu();
    console.log(d2);

    let d3 = await askOrder();
    console.log(d3);

    let d4 = await giveFood();
    console.log(d4);

    let d5 = await billing();
    console.log(d5);

    let d6 = await bye();
    console.log(d6);
    }
    catch(error){
        console.log(error);
    }
}
fun();


//Arrow Function using async keyword.
const myFunc = async() => {

}
