var socket = io(); //Her we are invoking the io function(present in server.js file) and it will return socket.

let username = "";

const Btn = document.getElementById("btn");
const Input = document.getElementById("username-input");
const Form = document.getElementById("form");
const Chat = document.querySelector('.chatroom');

const MsgInput = document.getElementById("msg-input");
const SendBtn = document.getElementById("btn-send");

const MsgContainer = document.querySelector(".messages");

Btn.addEventListener("click",(event) => {
    event.preventDefault();
    username = Input.value;
    console.log(username);
    if(username){
        Form.style.display = "none";
        Chat.style.display = "block";
    }
});

SendBtn.addEventListener((e) => { 
    e.preventDefault();
    let data = {
        id : socket.id,
        username : username,
        message : MsgInput.value,
    };
    socket.emit("secret message",data); //It means when we click in SendBtn the message will emit in all direction. //socket.emit triggers socket.on
    renderMessage(data,"SENT"); //We want that the message sent should also displayed on right side of chat.
});

function renderMessage(Data,messageType){
    const msgDiv = document.createElement("div");
    msgDiv.innerText = `${data.username}: ${data.message}`;
    if(messageType === "SENT"){
        msgDiv.setAttribute("class","msg-sent"); //setting the class of msgDiv (neweley created div) to msg-sent.
    }
    else if(messageType === "RECIEVED"){
        msgDiv.setAttribute("class","message");
    }
    MsgContainer.appendChild(msgDiv);
    MsgInput.value = "";
}

socket.on("io secret message", (data) => {
    if(data.id !== socket.id){
        renderMessage(data,"RECIEVED");
    }
});