// ===== HALAMAN MASUK / DAFTAR (login.html) =====
// Simulasi tanpa backend: akun disimpan di LocalStorage browser ini.

let modeDaftar = false;

// Kata sandi disimpan dalam bentuk hash SHA-256, bukan teks asli.
async function hashSandi(teks) {
  const data = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(teks));
  return Array.from(new Uint8Array(data)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
}

// Ganti tampilan antara Masuk dan Daftar
function pilihMode(daftar) {
  modeDaftar = daftar;
  $("#isianDaftar").toggleClass("d-none", !daftar);
  $("#tabDaftar").toggleClass("aktif", daftar);
  $("#tabMasuk").toggleClass("aktif", !daftar);
  $("#btnKirim").text(daftar ? "Buat akun" : "Masuk");
  $("#pesanLogin").removeClass("text-success").addClass("text-danger").text("");
}

$(document).ready(function () {
  pilihMode(!bacaObjek("urbana_akun").sandi); // belum punya akun -> langsung tab Daftar
  $("#tabMasuk").on("click", function () { pilihMode(false); });
  $("#tabDaftar").on("click", function () { pilihMode(true); });

  $("#formLogin").on("submit", async function (e) {
    e.preventDefault();
    const email = $("#email").val().trim();
    const sandi = $("#sandi").val();
    const akun = bacaObjek("urbana_akun");

    // VALIDASI
    let pesan = "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { pesan = "Format email belum benar."; }
    else if (sandi.length < 6) { pesan = "Kata sandi minimal 6 karakter."; }
    else if (modeDaftar && $("#nama").val().trim().length < 3) { pesan = "Nama minimal 3 karakter."; }
    else if (modeDaftar && !/^08\d{8,11}$/.test($("#hp").val().trim())) { pesan = "No. HP belum benar."; }
    else if (modeDaftar && $("#alamat").val().trim().length < 10) { pesan = "Alamat minimal 10 karakter."; }
    else if (!modeDaftar && (email !== akun.email || await hashSandi(sandi) !== akun.sandi)) {
      pesan = "Email atau kata sandi salah.";
    }
    if (pesan !== "") { $("#pesanLogin").removeClass("text-success").addClass("text-danger").text(pesan); return; }

    if (modeDaftar) {
      tulisObjek("urbana_akun", {
        aktif: false, email: email, sandi: await hashSandi(sandi),
        nama: $("#nama").val().trim(), hp: $("#hp").val().trim(), alamat: $("#alamat").val().trim()
      });
      // Akun tersimpan -> kembali ke tab Masuk (belum langsung masuk)
      pilihMode(false);
      $("#sandi").val("");
      $("#pesanLogin").removeClass("text-danger").addClass("text-success").text("Akun tersimpan. Silakan masuk.");
    } else {
      akun.aktif = true;
      tulisObjek("urbana_akun", akun);
      window.location.href = "index.html";
    }
  });
});