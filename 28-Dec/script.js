//Debouncing and Thortelling.

//DEBOUNCING
function searchFn(event){          //Normal case.
    console.log(event.target.value);
}

// Writting function for Debouncing.
let timerId;
const debounceFn = (normalFn,delay) => {
    //this function is accepting and returning a function.

    return function(...restParameters){
        //When 1st key is pressed timerId = undefined.
        //When 2nd key is pressed this time timerId remembers the previous timerId.
        if(timerId){
            clearTimeout(timerId);
        }
        timerId = setTimeout(() => {
            normalFn(...restParameters);
        },delay);
    };
};
const searchFn2 = debounceFn(searchFn,300); //The searchFn is acted as normalFn in above debounce function.



//THORTLLING
const NormalBtn = document.getElementById("btn-1");
const P1 = document.getElementById("normal-count");

let normalCount = 0;
function normalCountIncrease(){
    normalCount++;
    P1.innerText = normalCount;
}

NormalBtn.addEventListener("click", () => {
    normalCountIncrease();
});

// Writting function for Thortlling.
const thortleFn = (normalFnc ,cooldownTime) => {
    let shouldExecute = true;
    return function(...restParameters){
        if(shouldExecute){
            normalFnc(...restParameters);
            shouldExecute = false;
            setTimeout(() => {
                shouldExecute = true;
            },cooldownTime);
        }
    };
};

//const OptimisedBtn = document.getElementById("btn-2");
const P2 = document.getElementById("optimised-count");
let optimisedCount = 0;

function optimisedCountIncrease(){
    optimisedCount++;
    P2.innerText = optimisedCount;
}

const optimisedIncrease = thortleFn(optimisedCountIncrease,800);

NormalBtn.addEventListener("click",() => {
    optimisedIncrease();
});