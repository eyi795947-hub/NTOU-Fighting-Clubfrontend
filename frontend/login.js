alert("login.js 已載入");
const form =
document.getElementById("login-form");

form.addEventListener(
  "submit",
  async function(event){

    event.preventDefault();

    const username =
    document.getElementById(
      "username"
    ).value;

    const password =
    document.getElementById(
      "password"
    ).value;

    try{

      const response =
      await fetch(
        "https://ntou-fighting-clubfrontend.onrender.com/api/login",
        {
          method:"POST",

          headers:{
            "Content-Type":
            "application/json"
          },

          body:JSON.stringify({
            username,
            password
          })
        }
      );

      const data =
      await response.json();

      alert(data.message);

    }
    catch(error){

      alert("登入失敗");

    }

  }
);