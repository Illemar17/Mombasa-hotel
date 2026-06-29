document
.getElementById("loginForm")

.addEventListener("submit", (e) => {

    e.preventDefault();

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    fetch(
        "http://localhost:3000/owner-login",
        {

            method: "POST",

            headers: {
                "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        }
    )

    .then(response => response.json())

    .then(data => {

        

        if(data.success){

    localStorage.setItem(

        "ownerEmail",

        email

    );

    alert("Login Successful!");

    window.location.href =
        "owner dashboard.html";




        }else{

            alert("Invalid Email or Password");

        }

    });

});
