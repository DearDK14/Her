// ======================================
// Message Page JavaScript
// ======================================

// Elements
const typewriter = document.getElementById("typewriter");
const restartBtn = document.getElementById("restartBtn");

// Save Full Message
const message = typewriter.innerHTML.trim();

// Clear Text
typewriter.innerHTML = "";

// Hide Restart Button
restartBtn.style.display = "none";

let index = 0;

// ======================================
// Typewriter Effect
// ======================================

function typeText() {

    if (index < message.length) {

        typewriter.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeText, 40);

    } else {

        // Show Restart Button
        restartBtn.style.display = "inline-block";

        restartBtn.style.opacity = "0";
        restartBtn.style.transition = "opacity 1s";

        setTimeout(() => {

            restartBtn.style.opacity = "1";

        }, 100);

    }

}

// Start Animation
window.onload = () => {

    typeText();

};

// ======================================
// Restart Journey
// ======================================

restartBtn.addEventListener("click", () => {

    document.body.style.transition = "opacity 1.5s";

    document.body.style.opacity = "0";

    setTimeout(() => {

        // Go back to Intro
        window.location.href = "intro.html";

    }, 1500);

});