// ======================================
// Intro Page JavaScript
// ======================================

// Get Button
const startBtn = document.getElementById("startBtn");

// Fade in when page loads
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Start Journey
startBtn.addEventListener("click", () => {

    // Disable multiple clicks
    startBtn.disabled = true;

    // Button Animation
    startBtn.innerHTML = "✨ Preparing Your Surprise...";

    // Fade Out
    document.body.style.transition = "opacity 1.5s ease";
    document.body.style.opacity = "0";

    // Open Candle Page
    setTimeout(() => {

        window.location.href = "candle.html";

    }, 1500);

});