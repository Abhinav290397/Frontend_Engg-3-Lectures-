const express = require("express");

const Http = require("http"); //http is already present in node Js.

const socketIO = require("socket.io"); //socket.io is an object.
//console.log(socketIO);
const serverClass = socketIO.Server;//socketIO.Server -> This Server is a class present in scoket.io and it makes our express server to socket.io compatible from pure express server.(But 1st we have to convert our express server to http server. And then this class will make http server to socket.io compatible server).

const expressServer = express(); //My server is now a pure express server.

//Now modifying our express server to http server.
const httpServer = Http.createServer(expressServer);

//Now it is taking http Server and converting it into socket.io compatible server.
const io = new serverClass(httpServer); //(io = socket.io Compatible Server); io => It is event driven modified version of server.

//.on is same as that of .addEventListener
io.on("connection", (socket) =>{           //connection is an event just like "click".
    //The io is unique and it is associated with my server.
    //Whenever someone hits connection event it serves a unique socket.
    //The io will triggered whenever we called it in our frontend.
    socket.on("secret message" , (data) =>{
        io.emit("io secret message", data);
    });
});

expressServer.use(express.static('26-Dec_chatApp')); //serving static files in express-google it to get this method. //26-Dec folder containing static files.
/*1.server.use -> It is a middle-ware.
2.express.static() -> It is a inbuilt function that serves the public folder (which contains static UI files).

*/
//server.get() method -> It takes 2 things - 1.sub-route, 2.The function which should handel this request.
/*server.get("/", function handleGetRequest(request,response){ //Here "/" means empty route.
    response.send("Welcome to my server.Good to see u here.");
}); 
server.get("/accio",function handleAccioREquest(request,response){
    response.send("AccioJob is funded by Y-combinator");
}); */ 

httpServer.listen(9999);

//Any changes made to server will not shown us directly.We have kill the the server useing ctrl+c, and restart it (node server.js -in this case).

