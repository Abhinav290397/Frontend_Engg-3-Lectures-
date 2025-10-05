/*Rest Operator. "...anyVariableName" =>  '...' -> this is spread opreator in whole Js but if we used this inside function parameters-
-it will act as Rest operator. */

/*When we want to create a function but we are not sure that how many arguments will the user passed in our-
-function.In this scenario Rest operator comes to play.

The Rest operator will combine all the incoming arguments and return the array of that arguments.
 */
//eg1.
function sum1(...x){
    console.log(x);  //This will give the array of arguments
}
sum1(7,5,1,0,2,5,9,12,11,221,7745);

//eg2.
function sum2(a,...x){ //function sum2(a,...x,b) -> this is not possible.
    console.log(a,x);
}
sum2(110,50,1,310,2,5,19,12,11,);


//3.POLLYFILL OF  call-method.

/*call-method - 
1.It is used to explicitly change the value of 'this' keyword in function. 
2.It the method of function => function.call(object).
3.call method is present in Function.prototype .
*/

//deleting call-method from browser.
delete Function.prototype.call;

//creating our own call method.
Function.prototype.call = function call(Obj,...Args){ //We dont know how many arguments does user passes so we use rest operator and convert them into array first then passing to our tempFunc function.
    //console.log(this); //'this' keyword stores the function definition with which the call() function is invoked.

    Obj.tempFunc = this; //("this" refers to the function with which our call() method is called) Here we store the function-definition in our object to invoke it. "tempFunc" is just a variable. => Obj = { tempFunc : this(test)}
    const result = Obj.tempFunc(...Args); //Here we invoke that function (which we just stored),Here we r using spread operator to spread the incoming array into arguments, & store the result in 'result' variable.
    delete Obj.tempFunc;  //Now delete that function,no longer needed.
    return result;
}

let obj = {
    a:991,
    b:108,
}
function test(){
    console.log(this.a,this.b);
}
test.call(obj);


//4.POLLYFILL OF  apply-method(). (It is almost similar to call method).

//deleting apply-method from browser.
delete Function.prototype.apply;

//creating our own apply method.
Function.prototype.apply = function apply(objContext,argsArray){ //this argsArray must be an array.
    objContext.tempFn = this;  //tempFn is storing the definition of that function with which the apply method is called.
    const res = objContext.tempFn(...argsArray); //Here we indirectly invoking the test1 function. We spread the incoming array using spread operator.
    delete objContext.tempFn;
    return res;
};

let obj1 = {
    a : 60,
    b : 40,
}
function test1(x,y){
    return x + y + this.a + this.b;
}
console.log(test1(20,11));
console.log(test1.apply(obj1,[5,2]));

/*Difference b/w call() & apply() method.-
call() method will accepts a no. of arguments while apply() method will accepts the arguments array.
*/

//IMPORTANT EGS.

//Eg1.
/*let obj = {
    a : 10,
    b : 20,
}
function car(){
    console.log(a,b);
}
car(); //error will occur as a and b are not defined.*/


//Eg2.
/*let obj = {
    a : 10,
    b : 20,
}
let a = 10;
let b = 100;
function car(){
    console.log(a,b);
}
car();*/ //When we call this function -> Js engine tried to search a and b inside function but would-
       // -not find it,then it goes to its lexical parent which is global where it finds a & b and print it.


//Eg3.
/*let obj = {
    a : 10,
    b : 20,
}
let a = 10;
let b = 100;
function car(){
    console.log(this.a,this.b);  //Here the Js engine tried to search a & b in window,but wouldnot-
}                               //-find becoz let declared variables does not stored in window.Hence we get undefined.
car(); */ 


//Eg4.
/*let obj = {
    a : 10,
    b : 20,
}
var a = 10;
var b = 100;
function car(){
    console.log(a,b);//Here the Js engine tried to search a & b in window,and find it becoz var is stored in window.
}
car();*/
