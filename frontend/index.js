

const commands = {

    "236": {
        video: "videos/hadouken.mp4"
    },

    "623": {
        video: "videos/shoryuken.mp4"
    },

    "214": {
        video: "videos/tatsumaki.mp4"
    }

};



function searchCommand() {

    const input = document.getElementById("commandInput").value.trim();

    const video = document.getElementById("moveVideo");

    if (commands[input]) {

        video.pause();

        video.oncanplay = function() {
            video.play().catch(function(error) {
                console.log("播放失敗：", error);
            });
        };

        video.onerror = function() {
            console.log("影片讀取失敗，請檢查影片路徑或格式！");
            console.log("影片路徑：", video.currentSrc);
        };

        video.src = commands[input].video;

        video.load();

    } else {

        video.pause();
        video.removeAttribute("src");
        video.load();

    }

}


document.getElementById("moveVideo").onended = function() {
    this.pause();
};

const username =
sessionStorage.getItem(
    "username"
);

if(username){

    const welcome =
    document.createElement("p");

    welcome.textContent =
    `歡迎回來 ${username}`;

    welcome.style.fontWeight =
    "bold";

    welcome.style.textAlign =
    "center";

    document.body.prepend(
        welcome
    );

}

