// ===== AKUN & PENGATURAN (dimuat di semua halaman) =====
// Data akun disimpan di LocalStorage browser ini untuk simulasi tanpa backend.

// Ambil object dari LocalStorage; kalau belum ada hasilnya object kosong
function bacaObjek(kunci) {
  try {
    const data = JSON.parse(localStorage.getItem(kunci));
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch (error) {
    return {};
  }
}
function tulisObjek(kunci, isi) { localStorage.setItem(kunci, JSON.stringify(isi)); }

// Mode gelap diterapkan di semua halaman
function terapkanTema() {
  const gelap = bacaObjek("urbana_setelan").gelap === true;
  document.documentElement.setAttribute("data-bs-theme", gelap ? "dark" : "light");
}
terapkanTema();

// PENJAGA HALAMAN: belum masuk -> pindah ke halaman login
if (!window.location.pathname.endsWith("login.html") && bacaObjek("urbana_akun").aktif !== true) {
  window.location.replace("login.html");
}

$(document).ready(function () {
  // Di halaman Bayar: isi otomatis data pengiriman dari akun
  const akun = bacaObjek("urbana_akun");
  if ($("#formCheckout").length && akun.aktif) {
    for (const k of ["nama", "hp", "email", "alamat"]) { $("#" + k).val(akun[k]); }
  }
  if (!$("#formAkun").length) { return; } // sisanya khusus halaman akun

  function tampilkanAkun() {
    const a = bacaObjek("urbana_akun");
    const masuk = a.aktif === true;
    $("#judulForm").text(masuk ? "Profil saya" : "Daftar akun");
    $("#salam").text(masuk ? "Halo, " + a.nama : "Daftar supaya data pengiriman terisi otomatis.");
    $("#btnKeluar").toggleClass("d-none", !masuk);
    $("#areaMasuk").toggleClass("d-none", masuk || !a.email);
    for (const k of ["nama", "hp", "email", "alamat"]) { $("#" + k).val(masuk ? a[k] : ""); }
    $("#jmlPesanan").text(ambilData(KUNCI_PESANAN).length);
    $("#jmlFavorit").text(ambilData(KUNCI_FAVORIT).length);
    $("#jmlUlasan").text(ambilData(KUNCI_ULASAN).length);
    $("#adaUkuran").text(localStorage.getItem("urbana_ukuran") ? "Tersimpan" : "Belum cek");
  }

  // VALIDASI form akun
  $("#formAkun").on("submit", function (e) {
    e.preventDefault();
    const data = { aktif: true };
    for (const k of ["nama", "hp", "email", "alamat"]) { data[k] = $("#" + k).val().trim(); }
    const aturan = {
      nama: data.nama.length >= 3,
      hp: /^08\d{8,11}$/.test(data.hp),
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email),
      alamat: data.alamat.length >= 10
    };
    for (const k in aturan) { $("#" + k).toggleClass("is-invalid", !aturan[k]); }
    if (Object.values(aturan).includes(false)) { return; }
    tulisObjek("urbana_akun", Object.assign(bacaObjek("urbana_akun"), data)); // kata sandi tetap
    tampilkanAkun();
    tampilkanToast("Profil disimpan");
  });

  $("#btnKeluar").on("click", function () {
    const a = bacaObjek("urbana_akun");
    a.aktif = false;
    tulisObjek("urbana_akun", a);
    window.location.href = "login.html";
  });

  // Pengaturan (sakelar)
  const setelan = bacaObjek("urbana_setelan");
  $("#setGelap").prop("checked", setelan.gelap === true);
  $("#setOtomatis").prop("checked", setelan.otomatis === true);
  $("#setGelap, #setOtomatis").on("change", function () {
    tulisObjek("urbana_setelan", { gelap: $("#setGelap").is(":checked"), otomatis: $("#setOtomatis").is(":checked") });
    terapkanTema();
  });
  $("#btnHapusUkuran").on("click", function () {
    localStorage.removeItem("urbana_ukuran");
    tampilkanAkun();
    tampilkanToast("Ukuran badan dihapus");
  });
  $("#btnHapusSemua").on("click", function () {
    if (!confirm("Hapus akun, keranjang, favorit, dan pesanan?")) { return; }
    Object.keys(localStorage).filter(function (k) { return k.startsWith("urbana_"); })
      .forEach(function (k) { localStorage.removeItem(k); });
    location.reload();
  });
  tampilkanAkun();
});