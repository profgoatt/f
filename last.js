// =========================
// ELEMENTS
// =========================
const button = document.getElementById("surpriseBtn");
const message = document.getElementById("message");
const photos = document.querySelector(".side-images");
const bgm = document.getElementById("bgm");

// safety check (prevents silent crash)
if (!button) {
    console.error("Button not found - check HTML id");
}

// =========================
// STATE CONTROL (prevents lag/crash)
// =========================
let heartsRunning = false;
let effectsStarted = false;

// =========================
// CLICK EVENT
// =========================
button.addEventListener("click", async () => {

    if (effectsStarted) return; // prevent double trigger
    effectsStarted = true;

    console.log("Button clicked - effects starting");

    // MUSIC
    if (bgm) {
        bgm.volume = 0.4;
        try {
            await bgm.play();
        } catch (e) {
            console.log("Audio blocked by browser");
        }
    }

    // UI REVEAL
    button.style.display = "none";
    message.classList.remove("hidden");

    if (photos) {
        photos.classList.add("show");
    }

    // START EFFECTS
    startHearts();
    startConfetti();
    typeWriter();
});

// =========================
// HEART SYSTEM (SAFE)
// =========================
function startHearts() {

    if (heartsRunning) return;
    heartsRunning = true;

    const interval = setInterval(() => {

        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.classList.add("heart");

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = (20 + Math.random() * 25) + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);

    }, 300);

    // AUTO STOP (prevents lag/crash)
    setTimeout(() => {
        clearInterval(interval);
        heartsRunning = false;
        console.log("Hearts stopped");
    }, 10000);
}

// =========================
// CONFETTI (ONE TIME)
// =========================
function startConfetti() {

    for (let i = 0; i < 70; i++) {

        const piece = document.createElement("div");
        piece.classList.add("confetti");

        piece.style.left = Math.random() * window.innerWidth + "px";
        piece.style.animationDelay = Math.random() * 1 + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 5000);
    }
}

// =========================
// TYPEWRITER EFFECT
// =========================
function typeWriter() {

    const title = document.querySelector("#message h1");

    if (!title) return;

    const text = title.textContent;
    title.textContent = "";

    let i = 0;

    const typing = setInterval(() => {

        title.textContent += text.charAt(i);
        i++;

        if (i >= text.length) {
            clearInterval(typing);
        }

    }, 80);
}
