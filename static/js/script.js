
/* =================================
   OPEN WEDDING INVITATION
================================= */

function openInvitation() {

    const cover = document.getElementById("cover");
    const invitation = document.getElementById("invitation-content");
    const music = document.getElementById("weddingMusic");
    const musicButton = document.getElementById("musicButton");

    if (!cover || !invitation || !music || !musicButton) {
        console.error("Invitation elements are missing.");
        return;
    }

    // Hide opening screen
    cover.style.display = "none";

    // Show main invitation
    invitation.classList.add("show");

    // Show music button
    musicButton.style.display = "block";

    // Start background music
    music.volume = 0.35;

    music.play()
        .then(() => {
            musicButton.textContent = "♫ MUSIC ON";
        })
        .catch((error) => {
            console.error("Music playback error:", error);
            musicButton.textContent = "♫ TAP TO PLAY";
        });

    // Go to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* =================================
   MUSIC ON / OFF CONTROL
================================= */

function toggleMusic() {

    const music = document.getElementById("weddingMusic");
    const musicButton = document.getElementById("musicButton");

    if (!music || !musicButton) return;

    if (music.paused) {

        music.volume = 0.35;

        music.play()
            .then(() => {
                musicButton.textContent = "♫ MUSIC ON";
            })
            .catch((error) => {
                console.error("Music playback failed:", error);
                musicButton.textContent = "♫ TAP TO PLAY";
            });

    } else {

        music.pause();
        musicButton.textContent = "♫ MUSIC OFF";

    }
}

/* =================================
   MUSIC STATUS
================================= */

const weddingMusic = document.getElementById("weddingMusic");

if (weddingMusic) {

    weddingMusic.addEventListener("ended", () => {
        weddingMusic.currentTime = 0;
    });

    weddingMusic.addEventListener("error", () => {
        console.error("Unable to load music.mpeg. Check the audio folder and filename.");
    });

}

/* =================================
   WEDDING COUNTDOWN
================================= */

// 26 December 2026, 10:30 AM IST

const weddingDate = new Date(
    "2026-12-26T10:30:00+05:30"
).getTime();

function updateCountdown() {

    const now = Date.now();
    const difference = weddingDate - now;

    const ids = ["days", "hours", "minutes", "seconds"];

    if (difference <= 0) {

        ids.forEach(id => {
            const element = document.getElementById(id);

            if (element) {
                element.textContent = "00";
            }
        });

        return;
    }

    const values = [

        Math.floor(difference / (1000 * 60 * 60 * 24)),

        Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        ),

        Math.floor(
            (difference / (1000 * 60)) % 60
        ),

        Math.floor(
            (difference / 1000) % 60
        )

    ];

    ids.forEach((id, index) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = String(values[index]).padStart(2, "0");
        }

    });

}

// Start countdown
updateCountdown();

setInterval(updateCountdown, 1000);