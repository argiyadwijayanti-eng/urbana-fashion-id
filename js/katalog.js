// ===== HALAMAN KATALOG (katalog.html) =====
// Fitur: filter bentuk badan & kategori, cari, urutkan, dan paduan "Lengkapi Gayamu".

let bentuk = "Semua";
let kategori = "Semua";

const descBentuk = {
  "Semua": "Menampilkan semua koleksi.",
  "Inverted Triangle": "Bahu lebih lebar: pilih bawahan mengembang dan kerah V.",
  "Pear": "Pinggul lebih lebar: pilih atasan berdetail dan bawahan jatuh lembut.",
  "Hourglass": "Pinggang kecil: pilih model yang menonjolkan pinggang.",
  "Rectangle": "Lurus: pilih model yang memberi lekuk, seperti peplum atau tali pinggang."
};

const listKategori = ["Semua", "Atasan", "Bawahan", "Dress", "Outerwear", "Hijab", "Aksesoris"];

// ---------- 1. Filter & daftar produk ----------
function bikinTombol(daftar, yangAktif, target) {
  const html = daftar.map(function (nama) {
    const aktif = (nama === yangAktif) ? "aktif" : "";
    return `<button type="button" class="btn btn-outline-dark btn-sm btn-kategori ${aktif}" data-nama="${nama}">${nama}</button>`;
  }).join("");
  $(target).html(html);
}

function tampilkan() {
  const kata = $("#cari").val().toLowerCase().trim();
  const urutan = $("#urutkan").val();

  const hasil = produk.filter(function (p) {
    const cocokBentuk = (bentuk === "Semua") || p.bentuk.includes(bentuk);
    const cocokKategori = (kategori === "Semua") || p.kategori === kategori;
    const cocokNama = p.nama.toLowerCase().includes(kata);
    return cocokBentuk && cocokKategori && cocokNama;
  });

  if (urutan === "murah") {
    hasil.sort(function (a, b) { return hargaAkhir(a) - hargaAkhir(b); });
  } else if (urutan === "mahal") {
    hasil.sort(function (a, b) { return hargaAkhir(b) - hargaAkhir(a); });
  }

  bikinTombol(Object.keys(descBentuk), bentuk, "#tombolBentuk");
  bikinTombol(listKategori, kategori, "#tombolKategori");

  $("#infoBentuk").text(descBentuk[bentuk]);
  $("#jumlahHasil").text("(" + hasil.length + ")");
  $("#kosong").toggleClass("d-none", hasil.length > 0);

  tampilkanKartu(hasil, "#daftarProduk");
}

function scrollKeHasil() {
  $("html, body").animate({ scrollTop: $("#jumlahHasil").offset().top - 130 }, 400);
}

// ---------- 2. Lengkapi Gayamu ----------
// Hanya muncul kalau tombol "Lihat Paduan" ditekan (tidak scroll otomatis).
function tampilkanPelengkap(produkUtama) {
  const box = document.getElementById("pelengkap-box");
  const list = document.getElementById("pelengkap-list");
  const judul = document.getElementById("pelengkap-judul");
  if (!box || !list || !judul) { return; }

  const bukanUtama = function (p) { return p.id !== produkUtama.id; };
  const daftarHijab = produk.filter(function (p) { return p.kategori === "Hijab" && bukanUtama(p); });
  const daftarAksesoris = produk.filter(function (p) {
    return p.kategori === "Aksesoris" && bukanUtama(p) && !p.nama.toLowerCase().includes("topi");
  });

  // Pilihan pelengkap dipilih dari id produk supaya hasilnya konsisten untuk produk yang sama
  const idxAksesoris = produkUtama.id % daftarAksesoris.length;
  const aksesorisKedua = daftarAksesoris[(idxAksesoris + 1) % daftarAksesoris.length];
  let pelengkap;

  if (produkUtama.kategori === "Hijab") {
    const daftarBaju = produk.filter(function (p) {
      return ["Atasan", "Dress", "Outerwear"].includes(p.kategori) && bukanUtama(p);
    });
    pelengkap = [daftarBaju[produkUtama.id % daftarBaju.length], daftarAksesoris[idxAksesoris], aksesorisKedua];
  } else {
    pelengkap = [daftarHijab[produkUtama.id % daftarHijab.length], daftarAksesoris[idxAksesoris], aksesorisKedua];
  }

  judul.textContent = "Paduan buat " + produkUtama.nama + " biar langsung siap jalan.";

  list.innerHTML = pelengkap.filter(Boolean).map(function (p) {
    return `
      <div class="kartu-pelengkap">
        <img src="${p.varian[0].gambar}" alt="${p.nama}">
        <div class="isi-pelengkap">
          <div class="label-pelengkap">${p.kategori.toUpperCase()}</div>
          <div class="nama-pelengkap">${p.nama}</div>
          <div class="harga-pelengkap">${rupiah(hargaAkhir(p))}</div>
          <button type="button" class="tambah-pelengkap" data-id="${p.id}">+ Tambah</button>
        </div>
      </div>`;
  }).join("");

  box.style.display = "block";
}

// ---------- 3. Event ----------
$(function () {
  const params = new URLSearchParams(window.location.search);
  const kategoriUrl = params.get("kategori");
  const bentukUrl = params.get("bentuk");
  const cariUrl = params.get("cari");

  if (listKategori.includes(kategoriUrl)) {
    kategori = kategoriUrl;
  }

  if (descBentuk[bentukUrl]) {
    bentuk = bentukUrl;
  } else {
    // Kalau "Katalog otomatis sesuai bentuk badanku" aktif di halaman Akun
    const setelan = bacaObjek("urbana_setelan");
    if (setelan.otomatis && bentukTersimpan()) {
      bentuk = bentukTersimpan();
    }
  }

  if (cariUrl) {
    $("#cari").val(cariUrl);
    bentuk = "Semua";
    scrollKeHasil();
  }

  tampilkan();

  $("#tombolBentuk").on("click", "button", function () {
    bentuk = $(this).data("nama");
    tampilkan();
  });

  $("#tombolKategori").on("click", "button", function () {
    kategori = $(this).data("nama");
    tampilkan();
  });

  $("#cari").on("input", tampilkan);
  $("#urutkan").on("change", tampilkan);
  $("#cari").on("keydown", function (e) {
    if (e.key === "Enter") { scrollKeHasil(); }
  });

  // Tombol "+ Tambah" pada produk pelengkap
  $("#pelengkap-list").on("click", ".tambah-pelengkap", function () {
    const p = cariProduk(Number($(this).data("id")));
    if (p.ukuran.length === 1) {
      // Satu ukuran (All Size): langsung masuk keranjang
      tambahKeKeranjang(p.id, p.ukuran[0], 0, 1);
      tampilkanToast(p.nama + " masuk keranjang");
    } else {
      // Banyak ukuran: pembeli pilih ukuran dulu lewat jendela detail
      bukaDetail(p.id, 0);
    }
  });
});

// ===== TOMBOL MELAYANG & BAGIAN PELENGKAP =====
$(function () {

  // Tombol "ke atas" muncul setelah scroll agak jauh
  $(window).on("scroll", function () {
    $("#btnKeAtas").toggle($(window).scrollTop() > 400);
  });

  $("#btnKeAtas").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 400);
  });

  // Tombol "Lihat Paduan": isi dulu bagian pelengkap, baru scroll ke sana
  $("#btnKeBawah").on("click", function () {
    tampilkanPelengkap(produk[0]);
    $("html, body").animate({ scrollTop: $("#pelengkap-box").offset().top - 80 }, 400);
  });

  $("#tutupPelengkap").on("click", function () {
    $("#pelengkap-box").hide();
  });
});
