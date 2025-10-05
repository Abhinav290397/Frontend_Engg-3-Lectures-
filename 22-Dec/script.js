//PROMISE CHAINING
function intro(name){
    return new Promise((resolve,reject) =>{
        const x = false;
        if(x){
            setTimeout(() =>{
                resolve(`Hii..My name is ${name}`);
            },1000);
        }
        else{
            reject(`Sorry,No Intro.`);
        }
    });
}

function study(institute){
    return new Promise((res,rej) =>{
        const x = true;
        if(x){
            setTimeout(() =>{
                res(`I m studying in ${institute}`);
            },500);
        }
        else{
            rej(`No institute to tell.`);
        }
    });
}

function placeOfBirth(city){
    return new Promise((resolve,reject) => {
        const x = true;
        if(x){
            setTimeout(() =>{
                resolve(`I was born in ${city}`);
            },300);
        }
        else{
            reject(`i m a time traveller`);
        }
    });
}

//We made a promise hell when we sequentially invoking the functions.(As we invoking the above 3 functions below).
/*intro("Abhinav").then((data) => {        //from line 44 to 58,This is called promise hell.
    console.log(data);
    study("IIMA").then((data) => {
        console.log(data);
        placeOfBirth("Bijnor").then((data) => {
            console.log(data);
        }).catch((data) => {
            console.log(data);
        })
    }).catch((data) => {
        console.log(data);
    });
}).catch((data) => {
    console.log(data);
});*/


//Invoking the functions separately.(It is basic..not needed).
/*intro("Abhinav").then((data) =>{
    console.log(data);
}).catch((data) =>{
    console.log(data);
});

study("IIMA").then((data) =>{
    console.log(data);
}).catch((data) =>{
    console.log(data);
});*/


//*Now to overcome the problem of Promise hell.

//If we attach .then() or .catch() to any piece of code in Js then it will become Promise in Js.

/*console.log(intro("Lulito").then((data) => {      //Now this will print the promise.
    console.log(data); 
}));

console.log( intro("DuetscheBank").then((data) => {
    console.log(data);
   // return "xyz";     //**If we return anything in promise,then the promiseResult of promise will be that return value.
   return study("Messacheussets Inst. of Tech.");
}));*/



//If we are invoking a resolved promise,then there are 3 possible cases-

//case1 - If we return nothing, we get fulfilled promise with undefined data.
/*console.log( intro("Ram").then((data) => {
    console.log(data);
}));
//case2 - If we returning some data , then we get promise wrapped over it.
console.log( intro("Sam").then((data) => {
    console.log(data);
    return "xyz";  
}));
//case3 - If we return a promise,then we get that promise.
console.log( intro("Tom").then((data) => {
    console.log(data);   
   return study("Messacheussets Inst. of Tech.");
}));*/


//**Examples of Promise fulfilling.**
//1.When all the promises are fulfilling.(Means x = true in intro,study and placeOfBirth(*meaning promise are fulfilling))
/*intro("Akshay").then((data) =>{
    console.log(data);
    return study("oxford");
}).then((data) => {
    console.log(data);
    return placeOfBirth("Boston");   //This thing is called promise chaining.
}).then((data) => {
    console.log(data);
});*/


//2.When intro is failing but other 2 promises are fulfilling.

intro("JeepMeridian").then((data) =>{
    console.log(data);
    return study("XLRI");  //As our intro promise is failing,due to which 'then()' function will not execute and the code written -
}).then((data) => {        //-in then() function will also not executed. To avoid this we have to use catch() function.
    console.log(data);
}).catch((data) => {
    console.log(data);
});

//Fetch - Refer to fetch.js file.
