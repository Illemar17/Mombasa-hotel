const ownerEmail =

localStorage.getItem(
    "ownerEmail"
);


/*
fetch("https://mombasa-hotel-backend.onrender.com/bookings")

.then(response => response.json())

.then(data => {

    let output = "";

    data.forEach(booking => {

        output += `

            <div>

                <h3>
                    Booking #${booking.id}
                </h3>

                <p>
                    Hotel ID:
                    ${booking.hotel_id}
                </p>

                <p>
                    Customer:
                    ${booking.customer_name}
                </p>

                <p>
                    Email:
                    ${booking.customer_email}
                </p>

                <p>
                    Phone:
                    ${booking.customer_phone}
                </p>

                <p>
                    Check In:
                    ${booking.check_in}
                </p>

                <p>
                    Check Out:
                    ${booking.check_out}
                </p>

                <p>
                    Status:
                    ${booking.status}
                </p>


                <button onclick="acceptBooking(${booking.id})">

    Accept

</button>

<button onclick="rejectBooking(${booking.id})">

    Reject

</button>



                <hr>

            </div>

        `;

    });

    document.getElementById(
        "bookings"
    ).innerHTML = output;

});
*/


Promise.all([

    fetch("https://mombasa-hotel-backend.onrender.com/bookings")
    .then(response => response.json()),

    fetch("https://mombasa-hotel-backend.onrender.com/hotels")
    .then(response => response.json())

])

.then(([bookings, hotels]) => {

    const myHotels = hotels.filter(

        hotel =>

        hotel.owneremail ===
        ownerEmail

    );

    const hotelIds = myHotels.map(

        hotel => hotel.id

    );

    const myBookings = bookings.filter(

        booking =>

        hotelIds.includes(
            booking.hotel_id
        )

    );




    let output = "";

myBookings.forEach(booking => {

    const hotel = hotels.find(

        h => h.id == booking.hotel_id

    );

    output += `

<div class="hotel-card">

    <img
    src="https://mombasa-hotel-backend.onrender.com/uploads/${hotel.image}"
    width="250">

    <h2>
        ${hotel.name}
    </h2>

    <h3>
        Booking #${booking.id}
    </h3>

    <p>
        Customer:
        ${booking.customer_name}
    </p>

    <p>
        Email:
        ${booking.customer_email}
    </p>

    <p>
        Phone:
        ${booking.customer_phone}
    </p>


    <p>
    Check In:
    ${new Date(booking.check_in)
        .toLocaleDateString(
            "en-GB",
            {
                day:"numeric",
                month:"short",
                year:"numeric"
            }
        )}
</p>

<p>
    Check Out:
    ${new Date(booking.check_out)
        .toLocaleDateString(
            "en-GB",
            {
                day:"numeric",
                month:"short",
                year:"numeric"
            }
        )}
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

    `

<button onclick="acceptBooking(${booking.id})">

    Accept

</button>

<button onclick="rejectBooking(${booking.id})">

    Reject

</button>

`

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







async function acceptBooking(id) {

    try {

        const response =
        await fetch(

            "https://mombasa-hotel-backend.onrender.com/accept-booking/" + id,

            {
                method: "PUT"
            }

        );

        const data =
        await response.json();

        alert(
            "Booking Accepted!"
        );

        location.reload();

    } catch(error) {

        console.log(error);

    }

}


async function rejectBooking(id) {

    try {

        const response =
        await fetch(

            "https://mombasa-hotel-backend.onrender.com/reject-booking/" + id,

            {
                method: "PUT"
            }

        );

        const data =
        await response.json();

        alert(
            "Booking Rejected!"
        );

        location.reload();

    } catch(error) {

        console.log(error);

    }

}