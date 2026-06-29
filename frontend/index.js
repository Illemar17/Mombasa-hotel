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