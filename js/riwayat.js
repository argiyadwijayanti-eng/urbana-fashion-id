// ===== HALAMAN RIWAYAT PESANAN (riwayat.html) =====
// Fitur: daftar pesanan, status + progress bar, batalkan pesanan, simulasi update status.

const urutanStatus = ["Diproses", "Dikirim", "Selesai"];

function tampilkanRiwayat() {
  const semua = ambilData(KUNCI_PESANAN);
  const wadah = $("#daftarPesanan");
  wadah.empty();
  $("#riwayatKosong").toggleClass("d-none", semua.length > 0);

  // LOOPING dari belakang supaya pesanan terbaru ada di atas
  for (let i = semua.length - 1; i >= 0; i--) {
    const ps = semua[i];

    let daftarItem = "";
    for (const it of ps.item) {
      // Pesanan yang sudah Selesai bisa dinilai (sekali per produk di tiap pesanan)
      let aksiNilai = "";
      if (ps.status === "Selesai") {
        const ulasan = cariUlasan(ps.kode, it.id);
        aksiNilai = ulasan
          ? `<span class="rating ms-2"><span>${bintang(ulasan.bintang)}</span> sudah dinilai</span>`
          : `<button type="button" class="btn btn-sm btn-outline-dark ms-2 btn-nilai" data-kode="${ps.kode}" data-id="${it.id}">Beri penilaian</button>`;
      }
      daftarItem += `<li class="mb-1">${amankan(it.nama)} - ${amankan(it.warna)} (${amankan(it.ukuran)}) x${it.qty} <span class="text-muted">${rupiah(it.harga * it.qty)}</span>${aksiNilai}</li>`;
    }

    // Warna lencana status + lebar progress bar
    let warnaStatus = "bg-secondary";
    if (ps.status === "Diproses") { warnaStatus = "bg-warning text-dark"; }
    if (ps.status === "Dikirim") { warnaStatus = "bg-info text-dark"; }
    if (ps.status === "Selesai") { warnaStatus = "bg-success"; }
    if (ps.status === "Dibatalkan") { warnaStatus = "bg-danger"; }
    const lebar = ps.status === "Dibatalkan" ? 0 : [33, 66, 100][urutanStatus.indexOf(ps.status)] || 0;

    // Tombol hanya muncul sesuai status
    let tombol = "";
    if (ps.status === "Diproses") {
      tombol += `<button class="btn btn-sm btn-outline-danger me-2" data-aksi="batal" data-index="${i}">Batalkan</button>`;
    }
    if (ps.status === "Diproses" || ps.status === "Dikirim") {
      tombol += `<button class="btn btn-sm btn-urbana" data-aksi="lanjut" data-index="${i}">Lanjutkan status (simulasi)</button>`;
    }

    wadah.append(`
      <article class="card shadow-sm mb-3 border-0">
        <div class="card-body">
          <div class="d-flex justify-content-between flex-wrap gap-2">
            <h2 class="h6 mb-0">${amankan(ps.kode)}</h2>
            <span class="badge ${warnaStatus}">${amankan(ps.status)}</span>
          </div>
          <small class="text-muted">${amankan(ps.tanggal)}</small>
          <div class="progress progress-tipis my-3"><div class="progress-bar bar-terakota" style="width:${lebar}%"></div></div>
          <p class="mb-1">${amankan(ps.nama)} · ${amankan(ps.hp)} · ${amankan(ps.metode)}</p>
          <p class="small text-muted">${amankan(ps.alamat)}, ${amankan(ps.kota)}</p>
          <ul>${daftarItem}</ul>
          <p class="small mb-1">Subtotal ${rupiah(ps.subtotal)} · Diskon -${rupiah(ps.diskon)} · Ongkir ${rupiah(ps.ongkir)}</p>
          <p class="harga mb-3">Total: ${rupiah(ps.total)}</p>
          ${tombol}
        </div>
      </article>`);
  }
}

// Satu event listener untuk tombol "Batalkan" dan "Lanjutkan status" (event delegation)
$(document).ready(function () {
  $("#daftarPesanan").on("click", "button[data-aksi]", function () {
    const semua = ambilData(KUNCI_PESANAN);
    const ps = semua[Number($(this).data("index"))];
    const aksi = $(this).data("aksi");

    if (aksi === "batal") {
      if (!confirm("Batalkan pesanan " + ps.kode + "?")) { return; }
      ps.status = "Dibatalkan";
    } else if (aksi === "lanjut") {
      // Pindah ke status berikutnya dalam urutan
      ps.status = urutanStatus[urutanStatus.indexOf(ps.status) + 1];
    }
    simpanData(KUNCI_PESANAN, semua);
    tampilkanRiwayat();
  });

  // ===== PENILAIAN PRODUK =====
  const modalNilai = new bootstrap.Modal(document.getElementById("modalNilai"));
  const ketBintang = ["Buruk", "Kurang", "Cukup", "Bagus", "Sangat bagus"];
  let nilaiDipilih = 0;
  let target = null; // { kode pesanan, id produk }

  // Warnai bintang sampai angka yang dipilih
  function tampilkanBintang(n) {
    $("#pilihBintang button").each(function () {
      $(this).toggleClass("aktif", Number($(this).data("nilai")) <= n);
    });
    $("#ketBintang").text(n === 0 ? "Pilih jumlah bintang." : n + " bintang - " + ketBintang[n - 1]);
  }

  // Buka jendela penilaian untuk satu produk di satu pesanan
  $("#daftarPesanan").on("click", ".btn-nilai", function () {
    target = { kode: String($(this).data("kode")), id: Number($(this).data("id")) };
    nilaiDipilih = 0;
    tampilkanBintang(0);
    $("#namaNilai").text(cariProduk(target.id).nama);
    $("#komentarNilai").val("");
    $("#sisaKarakter").text(200);
    $("#errorNilai").text("");
    modalNilai.show();
  });

  $("#pilihBintang").on("click", "button", function () {
    nilaiDipilih = Number($(this).data("nilai"));
    tampilkanBintang(nilaiDipilih);
  });

  $("#komentarNilai").on("input", function () {
    $("#sisaKarakter").text(200 - $(this).val().length);
  });

  // Kirim penilaian (dengan VALIDASI)
  $("#kirimNilai").on("click", function () {
    const komentar = $("#komentarNilai").val().trim();
    const ps = ambilData(KUNCI_PESANAN).find(function (x) { return x.kode === target.kode; });

    if (nilaiDipilih < 1) { $("#errorNilai").text("Pilih jumlah bintang dulu ya."); return; }
    if (komentar.length > 200) { $("#errorNilai").text("Komentar maksimal 200 karakter."); return; }
    if (!ps || ps.status !== "Selesai") { $("#errorNilai").text("Pesanan harus berstatus Selesai."); return; }
    if (cariUlasan(target.kode, target.id)) { $("#errorNilai").text("Produk ini sudah kamu nilai."); return; }

    const semua = ambilUlasan();
    semua.push({
      kode: target.kode,
      idProduk: target.id,
      bintang: nilaiDipilih,
      komentar: komentar,
      nama: ps.nama.split(" ")[0],       // cukup nama depan
      kota: ps.kota,
      tanggal: new Date().toLocaleDateString("id-ID")
    });
    simpanData(KUNCI_ULASAN, semua);

    modalNilai.hide();
    tampilkanToast("Terima kasih, penilaianmu tersimpan");
    tampilkanRiwayat();
  });

  tampilkanRiwayat();
});
