let currentIndex = 0;

const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slides");

function moveSlide(direction){

    currentIndex += direction;

    if(currentIndex < 0){
        currentIndex = slides.length - 1;
    }

    if(currentIndex >= slides.length){
        currentIndex = 0;
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}