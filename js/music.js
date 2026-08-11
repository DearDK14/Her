// ======================================
// BACKGROUND MUSIC - ALL PAGES
// ======================================

const music = document.getElementById("bgMusic");

if (music) {

    // Get previous position
    const savedTime = sessionStorage.getItem("musicTime");

    if (savedTime) {
        music.currentTime = parseFloat(savedTime);
    }

    // Try to play
    music.play().catch(() => {
        console.log("Music will start after user interaction.");
    });

    // Save current position continuously
    setInterval(() => {

        if (!music.paused) {
            sessionStorage.setItem(
                "musicTime",
                music.currentTime
            );
        }

    }, 500);

    // Save position before leaving page
    window.addEventListener("beforeunload", () => {

        sessionStorage.setItem(
            "musicTime",
            music.currentTime
        );

    });

}