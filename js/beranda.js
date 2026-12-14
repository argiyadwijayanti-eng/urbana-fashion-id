// ===== HALAMAN BERANDA =====

// Mengatur hitung mundur flash sale sampai akhir hari
function hitungMundur() {
  const sekarang = new Date();
  const akhir = new Date();

  akhir.setHours(23, 59, 59, 999);

  const sisa = akhir - sekarang;

  const jam = Math.floor(sisa / 3600000);
  const menit = Math.floor((sisa % 3600000) / 60000);
  const detik = Math.floor((sisa % 60000) / 1000);

  $("#cdJam").text(String(jam).padStart(2, "0"));
  $("#cdMenit").text(String(menit).padStart(2, "0"));
  $("#cdDetik").text(String(detik).padStart(2, "0"));
}


// Menampilkan badge diskon dan jumlah uang yang dihemat
function tonjolkanDiskon(daftar) {
  $("#produkDiskon > .col").each(function (i) {
    const p = daftar[i];

    if (!p) return;

    const hemat = p.harga - hargaAkhir(p);

    $(this).addClass("kartu-diskon");

    $(this).find(".foto-produk").append(
      `<span class="badge-diskon">-${p.diskon}%</span>`
    );

    $(this).find(".harga").first().after(
      `<div class="hemat-diskon">Hemat Rp ${hemat.toLocaleString("id-ID")}</div>`
    );
  });
}


$(document).ready(function () {

  // Memisahkan produk unggulan dan produk diskon
  const unggulan = [];
  const diskon = [];

  for (const p of produk) {
    if (p.unggulan) unggulan.push(p);
    if (p.diskon > 0) diskon.push(p);
  }

  // Mengurutkan produk berdasarkan jumlah terjual dan diskon
  unggulan.sort((a, b) => b.terjual - a.terjual);
  diskon.sort((a, b) => b.diskon - a.diskon);

  // Menentukan jumlah produk yang ditampilkan
  const JUMLAH_UNGGULAN = 4;
  const JUMLAH_DISKON = 4;

  const unggulanTampil = unggulan.slice(0, JUMLAH_UNGGULAN);

  // Menghindari produk yang sama muncul dua kali
  const diskonTampil = diskon
    .filter(p => !unggulanTampil.includes(p))
    .slice(0, JUMLAH_DISKON);

  // Menampilkan produk di halaman beranda
  tampilkanKartu(unggulanTampil, "#produkUnggulan");
  tampilkanKartu(diskonTampil, "#produkDiskon");

  // Menambahkan tampilan diskon pada produk
  tonjolkanDiskon(diskonTampil);

  // Menampilkan informasi diskon sesuai data produk
  if (diskon.length > 0) {
    $(".flash p").text(
      "Diskon sampai " + diskon[0].diskon +
      "% untuk " + diskon.length + " produk pilihan"
    );
  }

  // Menampilkan jumlah seluruh produk
  $(".statProduk").text(produk.length);


  // Menampilkan testimoni: ulasan pembeli sungguhan (yang ada komentarnya) lebih dulu, lalu ulasan contoh
  const ulasanPembeli = ambilUlasan().filter(function (u) { return u.komentar; }).reverse().map(function (u) {
    return { rating: u.bintang, teks: u.komentar, nama: u.nama, kota: u.kota };
  });
  const semuaTestimoni = ulasanPembeli.concat(testimoni).slice(0, 6);

  for (const t of semuaTestimoni) {
    $("#daftarTestimoni").append(`
      <div class="col-md-4">
        <div class="kartu-info text-start">
          <p class="rating mb-2">${bintang(t.rating)}</p>
          <p class="small">"${amankan(t.teks)}"</p>
          <p class="small fw-semibold mb-0">
            ${amankan(t.nama)}
            <span class="text-muted fw-normal">· ${amankan(t.kota)}</span>
          </p>
        </div>
      </div>
    `);
  }


  // Menampilkan pertanyaan dan jawaban FAQ
  for (let i = 0; i < faq.length; i++) {
    $("#daftarFaq").append(`
      <div class="accordion-item">
        <h3 class="accordion-header">
          <button class="accordion-button collapsed"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#faq${i}">
            ${faq[i].tanya}
          </button>
        </h3>

        <div id="faq${i}"
          class="accordion-collapse collapse"
          data-bs-parent="#daftarFaq">
          <div class="accordion-body small">
            ${faq[i].jawab}
          </div>
        </div>
      </div>
    `);
  }


  // Menjalankan hitung mundur setiap satu detik
  hitungMundur();
  setInterval(hitungMundur, 1000);

});

// ===== EFEK SCROLL & TOMBOL KE ATAS =====
$(document).ready(function () {

  // Bagian halaman muncul pelan-pelan saat di-scroll (IntersectionObserver)
  const pengamat = new IntersectionObserver(function (daftar) {
    daftar.forEach(function (d) {
      if (d.isIntersecting) {
        $(d.target).addClass("tampil");
        pengamat.unobserve(d.target);
      }
    });
  });

  $(".gulir").each(function () {
    $(this).addClass("siap");
    pengamat.observe(this);
  });

  // Tombol kembali ke atas: muncul setelah scroll agak jauh
  $(window).on("scroll", function () {
    $("#keAtas").toggle($(window).scrollTop() > 500);
  });

  $("#keAtas").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 400);
  });
});
