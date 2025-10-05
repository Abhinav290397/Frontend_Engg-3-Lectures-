//OOPS IN JS

//OOPS-1

/*const customer1 = {
    name : "Abhinav",
    accountBalance : 157,
    bank : "Canara Bank",
    addMoney(amount){
        this.accountBalance += amount;
    },
};

console.log(customer1.accountBalance);
customer1.addMoney(500);
console.log((customer1.accountBalance));

const customer2 = {
    name : "Ram",
    accountBalance : 85000,
    bank : "HDFC",
    addMoney(amount){
        this.accountBalance += amount;
    },
};
console.log(customer2.accountBalance);*/
/*The above is the easiest but the worst way to do the task of opening an account in Bank,becoz we do the same-
task repeatedly for each customer. Instead of this we can use the function.
*/


//CREATION OF OBJECT.
//1.1st way.
/* When we create an object using obz = new Object() or obz1 = {}, the obj.__proto__ will be Object.prototype.
 */
/*const obz = new Object();
console.log(obz);

const obz1 = {};
console.log(obz1);*/

//2. 2nd way.
/*When we create an object using Object.create(xyz) , the obj.__proto__ will be xyz.  */

/*function createCustomer(name, branch, accountBalance){
    //const customer = {}; //creating an empty object.
    const customer = Object.create({
        addMoney : function(amount){
            customer.accountBalance += amount;
        },
    });
    customer.name = name; //It means create name property in customer object with name as passed in args. by user.
    customer.branch = branch;
    customer.accountBalance = accountBalance;
    return customer;
}
//Now we can add whatever no. of users to the bank.
const customer1 = createCustomer("Mickey","HDFC",5000);
const customer2 = createCustomer("Muskan","AxisBank",25000);
const customer3 = createCustomer("Anjali","IndianBank",9000);
const customer4 = createCustomer("Sunil","IndianBank",500);

console.log(customer4.accountBalance);
console.log(customer3.accountBalance);

customer4.addMoney(1500);

console.log(customer4.accountBalance);
console.log(customer3.accountBalance);*/



//Most appropriate way to create an object.

function createCustomer(name,branch,accountBalance){ //This function is called as the constructor function.
    this.name = name;
    this.branch = branch;
    this.accountBalance = accountBalance;
}
createCustomer.prototype.addMoney = function(amount){
    this.accountBalance += amount;
};

const user1 = new createCustomer("Trump","DuetscheBank",5000);
const user2 = new createCustomer("Modiji","SBI",7000);
const user3 = new createCustomer("Macron","LehmenBros",4000);

console.log(user1.accountBalance);
user1.addMoney(500);
console.log(user1.accountBalance);
/*
A function is basically a combination of function(which we see) and an empty object.
 function createCustomer() -> function +{ prototype}--> (This prototype points towards another object) {constructor}-->(This constructor further will have the createCustomer function and chain goes like.).
                                                                                                
const user1 = new createCustomer("Abhinav" , "Canara" , 157);    //It means creating instance of createCustomer function.                                 
                                                                                                  
When we write 'new' keyword,it creates new memory (object) -> as below
{
name:"Abhinav" , 
branch:"Canara" , 
accountBalance:157  
__proto__ ->.This __proto__ point towards above object having constructor.
}

"this" keyword of this type of function points towards the new memory created.
And we dont need to worry about return anything from that type of functions.
 */




