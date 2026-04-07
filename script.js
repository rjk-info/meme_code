let meme = document.getElementById("meme");
let title = document.getElementById("title");
let getMemeBtn = document.getElementById("get-meme-btn");

let url = "https://meme-api.com/gimme/";
let subreddits = ["catmemes", "wholesomemes", "dogmemes", "me_irl"];

let getMeme = () => {

    // ✅ correct random
    let randomSubreddit =
        subreddits[Math.floor(Math.random() * subreddits.length)];

    // ✅ correct fetch
    fetch(url + randomSubreddit)
        .then((resp) => resp.json())
        .then((data) => {
            console.log(data);

            let memeImg = new Image();

            memeImg.onload = () => {
                meme.src = data.url;
                title.innerText = data.title;
            };

            memeImg.src = data.url;
        })
        .catch((err) => console.log(err));
};

// button click
getMemeBtn.addEventListener("click", getMeme);

// page load
window.addEventListener("load", getMeme);