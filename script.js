const title = document.getElementById("title");
const message = document.getElementById("message");

const sticker = document.getElementById("sticker");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const music = document.getElementById("music");

let yesSize = 1;
let noSize = 1;
let klik = 0;


/* =========================
   EFEK KETIK JUDUL
========================= */

const text = "Apakah kamu membenciku?";

let index = 0;

function ketik() {

    if (index < text.length) {

        title.textContent += text[index];

        index++;

        setTimeout(ketik, 90);

    }
}

ketik();


/* =========================
   MUSIK
========================= */

function mulaiMusik() {

    music.play().catch(() => {});

    document.removeEventListener("click", mulaiMusik);
}

document.addEventListener("click", mulaiMusik);


/* =========================
   TOMBOL IYA
========================= */

function jawabIya() {

    klik++;

    yesSize *= 0.72;

    noSize *= 1.22;

    yesBtn.style.transform =
        `scale(${yesSize})`;

    noBtn.style.transform =
        `scale(${noSize})`;


    if (klik === 1) {

        sticker.textContent = "🥺";

        message.textContent =
            "Serius kamu membenciku? 😭";

    }

    else if (klik === 2) {

        sticker.textContent = "😭";

        message.textContent =
            "Tolong pikirkan lagi...";

    }

    else if (klik === 3) {

        sticker.textContent = "😢";

        message.textContent =
            "Aku jadi sedih nih...";

    }

    else if (klik === 4) {

        sticker.textContent = "💔";

        message.textContent =
            "Tombol Iya makin kecil loh 😭";

    }

    else {

        sticker.textContent = "😭💔";

        message.textContent =
            "Kenapa masih pilih Iyaaa 😭";

    }

    buatHati(2);
}


/* =========================
   TOMBOL TIDAK
========================= */

function jawabTidak() {

    sticker.textContent = "🥰";

    title.textContent =
        "Aku tahu kamu nggak membenciku ❤️";

    message.textContent =
        "Jawaban yang sangat tepat 😎❤️";

    yesBtn.style.display = "none";

    noBtn.textContent =
        "Aku tahu kamu sayang ❤️";

    noBtn.style.transform =
        "scale(1.25)";

    buatHatiBanyak();

}


/* =========================
   HATI TERBANG
========================= */

function buatHati(jumlah = 1) {

    for (let i = 0; i < jumlah; i++) {

        const heart =
            document.createElement("div");

        heart.className = "heart";

        const jenis = [
            "❤️",
            "💕",
            "💗",
            "💖",
            "💓"
        ];

        heart.textContent =
            jenis[Math.floor(Math.random() * jenis.length)];

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.fontSize =
            (18 + Math.random() * 25) + "px";

        heart.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        document.getElementById("hearts")
            .appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 6000);
    }
}


/* =========================
   BANYAK HATI
========================= */

function buatHatiBanyak() {

    for (let i = 0; i < 30; i++) {

        setTimeout(() => {

            buatHati();

        }, i * 100);

    }
}


/* =========================
   HUJAN HATI OTOMATIS
========================= */

setInterval(() => {

    buatHati();

}, 1000);