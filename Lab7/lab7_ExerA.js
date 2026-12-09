/* Slideshow */

let slideIndex = 0;

function showSlides() {

    let slides = document.getElementsByClassName("slide");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 3000);
}

showSlides();

/* Progress Bar */

let progress = 0;

document.getElementById("join").addEventListener("click", function () {

    if (progress < 100) {

        progress += 10;

        document.getElementById("bar").style.width = progress + "%";

        document.getElementById("percent").innerHTML = progress + "%";
    }

    if (progress >= 100) {

        document.getElementById("message").innerHTML =
            "Registration full!";

        document.getElementById("join").disabled = true;
    }

});

/* Reset Button */

document.getElementById("reset").addEventListener("click", function () {

    progress = 0;

    document.getElementById("bar").style.width = "0%";

    document.getElementById("percent").innerHTML = "0%";

    document.getElementById("message").innerHTML = "";

    document.getElementById("join").disabled = false;

});

/* FAQ */

const btns = document.querySelectorAll(".collapsible");

btns.forEach(function(btn) {

    btn.addEventListener("click", function () {

        const panel = this.nextElementSibling;

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }

    });

});