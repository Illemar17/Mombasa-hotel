document
.getElementById("bookingForm")

.addEventListener("submit", async (e) => {

    e.preventDefault();

    const booking = {

        hotel_id:
        localStorage.getItem("hotelId"),

        customer_name:
        document.getElementById("customer_name").value,

        customer_email:
        document.getElementById("customer_email").value,

        customer_phone:
        document.getElementById("customer_phone").value,

        check_in:
        document.getElementById("check_in").value,

        check_out:
        document.getElementById("check_out").value

    };

    try {

        const response =
        await fetch(
            "https://mombasa-hotel-backend.onrender.com/book-hotel",
            {

                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body:
                JSON.stringify(booking)

            }
        );


        /*

        const data =
        await response.json();


        alert(
    "Booking Request Sent!"
);

window.location.href =
"my bookings.html";

*/


const data =
await response.json();

if(data.success){

    alert(
        "Booking Request Sent!"
    );

    window.location.href =
    "my bookings.html";

}else{

    alert(
        data.message
    );

}





console.log(data);


    } catch(error) {

        console.log(error);

    }

});