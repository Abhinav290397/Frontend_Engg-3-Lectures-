//PROTOTYPES IN JS
//An Object in Js is {actual obj} + {hidden object attaches by Js engine} => let obj = {a:10} +{hidden object};

let obj = {a:10}; //Now to get hidden object for this just go to console and type obj. 

/*When we search a property in an object,then Js engine goes to search in-
1.Actual object
2.Hidden object(that has proto)
3.obj.__proto__ 

Obj =   { }     +    {__proto__ :{} }
    Actual Obj       Hidden Obj
*/

