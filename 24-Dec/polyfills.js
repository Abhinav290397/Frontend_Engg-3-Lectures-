/*
Today's Topic-
1.Reduce Polyfill.
2.Flatten - i)with depth ii)without depth
3.Async await.
*/

//REDUCE POLYFILL.
//Reduce Method - It is the method of array to convert an list of element into single element.
let arr = [1,2,3,4,5,7];
//case1 - When we dont pass any initial value.
/*let Sum = arr.reduce((acc,ele) => {  //acc = accumulator.
    return (acc + ele);
});
console.log(Sum);*/

//case2 - When we pass initial value.
/*let Sum = arr.reduce((acc,ele) => {
    return acc + ele;
},0);
console.log(Sum);*/

//Reduce Polyfill-
delete Array.prototype.reduce;

Array.prototype.reduce = function(callBackFn,initialValue){ //initialValue can be given by user or cannot be given by user(in that case it will be undefined).
    let accumulator = initialValue;
    for(let i=0;i<this.length;i++){ //this.length is the length of that array with which reduce method is called.
        if(accumulator === undefined){
            accumulator = this[i];
        }
        else{
            accumulator = callBackFn(accumulator,this[i],i); //the logic of callbackfn will determine by user.
        }
    }
    return accumulator;
}
let sum = arr.reduce((acc,currEle) => {
    return acc + currEle;
});
console.log(sum);



//FLATTEN POLYFILL.

//flat() function. => This will convert the nested array into normal array. flat(2)..here 2 means flatten the array of depth 2.If no degree passed in it,it will automatically takes it to 1.
let arr1 = [1,2,3,[4,5,6],[7,8,[9,10]]];   //nested array.
let ans = arr1.flat(2);
console.log(ans);

//Polyfill of flat function.
//calling flat function on each & every element.
function flatten(arr){
    const res = [];     //this will be the final flattened array.
    arr.forEach((element) => {
        if(Array.isArray(element)){
            const x = flatten(element);
            res.push(...x);
        }
        else{
            res.push(element);
        }
    });
    return res;
}
const tree = flatten(arr1);
console.log(tree);

