const form =
document.getElementById("login-form");

form.addEventListener(
  "submit",
  async function (event) {

    event.preventDefault();

    const username =
      document.getElementById(
        "username"
      ).value.trim();

    const password =
      document.getElementById(
        "password"
      ).value;

    try {

      const response =
        await fetch(
          "https://ntou-fighting-clubfrontend.onrender.com/api/login",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
              username,
              password
            })
          }
        );

      const data =
        await response.json();

      if (!response.ok) {

        alert(
          data.message ||
          "登入失敗"
        );

        return;
      }

      // 儲存登入狀態
      sessionStorage.setItem(
        "userId",
        data.userId
      );

      sessionStorage.setItem(
        "username",
        username
      );

      alert("登入成功");

      // 登入後跳回首頁
      window.location.href =
        "index.html";

    }
    catch (error) {

      console.error(error);

      alert(
        "無法連接伺服器"
      );

    }

  }
);