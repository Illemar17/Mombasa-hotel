document
.getElementById("clientLoginForm")

.addEventListener("submit", async (e) => {

    e.preventDefault();

    const client = {

        email:
        document.getElementById("email").value,

        password:
        document.getElementById("password").value

    };

    try {

        const response =
        await fetch(
            "https://mombasa-hotel-backend.onrender.com/client-login",
            {

                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body:
                JSON.stringify(client)

            }
        );

        const data =
        await response.json();

        if(data.success){


            localStorage.setItem(
    "clientEmail",
    client.email
);


            alert(
                "Login Successful!"
            );

            window.location.href =
            "hotels.html";

        } else {

            alert(
                "Invalid Email or Password"
            );

        }

    } catch(error) {

        console.log(error);

    }

});