const form =
document.getElementById(
    "register-form"
);

const message =
document.getElementById(
    "message"
);

const API_URL =
"https://ntou-fighting-clubfrontend.onrender.com";

form.addEventListener(
    "submit",
    async function(event){

        event.preventDefault();

        const username =
        document.getElementById(
            "username"
        ).value.trim();

        const password =
        document.getElementById(
            "password"
        ).value;

        const confirmPassword =
        document.getElementById(
            "confirm-password"
        ).value;

        if(password !== confirmPassword){

            message.textContent =
            "兩次密碼不一致";

            return;
        }

        try{

            const response =
            await fetch(
                `${API_URL}/api/register`,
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

            message.textContent =
            data.message;

            if(response.ok){

                setTimeout(() => {

                    window.location.href =
                    "login.html";

                },1000);

            }

        }catch(error){

            console.error(error);

            message.textContent =
            "無法連線到伺服器";

        }

    }
);