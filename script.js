// ==============================
// Get Button
// ==============================

const startBtn = document.getElementById("startBtn");

// ==============================
// Start Journey
// ==============================

if (startBtn) {
    startBtn.addEventListener("click", () => {
        document.body.style.transition = "opacity 1.2s ease";
        document.body.style.opacity = "0";

        setTimeout(() => {
            window.location.href = "pages/intro.html";
        }, 1200);
    });
}
