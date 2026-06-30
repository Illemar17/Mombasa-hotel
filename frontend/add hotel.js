document
.getElementById("hotelForm")

.addEventListener("submit", async (e) => {

    e.preventDefault();

    const imageFile =
    document.getElementById("image").files[0];

    const formData = new FormData();

    formData.append(
        "image",
        imageFile
    );

    const extraImages =

document.getElementById(
    "images"
).files;

for(

    let i = 0;

    i < extraImages.length;

    i++

){

    formData.append(
        "images",
        extraImages[i]
    );

}




    try {

        // Upload image first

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

        const hotel = {

            name:
            document.getElementById("name").value,

            location:
            document.getElementById("location").value,

            rooms:
            document.getElementById("rooms").value,

            beds:
            document.getElementById("beds").value,

            tv:
            document.getElementById("tv").value,

            cooker:
            document.getElementById("cooker").value,

            price:
            document.getElementById("price").value,

            description:
            document.getElementById("description").value,

            phone:
            document.getElementById("phone").value,

            availability:
            document.getElementById("availability").value,

            

/*
            image:
uploadData.filename,

owneremail:
localStorage.getItem(
    "ownerEmail"
)
*/

image:
uploadData.filename,

images:
uploadData.images.join(","),

owneremail:
localStorage.getItem(
    "ownerEmail"
)





        };

        const hotelResponse =
        await fetch(
            "https://mombasa-hotel-backend.onrender.com/add-hotel",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body:
                JSON.stringify(hotel)
            }
        );

        

        const hotelData =
await hotelResponse.json();

if(hotelData.success){

    alert(
        "Hotel Added Successfully!"
    );

    window.location.href =
    "my hotels.html";

}else{

    alert(
        hotelData.message
    );

}




        console.log(hotelData);

    } catch(error) {

        console.log(error);

    }

});