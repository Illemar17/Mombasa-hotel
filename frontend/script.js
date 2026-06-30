
const clientEmail =

localStorage.getItem(
    "clientEmail"
);

if(!clientEmail){

    alert(
        "Please login first"
    );

    window.location.href =
    "client login.html";

}



let hotelsData = [];

fetch("https://mombasa-hotel-backend.onrender.com/hotels")

.then(response => response.json())

.then(data => {

    hotelsData = data;

    displayHotels(hotelsData);

})

.catch(error => {

    console.log(error);

});

/*

const images = [
    "images/hotel1.jpg",
    "images/hotel2.jpg",
    "images/hotel3.jpg"
];

let currentImage = 1;

setInterval(() => {

    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 1;
    }

    document.getElementById("sliderImage").src =
        images[currentImage];

}, 3000);
*/

function viewHotel(id){

    localStorage.setItem("hotelId", id);

    window.location.href = "hotel.html";

}


function searchHotels(){

    const searchValue =

    document.getElementById(
        "searchLocation"
    ).value.toLowerCase();

    const hotels =

    document.querySelectorAll(
        ".hotel-card"
    );

    hotels.forEach(hotel => {

        const hotelText =

hotel.textContent.toLowerCase();

        if(
    hotelText.includes(
        searchValue
    )
){

            hotel.style.display =
            "block";

        }else{

            hotel.style.display =
            "none";

        }

    });

}


function showAllHotels(){

    const hotels =

    document.querySelectorAll(
        ".hotel-card"
    );

    hotels.forEach(hotel => {

        hotel.style.display =
        "block";

    });

}
function displayHotels(hotels){

    const hotelContainer =

    document.getElementById("hotelContainer");

    hotelContainer.innerHTML = "";

    hotels.forEach(hotel => {

        hotelContainer.innerHTML += `

<div class="hotel-card">

<img
src="https://mombasa-hotel-backend.onrender.com/uploads/${hotel.image}"
width="100%">

<h2>${hotel.name}</h2>

<p>📍 ${hotel.location}</p>

<p>💰 $${hotel.price}</p>

<p>🟢 ${hotel.availability}</p>

<button onclick="viewHotel(${hotel.id})">

View Details

</button>

</div>

        `;

    });

}



function logout(){

    localStorage.removeItem(
        "clientEmail"
    );

    window.location.href =
    "index.html";

}

function sortHotels(){
        console.log(hotelsData);
    console.log(document.getElementById("sortHotels").value);

    const sortValue =

    document.getElementById("sortHotels").value;

    let sortedHotels = [...hotelsData];

    if(sortValue === "priceLow"){

        sortedHotels.sort((a,b)=>

            Number(a.price) - Number(b.price)

        );

    }

    if(sortValue === "priceHigh"){

        sortedHotels.sort((a,b)=>

            Number(b.price) - Number(a.price)

        );

    }

    if(sortValue === "available"){

        sortedHotels.sort((a,b)=>{

            if(
                a.availability === "Available" &&
                b.availability !== "Available"
            ){
                return -1;
            }

            if(
                a.availability !== "Available" &&
                b.availability === "Available"
            ){
                return 1;
            }

            return 0;

        });

    }

    displayHotels(sortedHotels);

}

console.log("SCRIPT LOADED");

document.getElementById("sortHotels").addEventListener("change", sortHotels);
