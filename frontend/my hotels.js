
const ownerEmail =

localStorage.getItem(
    "ownerEmail"
);


if(!ownerEmail){

    alert(
        "Please login first"
    );

    window.location.href =
    "owner signin.html";

}



fetch("https://mombasa-hotel-backend.onrender.com/hotels")

.then(response => response.json())

.then(data => {

    let output = "";

    


    const myHotels = data.filter(

    hotel =>

    hotel.owneremail ===
    ownerEmail

);

myHotels.forEach(hotel => {




    

        output += `

            <div>
            <img
src="https://mombasa-hotel-backend.onrender.com/uploads/${hotel.image}"
width="250">

                <h2>
                    ${hotel.name}
                </h2>

                <p>
    ${hotel.location}
</p>

<button onclick="editHotel(${hotel.id})">

    Edit

</button>



<button onclick="deleteHotel(${hotel.id})">

    Delete

</button>





<hr>



            </div>

        `;

    });

    document.getElementById(
        "myHotels"
    ).innerHTML = output;

});

function editHotel(id) {

    localStorage.setItem(
        "editHotelId",
        id
    );

    window.location.href =
        "edit hotel.html";

}


async function deleteHotel(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this hotel?"
    );

    if(!confirmDelete){

        return;

    }

    try {

        const response =
        await fetch(

            "https://mombasa-hotel-backend.onrender.com/delete-hotel/" + id,

            {
                method: "DELETE"
            }

        );

        const data =
        await response.json();

        alert(
            "Hotel Deleted!"
        );

        location.reload();

    } catch(error) {

        console.log(error);

    }

}