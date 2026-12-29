/* ========= UBAH DI SINI ========= */
const DATA = {
  nama: "Fajar Putri Utami",
  username: "uti",
  password: "iibeeyy",
  surat: `selamat ulang tahun uti,

Hari ini aku merayakan hadirmu di saat semua orang tertidur, dan aku jadi orang yang paling bersyukur.

Semoga kamu selalu sehat, bahagia, dan semua impianmu satu per satu jadi nyata.

Terima kasih sudah ada. Aku sayang kamu. ♥`,
  foto: ["", "", ""]   // contoh: ["foto1.jpg", "foto2.jpg", "foto3.jpg"]
};
/* ================================ */

const $ = id => document.getElementById(id);
const pindah = id => {
  document.querySelectorAll('.layar').forEach(l => l.classList.toggle('aktif', l.id === id));
  scrollTo(0, 0);
};

/* ----- Loading ----- */
// pindah ke login 1 detik setelah mandala selesai digambar
gambarMandala(() => setTimeout(() => pindah('login'), 1000));

/* ----- Musik ----- */
// Memakai file mp3. Kalau file tidak ada, lagu dibuat oleh browser.
let laguCadangan = false;
function putarMusik() {
  $('musik').play().catch(() => {
    if (!laguCadangan) { laguCadangan = true; mainkanMusik(); }
  });
}

function mainkanMusik() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ac = new Ctx();
  const n = { G: 392, A: 440, B: 494, C: 523, D: 587, E: 659, F: 698, g: 784 };
  const lagu = "G.75 G.25 A1 G1 C1 B2 G.75 G.25 A1 G1 D1 C2 G.75 G.25 g1 E1 C1 B1 A2 F.75 F.25 E1 C1 D1 C2";
  let t = ac.currentTime + .1;
  lagu.split(' ').forEach(x => {
    const lama = parseFloat(x.slice(1)) * .5;
    const o = ac.createOscillator(), v = ac.createGain();
    o.type = 'triangle';
    o.frequency.value = n[x[0]];
    v.gain.setValueAtTime(.15, t);
    v.gain.exponentialRampToValueAtTime(.001, t + lama);
    o.connect(v).connect(ac.destination);
    o.start(t);
    o.stop(t + lama);
    t += lama;
  });
}

/* ----- Login ----- */
$('formLogin').addEventListener('submit', e => {
  e.preventDefault();
  const benar = $('user').value.trim().toLowerCase() === DATA.username
             && $('pass').value === DATA.password;
    if (benar) {
    putarMusik();
    pindah('utama');
    mulaiHujan();    // kelopak berjatuhan
    ketik();         // mengetik surat
    return;
  }
  $('salah').textContent = "Yahhhh, nanti dibukanya bandel banget ciii😝 ♥";
  const f = $('formLogin');
  f.classList.remove('goyang');
  void f.offsetWidth;          // ulangi animasi goyang
  f.classList.add('goyang');
});

/* ----- Kelopak jatuh ----- */
function mulaiHujan() {
  setInterval(() => {
    const el = document.createElement('span');
    el.className = 'jatuh';
    el.textContent = Math.random() < .5 ? '❀' : '♥';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = 12 + Math.random() * 18 + 'px';
    el.style.animationDuration = 4 + Math.random() * 4 + 's';
    el.addEventListener('animationend', () => el.remove());
    document.body.appendChild(el);
  }, 400);
}

/* ----- Surat dengan efek mengetik ----- */
function ketik() {
  let i = 0;
  const huruf = Array.from(DATA.surat);
  const k = setInterval(() => {
    $('surat').textContent += huruf[i++];
    if (i >= huruf.length) clearInterval(k);
  }, 45);
}

/* ----- Nama dan galeri ----- */
$('nama').textContent = DATA.nama + " ♥";
DATA.foto.forEach(src => {
  const fig = document.createElement('figure');
  if (src) {
    const img = new Image();
    img.src = src;
    img.alt = "Kenangan";
    fig.appendChild(img);
  } else {
    fig.textContent = "📷";
  }
  $('galeri').appendChild(fig);
});

/* ===== BUNGA MANDALA ===== */
function gambarMandala(selesai) {
  // [jumlah kelopak, panjang, lebar, putaran awal, garis isi, warna, batas dalam]
  const LAPISAN = [
    [8, 300, 75, 0, 1, '#b01535', 0],
    [12, 130, 34, 0, 7, '#ff2d4f', 0],
    [12, 200, 42, 15, 6, '#d91e43', 0],
    [16, 255, 38, 0, 4, '#a8324a', .5],
    [16, 290, 36, 11.25, 3, '#e8c9cf', .65],
    [24, 310, 24, 0, 2, '#ffffff', .75]
  ];
  const LANGKAH = 90;   // makin besar makin rapat dan lambat
  const UKURAN = 700;
  const CEPAT = 3;      // langkah per bingkai, makin besar makin cepat

  const layar = document.getElementById('mandala');
  const ctx = layar.getContext('2d');
  // kanvas kedua menyimpan titik yang sudah tergambar
  const jejak = document.createElement('canvas');
  const j = jejak.getContext('2d');
  layar.width = layar.height = jejak.width = jejak.height = UKURAN;

  const titik = (t, p, l, sudut) => {
    const u = p * (1 - Math.cos(t)) / 2;
    const v = l * Math.sin(t) * (1 - Math.cos(t)) / 1.3;
    const a = sudut * Math.PI / 180;
    return [UKURAN / 2 + u * Math.cos(a) - v * Math.sin(a),
            UKURAN / 2 - (u * Math.sin(a) + v * Math.cos(a))];
  };
  const bulat = (c, x, y, r, warna) => {
    c.fillStyle = warna;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  };

  let lapis = 0, langkah = 0;
  (function bingkai() {
    let ujung = [], warnaUjung;

    for (let c = 0; c < CEPAT && lapis < LAPISAN.length; c++) {
      const [n, p, l, awal, garis, warna, batas] = LAPISAN[lapis];
      const t = 2 * Math.PI * langkah / LANGKAH;
      ujung = [];
      warnaUjung = warna;

      for (let k = 0; k < n; k++) {
        const sudut = awal + k * 360 / n;
        for (let g = 0; g < garis; g++) {
          const s = 1 - g * .09;
          const [x, y] = titik(t, p * s, l * s, sudut);
          if (Math.hypot(x - UKURAN / 2, y - UKURAN / 2) >= p * batas) bulat(j, x, y, 1.8, warna);
        }
        ujung.push(titik(t, p, l, sudut));
      }
      if (++langkah > LANGKAH) { langkah = 0; lapis++; }
    }

    ctx.clearRect(0, 0, UKURAN, UKURAN);
    ctx.drawImage(jejak, 0, 0);

    if (lapis === LAPISAN.length) return selesai();

    ujung.forEach(([x, y]) => {             // titik bercahaya di ujung garis
      bulat(ctx, x, y, 7, warnaUjung + '55');
      bulat(ctx, x, y, 2.5, '#fff');
    });
    requestAnimationFrame(bingkai);
  })();
}
