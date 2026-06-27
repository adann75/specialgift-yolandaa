// =============================
// Ambil elemen
// =============================
const openBtn = document.getElementById("openBtn");
const welcome = document.getElementById("welcome");
const birthday = document.getElementById("birthday");

const loveBtn = document.getElementById("loveBtn");
const popup = document.getElementById("popup");

// =============================
// Tombol Buka Kejutan
// =============================
openBtn.onclick = function () {
    welcome.classList.add("hidden");
    birthday.classList.remove("hidden");

    startTyping();
    updateCounter();

    setInterval(updateCounter, 1000);
    setInterval(createHeart, 400);
};

// =============================
// Efek Mengetik
// =============================
const text =
"Selamat ulang tahun sayang ❤️ Semoga semua doa dan impianmu menjadi kenyataan. Terima kasih sudah menjadi bagian terindah dalam hidupku. Aku bersyukur bisa mengenalmu dan mencintaimu. Semoga kita selalu bersama sampai kapan pun. I LOVE YOU ❤️";

let index = 0;

function startTyping() {

    const typing = document.querySelector(".typing");

    function type() {

        if (index < text.length) {

            typing.innerHTML += text.charAt(index);

            index++;

            setTimeout(type, 45);

        }

    }

    type();

}

// =============================
// Lama Hubungan
// =============================
function updateCounter() {

    const startDate = new Date("2024-10-17");

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("counter").innerHTML =
        `${days} Hari ${hours} Jam ${minutes} Menit ${seconds} Detik ❤️`;

}

// =============================
// Tombol I Love You
// =============================
loveBtn.onclick = function () {

    popup.classList.remove("hidden");

};

// Klik di luar popup untuk menutup
popup.onclick = function () {

    popup.classList.add("hidden");

};

// =============================
// Animasi Hati
// =============================
function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "💙";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = (20 + Math.random() * 20) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    let pos = 100;
    let opacity = 1;

    const move = setInterval(function () {

        pos--;

        opacity -= 0.01;

        heart.style.top = pos + "vh";
        heart.style.opacity = opacity;

        if (pos < -10) {

            clearInterval(move);

            heart.remove();

        }

    }, 20);

}