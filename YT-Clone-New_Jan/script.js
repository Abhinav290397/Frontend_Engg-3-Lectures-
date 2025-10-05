const API_KEY = `AIzaSyC-pqW05SfyGmMBqDedSUIXOTFovMlhT2I`;
const BASE_URL = `https://www.googleapis.com/youtube/v3`;

window.addEventListener("DOMContentLoaded", () => {
    fetchVideos("f-53 lightening", 20);
});

async function fetchVideos(searchQuery, maxResults) {
    const response = await fetch(
        `${BASE_URL}/search?key=${API_KEY}&q=${searchQuery}&maxResults=${maxResults}&part=snippet`
    );
    const data = await response.json();
    displayVideos(data.items);
}

function displayVideos(videos) {
    const container = document.getElementById("video-gallery");
    container.innerHTML = '';

    videos.forEach(video => {
        const videoId = video.id.videoId;
        const title = video.snippet.title;
        const thumbnail = video.snippet.thumbnails.high.url;

        const videoCard = document.createElement('div');
        videoCard.className = 'video-card';
        videoCard.innerHTML = `
            <a href="video.html?videoId=${videoId}">
                <img src="${thumbnail}" alt="${title}">
                <h3>${title}</h3>
            </a>
        `;
        container.appendChild(videoCard);
    });
}

const Input = document.getElementById("input");
const Btn = document.getElementById("btn");

let x = true;
const Btn1 = document.getElementById("theme");

Btn.addEventListener("click", () => {
    if(Input.value){
        fetchVideos(Input.value, 10);
    }
});

Btn1.addEventListener("click",() => {
    document.body.style.backgroundColor = x ? "white" : "black";
    x = false;
});

