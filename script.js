// =====================================
// SETTINGS
// =====================================

const CORRECT_PIN = "2580";
let enteredPin = "";

// =====================================
// PIN INPUT
// =====================================

function addDigit(number) {

    if (enteredPin.length >= 4) return;

    enteredPin += number;

    document.getElementById(
        `box${enteredPin.length}`
    ).textContent = number;

    // Auto check after 4 digits

    if (enteredPin.length === 4) {

        setTimeout(checkPin, 300);

    }
}

// =====================================
// CHECK PIN
// =====================================

function checkPin() {

    if (enteredPin === CORRECT_PIN) {

        successAnimation();

        setTimeout(() => {

            // Next page

            window.location.href =
                "countdown.html";

        }, 1500);

    } else {

        wrongAnimation();

    }

}

// =====================================
// CLEAR PIN
// =====================================

function clearPin() {

    enteredPin = "";

    for (let i = 1; i <= 4; i++) {

        document.getElementById(
            `box${i}`
        ).textContent = "";

    }

}

// =====================================
// WRONG PIN
// =====================================

function wrongAnimation() {

    const boxes =
        document.querySelector(".pin-display");

    boxes.style.animation =
        "shake .4s";

    setTimeout(() => {

        boxes.style.animation = "";

        clearPin();

        alert(
            "Wrong Passcode ❌"
        );

    }, 400);

}

// =====================================
// SUCCESS PIN
// =====================================

function successAnimation() {

    document
        .querySelectorAll(".pin-box")
        .forEach(box => {

            box.style.background =
                "#2ecc71";

        });

}

// =====================================
// FULLSCREEN
// =====================================

function toggleFullscreen() {

    if (!document.fullscreenElement) {

        document.documentElement
            .requestFullscreen();

    } else {

        document.exitFullscreen();

    }

}

// =====================================
// MUSIC
// =====================================

const musicBtn =
    document.getElementById("musicBtn");

const music =
    document.getElementById("birthdayMusic");

if (musicBtn && music) {

    musicBtn.addEventListener(
        "click",
        () => {

            if (music.paused) {

                music.play();

                musicBtn.innerHTML = "❚❚";

            } else {

                music.pause();

                musicBtn.innerHTML = "▶";

            }

        }
    );

}

// =====================================
// SOUND BUTTON
// =====================================

const soundBtn =
    document.getElementById("soundBtn");

if (soundBtn && music) {

    soundBtn.addEventListener(
        "click",
        () => {

            music.muted =
                !music.muted;

            soundBtn.innerHTML =
                music.muted
                    ? "🔇"
                    : "🔊";

        }
    );

}

// =====================================
// ENTER KEY SUPPORT
// =====================================

document.addEventListener(
    "keydown",
    event => {

        const key = event.key;

        if (!isNaN(key)) {

            addDigit(key);

        }

        if (
            key === "Backspace"
        ) {

            clearPin();

        }

    }
);

// =====================================
// LOAD EFFECT
// =====================================

window.addEventListener(
    "load",
    () => {

        document.body.style.opacity =
            "0";

        setTimeout(() => {

            document.body.style.transition =
                "opacity .8s ease";

            document.body.style.opacity =
                "1";

        }, 100);

    }
);

// =====================================
// FLOATING CONFETTI
// =====================================

function createConfetti() {

    const container =
        document.querySelector(
            ".confetti-container"
        );

    if (!container) return;

    const icons = [
        "🎉",
        "✨",
        "⭐",
        "🎊"
    ];

    setInterval(() => {

        const item =
            document.createElement(
                "span"
            );

        item.innerHTML =
            icons[
                Math.floor(
                    Math.random() *
                    icons.length
                )
            ];

        item.style.position =
            "absolute";

        item.style.left =
            Math.random() * 100 +
            "%";

        item.style.top =
            "-20px";

        item.style.fontSize =
            Math.random() * 10 +
            12 +
            "px";

        item.style.animation =
            "fall 6s linear";

        container.appendChild(
            item
        );

        setTimeout(() => {

            item.remove();

        }, 6000);

    }, 500);

}

createConfetti();

// =====================================
// SHAKE ANIMATION STYLE
// =====================================

const style =
document.createElement("style");

style.innerHTML = `
@keyframes shake{
    0%{transform:translateX(0);}
    25%{transform:translateX(-8px);}
    50%{transform:translateX(8px);}
    75%{transform:translateX(-8px);}
    100%{transform:translateX(0);}
}
`;

document.head.appendChild(style);
// ------------------------------------
// COUNTDOWN TIMER
// ------------------------------------

let hours = 0;
let minutes = 0;
let seconds = 0;

const hrs = document.getElementById("hrs");
const min = document.getElementById("min");
const sec = document.getElementById("sec");

function updateTimer() {

    if (hrs) hrs.textContent =
        String(hours).padStart(2, "0");

    if (min) min.textContent =
        String(minutes).padStart(2, "0");

    if (sec) sec.textContent =
        String(seconds).padStart(2, "0");

}

updateTimer();

// ------------------------------------
// BEGIN BUTTON
// ------------------------------------

function goNext() {

    document.body.style.opacity = "0";

    setTimeout(() => {

        // Birthday page
        window.location.href = "birthday.html";

    }, 500);

}

// ------------------------------------
// MUSIC
// ------------------------------------

const musicBtn =
document.querySelector(".play-btn");

const music =
document.getElementById("birthdayMusic");

if (musicBtn && music) {

    musicBtn.addEventListener("click", () => {

        if (music.paused) {

            music.play();
            musicBtn.innerHTML =
                
