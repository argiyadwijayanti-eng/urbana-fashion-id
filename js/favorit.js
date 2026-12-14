// ===== HALAMAN FAVORIT (favorit.html) =====
// Menampilkan produk yang diberi tanda hati. Datanya disimpan di LocalStorage.

function tampilkanFavorit() {
  const idFavorit = ambilData(KUNCI_FAVORIT);
  const daftar = produk.filter(function (p) { return idFavorit.includes(p.id); });
  tampilkanKartu(daftar, "#daftarFavorit");
  $("#favoritKosong").toggleClass("d-none", daftar.length > 0);
}

$(document).ready(tampilkanFavorit);
// Kalau tanda hati diklik (event dari kartu.js), segarkan daftarnya
$(document).on("favoritBerubah", tampilkanFavorit);
