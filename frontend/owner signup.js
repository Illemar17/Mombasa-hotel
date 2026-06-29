document.getElementById("signupForm")

.addEventListener("submit", function(e){

    e.preventDefault();

    const fullname =
        document.getElementById("fullname").value;

    const email =
        document.getElementById("email").value;

    const phone =
        document.getElementById("phone").value;

    const password =
        document.getElementById("password").value;

    fetch(
        "http://localhost:3000/owner-signup",
        {

            method: "POST",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify({

                fullname,
                email,
                phone,
                password

            })

        }
    )

    .then(response => response.json())

    .then(data => {

        alert(
            "Registration Successful!"
        );

        window.location.href =
"login-choice.html";

        console.log(data);

    })

    .catch(error => {

        console.log(error);

    });

});