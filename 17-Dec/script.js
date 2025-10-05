/*
Today's Topic-
1.bind polyfill.
2.reduce polyfill.
3.flatten polyfill.
*/

/*
5.POLYFILL OF bind() method.

bind() method-
1)bind is a method of function,hence it is present in Function.prototype.
2)'this' keyword will point towards the function with which it is called.
3)It returns a new function which is wrapper-over call method.(It means if we executing this ,it will do something different internally).
 */

delete Function.prototype.bind;

Function.prototype.bind = function bind(objectContext,...fixedArgs){ //fixedArgs takes that arguments which we passed in bind() method manually.
    const oldFn = this; //oldFn stores the definition of that function with which bind method is called.

    const newFn = function(...nonFixedArgs){ //rest operator -> converting args into array.
        return oldFn.call(objectContext,...fixedArgs,...nonFixedArgs); //here spread operator converting array back to args.
    };
    return newFn;
};
let obj = {
    a : 10,
    b : 25,
}
function f1(x,y){
    console.log(x+y+this.a + this.b);
}
f1();
let f2 = f1.bind(obj,5,3);
f2();


/*FLAT METHOD. => Array.flat()
1.It is the method to flatten the Array.
2.It takes an argument which reduces the Array depth by argument specified.
3.By-default it takes the argument value as 1.
*/