//Replicating the behaviour of a google search bar, ie when we write something in search-bar API will call and-
//- and we have some results.

let Input = document.getElementById("air");

Input.addEventListener("input", (event) => {
    // console.log(event.target.value);

    // debouncing(() => {
    //     console.log(event.target.value);
    // },1000);

    throttle(() => {
        console.log(event.target.value);
    },1000);
});



//Debouncing-
/*1.Debouncing ensures that a fn. not called again until a certain amount of time has passed without it being called.
  2.Basically is debounces the rapid firing of events into one single event after a delay.
  3.Eg.-Search bar suggestion, Window resizing. */
let timeout;
function debouncing(callbackFunc, delay){                  //debouncing is not a in-built fn.
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        callbackFunc();
    },delay);
}


//Throttling-
/*1.Throttling limits the execution of a fn. once every specified time interval.
  2.It is very useful for controlling the rate of function execution.
  3.Eg.Scroll event, firing a gun in a game.
 */
let flag = false;
function throttle(callbackFunc, delay){
    if(flag){
        return;
    }
    else{
        flag = true;
        setTimeout(() => {
            callbackFunc();
            flag = false;
        },delay);
    }
}