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