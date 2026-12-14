
// Kartu Produk dan Detail Produk
// Menampilkan produk, pilihan warna, dan saran ukuran sesuai data bentuk badan.

let detail = { id: 0, varian: 0 };
let modalDetail;


// 1. Mengambil data ukuran badan
function ukuranTersimpan() {
  return JSON.parse(localStorage.getItem("urbana_ukuran"));
}

// Menentukan bentuk badan dari ukuran dada, pinggang, dan pinggul
function tentukanBentuk(dada, pinggang, pinggul) {
  if (dada >= pinggul * 1.05) { return "Inverted Triangle"; }
  if (pinggul >= dada * 1.05) { return "Pear"; }
  if (pinggang <= dada * 0.75) { return "Hourglass"; }
  return "Rectangle";
}

function bentukTersimpan() {
  const u = ukuranTersimpan();
  if (!u) { return null; }
  return tentukanBentuk(Number(u.dada), Number(u.pinggang), Number(u.pinggul));
}

// Memberikan saran ukuran berdasarkan data badan
function saranUkuran(p) {
  const u = ukuranTersimpan();
  if (!u || p.ukuran.length === 1) { return null; }
  const cm = Number(p.kategori === "Bawahan" ? u.pinggul - 4 : u.dada);
  let hasil = "XL";
  if (cm <= 88) { hasil = "S"; } else if (cm <= 96) { hasil = "M"; } else if (cm <= 104) { hasil = "L"; }
  return p.ukuran.includes(hasil) ? hasil : p.ukuran[p.ukuran.length - 1];
}


// 2. Membuat kartu produk
function tombolWarna(p, kelas, aktif) {
  return p.varian.map(function (v, i) {
    return `<button type="button" class="swatch ${kelas} ${i === aktif ? "aktif" : ""}" style="background:${v.hex}"
      data-varian="${i}" title="${v.nama}" aria-label="Warna ${v.nama}"></button>`;
  }).join("");
}

function buatKartu(p) {
  const fav = ambilData(KUNCI_FAVORIT).includes(p.id);
  const cocok = p.bentuk.includes(bentukTersimpan());

  return `
    <div class="col">
      <article class="card kartu-produk h-100" data-id="${p.id}" data-varian="0">
        <div class="foto-produk">
          <img src="${p.varian[0].gambar}" alt="${p.nama}" loading="lazy">
          ${p.varian[1] ? `<img class="foto-kedua" src="${p.varian[1].gambar}" alt="">` : ""}
          ${p.label ? `<span class="label-produk">${p.label}</span>` : ""}
          ${cocok ? `<span class="label-cocok">Cocok untukmu</span>` : ""}
          <button type="button" class="btn-fav ${fav ? "aktif" : ""}" aria-label="Favorit">${fav ? "♥" : "♡"}</button>
        </div>
        <div class="card-body d-flex flex-column">
          <h3 class="h6 mb-1">${p.nama}</h3>
          <p class="rating mb-1"><span>${bintang(ratingProduk(p))}</span> ${formatRating(ratingProduk(p))} · ${p.terjual} terjual</p>
          <p class="mb-2"><span class="harga">${rupiah(hargaAkhir(p))}</span>
            ${p.diskon > 0 ? `<small class="harga-coret">${rupiah(p.harga)}</small>` : ""}</p>
          <div class="mb-3">${tombolWarna(p, "", 0)} <small class="nama-warna">${p.varian[0].nama}</small></div>
          <button class="btn btn-outline-dark btn-sm mt-auto btn-detail">Lihat detail</button>
        </div>
      </article>
    </div>`;
}

function tampilkanKartu(daftar, wadah) {
  $(wadah).html(daftar.map(buatKartu).join(""));
}


// Isi bagian informasi di jendela detail: rating, deskripsi, tips, bentuk badan, dan ulasan pembeli
function tampilkanInfoProduk(p) {
  const ulasan = ambilUlasan(p.id);
  const rating = ratingProduk(p);
  $("#dRating").html(`<span>${bintang(rating)}</span> ${formatRating(rating)} · ${p.terjual} terjual · ${ulasan.length} ulasan pembeli`);
  $("#dDeskripsi").text(p.deskripsi);
  $("#dTips").text("Tips gaya: " + p.tips);

  // Bentuk badan yang cocok (kalau cocok untuk semua, cukup satu keterangan)
  if (p.bentuk.length >= 4) {
    $("#dCocok").html('Cocok untuk <span class="badge-bentuk">Semua bentuk badan</span>');
  } else {
    const lencana = p.bentuk.map(function (b) { return `<span class="badge-bentuk">${b}</span>`; }).join("");
    $("#dCocok").html("Cocok untuk " + lencana);
  }

  // Tiga ulasan terbaru (teks dari pembeli dimasukkan lewat .text() agar aman)
  const daftar = $("#dUlasan").empty();
  if (ulasan.length === 0) {
    daftar.append($("<p>").addClass("small text-muted mb-0").text("Belum ada ulasan. Jadilah yang pertama setelah pesananmu selesai."));
  }
  ulasan.slice().reverse().slice(0, 3).forEach(function (u) {
    const item = $("<div>").addClass("ulasan-item");
    item.append($("<span>").addClass("rating").append($("<span>").text(bintang(u.bintang))));
    item.append($("<strong>").addClass("small ms-1").text(u.nama));
    item.append($("<small>").addClass("text-muted").text(" · " + u.tanggal));
    if (u.komentar) { item.append($("<p>").addClass("small mb-0").text(u.komentar)); }
    daftar.append(item);
  });
}

// 3. Menampilkan detail produk
function bukaDetail(id, varian) {
  const p = cariProduk(id);
  if (!p || !p.varian.length) { return; }
  varian = Math.max(0, Math.min(Number(varian) || 0, p.varian.length - 1));
  detail = { id: id, varian: varian };
  const saran = saranUkuran(p);

  $("#dNama").text(p.nama);
  $("#dFoto").attr("src", p.varian[varian].gambar);
  $("#dHarga").text(rupiah(hargaAkhir(p)));
  tampilkanInfoProduk(p);
  $("#dSwatch").html(tombolWarna(p, "swatch-detail", varian));

  // Menampilkan pilihan ukuran produk
  $("#dUkuran").html(p.ukuran.map(function (u) {
    return `<input type="radio" class="btn-check" name="uk" id="uk-${u.replace(" ", "")}" value="${u}" ${u === saran ? "checked" : ""}>
      <label class="btn btn-outline-dark btn-sm me-1" for="uk-${u.replace(" ", "")}">${u}</label>`;
  }).join(""));

  // Menampilkan saran ukuran jika data badan sudah tersedia
  $("#dSaran").text(saran ? "Perkiraan ukuranmu: " + saran : "Cek bentuk badan untuk mendapat saran ukuran.");
  $("#dQty").val(1);
  $("#dError").text("");
  modalDetail.show();
}

// Mengecek ukuran dan jumlah sebelum barang dimasukkan ke keranjang
function simpanPilihan() {
  const ukuran = $("input[name=uk]:checked").val();
  const qty = Number($("#dQty").val());

  if (!ukuran) { $("#dError").text("Pilih ukuran dulu ya."); return false; }
  if (!Number.isInteger(qty) || qty < 1 || qty > 10) { $("#dError").text("Jumlah harus 1 sampai 10."); return false; }

  tambahKeKeranjang(detail.id, ukuran, detail.varian, qty);
  return kunciBarang(detail.id, ukuran, detail.varian);
}


// 4. Mengatur tombol dan aktivitas pada produk
$(document).ready(function () {
  // Membuat tampilan pop-up detail produk
  $("body").append(`
    <div class="modal fade" id="modalDetail" tabindex="-1" aria-labelledby="dNama" aria-hidden="true">
      <div class="modal-dialog modal-lg modal-dialog-centered"><div class="modal-content">
        <div class="modal-header"><h2 class="modal-title h4" id="dNama"></h2>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button></div>
        <div class="modal-body"><div class="row g-4">
          <div class="col-md-5"><div class="foto-produk"><img id="dFoto" alt="Foto produk"></div></div>
          <div class="col-md-7">
            <p class="harga h4 mb-1" id="dHarga"></p>
            <p class="rating mb-2" id="dRating"></p>
            <p class="mb-2" id="dDeskripsi"></p>
            <p class="tips mb-2" id="dTips"></p>
            <p class="small mb-3" id="dCocok"></p>
            <div class="mb-3" id="dSwatch"></div>
            <div id="dUkuran"></div><p class="tips mt-1" id="dSaran"></p>
            <label for="dQty">Jumlah</label>
            <input type="number" id="dQty" class="form-control d-inline-block ms-2 input-jumlah" min="1" max="10">
            <p class="text-danger small mt-2" id="dError"></p>
            <button class="btn btn-outline-dark me-2" id="dTambah">+ Keranjang</button>
            <button class="btn btn-urbana" id="dBeli">Beli sekarang</button>
            <hr>
            <h3 class="h6">Ulasan pembeli</h3>
            <div id="dUlasan"></div>
          </div>
        </div></div>
      </div></div>
    </div>`);

  modalDetail = new bootstrap.Modal(document.getElementById("modalDetail"));

  // Mengganti warna dan foto produk saat warna dipilih
  $(document).on("click", ".kartu-produk .swatch", function () {
    const kartu = $(this).closest("article");
    const nomor = Number($(this).attr("data-varian"));
    const v = cariProduk(Number(kartu.attr("data-id"))).varian[nomor];

    kartu.attr("data-varian", nomor).find(".swatch").removeClass("aktif");
    $(this).addClass("aktif");
    kartu.find(".nama-warna").text(v.nama);
    kartu.find(".foto-kedua").remove();
    kartu.find("img").hide().attr("src", v.gambar).fadeIn(250);
  });

  // Menambahkan atau menghapus produk dari favorit
  $(document).on("click", ".btn-fav", function () {
    const jadi = ubahFavorit(Number($(this).closest("article").attr("data-id")));
    $(this).toggleClass("aktif", jadi).text(jadi ? "♥" : "♡");
    tampilkanToast(jadi ? "Ditambahkan ke favorit" : "Dihapus dari favorit");
    $(document).trigger("favoritBerubah");
  });

  // Membuka detail produk yang dipilih
  $(document).on("click", ".btn-detail", function () {
    const kartu = $(this).closest("article");
    bukaDetail(Number(kartu.attr("data-id")), Number(kartu.attr("data-varian")));
  });

  // Mengganti foto saat memilih warna di halaman detail
  $(document).on("click", ".swatch-detail", function () {
    detail.varian = Number($(this).attr("data-varian"));
    $(".swatch-detail").removeClass("aktif");
    $(this).addClass("aktif");
    $("#dFoto").attr("src", cariProduk(detail.id).varian[detail.varian].gambar);
  });

  // Memasukkan produk ke keranjang
  $(document).on("click", "#dTambah", function () {
    if (simpanPilihan()) { modalDetail.hide(); tampilkanToast("Masuk keranjang"); }
  });

  // Langsung menuju checkout dengan produk yang dipilih
  $(document).on("click", "#dBeli", function () {
    const kunci = simpanPilihan();
    if (kunci) {
      simpanKunciTerpilih([kunci]);
      window.location.href = "checkout.html";
    }
  });
});
