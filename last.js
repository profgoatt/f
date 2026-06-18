const button = document.getElementById("surpriseBtn");
const message = document.getElementById("message");
const photos = document.querySelector(".side-images");
const bgm = document.getElementById("bgm");

// CONTROL FLAGS (IMPORTANT)
let heartsRunning = false;
let confettiRunning = false;

/* CLICK EVENT */
button.addEventListener("click", async () => {

    // prevent double trigger crash
    if (heartsRunning) return;

    // AUDIO SAFE PLAY
    if (bgm) {
        bgm.volume = 0.4;
        try {
            await bgm.play();
        } catch (e) {
            console.log("Audio blocked");
        }
    }

    button.style.display = "none";
    message.classList.remove("hidden");
    photos.classList.remove("hidden");

    startEffects();
});

/* HEARTS (SAFE LOOP) */
function startHearts() {
    heartsRunning = true;

    const heartInterval = setInterval(() => {
        const heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.classList.add("heart");

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 5000);

    }, 400);

    // auto-stop after 12 seconds (prevents lag)
    setTimeout(() => {
        clearInterval(heartInterval);
        heartsRunning = false;
    }, 12000);
}

/* CONFETTI (ONE TIME ONLY) */
function startConfetti() {
    if (confettiRunning) return;
    confettiRunning = true;

    for (let i = 0; i < 60; i++) {
        const piece = document.createElement("div");
        piece.classList.add("confetti");

        piece.style.left = Math.random() * window.innerWidth + "px";
        piece.style.animationDelay = Math.random() * 1 + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 5000);
    }
}

/* MASTER EFFECT START */
function startEffects() {
    startHearts();
    startConfetti();
    typeWriter();
}

/* TYPEWRITER SAFE */
function typeWriter() {
    const title = document.querySelector("#message h1");
    const text = title.textContent;

    title.textContent = "";

    let i = 0;

    const typing = setInterval(() => {
        title.textContent += text.charAt(i);
        i++;

        if (i >= text.length) clearInterval(typing);
    }, 80);
}
