// ==============================
// Get Button
// ==============================

const startBtn = document.getElementById("startBtn");

// ==============================
// Start Journey
// ==============================

startBtn.addEventListener("click", () => {

    // Fade Out Effect
    document.body.style.transition = "opacity 1.5s ease";
    document.body.style.opacity = "0";

    // Go to Next Page
    setTimeout(() => {

        
        window.location.href = "pages/intro.html";

    }, 1500);

});