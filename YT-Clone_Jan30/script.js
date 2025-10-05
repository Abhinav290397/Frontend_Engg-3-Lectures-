//    AIzaSyC1kiKWd82XkJX8QzJgxmy-j8fbi9OLRBc
//Refer to TY clone new

const apiKey = `AIzaSyC-pqW05SfyGmMBqDedSUIXOTFovMlhT2I`; //this is the key using which we made request to google server to get our result,otherwise server will not respond.
const base_URL = `https://www.googleapis.com/youtube/v3`;


//Display the videos.
const VideoContainer = document.getElementById("videos-Container");
   
function displayVideos(videosArr){
    //This function takes the array.(When we fetched the YT videos from server,it comes in form of array.)
    VideoContainer.innerHTML = '';
    videosArr.map((ele,i) => {
        VideoContainer.innerHTML += `
        <a href="/video.html?videoId=${ele.id.videoId}">
            <li>
                <img src="${ele.snippet.thumbnails.high.url}">
                <p>${ele.snippet.title}</p>
            </li>
        </a>
        `
    });
}

//To get the videos.
function getVideos(Query){
    fetch(`${base_URL}/search?key=${apiKey}&q=${Query}&type=video&maxResults=50&part=snippet`).then((res) => {
        return res.json();                 // type=video -> It means we want video.           
    }).then((data) => {                    //q=query -> It means the query we want to search.
        console.log(data);                 //maxResults=50 -> It means how many results/videos we want
        displayVideos(data.items);
    });                                    //part=snippet -> It gives the additional info. regarding video.
}
getVideos("f-22 raptor");

const Btn = document.getElementById("btn");
const Input = document.getElementById("input");

Btn.addEventListener("click",() => {
    getVideos(Input.value);
});


