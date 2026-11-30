// ---------------------------------------
// PAGE NAVIGATION
// ---------------------------------------

function showPage(pageNumber) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    document
        .getElementById(`page${pageNumber}`)
        .classList.add('active');
}

// ---------------------------------------
// PASSCODE PAGE
// ---------------------------------------

const CORRECT_CODE = "1430";

function checkPasscode() {

    let enteredCode = "";

    document.querySelectorAll('.code').forEach(input => {
        enteredCode += input.value;
    });

    if (enteredCode === CORRECT_CODE) {

        showPage(2);

        setTimeout(() => {
            showPage(3);
        }, 3000);

    } else {
        alert("Wrong Passcode ❤️");
    }
}

// Auto move to next input
document.addEventListener("DOMContentLoaded", () => {

    const inputs = document.querySelectorAll(".code");

    inputs.forEach((input, index) => {

        input.addEventListener("input", () => {

            if (
                input.value.length === 1 &&
                index < inputs.length - 1
            ) {
                inputs[index + 1].focus();
            }

        });

    });

});

// ---------------------------------------
// BALLOON GAME
// ---------------------------------------

let balloonsPopped = 0;

function popBalloon(balloon) {

    balloon.innerHTML = "💥";
    balloon.style.transform = "scale(1.4)";
    balloon.style.opacity = "0.5";
    balloon.style.pointerEvents = "none";

    balloonsPopped++;

    if (balloonsPopped === 4) {

        setTimeout(() => {
            showPage(4);
        }, 1200);
    }
}

// ---------------------------------------
// CANDLE PAGE
// ---------------------------------------

function blowCandle() {

    const candle =
        document.querySelector(".candle");

    candle.innerHTML = "🕯";

    setTimeout(() => {
        showPage(6);
    }, 1500);
}

// ---------------------------------------
// FLOWER BOUQUET
// ---------------------------------------

function openBouquetPage() {
    showPage(6);
}

// ---------------------------------------
// ENVELOPE PAGE
// ---------------------------------------

function openEnvelope() {
    showPage(8);
}

// ---------------------------------------
// LETTER PAGES
// ---------------------------------------

function nextLetterPage(page) {
    showPage(page);
}

// ---------------------------------------
// GIFT BOX
// ---------------------------------------

function openGift() {

    createConfetti();

    setTimeout(() => {
        showPage(10);
    }, 1500);
}

// ---------------------------------------
// CONFETTI EFFECT
// ---------------------------------------

function createConfetti() {

    const colors = [
        "#ff4f93",
        "#ff7eb6",
        "#ffd166",
        "#06d6a0",
        "#118ab2",
        "#ef476f"
    ];

    for (let i = 0; i < 150; i++) {

        const confetti =
            document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.background =
            colors[Math.floor(
                Math.random() * colors.length
            )];

        confetti.style.top = "-20px";

        confetti.style.width =
            Math.random() * 12 + 5 + "px";

        confetti.style.height =
            Math.random() * 12 + 5 + "px";

        confetti.style.animationDuration =
            Math.random() * 3 + 2 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// ---------------------------------------
// FLOATING HEARTS
// ---------------------------------------

function createHearts() {

    const heartsContainer =
        document.getElementById("hearts");

    if (!heartsContainer) return;

    for (let i = 0; i < 30; i++) {

        const heart =
            document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "💖";

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.fontSize =
            Math.random() * 20 + 15 + "px";

        heart.style.animationDuration =
            Math.random() * 10 + 5 + "s";

        heart.style.animationDelay =
            Math.random() * 5 + "s";

        heartsContainer.appendChild(heart);
    }
}

// ---------------------------------------
// TYPEWRITER EFFECT
// ---------------------------------------

function typeWriter(elementId, text, speed = 80) {

    const element =
        document.getElementById(elementId);

    if (!element) return;

    element.innerHTML = "";

    let i = 0;

    function type() {

        if (i < text.length) {

            element.innerHTML += text.charAt(i);

            i++;

            setTimeout(type, speed);
        }
    }

    type();
}

// ---------------------------------------
// MUSIC SUPPORT (OPTIONAL)
// ---------------------------------------

function playMusic() {

    const audio =
        document.getElementById("birthdayMusic");

    if (audio) {
        audio.play();
    }
}

function pauseMusic() {

    const audio =
        document.getElementById("birthdayMusic");

    if (audio) {
        audio.pause();
    }
}

// ---------------------------------------
// REPLAY
// ---------------------------------------

function replayCard() {

    balloonsPopped = 0;

    location.reload();
}

// ---------------------------------------
// START APP
// ---------------------------------------

window.onload = () => {

    createHearts();

};
