/* ===========================
   MESSAGES
=========================== */

const messages = [
    "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು! ",
    "ನನ್ನ ಪ್ರೀತಿಯ ಗೆಳತಿ ❤️ ",
    "ಯಾವಾಗಲೂ ಖುಷಿಯಾಗಿ ಇರು",
    "Just one more star to go...",
    "The best part begins now!"
];

/* ===========================
   ELEMENTS
=========================== */

const stars = document.querySelectorAll(".star");
const lines = document.querySelectorAll(".line");
const messageBox = document.getElementById("messageBox");
const continueBtn = document.getElementById("continueBtn");

let currentStar = 0;

/* ===========================
   INITIAL STATE
=========================== */

stars[0].classList.add("active");

/* ===========================
   STAR CLICK
=========================== */

stars.forEach((star, index) => {

    star.addEventListener("click", () => {

        // Allow only the current active star
        if (index !== currentStar) return;

        // Show message
        messageBox.textContent = messages[index];

        // Lock current star
        star.style.pointerEvents = "none";

        // Glow connecting line
        if (index < lines.length) {
            lines[index].classList.add("active");
        }

        // Activate next star
        currentStar++;

        if (currentStar < stars.length) {

            stars[currentStar].classList.add("active");

        } else {

            // All stars completed
            setTimeout(() => {

                continueBtn.style.display = "inline-block";

            }, 1000);

        }

    });

});

/* ===========================
   CONTINUE BUTTON
=========================== */

continueBtn.addEventListener("click", () => {

    document.body.style.transition = "opacity 1s";
    document.body.style.opacity = "0";

    setTimeout(() => {

        const targetPage = window.location.pathname.includes("/pages/") ? "candle.html" : "pages/candle.html";
        window.location.href = targetPage;

    }, 1000);

});