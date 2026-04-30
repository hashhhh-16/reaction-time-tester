let startTime;
let isGreen = false;
let gameStarted = false;

let box = document.getElementById("box");
let text = document.getElementById("text");

let bestEl = document.getElementById("best");
let avgEl = document.getElementById("avg");

// 🏆 Load data
let bestScore = Number(localStorage.getItem("bestScore")) || 0;
let totalTime = Number(localStorage.getItem("totalTime")) || 0;
let attempts = Number(localStorage.getItem("attempts")) || 0;

// 🔊 Sounds
let clickSound = new Audio("click.mp3");
let goSound = new Audio("go.mp3");

// 🎬 Number animation
function animateNumber(element, finalValue) {
    let current = 0;
    let increment = Math.ceil(finalValue / 30);

    let interval = setInterval(() => {
        current += increment;

        if (current >= finalValue) {
            current = finalValue;
            clearInterval(interval);
        }

        element.textContent = current + " ms ⚡";
    }, 20);
}

// 🟢 Init HUD
bestEl.textContent = bestScore ? bestScore + " ms" : "--";
avgEl.textContent = attempts ? Math.floor(totalTime / attempts) + " ms" : "--";

text.innerHTML = `<div class="result-main">CLICK TO START</div>`;

box.addEventListener("click", function() {

    // ❌ TOO EARLY CLICK
    if (gameStarted && !isGreen) {
        text.innerHTML = `<div class="result-main" style="color:red">TOO SOON 😤</div>`;

        box.classList.add("shake");
        setTimeout(() => box.classList.remove("shake"), 200);

        return;
    }

    // ✅ CORRECT CLICK
    if (isGreen) {
        let reactionTime = Date.now() - startTime;

        clickSound.play();

        // 🏆 Best score
        let isNewBest = false;
        if (!bestScore || reactionTime < bestScore) {
            bestScore = reactionTime;
            localStorage.setItem("bestScore", bestScore);
            isNewBest = true;
        }

        // 📊 Stats
        totalTime += reactionTime;
        attempts++;

        localStorage.setItem("totalTime", totalTime);
        localStorage.setItem("attempts", attempts);

        let average = Math.floor(totalTime / attempts);

        // 🎯 Performance system
        let performanceText = "";
        let performanceClass = "";

        if (reactionTime < 250) {
            performanceText = "⚡ INSANE";
            performanceClass = "perf-insane";
        } else if (reactionTime < 400) {
            performanceText = "🔥 FAST";
            performanceClass = "perf-fast";
        } else if (reactionTime < 600) {
            performanceText = "🙂 OKAY";
            performanceClass = "perf-ok";
        } else {
            performanceText = "🐢 SLOW";
            performanceClass = "perf-slow";
        }

        // 🎨 RESET TO NORMAL HUD
        box.style.background = "rgba(10, 20, 50, 0.4)";
        box.style.boxShadow = "0 0 15px rgba(0,255,255,0.2)";

        // ✨ RESULT UI
        text.innerHTML = `
            <div class="result-main ${performanceClass}" id="num">0 ms ⚡</div>
            <div class="performance-label">${performanceText}</div>
        `;

        if (isNewBest) {
            text.innerHTML += `<div class="performance-label">🔥 NEW BEST!</div>`;
        }

        // 🎬 Animate number
        let el = document.getElementById("num");
        animateNumber(el, reactionTime);

        // 🏆 Update HUD
        bestEl.textContent = bestScore + " ms";
        avgEl.textContent = average + " ms";

        isGreen = false;
        gameStarted = false;
        return;
    }

    // 🚀 START GAME (RED STATE)
    gameStarted = true;

    box.style.background = "rgba(50, 0, 0, 0.6)";
    box.style.boxShadow = "0 0 40px red";

    text.innerHTML = `<div class="result-main" style="color:red">WAIT...</div>`;

    let delay = Math.random() * 3000 + 2000;

    setTimeout(() => {

        // 🟢 GREEN STATE
        box.style.background = "rgba(0, 50, 20, 0.6)";
        box.style.boxShadow = "0 0 50px lime";

        text.innerHTML = `<div class="result-main" style="color:#00ff9f">CLICK NOW!</div>`;

        goSound.play();

        startTime = Date.now();
        isGreen = true;

    }, delay);
});

// ⌨️ Reset with R
document.addEventListener("keydown", function(e) {
    if (e.key.toLowerCase() === "r") {
        localStorage.clear();
        location.reload();
    }
});