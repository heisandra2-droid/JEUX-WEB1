const LEVELS = [
    { letters: ["L", "L", "E", "S", "E"], words: ["SEL", "LES", "ELLES"], colors: ["#FF6B9D", "#FF8FB1", "#FFC2D4"] },
    { letters: ["P", "A", "R", "C", "E"], words: ["PAR", "CARE", "RAPÉ"], colors: ["#FF9A5C", "#FFB085", "#FFCBA4"] },
    { letters: ["M", "I", "N", "A", "E"], words: ["MAIN", "AMIE", "ANIME"], colors: ["#A78BFA", "#C4B5FD", "#DDD6FE"] },
    { letters: ["N", "O", "D", "U", "E"], words: ["DON", "DOUE", "NOUED"], colors: ["#34D399", "#6EE7B7", "#A7F3D0"] },
    { letters: ["V", "I", "E", "S", "A"], words: ["VIE", "VASE", "AVIES"], colors: ["#FBBF24", "#FCD34D", "#FDE68A"] },
    { letters: ["P", "L", "U", "S", "E"], words: ["PLUS", "SEUL", "PULSES"], colors: ["#F472B6", "#F9A8D4", "#FBCFE8"] },
    { letters: ["B", "S", "N", "I", "E"], words: ["NIE", "BIEN", "BIENS"], colors: ["#60A5FA", "#93C5FD", "#BFDBFE"] },
    { letters: ["D", "E", "R", "A", "I"], words: ["AIR", "DIRE", "RAIDE"], colors: ["#FB7185", "#FDA4AF", "#FECDD3"] },
    { letters: ["G", "R", "A", "I", "N"], words: ["AIR", "AGIR", "GRAIN"], colors: ["#2DD4BF", "#5EEAD4", "#99F6E4"] },
    { letters: ["C", "H", "A", "R", "i"], words: ["CHAR", "HAIR", "CHAIR"], colors: ["#C084FC", "#D8B4FE", "#EDE9FE"] }
];

let currentLevel = 0;
let currentWord = "";
let currentBoxIdx = 0;
let found = [];

function renderLevel() {
    const lvl = LEVELS[currentLevel];
    currentWord = "";
    currentBoxIdx = 0;
    found = Array(lvl.words.length).fill(false);

    document.getElementById("level-badge").textContent = `Level ${currentLevel + 1}`;
    document.getElementById("progress-fill").style.width = (currentLevel / 10 * 100) + "%";

    const circle = document.getElementById("circle");
    circle.innerHTML = "";
    const pos = ["l1", "l2", "l3", "l4", "l5"];
    lvl.letters.forEach((ch, i) => {
        const el = document.createElement("div");
        el.className = `letter ${pos[i]}`;
        el.textContent = ch;
        el.addEventListener("click", () => addLetter(el, ch));
        circle.appendChild(el);
    });

    const panel = document.getElementById("words-panel");
    panel.innerHTML = "";
    lvl.words.forEach((_, wi) => {
        const box = document.createElement("div");
        box.className = "word-box";
        box.id = `box-${wi}`;
        const pw = document.createElement("div");
        pw.className = "player-word";
        pw.id = `display-${wi}`;
        box.appendChild(pw);
        panel.appendChild(box);
    });
}

function addLetter(el, ch) {
    if (currentBoxIdx >= LEVELS[currentLevel].words.length) return;
    if (found[currentBoxIdx]) {
        currentBoxIdx++;
        if (currentBoxIdx >= LEVELS[currentLevel].words.length) return;
    }
    currentWord += ch;
    document.getElementById(`display-${currentBoxIdx}`).textContent = currentWord;
    el.classList.add("active");
}

function clearWord() {
    currentWord = "";
    const disp = document.getElementById(`display-${currentBoxIdx}`);
    if (disp) disp.textContent = "";
    document.querySelectorAll(".letter").forEach(l => l.classList.remove("active"));
}

function validateWord() {
    const lvl = LEVELS[currentLevel];
    while (currentBoxIdx < lvl.words.length && found[currentBoxIdx]) currentBoxIdx++;
    if (currentBoxIdx >= lvl.words.length) return;

    const box = document.getElementById(`box-${currentBoxIdx}`);
    const normalize = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
    const target = normalize(lvl.words[currentBoxIdx]);
    const input = normalize(currentWord);

    if (input === target) {
        const colors = lvl.colors;
        box.style.background = `linear-gradient(135deg, ${colors[currentBoxIdx % colors.length]}, ${colors[(currentBoxIdx + 1) % colors.length]})`;
        box.style.border = "2px solid rgba(255,255,255,0.4)";
        box.style.boxShadow = `0 4px 20px rgba(0,0,0,0.2)`;
        box.querySelector(".player-word").textContent = lvl.words[currentBoxIdx];
        box.querySelector(".player-word").style.color = "white";
        found[currentBoxIdx] = true;

        document.querySelectorAll(".letter").forEach(l => l.classList.remove("active"));
        currentWord = "";

        currentBoxIdx++;
        while (currentBoxIdx < lvl.words.length && found[currentBoxIdx]) currentBoxIdx++;

        if (found.every(Boolean)) {
            launchConfetti();
            setTimeout(() => {
                if (currentLevel + 1 < LEVELS.length) {
                    currentLevel++;
                    renderLevel();
                } else {
                    showEndScreen();
                }
            }, 1400);
        }
    } else {
        box.classList.add("error");
        setTimeout(() => box.classList.remove("error"), 400);
    }
}

function launchConfetti(count = 100) {
    for (let i = 0; i < count; i++) {
        const c = document.createElement("div");
        c.className = "confetti-piece";
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = `hsl(${Math.random() * 360},90%,60%)`;
        c.style.animationDuration = (Math.random() * 2 + 2) + "s";
        c.style.animationDelay = Math.random() * 0.8 + "s";
        document.body.appendChild(c);
        setTimeout(() => c.remove(), 5000);
    }
}

function showEndScreen() {
    launchConfetti(200);
    document.getElementById("game-screen").style.display = "none";
    const endScreen = document.getElementById("end-screen");
    endScreen.style.display = "block";

    const grid = document.getElementById("levels-grid");
    grid.innerHTML = "";

    LEVELS.forEach((lvl, li) => {
        const card = document.createElement("div");
        card.className = "level-card";
        card.style.animationDelay = (li * 0.08) + "s";

        const mc = document.createElement("div");
        mc.className = "mini-circle";
        const mpos = ["ml1", "ml2", "ml3", "ml4", "ml5"];
        lvl.letters.forEach((ch, i) => {
            const ml = document.createElement("div");
            ml.className = `mini-letter ${mpos[i]}`;
            ml.textContent = ch;
            mc.appendChild(ml);
        });

        const info = document.createElement("div");
        info.className = "card-info";
        info.innerHTML = `<div class="card-level">Level ${li + 1}</div>`;
        const wordsDiv = document.createElement("div");
        wordsDiv.className = "card-words";
        lvl.words.forEach((w, wi) => {
            const wb = document.createElement("div");
            wb.className = "card-word-box";
            wb.textContent = w;
            wb.style.background = lvl.colors[wi % lvl.colors.length];
            wb.style.color = "white";
            wordsDiv.appendChild(wb);
        });
        info.appendChild(wordsDiv);
        info.innerHTML += `<div class="finished-badge">Finished ✓</div>`;

        card.appendChild(mc);
        card.appendChild(info);
        grid.appendChild(card);
    });
}

function restartGame() {
    currentLevel = 0;
    document.getElementById("end-screen").style.display = "none";
    document.getElementById("game-screen").style.display = "flex";
    renderLevel();
}

renderLevel();