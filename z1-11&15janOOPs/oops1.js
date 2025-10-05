//OOPs in Js.
/*let user1 = {
    name:"Abhinav",
    email:"abhinav@gmail.com",
    phone:7755555555,
}
let user2 = {
    name:"ram",
    email:"ram@gmail.com",
    phone:2215852255555,
}
let user3 = {
    name:"sam",
    email:"sam@gmail.com",
    phone:114224455,
}*/

class User{
    constructor(name,email,phone){
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.langauge = "Sanskrit";

        this.currDate = new Date();
    }
    getName(){
        return `The name is ${this.name}`;
    }
    showAll(){
        return `The name is ${this.name}, email is ${this.email}, phone is ${this.phone}`;
    }
    updateName(newName){
        this.name = newName;
    }


    //getters. - They are used to get the required values.They are functions but used as property.It is called whenever object is created. 
    get upperCaseName(){ //We have to write 'get' keyword .
        return this.name.toUpperCase();
    }

    get theDate(){
        return this.currDate.getDate() +"/"+ (this.currDate.getMonth()+1) +"/"+this.currDate.getFullYear();
    }

    //setters. - //We have to write 'set' keyword .
    set setTheName(namme){ //setter will take only 1 argument.
        this.name = namme.toUpperCase();
    }

}

let user1 = new User("Abhinav","abhinav@gmail.com",757575757);//user1 is the instance of user class.
let user2 = new User("Ram","R@gmail.com",959595774);
let user3 = new User("Sam","sam@gmail.com",12554785);

user1.updateName("Tesla"); //name in user1 object will updated to "Tesla".

console.log(user1);
console.log(user2);
console.log(user3);

//getters
console.log(user1.upperCaseName); //the getter is a function but it must used as property.(i.e not required () ).
console.log(user1.theDate);

//setters
user1.setTheName = "Darkstar";
console.log(user1);
//Why to prefer getters and setters instead of functions.
//1.They are simpler in syntax we can use them as property.
//2.They are faster than functions.
