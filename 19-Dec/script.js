//INHERITANCE.

//Functional Inheritance.

function BankAccount(name,branch,accountBalance){
    this.name = name;
    this.branch = branch;
    this.accountBalance = accountBalance;
}
BankAccount.prototype.addMoney = function(amount){
    this.accountBalance += amount;
}
BankAccount.prototype.withdraw = function(amount){
    this.accountBalance -= amount;
}

const user1 = new BankAccount("Abhinav","CanaraBank",1000);
console.log(user1);

//Let's create another account named as SavingsAccount.
function SavingsAccount(name,branch,accountBalance){
   /* this.name = name;
    this.branch = branch;
    this.accountBalance = accountBalance;*/
    BankAccount.call(this,name,branch,accountBalance); //we are calling BankAccount function using call method,it will add the properties to the new memory created.
    this.limit = 5000;
}

/*SavingsAccount.prototype.addMoney = function(amount){
    this.accountBalance += amount;
}
SavingsAccount.prototype.withdraw = function(amount){
    this.accountBalance -= amount;
}*/
SavingsAccount.prototype.__proto__ = BankAccount.prototype;

SavingsAccount.prototype.educationLoan = function(amount){
    console.log("You have been sanctioned this much amount of loan");
}

const user2 = new SavingsAccount("Loolito","HDFC",10000);
console.log(user2);

console.log(user2.accountBalance);
user2.addMoney(500);
console.log(user2.accountBalance);

//In the above scenario we have to repeat ourselves to write savingsAccount function.We have to overcome this problem.

//Now we have to invoke BankAccount function with context as new memory created for SavingsAccount.
