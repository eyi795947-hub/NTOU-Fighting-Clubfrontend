
const matchForm = document.getElementById("match-form");
const formMessage = document.getElementById("form-message");


matchForm.addEventListener("submit", function (event) {

    
    event.preventDefault();

    
    const name = document.getElementById("match-name").value.trim();
    const game = document.getElementById("game").value;
    const date = document.getElementById("match-date").value;
    const time = document.getElementById("match-time").value;
    const location = document.getElementById("location").value;
    const maxPlayers = Number(
        document.getElementById("max-players").value
    );
    const description = document.getElementById("description").value.trim();

    
    if (!name || !game || !date || !time || !location) {
        formMessage.textContent = "請填寫所有必填欄位。";
        return;
    }

    if (maxPlayers < 2 || maxPlayers > 50 || !Number.isInteger(maxPlayers)) {
        formMessage.textContent = "人數上限必須是 2 到 50 的整數。";
        return;
    }

    
    const matchDateTime = new Date(date + "T" + time);

    if (Number.isNaN(matchDateTime.getTime()) ||
        matchDateTime <= new Date()) {
        formMessage.textContent = "請選擇未來的日期與時間。";
        return;
    }

    
    const newMatch = {
        id: Date.now().toString(),
        name: name,
        game: game,
        date: date,
        time: time,
        location: location,
        maxPlayers: maxPlayers,
        currentPlayers: 1,
        description: description
    };

    try {
        
        const savedMatches = JSON.parse(
            localStorage.getItem("ntouMatches") || "[]"
        );

        
        savedMatches.push(newMatch);

        
        localStorage.setItem(
            "ntouMatches",
            JSON.stringify(savedMatches)
        );

        formMessage.textContent = "建立成功！即將前往約戰列表。";

        
        setTimeout(function () {
            window.location.href = "matches.html";
        }, 1000);

    } catch (error) {
        formMessage.textContent =
            "儲存失敗，請檢查瀏覽器的儲存空間設定。";
    }

});
