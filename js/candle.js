// ======================================
// Candle Page JavaScript
// ======================================

// Elements
const candle = document.getElementById("candle");
const flame = document.getElementById("flame");
const glow = document.getElementById("glow");
const continueBtn = document.getElementById("continueBtn");

let isLit = false;

// =============================
// Light the Candle
// =============================

candle.addEventListener("click", () => {

    // Prevent multiple clicks
    if (isLit) return;

    isLit = true;

    // Show Flame
    flame.classList.remove("hidden");

    // Glow Effect
    glow.style.opacity = "1";

    // Change Text
    document.querySelector("h1").innerHTML = "✨ Your Wish Has Begun...";
    document.querySelector("p").innerHTML =
        "May every dream find its way to reality.";

    // Small Candle Animation
    candle.style.transform = "translateX(-50%) scale(1.03)";

    // Show Continue Button
    setTimeout(() => {

        continueBtn.style.display = "inline-block";

        continueBtn.style.opacity = "0";

        continueBtn.style.transition = "opacity 1s";

        setTimeout(() => {
            continueBtn.style.opacity = "1";
        }, 100);

    }, 2500);

});

// =============================
// Continue
// =============================

continueBtn.addEventListener("click", () => {

    document.body.style.transition = "opacity 1.5s";

    document.body.style.opacity = "0";

    setTimeout(() => {

        window.location.href = "celebration.html";

    },1500);

});