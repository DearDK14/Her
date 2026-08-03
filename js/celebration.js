// =========================================
// Celebration Page JavaScript
// =========================================

// Elements
const cake = document.getElementById("cake");
const nextBtn = document.getElementById("nextBtn");
const title = document.querySelector(".title");
const subtitle = document.querySelector(".subtitle");

let cakeCut = false;

// =========================================
// Cake Click
// =========================================

cake.addEventListener("click", () => {

    if(cakeCut) return;

    cakeCut = true;

    // Cake Animation
    cake.style.transform = "scale(1.08) rotate(-2deg)";
    cake.style.transition = "0.5s";

    // Change Text
    title.innerHTML = "🎉 Hooray! 🎉";
    subtitle.innerHTML = "May your life be filled with happiness, love and success.";

    // Confetti
    createConfetti();

    // Show Button
    setTimeout(() => {

        nextBtn.style.display = "inline-block";

        nextBtn.style.opacity = "0";

        nextBtn.style.transition = "opacity 1s";

        setTimeout(() => {
            nextBtn.style.opacity = "1";
        },100);

    },1500);

});

// =========================================
// Next Page
// =========================================

nextBtn.addEventListener("click",()=>{

    document.body.style.transition="opacity 1.5s";

    document.body.style.opacity="0";

    setTimeout(()=>{

        window.location.href="gift.html";

    },1500);

});

// =========================================
// Confetti Effect
// =========================================

function createConfetti(){

    for(let i=0;i<150;i++){

        let confetti=document.createElement("div");

        confetti.className="confetti";

        confetti.style.left=Math.random()*100+"vw";

        confetti.style.top="-20px";

        confetti.style.background=getRandomColor();

        confetti.style.animationDuration=(2+Math.random()*3)+"s";

        document.body.appendChild(confetti);

        setTimeout(()=>{
            confetti.remove();
        },5000);

    }

}

// =========================================
// Random Colors
// =========================================

function getRandomColor(){

    const colors=[
        "#ff006e",
        "#ffd60a",
        "#3a86ff",
        "#06d6a0",
        "#ffffff",
        "#ff9f1c"
    ];

    return colors[Math.floor(Math.random()*colors.length)];

}