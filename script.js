// CONFIG
const PASSCODE = "1234";

// CHECK PASSCODEconst PASSCODE = "1234";

// CHECK PASSCODE
function checkCode() {
    const input = document.getElementById("code").value;

    if (input === PASSCODE) {
        document.getElementById("passcode").style.display = "none";
        document.getElementById("welcome").style.display = "flex";
    } else {
        alert("Wrong Passcode");
    }
}

// NEXT SCREEN
function nextPage() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("balloons").style.display = "flex";
}

// BALLOON POP
let popped = 0;

window.onload = function () {

    const balloons = document.querySelectorAll("#balloons img");

    balloons.forEach(balloon => {

        balloon.addEventListener("click", () => {

            balloon.style.visibility = "hidden";
            popped++;

            if (popped === 4) {

                setTimeout(() => {

                    document.getElementById("balloons").style.display = "none";
                    document.getElementById("cake").style.display = "flex";

                }, 800);

            }

        });

    });

    // CAKE
    const cake = document.getElementById("cakeImage");

    if (cake) {

        cake.addEventListener("click", () => {

            cake.src = "assets/cake-off.png";

            setTimeout(() => {

                document.getElementById("cake").style.display = "none";
                document.getElementById("bouquet").style.display = "flex";

            }, 1500);

        });

    }

    // BOUQUET
    const bouquet = document.querySelector("#bouquet img");

    if (bouquet) {

        bouquet.addEventListener("click", () => {

            document.getElementById("bouquet").style.display = "none";
            document.getElementById("letter").style.display = "flex";

        });

    }

    // LETTER
    const envelope = document.querySelector("#letter img");

    if (envelope) {

      
function checkCode() {
    const input = document.getElementById("code").value;

    if (input === PASSCODE) {
        document.getElementById("passcode").style.display = "none";
        document.getElementById("welcome").style.display = "block";
    } else {
        alert("Wrong Passcode");
    }
}

// NEXT SCREEN
function nextPage() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("balloons").style.display = "block";
}

// BALLOON POP
let popped = 0;

const balloons = document.querySelectorAll("#balloons img");

balloons.forEach(balloon => {
    balloon.addEventListener("click", () => {

        balloon.style.visibility = "hidden";
        popped++;

        if (popped === 4) {
            setTimeout(() => {
                document.getElementById("balloons").style.display = "none";
                document.getElementById("cake").style.display = "block";
            }, 1000);
        }
    });
});

// BLOW CANDLE
const cake = document.getElementById("cakeImage");

if (cake) {
    cake.addEventListener("click", () => {

        cake.src = "assets/cake-off.png";

        setTimeout(() => {
            document.getElementById("cake").style.display = "none";
            document.getElementById("bouquet").style.display = "block";
        }, 1500);

    });
}

// CLICK BOUQUET
const bouquet = document.querySelector("#bouquet img");

if (bouquet) {

    bouquet.addEventListener("click", () => {

        document.getElementById("bouquet").style.display = "none";
        document.getElementById("letter").style.display = "block";

    });

}

// OPEN ENVELOPE
const envelope = document.querySelector("#letter img");

if (envelope) {

    envelope.addEventListener("click", () => {

        envelope.src = "assets/envelope-open.png";

        setTimeout(() => {
            document.getElementById("letter").style.display = "none";
            document.getElementById("gift").style.display = "block";
        }, 1500);

    });

}

// GIFT CLICK
const gift = document.querySelector("#gift img");

if (gift) {

    gift.addEventListener("click", () => {

        alert("🎂 Happy Birthday! 🎉");

    });

}
