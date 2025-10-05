const apiKey = `AIzaSyC-pqW05SfyGmMBqDedSUIXOTFovMlhT2I`;
const base_URL = `https://www.googleapis.com/youtube/v3`;


//console.log(window.location.href); //this give the entire location of file.
//Basically here we learn how to access values from url.
console.log(window.location.search);
let params = new URLSearchParams(window.location.search);


window.addEventListener("load", () => {
    const search = window.location.search;
    const params = new URLSearchParams(search);
    const videoId = params.get("videoId");

    //To play the video
    if(YT){                                       //this YT is coming from cdn link in video.html
        new YT.Player("currVideo-Container",{
        height:"500",
        width:"1000",
        videoId:videoId
    });
    }

    function getChannelDetails(channelID){
        fetch(`${base_URL}/channels?key=${apiKey}&part=snippet&id=${channelID}`).then((res) => {
            return res.json();
        }).then((data) => {
        console.log("channel ki detail h...",data);
        });
    }

    function getVideoStats() {
        fetch(`${base_URL}/videos?key=${apiKey}&part=statistics&id=${videoId}`)
            .then((res) => res.json())
            .then((data) => {
                console.log("stats hai...", data);
            })
    }   

    function getVideoDetails(){
        fetch(`${base_URL}/videos?key=${apiKey}&part=snippet&id=${videoId}`).then((res) => {
            return res.json();
        }).then((data) => {
            console.log(data);
            console.log("channelId h ye..",data.items[0].snippet.channelId);
            getChannelDetails(data.items[0].snippet.channelId);
        });
    };

    function getComments(){
        fetch(`${base_URL}/commentThreads?key=${apiKey}&part=snippet&videoId=${videoId}&maxResults=25`).then((res) => {
            return res.json();
        }).then((data) => {
            console.log("comments hai...",data);
        });
    }
    getVideoStats();
    getVideoDetails();
    getComments();
}) 