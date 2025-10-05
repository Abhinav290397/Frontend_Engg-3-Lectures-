//Callback hell.

//Suppose we visit restraunt,this is the sequence of activities we have to perform
/*function greet(){
    console.log("Hello...Welcome to restraunt");
}
function getMenu(){
    console.log("Here is menu..pls order food...");
}
function askOrder(){
    console.log("What is your order");
}
function giveFood(){
    console.log("Here is your food");
}
function billing(){
    console.log("Here is your bill");
}
function bye(){
    console.log("Thanks..visit again");
}
greet();
getMenu();
askOrder();
giveFood();
billing();
bye();*/

//This is good but there is a problem in this..if the sequence of calling the methods disturbs,then our objective will not completed.
//To avoid this we have to do somethimg as below-
//eg1.
function greet(callback){
    console.log("Hello...Welcome to restraunt");
    callback(askOrder);
}
function getMenu(callback){
    console.log("Here is menu..pls order food...");
    callback(giveFood);
}
function askOrder(callback){
    console.log("What is your order");
    callback(billing);
}
function giveFood(callback){
    console.log("Here is your food");
    callback(bye);
}
function billing(){
    console.log("Here is your bill");
}
function bye(){
    console.log("Thanks..visit again");
}
greet(getMenu);

//The above code is called callback hell.
//callback-hell -> It is the callback function inside other callback function.

//eg2. Let suppose we have manage the student's data.

function getEmail(getAge){
    const obj = {
        email:"abhinav@gmail.com"
    };
    getAge(getGrade,obj);
}
function getAge(getGrade,obj){
    obj = {...obj,age:25};
    getGrade(getPercentage,obj);
}
function getGrade(getPercentage,obj){
    obj = {...obj,grade:"A++"};
    getPercentage(showData,obj);
}
function getPercentage(showData,obj){
    obj = {...obj,percentage:"90%"};
    showData(obj);
}
function showData(obj){
    console.log(obj);
}
getEmail(getAge);

//eg3.
function step1(callback){
    setTimeout(() => {
        console.log("step1");
        callback();
    },3000);
}
function step2(callback){
    setTimeout(() => {
        console.log("step2");
        callback();
    },1000);
}
function step3(callback){
    setTimeout(() => {
        console.log("step3");
        callback();
    },1500);
}
function step4(callback){
    setTimeout(() => {
        console.log("step4");
        callback();
    },2500);
}
step1(() => {                        
    step2(() => {                    
        step3(() => {
            step4(() => {
                console.log("Steps are done");
            });
        });
    });
});
 //This is the callback hell. -> The callback hell will decide the entire flow of Js execution.
 //Or we can change the entire flow of Js execution using callback hell.