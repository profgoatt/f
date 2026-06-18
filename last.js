const button = document.getElementById("surpriseBtn");
const message = document.getElementById("message");
const photos = document.querySelector(".side-images");
const bgm = document.getElementById("bgm");

let heartsRunning = false;
let effectsStarted = false;

button.addEventListener("click", async () => {

    if (effectsStarted) return;
    effectsStarted = true;

    // MUSIC
    if (bgm) {
        bgm.volume = 0.4;
        try {
            await bgm.play();
        } catch (e) {
            console.log("Audio blocked");
        }
    }

    // UI
    button.style.display = "none";
    message.classList.remove("hidden");

    // IMPORTANT FIX: SHOW IMAGES
    photos.classList.add("show");

    startHearts();
    startConfetti();
    typeWriter();
});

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

    setTimeout(() => {
        clearInterval(interval);
        heartsRunning = false;
    }, 10000);
}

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

function typeWriter() {
    const title = document.querySelector("#message h1");
    if (!title) return;

    const text = title.textContent;
    title.textContent = "";

    let i = 0;

    const typing = setInterval(() => {
        title.textContent += text.charAt(i);
        i++;

        if (i >= text.length) clearInterval(typing);
    }, 80);
}
