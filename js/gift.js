// ======================================
// Gift Page JavaScript
// ======================================

// Elements
const giftBox = document.getElementById("giftBox");
const giftLid = document.querySelector(".gift-lid");
const surprise = document.getElementById("surprise");
const messageBtn = document.getElementById("messageBtn");

let opened = false;

// ======================================
// Open Gift
// ======================================

giftBox.addEventListener("click", () => {

    if (opened) return;

    opened = true;

    // Open Lid
    giftLid.style.transform = "translateY(-90px) rotate(-15deg)";
    giftLid.style.transition = "1s ease";

    // Small Bounce
    giftBox.style.transform = "scale(1.05)";

    // Show Surprise
    setTimeout(() => {

        surprise.classList.remove("hidden");

        surprise.style.opacity = "0";

        surprise.style.transition = "opacity 1.5s";

        setTimeout(() => {
            surprise.style.opacity = "1";
        },100);

    },900);

    // Show Button
    setTimeout(() => {

        messageBtn.style.display = "inline-block";

        messageBtn.style.opacity = "0";

        messageBtn.style.transition = "opacity 1s";

        setTimeout(() => {

            messageBtn.style.opacity = "1";

        },100);

    },1700);

});

// ======================================
// Next Page
// ======================================

messageBtn.addEventListener("click",()=>{

    document.body.style.transition="opacity 1.5s";
    document.body.style.opacity="0";

    setTimeout(()=>{

        window.location.href="message.html";

    },1500);

});