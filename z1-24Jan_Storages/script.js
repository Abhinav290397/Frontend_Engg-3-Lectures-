//Local stroage, Session Storage and Cookies.

//1.Local Storage.
/*
let email = "Abhinav.SDE@gmail.com";
localStorage.setItem("e-mail",email);   //This will permanentaly stores the data in local storage.

console.log(localStorage.getItem("e-mail"));

//let loggedInUser = localStorage.getItem("user");
let loggedInUser = JSON.parse(localStorage.getItem("user"));
console.log(loggedInUser);
if(loggedInUser){
    document.body.innerHTML += `<h1>User is logged in</h1> <h3>${loggedInUser.email} ${loggedInUser.name} ${loggedInUser.date}</h3>`
}
else{
    document.body.innerHTML += "<h1>User is NOT logged in</h1>"
}

document.getElementById("btn").addEventListener("click",() => {
    let email = document.getElementById("email").value;
    //localStorage.setItem("user",email);
    localStorage.setItem("user",JSON.stringify({email:email,name:"Abhinav",date:new Date()})) //storing an object.1st we have to stringify that.

    window.location.reload();//this will refresh the window.
});

document.getElementById("btn1").addEventListener("click",() => {
    localStorage.removeItem("user");
    window.location.reload(); //this will refresh the window.
});
*/

//*Whatever we store in our local storage is stored as a string.
//*To store array or Objects,we to stringify that first.


//2.Session Storage. It is exactly similar to Local storage but it is temporary in nature.
//It stores data for a particular session. It is highly used by Banking websites,financial apps etc.

// let loggedInUser = sessionStorage.getItem("user");
// if(loggedInUser){
//     document.body.innerHTML += `<h1>User is logged in</h1> <h3>${loggedInUser}</h3>`
// }
// else{
//     document.body.innerHTML += "<h1>User is NOT logged in</h1>"
// }

// document.getElementById("btn").addEventListener("click",() => {
//     let email = document.getElementById("email").value;
//     sessionStorage.setItem("user",email);
//     window.location.reload();
// });

// document.getElementById("btn1").addEventListener("click",() => {
//     sessionStorage.removeItem("user");
//     window.location.reload(); //this will refresh the window.
// });