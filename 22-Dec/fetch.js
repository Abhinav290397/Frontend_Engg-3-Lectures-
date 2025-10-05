//Fetch().
//Fetch is a function,It takes API/url and it returns a promise, And this promise(if fulfilled) gives a response object.The response object can be converted to data promise by writting .json() .

//dummy links-
//https://pokeapi.co/api/v2/pokemon/ditto
//https://jsonplaceholder.typicode.com/posts

//console.log(fetch("http://127.0.0.1:5500/19-Dec/index.html"));

/*fetch("http://127.0.0.1:5500/19-Dec/index.html").then((data) =>{ //by using .then we can access the result of fetch.
    console.log(data);
});*/


/*fetch("https://dog.ceo/api/breeds/image/random").then((response) => {
  const dataPromise = response.json(); //.json is a method of response object which converts the response object to promise which returns data when resolved.(Dont confuse it with JSON.parse,both r different.)
  //console.log(dataPromise);
  return dataPromise;
}).then((data) =>{
    console.log(data);
}).catch((data) =>{
    console.log(data);
});*/


/*OR and AND-
OR - OR will always seek for a truthy value. (means it will execute even if 1 true found).
AND - AND will always seek for a falsy value.(means even if 1 false found,it will not execute).
*/

//IMPORTANT FUNCTIONS WRT PROMISES.
function createPromise(delay,condition,resolveData,error){
    return new Promise((Res,Rej) => {
        if(condition){
            setTimeout(() =>{
                Res(resolveData);
            },delay);
        }
        else{
            setTimeout(() =>{
                Rej(error);
            },delay);
        }
    });
}
const p1 = createPromise(3000,true,"p1 is resolved","p1 is rejected");
const p2 = createPromise(1000,false,"p2 is resolved","p2 is rejected"); //The promise having less dalay time will execute first.
const p3 = createPromise(5000,true,"p3 is resolved","p3 is rejected");

//1.promise.all() => It is AND of promises- It is looking for a rejected promise.This function takes an array of promises.

//case i).If all promises are fulfilled -> It will return an array of resolved data.
//case ii). If a single promise is failing -> Then it will fail all the promises.
//case iii). If all promises are failing -> We get an error -> AggregateError: All promises were rejected

Promise.all([p1,p2,p3]).then((data) =>{
    console.log(data);
}).catch((data) => {
    console.log(data);
});


//2.Promise.any() => This is OR of promises

//case i).If all promises are fulfilled -> We will get 1st promise as resolved.
//case ii). If any promise is failing -> It will look for next promise which is fulfilled ant return it.
//case iii). If all promises are failing -> We get an error -> AggregateError: All promises were rejected

/*Promise.any([p1,p2,p3]).then((data) => {
    console.log(data);
}).catch((data) => {
    console.log(data);
});*/


//3.Promise.race() => It will give the 1st promise(having minimun delay time) which is get setteled(means either fulfilled or failed).
/*Promise.race([p1,p2,p3]).then((data) =>{
    console.log(data);
}).catch((data) => {
    console.log(data);
});*/


//4.Promise.allSetteled() => It will give us the array of all setteled(either fulfilled or failed) promise after the largest delay time(a promise have).
/*Promise.allSettled([p1,p2,p3]).then((data) => {
    console.log(data);
}).catch((data) => {
    console.log(data);
});*/
