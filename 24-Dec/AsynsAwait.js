/*async & await.
Basically the async and await are the syntactical sugar over the .then() and .catch() methods. Or these are-
more modern way to deal with promises.
*/

//'async' keyword befroe function is just to tell js-engine that this function might have async code in it.(*it does not mean that function will definitely have async code).
async function test(){
    console.log("mid");
    //As we write 'async' keyword,so this function will return a promise wrapped over the written value of the function. On basis of this there are 3-cases discussed below.
    /*3-cases based on return value of async function.
    case1 - not returning anything -> We will get a promise wrapped over undefined.
    case2 - returning something ->  We will get a promise wrapped over something.
    case3 - returning a promise p1 -> We will get that promise p1.*/
}
console.log("start");

const x = test();
console.log(x);    

console.log("end");

//'await' Keyword
function intro(name){
    return new Promise((res,rej) => {
        let condition = false;
        setTimeout(() => {
            if(condition){
                res(`Hii my name is ${name}`);
            }
            else{
                rej(`No name found`);
            }
        },50);
    });
}

async function promResolver(){
    /*console.log("before resolve");
    const res = await intro("Lulito");
    //const res = await 10;
    console.log("after resolve");
    console.log(res);*/

    //If the above condition is false and the promise is failing,then we have to use try and catch block.
    try{
        console.log("before resolve");
        const res = await intro("Sam");
        console.log("await resolve");
        console.log(res);
    }
    catch(data){
        console.log(data);
    }
}
promResolver();

for(let i=0;i<100000;i++){
    console.log("This is sync code");
}

/*intro("Ram").then((data) => { //In await...first await will execute,then sync code below it will execute.(Inside a function).
    console.log(data);          //While in .then()..first the sync code will execute,then the then() will execute a/c to given time.
});
console.log("Helllo");*/