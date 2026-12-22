const seachInput=document.getElementById("seach-input");
const matchList=document.getElementById("match-list");
const noResults=document.getElementById("no-results");

let savedMatches=[];

try{
    savedMatches=JSON.parse(
        localStorage.getItem("ntouMatches")||"[]"
    )
    if(!Array.isArray(savedMatches)){
        savedMatches=[]
    }
}catch(error){

    savedMatches=[]
}
function addText(parent,tagName,text){
    const element=document.createElement(tagName);
    element.textContent=text;
    parent.appendChild(element);
    return element;
}
savedMatches.forEach(function(match){
    const card=document.createElement("div");
    card.className="match-card";

    addText(card,"h3",match.name);
    addText(card,"p","遊戲:"+match.game);
    addText(card,"p","時間:"+match.date+" "+match.time);
    addText(card,"p","地點:"+match.location)
    addText(
        card,
        "p",
        "人數:"+match.currentPlayers+" / "+match.maxPlayers
    )
    if(match.description){
        addText(card,"p","備註:"+match.description)
    }
    const detailButton=document.createElement("button")
    detailButton.textContent="查看詳細資訊";
    detailButton.addEventListener("click",function() {
        alert(
            "約戰名稱：" + match.name +
            "\n遊戲:" + match.game +
            "\n日期:" + match.date +
            "\n時間:" + match.time +
            "\n地點:" + match.location +
            "\n目前人數:" + match.currentPlayers +
            " / " + match.maxPlayers +
            "\n備註:" + (match.description || "無")

        )
    })
    card.appendChild(detailButton);
    matchList.appendChild(card);

});

const matchCard=document.querySelectorAll(".match-card");

seachInput.addEventListener("input",function(){
    const keyword=seachInput.value.toLowerCase().trim();

    let visibleconst=0;

    matchCard.forEach(function(card){
        const matchtext=card.textContent.toLocaleLowerCase();

        if(matchtext.includes(keyword)){
            card.style.display="";
            visibleconst++;
        }else{
            card.style.display="none";
        }

    });
    if(visibleconst==0){
        noResults.hidden=false;
    }else{
        noResults.hidden=true;
    }

});

}
