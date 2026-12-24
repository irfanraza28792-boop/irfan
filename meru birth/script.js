// ============================================
// MERU - BIRTHDAY SURPRISE
// CLEAN NAVIGATION
// ============================================

let currentSlide = 1;


// SHOW A SLIDE
function showSlide(number) {

    const slides = document.querySelectorAll(".slide");
    const previous = currentSlide;

    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    const target = document.getElementById("slide" + number);

    if (target) {
        target.classList.add("active");
        currentSlide = number;

        // leaving the cake room: stop its song and timers
        if (previous === 5 && number !== 5 && window.stopCakeScene) window.stopCakeScene();

        // entering the cake room: start the blast
        if (number === 5 && window.startCakeScene) window.startCakeScene();

        document.body.classList.toggle("final-on", number === 6);

        if (number === 6) setTimeout(createFireworks, 350);
    }
}


// NEXT SLIDE
function nextSlide() {

    if (currentSlide < 6) {
        showSlide(currentSlide + 1);
    }

}


// ============================================
// WAIT UNTIL HTML IS LOADED
// ============================================

document.addEventListener("DOMContentLoaded", function() {

    // FIRST BUTTON
    const startButton =
        document.getElementById("startButton");

    if (startButton) {

        startButton.addEventListener("click", function() {

            console.log("FIRST BUTTON CLICKED");

            showSlide(2);

        });

    }


    // SLIDE 3 → SLIDE 4
    const surpriseButton =
        document.getElementById("surpriseButton");

    if (surpriseButton) {

        surpriseButton.addEventListener("click", function() {

            showSlide(4);
            createConfetti(60);

        });

    }


});


// ============================================
// CONFETTI
// ============================================

function createConfetti(amount) {

    const symbols = [
        "❤️",
        "💗",
        "✨",
        "🌸",
        "🎉"
    ];


    for (let i = 0; i < amount; i++) {

        const piece =
            document.createElement("div");

        piece.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];

        piece.style.position = "fixed";

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.top = "-30px";

        piece.style.fontSize =
            12 + Math.random() * 20 + "px";

        piece.style.zIndex = "99999";

        piece.style.pointerEvents = "none";


        document.body.appendChild(piece);


        piece.animate(
            [
                {
                    transform:
                        "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform:
                        "translateY(110vh) rotate(500deg)",
                    opacity: 0
                }
            ],
            {
                duration:
                    2000 +
                    Math.random() * 2500,

                easing: "ease-out"
            }
        );


        setTimeout(function() {

            piece.remove();

        }, 5000);

    }

}


// ============================================
// RESTART
// ============================================

function restart() {

    location.reload();

}



/* =========================================
   ENTRY SCREEN → FIRST SLIDE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const entryScreen = document.getElementById("entryScreen");
    const enterButton = document.getElementById("enterSurprise");

    if (!entryScreen || !enterButton) {
        console.log("Entry elements not found.");
        return;
    }

    enterButton.addEventListener("click", function () {

        console.log("OPEN BUTTON CLICKED");

        // Hide the extra entry
        entryScreen.classList.add("hide");

        // Show your existing first slide
        const firstSlide = document.getElementById("slide1");

        if (firstSlide) {
            firstSlide.classList.add("active");
        }

        // Remove entry completely after animation
        setTimeout(function () {
            entryScreen.style.display = "none";
        }, 800);

    });

});


/* =========================================
   ENTRY SCREEN — BIRTHDAY DECORATION BUILDER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const decor = document.querySelector(".bday-decor");
    if (!decor) return;

    const NS = "http://www.w3.org/2000/svg";
    const FLAGS = ["#f4a6c0", "#f6dcc3", "#c9a0ec", "#ffd27a", "#ff8fb8", "#fff1c9"];
    const GLOW = ["#ffe3a3", "#ffc2d6", "#e3ccff", "#fff1c9"];
    const rnd = (a, b) => a + Math.random() * (b - a);

    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "garland");
    decor.appendChild(svg);

    function drawGarland() {

        const W = window.innerWidth, small = W < 700;
        const swags = small ? 2 : 4, seg = W / swags;
        let h = "";

        for (let k = 0; k < swags; k++) {

            const x0 = k * seg, y0 = 12, sag = small ? 34 : 52;

            h += '<path d="M' + x0 + ' ' + y0 + 'Q' + (x0 + seg / 2) + ' ' + (y0 + 2 * sag) + ' ' + (x0 + seg) + ' ' + y0 +
                '" fill="none" stroke="#e6c9a8" stroke-width="1.6" opacity=".85"/>';

            const n = Math.round(seg / (small ? 44 : 58));

            for (let i = 1; i < n; i++) {
                const t = i / n, x = x0 + seg * t, y = y0 + 4 * sag * t * (1 - t);
                const a = Math.atan(4 * sag * (1 - 2 * t) / seg) * 180 / Math.PI;
                h += '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')"><path d="M-19 0H19L0 ' +
                    (small ? 38 : 48) + 'Z" fill="' + FLAGS[(k * 7 + i) % FLAGS.length] +
                    '" stroke="rgba(0,0,0,.25)" stroke-width=".6"/></g>';
            }

            const ly = small ? 78 : 92, ls = small ? 16 : 24;

            h += '<path d="M' + x0 + ' ' + ly + 'Q' + (x0 + seg / 2) + ' ' + (ly + 2 * ls) + ' ' + (x0 + seg) + ' ' + ly +
                '" fill="none" stroke="#7a5a43" stroke-width="1.2"/>';

            const m = Math.round(seg / 32);

            for (let i = 0; i <= m; i++) {
                const t = i / m, x = x0 + seg * t, y = ly + 4 * ls * t * (1 - t) + 4;
                const c = GLOW[(i + k) % GLOW.length], dl = (Math.random() * 2.6).toFixed(2);
                h += '<g class="bulb" style="animation-delay:' + dl + 's"><circle cx="' + x + '" cy="' + y + '" r="10" fill="' + c +
                    '" opacity=".28"/><circle cx="' + x + '" cy="' + y + '" r="3.8" fill="' + c + '"/></g>';
            }
        }

        svg.setAttribute("width", W);
        svg.setAttribute("height", small ? 150 : 190);
        svg.innerHTML = h;
    }

    drawGarland();
    window.addEventListener("resize", drawGarland);


    // BALLOONS
    const BC = [
        ["#ffd1e1", "#ff7fae", "#b8326a"], ["#f1d4ff", "#b987e8", "#6b3aa5"], ["#fff1d0", "#f0c27a", "#a8742a"],
        ["#ffc9d6", "#ee6a8f", "#9c2146"], ["#e8dcff", "#9f8cff", "#4e3aa8"], ["#ffe4c9", "#e6ac96", "#a1604c"]
    ];
    const SPOTS = [[1, 6, 118], [9, -4, 96], [4, 26, 104], [12, 20, 88], [0, 44, 84], [8, 40, 74]];

    [0, 1].forEach(function (side) {
        SPOTS.forEach(function (p, i) {
            const b = document.createElement("div"), c = BC[(i + side * 3) % BC.length];
            b.className = "bln"; b.dataset.i = i;
            b.style[side ? "right" : "left"] = p[0] + "vw";
            b.style.bottom = p[1] + "vh";
            b.style.setProperty("--s", p[2] + "px");
            b.style.setProperty("--c1", c[0]); b.style.setProperty("--c2", c[1]); b.style.setProperty("--c3", c[2]);
            b.style.setProperty("--r", (side ? 1 : -1) * rnd(2, 7) + "deg");
            b.style.setProperty("--d", rnd(4, 7) + "s");
            b.style.animationDelay = -rnd(0, 5) + "s";
            decor.appendChild(b);
        });
    });


    // BOKEH LIGHTS
    for (let i = 0; i < 16; i++) {
        const o = document.createElement("i"), s = rnd(20, 70);
        o.className = "bokeh";
        o.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + rnd(0, 100) + "%;top:" + rnd(10, 95) + "%;background:" +
            GLOW[i % GLOW.length] + ";animation-duration:" + rnd(10, 18) + "s;animation-delay:-" + rnd(0, 10) + "s";
        decor.appendChild(o);
    }


    // SLOW CONFETTI
    for (let i = 0; i < 26; i++) {
        const f = document.createElement("span");
        f.className = "confetti-bit";
        f.style.cssText = "left:" + rnd(0, 100) + "%;background:" + FLAGS[i % FLAGS.length] + ";animation-duration:" +
            rnd(9, 18) + "s;animation-delay:-" + rnd(0, 18) + "s;transform:rotate(" + rnd(0, 180) + "deg)";
        decor.appendChild(f);
    }

});


/* =========================================
   CURTAIN OPENING
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const curtain = document.getElementById("curtainScreen");
    const btn = document.getElementById("openCurtains");

    if (!curtain || !btn) return;

    let opened = false;

    function openCurtains() {

        if (opened) return;
        opened = true;

        curtain.classList.add("open");

        setTimeout(function () {
            curtain.classList.add("done");
        }, 2900);

    }

    btn.addEventListener("click", openCurtains);
    curtain.addEventListener("click", openCurtains);

});


/* =========================================
   FINAL SLIDE — SPARKLES + FIREWORKS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const box = document.getElementById("finalSparkles");
    if (!box) return;

    const marks = ["✦", "✧", "·", "✦"];

    for (let i = 0; i < 34; i++) {

        const s = document.createElement("span");

        s.className = "twinkle";
        s.textContent = marks[i % marks.length];
        s.style.left = Math.random() * 100 + "%";
        s.style.top = Math.random() * 100 + "%";
        s.style.fontSize = 8 + Math.random() * 16 + "px";
        s.style.animationDelay = "-" + Math.random() * 3 + "s";
        s.style.animationDuration = 2 + Math.random() * 2.5 + "s";

        box.appendChild(s);

    }

});


function createFireworks() {

    const colors = ["#ffd27a", "#ff7fae", "#c9a0ec", "#fff3c9", "#ff9aa8"];

    for (let b = 0; b < 6; b++) {

        setTimeout(function () {

            const cx = window.innerWidth * (0.15 + Math.random() * 0.7);
            const cy = window.innerHeight * (0.12 + Math.random() * 0.38);

            for (let i = 0; i < 26; i++) {

                const dot = document.createElement("div");
                const angle = (Math.PI * 2 * i) / 26;
                const dist = 70 + Math.random() * 70;
                const color = colors[Math.floor(Math.random() * colors.length)];

                dot.style.cssText =
                    "position:fixed;width:5px;height:5px;border-radius:50%;pointer-events:none;z-index:99999;" +
                    "left:" + cx + "px;top:" + cy + "px;background:" + color + ";box-shadow:0 0 8px " + color;

                document.body.appendChild(dot);

                if (dot.animate) {
                    dot.animate(
                        [
                            { transform: "translate(0,0) scale(1)", opacity: 1 },
                            { transform: "translate(" + Math.cos(angle) * dist + "px," + Math.sin(angle) * dist + "px) scale(.3)", opacity: 0 }
                        ],
                        { duration: 1300 + Math.random() * 500, easing: "cubic-bezier(.1,.7,.3,1)" }
                    );
                }

                setTimeout(function () { dot.remove(); }, 1900);

            }

        }, b * 550);

    }

}


/* =========================================
   SLIDE 4 — STYLISH PHOTO GALLERY
   (add or change photos and captions here)
========================================= */

const GALLERY = [
    { src: "oo.png",    cap: "Meri favourite muskurahat 💗" },
    { src: "eyes.png",  cap: "In aankhon mein ek poori duniya ✨" },
    { src: "birth.png", cap: "Teri khamoshi bhi khoobsurat 🌙" },
    { src: "ott.png",   cap: "Tere bina adhoora main 🤍" }
];

document.addEventListener("DOMContentLoaded", function () {

    const grid = document.getElementById("galGrid");
    const box = document.getElementById("lightbox");

    if (!grid || !box) return;

    const tilt = [-5, 4, -3, 6, -4, 3];

    GALLERY.forEach(function (p, i) {

        const fig = document.createElement("figure");

        fig.className = "pol";
        fig.style.setProperty("--r", tilt[i % tilt.length] + "deg");
        fig.style.animationDelay = (0.2 + i * 0.18) + "s";

        fig.innerHTML =
            '<span class="tape"></span>' +
            '<div class="pol-img"><img src="' + p.src + '" alt=""></div>' +
            '<figcaption>' + p.cap + '</figcaption>';

        fig.querySelector("img").onerror = function () { fig.remove(); };

        fig.addEventListener("click", function () {
            document.getElementById("lbImg").src = p.src;
            document.getElementById("lbCap").textContent = p.cap;
            box.classList.add("show");
        });

        grid.appendChild(fig);

    });

    box.addEventListener("click", function () {
        box.classList.remove("show");
    });

});


/* =========================================
   SLIDE 5 — BLAST, DECORATED ROOM, CAKE, SONG
========================================= */

// Optional: put your own song file here, e.g. "song.mp3".
// Leave it empty to hear the built-in Happy Birthday melody.
const SONG_FILE = "";

(function () {

    const $ = function (id) { return document.getElementById(id); };
    const rnd = function (a, b) { return a + Math.random() * (b - a); };
    const NS = "http://www.w3.org/2000/svg";

    let timers = [], ac = null, master = null, songEl = null;
    let blown = false, micStream = null;

    function later(fn, ms) { timers.push(setTimeout(fn, Math.max(0, ms))); }


    // ---------- AUDIO ----------
    function audio() {
        try {
            if (!ac) {
                ac = new (window.AudioContext || window.webkitAudioContext)();
                master = ac.createGain();
                master.gain.value = 0.9;
                master.connect(ac.destination);
            }
            if (ac.state === "suspended") ac.resume();
        } catch (e) { ac = null; }
        return ac;
    }

    function tone(freq, t, dur, vol, type) {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type || "triangle";
        o.frequency.value = freq;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(master);
        o.start(t); o.stop(t + dur + 0.05);
    }

    function boom() {
        const a = audio(); if (!a) return;
        const t = a.currentTime, len = a.sampleRate * 0.7;
        const buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
        const n = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
        n.buffer = buf; f.type = "lowpass";
        f.frequency.setValueAtTime(2200, t);
        f.frequency.exponentialRampToValueAtTime(120, t + 0.6);
        g.gain.setValueAtTime(0.9, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
        n.connect(f); f.connect(g); g.connect(master); n.start(t);
        const o = a.createOscillator(), og = a.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(140, t);
        o.frequency.exponentialRampToValueAtTime(40, t + 0.5);
        og.gain.setValueAtTime(0.9, t);
        og.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
        o.connect(og); og.connect(master); o.start(t); o.stop(t + 0.7);
    }

    function chime() {
        const a = audio(); if (!a) return;
        [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, a.currentTime + i * 0.09, 1.2, 0.12, "sine"); });
    }


    // ---------- HAPPY BIRTHDAY SONG ----------
    const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
    const BASS = [130.81, 98, 130.81, 174.61];
    const LINES = [
        { t: "Happy birthday to you", n: [["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2]] },
        { t: "Happy birthday to you", n: [["G4", .75], ["G4", .25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2]] },
        { t: "Happy birthday dear <b>Meru</b>", n: [["G4", .75], ["G4", .25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 1]] },
        { t: "Happy birthday to you", n: [["F5", .75], ["F5", .25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 2]] }
    ];

    function hint(html) { const h = $("cakeHint"); if (h) h.innerHTML = html; }

    function endHappy() {
        hint("Happy Birthday, <b>Meru</b> ❤️");
        later(function () { const b = $("cakeNext"); if (b) b.classList.add("show"); }, 1500);
    }

    function playSong() {

        if (SONG_FILE) {
            try { songEl = new Audio(SONG_FILE); songEl.play().catch(function () {}); } catch (e) {}
            LINES.forEach(function (L, i) { later(function () { hint(L.t); }, 300 + i * 3500); });
            later(endHappy, 14500);
            return;
        }

        const a = audio(), beat = 0.52;

        if (!a) {
            LINES.forEach(function (L, i) { later(function () { hint(L.t); }, 300 + i * 3300); });
            later(endHappy, 13800);
            return;
        }

        let t = a.currentTime + 0.3;

        LINES.forEach(function (L, li) {

            const start = t;

            later(function () { hint(L.t); }, (start - a.currentTime) * 1000);

            L.n.forEach(function (x) {
                const d = x[1] * beat;
                tone(N[x[0]], t, d * 1.6, 0.16, "triangle");
                tone(N[x[0]] * 2, t, d * 1.2, 0.05, "sine");
                t += d;
            });

            tone(BASS[li], start, t - start, 0.1, "sine");
            tone(BASS[li] * 2, start, t - start, 0.05, "sine");

        });

        later(endHappy, (t - a.currentTime) * 1000 + 400);

    }


    // ---------- ROOM DECORATION ----------
    const FLAGS = ["#f4a6c0", "#f6dcc3", "#c9a0ec", "#ffd27a", "#ff8fb8", "#fff1c9"];
    const GLOW = ["#ffe3a3", "#ffc2d6", "#e3ccff", "#fff1c9"];
    const BC = [
        ["#ffd1e1", "#ff7fae", "#b8326a"], ["#f1d4ff", "#b987e8", "#6b3aa5"], ["#fff1d0", "#f0c27a", "#a8742a"],
        ["#ffc9d6", "#ee6a8f", "#9c2146"], ["#e8dcff", "#9f8cff", "#4e3aa8"], ["#ffe4c9", "#e6ac96", "#a1604c"]
    ];

    function buildBanner() {

        const svg = $("roomBanner");
        if (!svg) return;

        const W = window.innerWidth, small = W < 700;
        const sag = small ? 40 : 62, slots = 15, word = "HAPPY BIRTHDAY";
        let h = '<path d="M0 10Q' + (W / 2) + ' ' + (10 + 2 * sag) + ' ' + W + ' 10" fill="none" stroke="#e6c9a8" stroke-width="2"/>';

        for (let i = 0; i < slots; i++) {

            const ch = word[i];
            if (!ch || ch === " ") continue;

            const t = (i + 0.5) / slots, x = W * t, y = 10 + 4 * sag * t * (1 - t);
            const a = Math.atan(4 * sag * (1 - 2 * t) / W) * 180 / Math.PI;
            const fw = small ? 17 : 24, fh = small ? 40 : 56;

            h += '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' +
                '<path d="M' + (-fw) + ' 0H' + fw + 'L0 ' + fh + 'Z" fill="' + FLAGS[i % FLAGS.length] + '" stroke="rgba(0,0,0,.25)" stroke-width=".7"/>' +
                '<text x="0" y="' + (fh * 0.42) + '" text-anchor="middle" font-size="' + (small ? 16 : 22) + '" font-weight="800" fill="#5a2347" font-family="Georgia,serif">' + ch + '</text></g>';

        }

        const ly = 10 + 2 * sag + (small ? 40 : 62), ls = small ? 14 : 20;
        h += '<path d="M0 ' + ly + 'Q' + (W / 2) + ' ' + (ly + 2 * ls) + ' ' + W + ' ' + ly + '" fill="none" stroke="#7a5a43" stroke-width="1.3"/>';

        const m = Math.round(W / 34);

        for (let i = 0; i <= m; i++) {
            const t = i / m, x = W * t, y = ly + 4 * ls * t * (1 - t) + 4;
            const c = GLOW[i % GLOW.length];
            h += '<g class="bulb" style="animation-delay:' + (Math.random() * 2.6).toFixed(2) + 's"><circle cx="' + x + '" cy="' + y + '" r="10" fill="' + c + '" opacity=".28"/><circle cx="' + x + '" cy="' + y + '" r="3.8" fill="' + c + '"/></g>';
        }

        svg.setAttribute("width", W);
        svg.setAttribute("height", ly + 60);
        svg.innerHTML = h;

    }

    function makeBalloon(parent, side, spot, i, extra) {
        const b = document.createElement("div"), c = BC[(i + side * 3) % BC.length];
        b.className = "bln"; b.dataset.i = i;
        b.style[side ? "right" : "left"] = spot[0] + "vw";
        b.style.bottom = spot[1] + "vh";
        b.style.setProperty("--s", spot[2] + "px");
        b.style.setProperty("--c1", c[0]); b.style.setProperty("--c2", c[1]); b.style.setProperty("--c3", c[2]);
        b.style.setProperty("--r", (side ? 1 : -1) * rnd(2, 7) + "deg");
        b.style.setProperty("--d", rnd(4, 7) + "s");
        b.style.animationDelay = -rnd(0, 5) + "s";
        parent.appendChild(b);
        return b;
    }

    function buildBalloons() {
        const box = $("roomBalloons");
        if (!box) return;
        box.innerHTML = "";
        const SPOTS = [[1, 30, 104], [8, 26, 88], [3, 48, 92], [12, 44, 76], [0, 14, 80], [7, 8, 70]];
        [0, 1].forEach(function (side) {
            SPOTS.forEach(function (p, i) { makeBalloon(box, side, p, i); });
        });
    }

    function releaseBalloons() {
        const box = $("roomBalloons");
        if (!box) return;
        box.querySelectorAll(".bln").forEach(function (b, i) {
            b.style.setProperty("--fly", rnd(4.5, 7) + "s");
            b.style.animationDelay = (i * 0.12) + "s";
            b.classList.add("fly");
        });
        for (let i = 0; i < 12; i++) {
            const b = makeBalloon(box, i % 2, [rnd(0, 88), -18, rnd(54, 90)], i, true);
            b.style[i % 2 ? "right" : "left"] = rnd(2, 86) + "vw";
            b.style.setProperty("--fly", rnd(5, 8) + "s");
            b.style.animationDelay = rnd(0, 1.6) + "s";
            b.classList.add("fly");
        }
    }


    // ---------- SCENE ----------
    function candlesOut() {
        document.querySelectorAll("#bigCake .bc-candles i").forEach(function (c, i) {
            later(function () { c.classList.add("out"); }, i * 150);
        });
    }

    function blow() {

        const room = $("cakeRoom");
        if (blown || !room || !room.classList.contains("cake-in")) return;
        blown = true;

        stopMic();
        candlesOut();

        later(function () {
            room.classList.add("party");
            createConfetti(170);
            createFireworks();
            releaseBalloons();
            hint("");
            playSong();
        }, 900);

        later(function () { createFireworks(); createConfetti(80); }, 3600);
        later(function () { createFireworks(); createConfetti(80); }, 7200);

    }

    function stopMic() {
        if (micStream) { micStream.getTracks().forEach(function (t) { t.stop(); }); micStream = null; }
    }

    window.stopCakeScene = function () {
        timers.forEach(clearTimeout);
        timers = [];
        stopMic();
        if (songEl) { try { songEl.pause(); } catch (e) {} songEl = null; }
        if (ac) { try { ac.close(); } catch (e) {} ac = null; master = null; }
    };

    window.startCakeScene = function () {

        window.stopCakeScene();
        blown = false;

        const room = $("cakeRoom");
        if (!room) return;

        room.className = "cake-room";
        $("cakeNext").classList.remove("show");
        $("cakeUi").classList.remove("show");
        document.querySelectorAll("#bigCake .bc-candles i").forEach(function (c) { c.classList.remove("out"); });
        hint("Close your eyes, make a wish…<br>then blow the candles or tap the cake");

        buildBanner();
        buildBalloons();
        audio();

        void room.offsetWidth;
        room.classList.add("boom");
        boom();

        later(function () { room.classList.add("lit"); }, 350);
        later(function () { createFireworks(); createConfetti(60); }, 600);
        later(function () { room.classList.add("cake-in"); chime(); }, 1900);
        later(function () { $("cakeUi").classList.add("show"); }, 3200);

    };

    document.addEventListener("DOMContentLoaded", function () {

        const cake = $("bigCake");
        if (cake) cake.addEventListener("click", blow);

        window.addEventListener("resize", function () {
            if (currentSlide === 5) buildBanner();
        });

        const mic = $("cakeMic");

        if (mic) mic.addEventListener("click", async function () {

            audio();

            try {

                micStream = await navigator.mediaDevices.getUserMedia({ audio: true });

                const mc = new (window.AudioContext || window.webkitAudioContext)();
                const an = mc.createAnalyser();
                an.fftSize = 512;
                mc.createMediaStreamSource(micStream).connect(an);

                const data = new Uint8Array(an.fftSize);
                let hits = 0;

                hint("Listening… blow gently ✨");

                (function listen() {

                    if (blown || currentSlide !== 5) { stopMic(); mc.close(); return; }

                    an.getByteTimeDomainData(data);

                    let peak = 0;
                    for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i] - 128));

                    hits = peak > 80 ? hits + 1 : 0;

                    if (hits > 3) blow(); else requestAnimationFrame(listen);

                })();

            } catch (e) {
                hint("Microphone is off.<br>Just tap the cake ✨");
            }

        });

    });

})();