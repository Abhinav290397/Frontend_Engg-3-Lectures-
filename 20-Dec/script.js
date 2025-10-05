//OOPS -2
//CLASSES

//Inheritance in classes.

/*class BankAccount{
    constructor(name,branch,accountBalance){
        this.name = name;
        this.branch = branch;
        this.accountBalance = accountBalance;
    }
    addMoney(amount){
        this.accountBalance += amount;
    }
    withdraw(amount){
        this.accountBalance -= amount;
    }
}
//In functional way of creating objects we have to explicitly go to functionName.prototype to save common functions.
//But in classes we can directly save functions in class and the class will automatically save that function in prototype.(As done above)

const user1 = new BankAccount("Ram","Axis",5000);     //Here we invoking the class..and with that the 'constructor' function will invoked and takes the parameter which we passed.
console.log(user1);*/

//Now create another function for savings account.
/*class SavingsAccount{
    constructor(name,branch,accountBalance){
        this.name = name;
        this.branch = branch;
        this.accountBalance = accountBalance;
        this.limit = 5000;
    }
    addMoney(amount){
        this.accountBalance += amount;
    }
    withdraw(amount){
        this.accountBalance -= amount;
    }
    educationLoan(amount){
        console.log("You are granted this mmuch amount.");
    }
}*/

//As we see there is alot of repeated code,we have to avoid this.
//To avoid this we have to make savingsAccount function that is inheriting from BankAccount function.

/*class savingsAccount extends BankAccount{   //using 'extends' keyword we inherit the BankAccount class.
    constructor(name,branch,accountBalance){
        super(name,branch,accountBalance); //'super' keyword will look up to the cinstructor function of BankAccount class.
    }
    educationLoan(amount){
        console.log("You are granted this mmuch amount.");
    }
}
const user2 = new savingsAccount("Sam","icici",2000);
console.log(user2);*/


//PRIVATE IDENTIFIER '#'.
class BankAccount{
    #accountBalance;
    constructor(name,branch,accountBalance){
        this.name = name;
        this.branch = branch;
        this.#accountBalance = accountBalance;
    }
    getBalance(amount){                //To access the private property outside the class,we can use function.
        return this.#accountBalance;
    }
    get balance(){   //This is inBuilt 'get' function given by Classes in Js. This function doesnot have parameters.This is the replacement of above getBalance() function.
        return this.#accountBalance;
    }
    changeBalance(amount){               //Using a function we can change the value of private property as well.
        this.#accountBalance = amount;
        return this.#accountBalance;

    }
    addMoney(amount){
        this.#accountBalance += amount;
    }
    withdraw(amount){
        this.#accountBalance -= amount;
    }
}
const user1 = new BankAccount("Tommy","sbi",7000);
//user1.#accountBalance = 2000; //We cant access accountBalance property outside the class becoz we declared it private using private-identifier '#'.
//console.log(user1);
//console.log(user1.accountBalance);

//To access the private property outside the class using above function.
console.log(user1.getBalance());

//We can change the value of private property also.
user1.changeBalance(9750);
console.log(user1);
console.log(user1.getBalance());



//ASYNC JS.

//explanation on setTimeOut() function.
//eg.0
/*console.log("start");
console.log("mid");
console.log("end");*/
//This is callled the synchronous execution of Js code.

//eg1.
/*console.log("start");
setTimeout(() =>{
    console.log("mid");
},1000);
console.log("end");*/
//This is called the asynchronous execution of Js code.

//eg2.
/*console.log("escuela");
setTimeout(() =>{
    console.log("el maestro");
},0);
console.log("Esta casa es demisiado caro");*/

//eg3.
/*console.log("una mesa para dos personas");
setTimeout(() =>{
    console.log("una ensalada con pescado,por favor");
},0);
for(let i=0;i<10000;i++){
    console.log("Buenous dias");
}*/

//eg4.
function intro(name){
    setTimeout(() =>{
        return `Hi my name is ${name}`;
    },1000);                     
}
const res = intro("Abhianv"); // When we trying to execute async code immediately it will give undefined(as here we do).
console.log(res);    //So undefined will print.

// When you call intro("Abhianv"), it schedules the function to execute after 1 second (1000 milliseconds), 
//but it doesn’t wait for it to finish. That’s why the console.log(res) line runs immediately, and res is undefined at that time.

//If you want to get the result of an asynchronous function, you need to use 1.) callback function, 2.)Promises, or 3.)async/await.


//Way for Executing async code using callback function.
//1.
function Intro(name, callbackFn){
    setTimeout(() =>{
        callbackFn(`Hii I m ${name}`);
    },1000);
}
Intro("Abhinav",(data) =>{
    console.log(data);
});

//2.
function whereDoIStudy(institute,callback){
    setTimeout(() =>{
        callback(`I study at ${institute}`);
    },500);
}
whereDoIStudy("Wharton",(data) =>{
    console.log(data);
});
//We want th execute our 1 function 1st but to large delayTime i.e 1000ms it will print later,But we can do one thing as done below-
Intro("Abhinav",(data) => {
    console.log(data);
    whereDoIStudy("Wharton",(data) => {
        console.log(data);
    });
});


//Callback Hell -

function Introduction(name, callbackFn){
    setTimeout(() =>{
        callbackFn(`Hii I m ${name}`);
    },4000);
}
function Study(institute,callback){
    setTimeout(() =>{
        callback(`I study at ${institute}`);
    },1800);
}
function Residence(city,callback){
    setTimeout(() =>{
        callback(`I m living in ${city}`);
    },1300);
}
function Job(work,callback){
    setTimeout(() =>{
        callback(`I m a ${work}`);
    },1100);
}

Introduction("Ram",(data) =>{ //The block is called as callback hell.
    console.log(data);

    Study("Hawards",(data) =>{
        console.log(data);

        Residence("Bijnor",(data) =>{
            console.log(data);

            Job("SDE",(data) =>{
                console.log(data);
            });
        });
    });
});
/*Due to callback-hell -:
1.Code is not readable.
2.Code is not maintainable.
3.Errors are not handeled properly.
4.Difficulty in finding errors.
5.This type of programming are not used these days.
*/
//To handle async code we use promises.
