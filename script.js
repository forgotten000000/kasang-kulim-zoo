// Nomor WhatsApp Kasang Kulim Zoo (6281364488606)
const NOMOR_WA = "6281364488606";

// 1. Dekorasi Daun Hijau Melayang Lembut
const leafLayer = document.getElementById("leafLayer");
for (let i = 0; i < 20; i++) {
  const leaf = document.createElement("div");
  leaf.className = "leaf";
  const size = Math.random() * 12 + 8 + "px";
  leaf.style.width = size;
  leaf.style.height = size;
  leaf.style.left = Math.random() * 100 + "vw";
  leaf.style.animationDuration = Math.random() * 6 + 6 + "s";
  leaf.style.animationDelay = Math.random() * 5 + "s";
  leafLayer.appendChild(leaf);
}

// 2. Filter Kategori Info Tiket & Wahana
const tabs = document.querySelectorAll(".tab");
const cards = document.querySelectorAll(".card-item");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    const target = tab.getAttribute("data-kat");
    cards.forEach(card => {
      const kat = card.getAttribute("data-kat");
      card.style.display = (target === "semua" || target === kat) ? "flex" : "none";
    });
  });
});

// 3. Fungsi Umum Kirim Pesan WhatsApp
function chatWA(pesan) {
  const url = `https://wa.me/6281364488606?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
}

// 4. Fungsi Tombol Tanya / Booking dari Kartu
function tanyaInfo(item) {
  const teks = `Halo Admin Kasang Kulim Zoo 👋\nSaya lihat info di website dan ingin menanyakan:\n• *Kategori:* ${item}\n\nMohon info detail & ketersediaannya ya 🙏`;
  chatWA(teks);
}

// 5. Kalkulator Simulasi Tiket Keluarga
function ubahTiket(jenis, delta) {
  const idInput = jenis === "dewasa" ? "jmlDewasa" : "jmlAnak";
  const input = document.getElementById(idInput);
  let nilai = parseInt(input.value) + delta;
  if (nilai < 0) nilai = 0;
  if (nilai > 50) nilai = 50;
  input.value = nilai;
  hitungTotalTiket();
}

function hitungTotalTiket() {
  const dewasa = parseInt(document.getElementById("jmlDewasa").value) || 0;
  const anak = parseInt(document.getElementById("jmlAnak").value) || 0;
  const total = (dewasa * 25000) + (anak * 20000);
  document.getElementById("totalTiket").innerText = "Rp " + total.toLocaleString("id-ID");
}

function kirimEstimasiTiket() {
  const dewasa = document.getElementById("jmlDewasa").value;
  const anak = document.getElementById("jmlAnak").value;
  const total = document.getElementById("totalTiket").innerText;

  const teks = `Halo Admin Kasang Kulim Zoo 👋\nSaya berencana berkunjung dengan rincian:\n• *Tiket Dewasa:* ${dewasa} orang\n• *Tiket Anak:* ${anak} anak\n• *Perkiraan Total:* ${total}\n\nApakah tiket langsung tersedia di loket hari ini? 🙏`;
  chatWA(teks);
}