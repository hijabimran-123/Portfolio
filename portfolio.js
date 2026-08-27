// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// ================= TYPING EFFECT =================

const typingText = document.getElementById("typing");

const words = [
    "Web Developer",
    "WordPress Developer",
    "Frontend Developer",
    "Learner"
];

let wordIndex = 0;
let letterIndex = 0;

function typeEffect() {

    if (letterIndex < words[wordIndex].length) {

        typingText.textContent +=
            words[wordIndex].charAt(letterIndex);

        letterIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(deleteEffect, 1500);
    }
}


function deleteEffect() {

    if (letterIndex > 0) {

        typingText.textContent =
            words[wordIndex].substring(0, letterIndex - 1);

        letterIndex--;

        setTimeout(deleteEffect, 50);

    } else {

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        setTimeout(typeEffect, 300);
    }
}

typeEffect();


// ================= CLOSE MOBILE MENU =================

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// ================= CONTACT FORM =================

const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();


    if (name === "" || email === "" || message === "") {

        formMessage.textContent =
            "Please fill in all fields.";

        return;
    }


    formMessage.textContent =
        "Thank you, " + name +
        "! Your message has been received.";

    form.reset();

});