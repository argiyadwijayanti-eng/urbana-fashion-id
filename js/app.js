// ===== FUNGSI UMUM (dipakai di SEMUA halaman) =====
// Isi file ini: penyimpanan (LocalStorage), format rupiah, keranjang, voucher, favorit, notifikasi.

// ---------- 1. Nama "laci" penyimpanan di browser ----------
const KUNCI_KERANJANG = "urbana_keranjang_v3";
const KUNCI_PESANAN = "urbana_pesanan_v3";
const KUNCI_FAVORIT = "urbana_favorit_v3";
const KUNCI_VOUCHER = "urbana_voucher_v3";
const KUNCI_ULASAN = "urbana_ulasan_v3"; // penilaian dari pembeli setelah pesanan selesai
const KUNCI_PILIH = "urbana_pilih_v3"; // item keranjang yang dicentang untuk dibayar

// Ambil daftar (array) dari LocalStorage. Kalau belum ada, hasilnya array kosong.
function ambilData(kunci) {
  try {
    const data = JSON.parse(localStorage.getItem(kunci));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}
// Simpan data ke LocalStorage (diubah jadi teks JSON dulu).
function simpanData(kunci, data) {
  localStorage.setItem(kunci, JSON.stringify(data));
}

// ---------- 2. Fungsi bantu produk ----------
// Format angka jadi rupiah: 99000 -> "Rp 99.000"
function rupiah(angka) {
  return "Rp " + Math.round(angka).toLocaleString("id-ID");
}
// Cari 1 produk berdasarkan id.
function cariProduk(id) {
  return produk.find(function (p) { return p.id === id; });
}
// Ambil warna (varian) yang dipilih di sebuah item keranjang.
function cariVarian(p, item) {
  return p.varian[item.varian || 0];
}
// Harga setelah diskon produk. Contoh: harga 200.000 diskon 10% -> 180.000
function hargaAkhir(p) {
  return Math.round(p.harga * (100 - p.diskon) / 100);
}
// Ubah rating 4.6 menjadi bintang "★★★★★" (dibulatkan).
function bintang(rating) {
  let hasil = "";
  for (let i = 1; i <= 5; i++) {
    hasil += (i <= Math.round(rating)) ? "★" : "☆";
  }
  return hasil;
}

// ---------- 2b. Penilaian produk ----------
// Rating awal produk (dari data.js) dianggap setara 10 penilaian, lalu ulasan pembeli
// ditambahkan ke rata-ratanya. Jadi satu ulasan tidak langsung mengubah rating drastis.
const BOBOT_RATING_AWAL = 10;

// Ambil ulasan satu produk. Tanpa id -> semua ulasan.
function ambilUlasan(idProduk) {
  const semua = ambilData(KUNCI_ULASAN);
  if (idProduk === undefined) { return semua; }
  return semua.filter(function (u) { return u.idProduk === idProduk; });
}
// Cari ulasan untuk satu produk di satu pesanan (undefined kalau belum dinilai)
function cariUlasan(kodePesanan, idProduk) {
  return ambilUlasan().find(function (u) { return u.kode === kodePesanan && u.idProduk === idProduk; });
}
// Rating produk setelah digabung dengan ulasan pembeli
function ratingProduk(p) {
  const ulasan = ambilUlasan(p.id);
  let total = 0;
  for (const u of ulasan) { total += u.bintang; }
  return (p.rating * BOBOT_RATING_AWAL + total) / (BOBOT_RATING_AWAL + ulasan.length);
}
// 4.636 -> "4,6"
function formatRating(angka) {
  return angka.toFixed(1).replace(".", ",");
}
// Ubah teks apa pun jadi aman ditaruh di HTML (mencegah tag dari kolom komentar ikut jalan)
function amankan(teks) {
  return $("<div>").text(teks).html();
}

// ---------- 3. Keranjang ----------
// Tambah produk ke keranjang. Produk SAMA = id, ukuran, dan warna sama -> jumlahnya ditambah.
function tambahKeKeranjang(id, ukuran, varian, jumlah) {
  const keranjang = ambilData(KUNCI_KERANJANG);
  jumlah = Math.max(1, Math.min(10, Number(jumlah) || 1));
  const sudahAda = keranjang.find(function (i) {
    return i.id === id && i.ukuran === ukuran && i.varian === varian;
  });
  if (sudahAda) {
    sudahAda.qty = Math.min(10, sudahAda.qty + jumlah);
  } else {
    keranjang.push({ id: id, ukuran: ukuran, varian: varian, qty: jumlah });
  }
  simpanData(KUNCI_KERANJANG, keranjang);

  // Barang yang baru ditambahkan otomatis tercentang untuk dibayar
  const dipilih = ambilKunciTerpilih();
  const kunci = kunciBarang(id, ukuran, varian);
  if (!dipilih.includes(kunci)) {
    dipilih.push(kunci);
    simpanKunciTerpilih(dipilih);
  }
  updateBadge();
}

// ---------- 3b. Pilih item yang mau dibayar (centang di keranjang) ----------
// Setiap item keranjang punya "kunci" unik: id + ukuran + warna.
function kunciBarang(id, ukuran, varian) { return id + "|" + ukuran + "|" + varian; }
function kunciItem(item) { return kunciBarang(item.id, item.ukuran, item.varian); }

// Daftar kunci item yang dicentang. Kalau belum pernah memilih, semua item dianggap dipilih.
function ambilKunciTerpilih() {
  if (localStorage.getItem(KUNCI_PILIH) === null) {
    return ambilData(KUNCI_KERANJANG).map(kunciItem);
  }
  return ambilData(KUNCI_PILIH);
}
function simpanKunciTerpilih(daftar) { simpanData(KUNCI_PILIH, daftar); }

// Item keranjang yang dicentang saja
function ambilTerpilih() {
  const dipilih = ambilKunciTerpilih();
  return ambilData(KUNCI_KERANJANG).filter(function (i) { return dipilih.includes(kunciItem(i)); });
}
// Buang centang untuk item yang sudah tidak ada di keranjang
function rapikanPilihan() {
  const ada = ambilData(KUNCI_KERANJANG).map(kunciItem);
  simpanKunciTerpilih(ambilKunciTerpilih().filter(function (k) { return ada.includes(k); }));
}

// Total harga item yang DICENTANG (sebelum diskon voucher & ongkir).
function hitungSubtotal() {
  let total = 0;
  for (const item of ambilTerpilih()) {
    total += hargaAkhir(cariProduk(item.id)) * item.qty;
  }
  return total;
}

// ---------- 4. Voucher ----------
// Ambil voucher yang sedang dipakai (atau null kalau tidak ada).
function ambilVoucher() {
  const kode = localStorage.getItem(KUNCI_VOUCHER);
  if (kode && voucher[kode]) {
    return { kode: kode, persen: voucher[kode].persen, minimal: voucher[kode].minimal };
  }
  return null;
}
// Hitung potongan harga dari voucher (0 kalau tidak ada / belanja kurang dari minimal).
function hitungDiskon(subtotal) {
  const v = ambilVoucher();
  if (v === null || subtotal < v.minimal) { return 0; }
  return Math.round(subtotal * v.persen / 100);
}

// ---------- 5. Favorit (wishlist) ----------
// Tambah/hapus produk dari favorit. Hasilnya true kalau sekarang menjadi favorit.
function ubahFavorit(id) {
  let favorit = ambilData(KUNCI_FAVORIT);
  if (favorit.includes(id)) {
    favorit = favorit.filter(function (x) { return x !== id; });
  } else {
    favorit.push(id);
  }
  simpanData(KUNCI_FAVORIT, favorit);
  updateBadge();
  return favorit.includes(id);
}

// ---------- 6. Tampilan umum ----------
// Update angka kecil (badge) di menu Keranjang dan Favorit.
function updateBadge() {
  let jumlah = 0;
  for (const item of ambilData(KUNCI_KERANJANG)) { jumlah += item.qty; }
  $("#badgeKeranjang").text(jumlah);
  $("#badgeFavorit").text(ambilData(KUNCI_FAVORIT).length);
}
// Notifikasi kecil di pojok kanan bawah (efek fadeIn/fadeOut jQuery).
function tampilkanToast(teks) {
  if ($("#notif").length === 0) { $("body").append('<div id="notif" role="status"></div>'); }
  $("#notif").stop(true, true).text(teks).fadeIn(200).delay(1800).fadeOut(400);
}

// Jalankan setiap halaman selesai dimuat.
$(document).ready(updateBadge);

// Kalau ada foto yang gagal dimuat (file belum ada / salah nama), pakai gambar pengganti.
document.addEventListener("error", function (e) {
  if (e.target.tagName === "IMG" && !e.target.src.includes("placeholder")) {
    e.target.src = "img/placeholder.svg";
  }
}, true);
// Foto biasa yang sudah gagal SEBELUM kode di atas aktif diperiksa lagi setelah halaman termuat.
// Foto "lazy" (loading="lazy") sengaja dilewati: foto di luar layar memang belum dimuat dan
// ukurannya masih 0, padahal tidak rusak. Kalau nanti gagal dimuat, event "error" di atas yang menggantinya.
window.addEventListener("load", function () {
  for (const img of document.images) {
    if (img.getAttribute("loading") === "lazy") { continue; }
    if (img.naturalWidth === 0 && !img.src.includes("placeholder")) { img.src = "img/placeholder.svg"; }
  }
});
