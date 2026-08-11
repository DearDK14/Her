const cake = document.getElementById("cake");
const button = document.getElementById("continueBtn");
const balloons = document.querySelectorAll(".balloon");
const confetti = document.getElementById("confetti");

let clicked = false;

// CAKE CLICK
cake.onclick = () => {
    if (clicked) return;

    clicked = true;

    // CAKE ANIMATION
    cake.classList.add("cut");

    // BALLOONS FLY
    balloons.forEach(balloon => {
        balloon.classList.add("fly");
    });

    // CONFETTI
    const colors = [
        "#ff4d88",
        "#FFD700",
        "#4CAF50",
        "#00BCD4",
        "#9C27B0",
        "#FF9800"
    ];

    for (let i = 0; i < 180; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 2 + "s";
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;

        confetti.appendChild(piece);
    }

    // CONTINUE BUTTON
    setTimeout(() => {
        button.classList.add("show");
    }, 1500);
};

button.onclick = () => {
    window.location.href = "gift.html";
};