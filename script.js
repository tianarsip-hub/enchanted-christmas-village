const snowContainer = document.getElementById("snow-container");

function createSnowflake() {
    const snowflake = document.createElement("span");

    const size = Math.random() * 3 + 1;
    const duration = Math.random() * 6 + 7;

    snowflake.classList.add("snowflake");

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.width = size + "px";
    snowflake.style.height = size + "px";

    snowflake.style.opacity = Math.random() * 0.5 + 0.3;
    snowflake.style.animationDuration = duration + "s";

    snowContainer.appendChild(snowflake);

    snowflake.addEventListener("animationend", () => {
        snowflake.remove();
    }, { once: true });
}

setInterval(createSnowflake, 150);

// Christmas Village Navigation

const enterBtn = document.getElementById("enter-btn");
const backBtn = document.getElementById("back-btn");

const opening = document.querySelector(".opening");
const village = document.getElementById("village");

// Enter Christmas Village
enterBtn.addEventListener("click", () => {

    fadeOutAmbience();

    opening.classList.add("fade-out");

    setTimeout(() => {

        opening.style.display = "none";

        village.style.display = "flex";

        setTimeout(() => {
            village.classList.add("fade-in");
        }, 50);

    }, 1000);

});

// Back to Opening
backBtn.addEventListener("click", () => {

    if (!christmasAudio.paused) {
        fadeOutMelody();

        melodyBtn.innerHTML =
            '<span class="menu-icon">🎵</span> Christmas Melody';
    }

    village.classList.remove("fade-in");

    setTimeout(() => {

        village.style.display = "none";

        opening.classList.remove("fade-out");
        opening.style.display = "flex";

    }, 1500);

});

// Twinkling Stars
const starContainers = document.querySelectorAll(".stars");

starContainers.forEach(container => {
    for (let i = 0; i < 40; i++) {
        const star = document.createElement("span");

        star.classList.add("star");

        const isSparkle = Math.random() < 0.3;

        let size;

        if (isSparkle) {
            star.classList.add("sparkle");
            size = Math.random() * 2 + 4;
        } else {
            size = Math.random() * 1.5 + 1;
        }

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        star.style.animationDelay =
            -(Math.random() * 5) + "s";

        container.appendChild(star);
    }
});

const santa = document.querySelector(".santa-flight");

if (santa) {
    const scene = santa.parentElement;

    const canvas = document.createElement("canvas");
    canvas.className = "stardust-canvas";
    scene.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    let particles = [];
    let lastX = null;
    let lastY = null;

    function resizeCanvas() {
        canvas.width = scene.clientWidth;
        canvas.height = scene.clientHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function createStardust(x, y) {
        for (let i = 0; i < 8; i++) {

            const spread = Math.random() * 2 - 1;

            particles.push({
                x: x + (Math.random() - 0.5) * 35,
                y: y + spread * 22,

                size: Math.random() * 1.8 + 0.4,

                life: 1,
                decay: Math.random() * 0.008 + 0.0003,

                vx: (Math.random() - 0.5) * 0.3,
                vy: Math.random() * 0.025,

                color: [
                    "#ffffff",
                    "#fff4cc",
                    "#ffe08a",
                    "#ffd45c",
                    "#ffbb33"
                ][Math.floor(Math.random() * 5)],

                phase: Math.random() * Math.PI * 2
            });
        }
    }

    function animateStardust() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const flight = santa.getBoundingClientRect();
        const sceneRect = scene.getBoundingClientRect();

        const opacity = Number(
            getComputedStyle(santa).opacity
        );

        if (flight.width > 0 && opacity > 0.5) {

            const x = flight.left - sceneRect.left
                + flight.width * 0.12;

            const y = flight.top - sceneRect.top
                + flight.height * 0.75;

            if (lastX !== null) {
                const distance = Math.hypot(
                    x - lastX,
                    y - lastY
                );

                if (distance < 200) {
                    const steps = Math.max(
                        1, Math.ceil(distance / 4)
                    );

                    for (let i = 0; i < steps; i++) {
                        const t = i / steps;

                        createStardust(
                            lastX + (x - lastX) * t,
                            lastY + (y - lastY) * t
                        );
                    }
                }
            }

            lastX = x;
            lastY = y;

        } else {
            lastX = null;
            lastY = null;
        }

        particles = particles.filter(p => p.life > 0);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= p.decay;

            const twinkle = 0.6 + 0.4 * Math.sin(
                Date.now() * 0.008 + p.phase
            );

            ctx.globalAlpha = p.life * twinkle;
            ctx.fillStyle = p.color;

            ctx.beginPath();
            ctx.arc(
                p.x,
                p.y,
                p.size,
                0,
                Math.PI * 2
            );
            ctx.fill();
        });

        ctx.globalAlpha = 1;

        requestAnimationFrame(animateStardust);
    }

    animateStardust();
}

(() => {
    const santa = document.querySelector(".santa-flight");
    if (!santa) return;

    const scene = santa.parentElement;

    const canvas = document.createElement("canvas");
    canvas.className = "golden-path-canvas";
    scene.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    let lastX = null;
    let lastY = null;
    let lastTime = 0;

    function resize() {
        canvas.width = scene.clientWidth;
        canvas.height = scene.clientHeight;

        lastX = null;
        lastY = null;
    }

    resize();
    window.addEventListener("resize", resize);

    function drawDust(x, y) {
        for (let i = 0; i < 12; i++) {

            const px = x + (Math.random() - 0.5) * 18;
            const py = y + (Math.random() - 0.5) * 18;

            const size = Math.random() * 1.5 + 0.3;

            ctx.globalAlpha = Math.random() * 0.7 + 0.3;

            ctx.fillStyle = [
                "#ffffff",
                "#fff4cc",
                "#ffe08a",
                "#ffd45c",
                "#ffbb33"
            ][Math.floor(Math.random() * 5)];

            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.globalAlpha = 1;
    }

    function followSanta() {
        const flight = santa.getBoundingClientRect();
        const rect = canvas.getBoundingClientRect();

        const animation = santa.getAnimations().find(
            a => a.animationName === "santaFly"
        );

        const time = animation?.currentTime ?? 0;

        // Reset ketika animasi mengulang
        if (time < lastTime) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            lastX = null;
            lastY = null;
        }

        lastTime = time;

        const santaOpacity = Number(
    getComputedStyle(santa).opacity
);

canvas.style.opacity = santaOpacity;

const stardust = scene.querySelector(".stardust-canvas");

if (stardust) {
    stardust.style.opacity = santaOpacity;
}

const visible = santaOpacity > 0.05;

        requestAnimationFrame(followSanta);
    }

    followSanta();
})();

(() => {
    const santa = document.querySelector(".santa-flight");
    if (!santa) return;

    const scene = santa.parentElement;

    function createFirework() {
        const firework = document.createElement("div");
        firework.className = "firework";

        firework.style.left = 78 + Math.random() * 14 + "%";
        firework.style.top = 8 + Math.random() * 13 + "%";

        const colors = ["#ffd978", "#fff5d6", "#ff8585"];
        const color = colors[Math.floor(Math.random() * colors.length)];

        for (let i = 0; i < 72; i++) {
            const spark = document.createElement("span");
            const angle = (i / 72) * Math.PI * 2;
            const distance = 35 + Math.random() * 45;

            spark.className = "firework-spark";

            spark.style.setProperty("--x",
                Math.cos(angle) * distance + "px");

            spark.style.setProperty("--y",
                Math.sin(angle) * distance + "px");

            spark.style.setProperty("--fire-color", color);

            firework.appendChild(spark);
        }

        scene.appendChild(firework);

        setTimeout(() => firework.remove(), 2200);
    }

    setTimeout(createFirework, 2000);
    setInterval(createFirework, 2500);
})();

// Christmas Melody
const melodyBtn = document.getElementById("melody-btn");
const letterBtn = document.getElementById("letter-btn");
const giftBtn = document.getElementById("gift-btn");
const christmasAudio = document.getElementById("christmas-audio");

christmasAudio.volume = 0;

melodyBtn.addEventListener("click", async () => {

    if (christmasAudio.paused) {

        try {

            christmasAudio.volume = 0;
            await christmasAudio.play();

            fadeInMelody();

            melodyBtn.innerHTML =
                '<span class="menu-icon">⏸</span> Pause Melody';

            letterBtn.disabled = false;
            letterBtn.classList.add("unlocked");

        } catch (error) {

            console.error("Melody playback failed:", error);

        }

    } else {

        fadeOutMelody();

        melodyBtn.innerHTML =
            '<span class="menu-icon">🎵</span> Christmas Melody';

    }

});

// Christmas Letter
const letterOverlay = document.getElementById("letter-overlay");
const closeLetterBtn = document.getElementById("close-letter");
const envelope = document.querySelector(".envelope");
const letterPaper = document.querySelector(".letter-paper");

let letterTimers = [];

letterBtn.addEventListener("click", () => {
    letterOverlay.classList.add("show");

// Open the envelope
    letterTimers.push(setTimeout(() => {
        envelope.classList.add("open");
    }, 800));

// Reveal the letter
    letterTimers.push(setTimeout(() => {
        envelope.classList.add("hide");
        letterPaper.classList.add("reveal");
    }, 2000));
});

closeLetterBtn.addEventListener("click", () => {
    letterTimers.forEach(timer => clearTimeout(timer));
    letterTimers = [];

    letterOverlay.classList.remove("show");
    envelope.classList.remove("open", "hide");
    letterPaper.classList.remove("reveal");

    // Unlock Mystery Gift
    giftBtn.disabled = false;
    giftBtn.classList.add("unlocked");
});

// Mystery Gift
const giftOverlay = document.getElementById("gift-overlay");
const closeGiftBtn = document.getElementById("close-gift");

const giftBox = document.querySelector(".gift-box");
const giftMessage = document.querySelector(".gift-message");

let giftTimer;

giftBtn.addEventListener("click", function () {

    if (giftBtn.disabled) return;

    const savedAnswer = sessionStorage.getItem("giftAnswered");

    giftBox.classList.remove("opened");
    giftBox.style.display = "block";
    giftMessage.style.display = "none";

    giftOverlay.classList.add("active");

    if (savedAnswer) {

        giftBox.style.display = "none";
        giftMessage.style.display = "block";

        giftAnswers.style.display = "none";
        giftResponse.style.display = "block";

        if (savedAnswer === "yes" || savedAnswer.startsWith("Yes")) {

            responseTitle.textContent = "Really? Wkwkwk ⭐";

            responseText.textContent =
                "Makasih yaa udah mau kenal aku lebih dekat. Just let it flow, orang tua wkwkwk.";

        } else {

            responseTitle.textContent = "It's okay 😊";

            responseText.textContent =
                "Makasih yaa udah jujur. Kita tetep temenan kaya biasa, jangan canggung wkwkwk.";

        }

    }

});

giftBox.addEventListener("click", function () {

    giftBox.classList.add("opened");

    giftTimer = setTimeout(function () {

        giftBox.style.display = "none";
        giftMessage.style.display = "block";

    }, 1500);

});

closeGiftBtn.addEventListener("click", function () {

    clearTimeout(giftTimer);

    giftOverlay.classList.remove("active");

});

// Mystery Gift Answers
const answerYes = document.getElementById("answer-yes");
const answerNo = document.getElementById("answer-no");

const giftResponse = document.getElementById("gift-response");
const responseTitle = document.getElementById("response-title");
const responseText = document.getElementById("response-text");

const giftAnswers = document.querySelector(".gift-answers");

async function sendAnswer(answer) {

    answerYes.disabled = true;
    answerNo.disabled = true;

    try {

        const response = await fetch(
            "https://formspree.io/f/maejpvnn",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    message: answer
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to send");
        }

        sessionStorage.setItem(
            "giftAnswered",
            answer.startsWith("Yes") ? "yes" : "no"
        );

        return true;

    } catch (error) {

        alert("Jawabannya belum terkirim. Coba lagi yaa.");

        answerYes.disabled = false;
        answerNo.disabled = false;

        return false;
    }
}

answerYes.addEventListener("click", async function () {

    const sent = await sendAnswer("Yes, I'd like that ⭐");

    if (!sent) return;

    responseTitle.textContent = "Really? Wkwkwk ⭐";

    responseText.textContent =
        "NICEEEEEE... Makasih yaa udah mau kenal aku lebih dekat. Just let it flow, orang tua wkwkwk.";

    giftAnswers.style.display = "none";
    giftResponse.style.display = "block";
    giftResponse.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
});

});

answerNo.addEventListener("click", async function () {

    const sent = await sendAnswer("Let's stay friends 😊");

    if (!sent) return;

    responseTitle.textContent = "It's okay 😊";

    responseText.textContent =
        "YAHHHHHHH. IT'S okeee Makasih yaa udah jujur. Kita tetep temenan kaya biasa, jangan canggung wkwkwk.";

    giftAnswers.style.display = "none";
    giftResponse.style.display = "block";
    giftResponse.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
});

});

// Opening Sound Ambience

const enableSoundBtn = document.getElementById("enable-sound");
const bellsAudio = document.getElementById("bells-audio");
const windAudio = document.getElementById("wind-audio");

let soundEnabled = false;
let ambienceFadeInterval = null;

bellsAudio.volume = 0.3;
windAudio.volume = 0.2;


enableSoundBtn.addEventListener("click", async () => {

    if (!soundEnabled) {

        try {

            bellsAudio.volume = 0;
            windAudio.volume = 0;

            await Promise.all([
                bellsAudio.play(),
                windAudio.play()
            ]);

            fadeInAmbience();

            soundEnabled = true;

            enableSoundBtn.textContent = "🔊 Sound On";
            enableSoundBtn.classList.add("enabled");

        } catch (error) {

            console.error("Audio playback failed:", error);

        }

    } else {

        bellsAudio.pause();
        windAudio.pause();

        soundEnabled = false;

        enableSoundBtn.textContent = "🔔 Enable Sound";
        enableSoundBtn.classList.remove("enabled");

    }

});

function fadeOutAmbience() {

    clearInterval(ambienceFadeInterval);

    ambienceFadeInterval = setInterval(() => {

        bellsAudio.volume = Math.max(0, bellsAudio.volume - 0.03);
        windAudio.volume = Math.max(0, windAudio.volume - 0.02);

        if (bellsAudio.volume <= 0 && windAudio.volume <= 0) {

            clearInterval(ambienceFadeInterval);
            ambienceFadeInterval = null;

            bellsAudio.pause();
            windAudio.pause();

            soundEnabled = false;
            enableSoundBtn.textContent = "🔔 Enable Sound";

        }

    }, 100);

}

function fadeInAmbience() {

    clearInterval(ambienceFadeInterval);

    bellsAudio.volume = 0;
    windAudio.volume = 0;

    ambienceFadeInterval = setInterval(() => {

        bellsAudio.volume = Math.min(0.3, bellsAudio.volume + 0.015);
        windAudio.volume = Math.min(0.2, windAudio.volume + 0.01);

        if (bellsAudio.volume >= 0.3 && windAudio.volume >= 0.2) {
            clearInterval(ambienceFadeInterval);
            ambienceFadeInterval = null;
        }

    }, 100);

}

// Christmas Melody Fade

let melodyFadeInterval = null;

function fadeInMelody() {

    clearInterval(melodyFadeInterval);

    melodyFadeInterval = setInterval(() => {

        christmasAudio.volume = Math.min(
            0.7, christmasAudio.volume + 0.035
        );

        if (christmasAudio.volume >= 0.7) {
            clearInterval(melodyFadeInterval);
            melodyFadeInterval = null;
        }

    }, 100);

}

function fadeOutMelody() {

    clearInterval(melodyFadeInterval);

    melodyFadeInterval = setInterval(() => {

        christmasAudio.volume = Math.max(
            0, christmasAudio.volume - 0.07
        );

        if (christmasAudio.volume <= 0) {
            clearInterval(melodyFadeInterval);
            melodyFadeInterval = null;
            christmasAudio.pause();
        }

    }, 100);

}

// Golden Shooting Stars

const goldenStarContainer =
    document.getElementById("shooting-stars");

function createGoldenStar() {

    const star = document.createElement("div");

    star.classList.add("golden-shooting-star");

    const length = 120 + Math.random() * 120;
    const duration = 0.9 + Math.random() * 0.7;

    star.style.setProperty(
        "--star-length", length + "px"
    );

    star.style.setProperty(
        "--star-duration", duration + "s"
    );

    star.style.top = Math.random() * 30 + "%";
    star.style.left = Math.random() * 65 + "%";

    goldenStarContainer.appendChild(star);

    star.addEventListener("animationend", () => {
        star.remove();
    });

}

function goldenStarWave() {

    const totalStars =
        3 + Math.floor(Math.random() * 3);

    for (let i = 0; i < totalStars; i++) {

        setTimeout(() => {
            createGoldenStar();
        }, i * 250);

    }

    const nextWave = 2000 + Math.random() * 2000;

    setTimeout(goldenStarWave, nextWave);

}

goldenStarWave();