const PASSCODE = "1234";
let popped = 0;

// Show Page
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

// Passcode Check
function checkCode() {
    const code = document.getElementById("code").value;

    if (code === PASSCODE) {
        showPage("welcomePage");
    } else {
        alert("Wrong Passcode!");
    }
}

// Balloon Pop
function pop(balloon) {
    balloon.style.visibility = "hidden";
    popped++;

    if (popped === 4) {
        setTimeout(() => {
            showPage("cakePage");
        }, 800);
    }
}

// Cake Click
function blowCandle() {

    const cake = document.getElementById("cake");

    cake.src = "assets/cake-off.png";

    setTimeout(() => {
        showPage("bouquetPage");
    }, 1200);
}

// Bouquet Click
function openBouquet() {
    showPage("letterPage");
}

// Envelope Open
function openLetter() {

    const envelope = document.getElementById("envelope");

    envelope.src = "assets/envelope-open.png";

    setTimeout(() => {

        document.getElementById("letterContent").innerHTML = `
            <div class="message-card">

                <h2>Dear Akka ❤️</h2>

                <p>
                    Happy Birthday!<br><br>

                    Wishing you happiness,
                    success and lots of love. 💖
                    <br><br>

                    Have a wonderful year ahead.
                </p>

                <button onclick="showPage('giftPage')">
                    Continue
                </button>

            </div>
        `;

    }, 1000);
}

// Final Gift
function showFinal() {

    showPage("finalPage");

}
