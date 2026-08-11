// GIFT PAGE JAVASCRIPT

// GET THE BUTTON
const messageBtn = document.getElementById("messageBtn");

// OPEN MESSAGE PAGE
messageBtn.addEventListener("click", () => {

    // Fade out the current page
    document.body.style.transition = "opacity 1.5s ease";
    document.body.style.opacity = "0";

    // Go to message page
    setTimeout(() => {
        window.location.href = "message.html";
    }, 1500);
});