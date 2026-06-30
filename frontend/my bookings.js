const clientEmail =

localStorage.getItem(
"clientEmail"
);

console.log(clientEmail);

if(!clientEmail){

    alert(
        "Please login first"
    );

    window.location.href =
    "client login.html";

}

Promise.all([

    fetch("https://mombasa-hotel-backend.onrender.com/bookings")
    .then(response => response.json()),

    fetch("https://mombasa-hotel-backend.onrender.com/hotels")
    .then(response => response.json())

])

.then(([bookings, hotels]) => {

    const myBookings = bookings.filter(

        booking =>

        booking.customer_email ===
        clientEmail

    );


    if(myBookings.length === 0){

    document.getElementById(
        "bookings"
    ).innerHTML =

    "<h2>No bookings found.</h2>";

    return;

}


    let output = "";

    myBookings.forEach(booking => {

        const hotel = hotels.find(

            h => h.id == booking.hotel_id

        );

        output += `

<div>

    <img
    src="https://mombasa-hotel-backend.onrender.com/uploads/${hotel.image}"
    width="250">

    <h2>
        ${hotel.name}
    </h2>

    <p>
        Check In:
        ${booking.check_in.split("T")[0]}
    </p>

    <p>
        Check Out:
        ${booking.check_out.split("T")[0]}
    </p>



    <p>

    Status:

    ${
        booking.status === "Accepted"

        ?

        "✅ Accepted"

        :

        booking.status === "Rejected"

        ?

        "❌ Rejected"

        :

        "⏳ Pending"
    }

</p>




${
    booking.status === "Pending"

    ?

    `<button onclick="cancelBooking(${booking.id})">
        Cancel Booking
    </button>`

    :

    booking.status === "Rejected"

    ?

    `<button onclick="cancelBooking(${booking.id})">
        Remove Booking
    </button>`

    :

    ""
}





    <hr>

</div>

`;

    });

    document.getElementById(
        "bookings"
    ).innerHTML = output;

});


async function cancelBooking(id){

    const confirmCancel = confirm(

        "Cancel this booking?"

    );

    if(!confirmCancel){

        return;

    }

    try{

        const response =
        await fetch(

            "https://mombasa-hotel-backend.onrender.com/delete-booking/" + id,

            {
                method: "DELETE"
            }

        );

        const data =
        await response.json();

        alert(
            "Booking Cancelled!"
        );

        location.reload();

    }catch(error){

        console.log(error);

    }

}