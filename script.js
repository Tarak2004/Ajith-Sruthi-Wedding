/* =========================
   OPEN INVITATION
========================= */
function openInvitation() {

    const openingScreen = document.getElementById("openingScreen");
    const mainContent = document.getElementById("mainContent");
    const weddingMusic = document.getElementById("weddingMusic");

    openingScreen.classList.add("hide");

    setTimeout(() => {
        mainContent.classList.add("show");
    }, 500);

    weddingMusic.volume = 0.4;

    weddingMusic.play().catch(error => {
        console.log("Music could not autoplay:", error);
    });
}


/* =========================
   COUNTDOWN
========================= */

const weddingDate =
    new Date("August 30, 2026 23:23:00").getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const difference =
        weddingDate - now;


    if (difference <= 0) {

        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";

        return;
    }


    const days =
        Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

    const hours =
        Math.floor(
            (difference % (1000 * 60 * 60 * 24))
            / (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            (difference % (1000 * 60 * 60))
            / (1000 * 60)
        );

    const seconds =
        Math.floor(
            (difference % (1000 * 60))
            / 1000
        );


    document.getElementById("days").innerText =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerText =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerText =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerText =
        String(seconds).padStart(2, "0");
}


updateCountdown();

setInterval(updateCountdown, 1000);