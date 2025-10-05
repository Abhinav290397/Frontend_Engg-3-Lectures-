//Storages - Local Session and Cookies-(for practice).

let email = "AnjaliMAthur@gmail.com";
localStorage.setItem("emailId", email );

const x = localStorage.getItem("emailId");
console.log(x);

localStorage.setItem("emailId", "NAssau County");
const y = localStorage.getItem("emailId");
console.log(y);

localStorage.removeItem("emailId");