document
.getElementById("clientSignupForm")

.addEventListener("submit", async (e) => {

    e.preventDefault();

    const client = {

        fullname:
        document.getElementById("fullname").value,

        email:
        document.getElementById("email").value,

        phone:
        document.getElementById("phone").value,

        password:
        document.getElementById("password").value

    };

    try {

        const response =
        await fetch(
            "https://mombasa-hotel-backend.onrender.com/client-signup",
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

    

        alert(
    "Client Registered Successfully!"
);

window.location.href =
"login-choice.html";


console.log(data);


    } catch(error) {

        console.log(error);

    }

});