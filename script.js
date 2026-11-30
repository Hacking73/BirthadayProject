// ===========================
// MUSIC PLAYER
// ===========================

const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("birthdayMusic");

if (musicBtn && music) {
    musicBtn.addEventListener("click", () => {

        if (music.paused) {
            music.play();
            musicBtn.innerHTML = "⏸";
        } else {
            music.pause();
            musicBtn.innerHTML = "▶";
        }

    });
}

// ===========================
// OPEN LOCK SCREEN
// ===========================

function openCountdown() {

    document.querySelector(".heart-card").style.transform =
        "scale(0.95)";

    setTimeout(() => {
        window.location.href = "countdown.html";
    }, 300);

}

// ===========================
// FULL SCREEN
// ===========================

function toggleFullscreen() {

    if (!document.fullscreenElement) {

        document.documentElement.requestFullscreen();

    } else {

        document.exitFullscreen();

    }

}

// ===========================
// SOUND EFFECT
// ===========================

function playClickSound() {

    const clickSound = new Audio(
        "assets/click.mp3"
    );

    clickSound.volume = 0.6;

    clickSound.play();

}

// ===========================
// HEART ANIMATION
// ===========================

function createFloatingHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "absolute";
    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.bottom = "0px";

    heart.style.fontSize =
        Math.random() * 15 + 15 + "px";

    heart.style.opacity = "0.5";

    heart.style.animation =
        "heartFloat 5s linear forwards";

    document.querySelector(".phone")
        .appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);

}

// Create hearts every 2 seconds

setInterval(() => {

    const phone =
        document.querySelector(".phone");

    if (phone) {

        createFloatingHeart();

    }

}, 2000);

// ===========================
// KEYBOARD SHORTCUTS
// ===========================

document.addEventListener("keydown", e => {

    if (e.key === "Enter") {

        openCountdown();

    }

});

// ===========================
// PAGE LOADER EFFECT
// ===========================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
            "opacity 1s ease";

        document.body.style.opacity = "1";

    }, 100);

});

// ===========================
// IMAGE CLICK
// ===========================

const heartLock =
document.querySelector(".heart-lock");

if (heartLock) {

    heartLock.addEventListener("click", () => {

        playClickSound();

        heartLock.style.transform =
            "scale(1.08)";

        setTimeout(() => {

            heartLock.style.transform =
                "scale(1)";

        }, 200);

    });

}

// ===========================
// MOBILE TOUCH SUPPORT
// ===========================

document.addEventListener(
    "touchstart",
    function () {},
    true
);

// ===========================
// CONSOLE MESSAGE
// ===========================

console.log(
    "Birthday Surprise Loaded ❤️"
);
