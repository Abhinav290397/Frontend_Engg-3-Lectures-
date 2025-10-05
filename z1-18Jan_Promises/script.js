//Promises - Refer Dec. lecture as well.
//Promises are the eventual completion of a task.

//2-ways of creating Promises.

//1.Creating the Promise directly.
/*const Pr = new Promise((resolve,reject) => {
    setTimeout(() => {
        resolve("The promise is resolved");
    },2000);
});

//console.log(Pr); //This will print the promise as pending becoz promise will resolve after 2s as we given above.

//setTimeout(()=> {
//   console.log(Pr); //This will print the promise as resolve because it runs after 2.5s while promise will resolve just in 2s.
//},2500);

Pr.then((data) => { //this will give the whatever data in resolve.
    console.log(data);
}).catch((error) => { //If the promise will not resolve,then 'catch' will give error
    console.log(error);
});*/


//2.Creating the Promise using function.
/*function Prom(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            console.log("This is 2nd Promise");
        },3000);
    });
}

Prom().then((data) => {
    console.log(data);
}).catch((error) => {
    console.log(error);
});*/


//PROMISE CHAINING.
//Now creating multiple Promises.
//eg1.
function prom1(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("Your promise1 is resolved,good");
        },3000);
    });
}
function prom2(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("Your promise2 is resolved,good");
        },1800);
    });
}
function prom3(){
    return new Promise((res,rej) => {
        setTimeout(() => {
            res("Your promise3 is resolved,good");
        },900);
    });
}

/*prom1().then((data) => {  
    console.log(data);
    prom2().then((data) => {
        console.log(data);
        prom3().then((data) => {
            console.log(data);
        });
    });
});*/
//We are calling the above promise in the sequence we want,but again this is the callback hell.To avoid this we have to use the concept of Promise chaining.

//promise chaining.
prom1().then((data1) => {
    console.log(data1);
    return prom2();
}).then((data2) => {
    console.log(data2);
    return prom3();
}).then((data3) => {
    console.log(data3);
}).catch((error) => {    //At last we have to add catch block to catch the rejected promise.Suppose if 2nd promise is rejected,then it goes to catch block- 
    console.log(error);  //-and the execution of code will stops,no matter how many promises are remaining after that.
});


//eg2.
//converting callback hell into promise chaining.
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
            res("Here is menu,ols order the food..");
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
greet().then((data) => {  //Promise chaining.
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
});