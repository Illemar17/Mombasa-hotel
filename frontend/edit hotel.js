const hotelId =
    localStorage.getItem(
        "editHotelId"
    );

fetch("https://mombasa-hotel-backend.onrender.com/hotels")

.then(response => response.json())

.then(data => {

    const hotel =
        data.find(
            h => h.id == hotelId
        );

    document.getElementById(
        "name"
    ).value = hotel.name;

    document.getElementById(
        "location"
    ).value = hotel.location;


    document.getElementById(
    "availability"
).value = hotel.availability;

if(hotel.images){

    const images = hotel.images.split(",");

    document.getElementById(
        "currentGallery"
    ).innerHTML = images.map(image => `

        <img
        src="https://mombasa-hotel-backend.onrender.com/uploads/${image}"
        width="100"
        style="margin:5px; border-radius:8px;">

    `).join("");

}


});


document
.getElementById("editHotelForm")

.addEventListener("submit", async (e) => {

    e.preventDefault();

    const imageFile =
document.getElementById("image").files[0];
const galleryFiles =
document.getElementById("images").files;

    const hotel = {

    name:
    document.getElementById("name").value,

    location:
    document.getElementById("location").value,

    availability:
    document.getElementById("availability").value

};
hotel.image = null;
hotel.images = null;



    try {


        if(imageFile || galleryFiles.length > 0){

    const formData = new FormData();

    if(imageFile){

    formData.append(
        "image",
        imageFile
    );

}


for(

    let i = 0;

    i < galleryFiles.length;

    i++

){

    formData.append(

        "images",

        galleryFiles[i]

    );

}






    const uploadResponse =
    await fetch(

        "https://mombasa-hotel-backend.onrender.com/upload-image",

        {
            method: "POST",
            body: formData
        }

    );

    const uploadData =
    await uploadResponse.json();

    if(uploadData.filename){

    hotel.image =
    uploadData.filename;

}

if(uploadData.images &&
   uploadData.images.length > 0){

    hotel.images =
    uploadData.images.join(",");

}
        }



        const response =
        await fetch(

            "https://mombasa-hotel-backend.onrender.com/update-hotel/" + hotelId,

            {

                method: "PUT",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body:
                JSON.stringify(hotel)

            }

        );

        const data =
        await response.json();

        alert(
            "Hotel Updated!"
        );

        window.location.href =
"my hotels.html";


    } catch(error) {

        console.log(error);

    }

});