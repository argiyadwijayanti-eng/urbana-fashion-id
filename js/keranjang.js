// ===== HALAMAN KERANJANG (keranjang.html) =====
// Fitur: ubah jumlah, hapus item, centang item yang dibayar, kosongkan keranjang, voucher, ringkasan harga.

// Tampilkan pesan kecil (teks + warna) pada sebuah elemen
function tampilPesan(selektor, teks, kelasWarna) {
  $(selektor).text(teks).attr("class", "small mt-2 " + kelasWarna);
}

function tampilkanKeranjang() {
  const keranjang = ambilData(KUNCI_KERANJANG);
  const dipilih = ambilKunciTerpilih();

    const baris = keranjang.map(function (item, i) {
    const p = cariProduk(item.id);
    const v = cariVarian(p, item);
    const tercentang = dipilih.includes(kunciItem(item));
    return `
      <tr>
        <td><input type="checkbox" class="form-check-input cek-item" data-index="${i}" ${tercentang ? "checked" : ""} aria-label="Pilih ${p.nama}"></td>
        <td><img src="${v.gambar}" alt="" class="gambar-kecil me-2">${p.nama}<br>
            <small class="text-muted ms-5">${v.nama} · Ukuran ${item.ukuran}</small></td>
        <td>${rupiah(hargaAkhir(p))}</td>
        <td>
          <button class="btn btn-sm btn-outline-secondary" data-aksi="kurang" data-index="${i}">−</button>
          <span class="mx-2">${item.qty}</span>
          <button class="btn btn-sm btn-outline-secondary" data-aksi="tambah" data-index="${i}">+</button>
        </td>
        <td>${rupiah(hargaAkhir(p) * item.qty)}</td>
        <td><button class="btn btn-sm btn-danger" data-aksi="hapus" data-index="${i}">Hapus</button></td>
      </tr>`;
  });
  $("#isiKeranjang").html(baris.join(""));

  // Kotak "pilih semua" + jumlah item yang dicentang
  const jmlDipilih = ambilTerpilih().length;
  $("#pilihSemua").prop({
    checked: keranjang.length > 0 && jmlDipilih === keranjang.length,
    indeterminate: jmlDipilih > 0 && jmlDipilih < keranjang.length
  });
  $("#jmlDipilih").text(jmlDipilih + " dari " + keranjang.length + " produk dipilih");

  // Ringkasan harga (hanya item yang dicentang)
  const subtotal = hitungSubtotal();
  const diskon = hitungDiskon(subtotal);
  $("#subtotal").text(rupiah(subtotal));
  $("#diskon").text("- " + rupiah(diskon));
  $("#total").text(rupiah(subtotal - diskon));

  // Info voucher yang sedang dipakai
  const v = ambilVoucher();
  if (v === null) {
    $("#infoVoucher").text("");
  } else if (subtotal < v.minimal) {
    tampilPesan("#infoVoucher", "Voucher " + v.kode + " belum berlaku: minimal belanja " + rupiah(v.minimal) + ".", "text-danger");
  } else {
    tampilPesan("#infoVoucher", "Voucher " + v.kode + " dipakai ✔", "text-success");
  }

  // SELEKSI: keranjang kosong -> sembunyikan tabel, tampilkan pesan kosong
  const kosong = (keranjang.length === 0);
  $("#keranjangKosong").toggleClass("d-none", !kosong);
  $("#areaKeranjang").toggleClass("d-none", kosong);
  updateBadge();
}

$(document).ready(function () {

  // Satu event listener untuk semua tombol (+ , − , Hapus) di dalam tabel (event delegation)
  $("#isiKeranjang").on("click", "button", function () {
    const keranjang = ambilData(KUNCI_KERANJANG);
    const index = Number($(this).data("index"));
    const aksi = $(this).data("aksi");

    if (!keranjang[index]) { return; }

    if (aksi === "tambah") {
      if (keranjang[index].qty >= 10) {
        tampilkanToast("Maksimal 10 produk untuk setiap pilihan");
        return;
      }
      keranjang[index].qty++;
    } else if (aksi === "kurang") {
      keranjang[index].qty--;
      if (keranjang[index].qty < 1) { keranjang.splice(index, 1); } // jumlah 0 -> item dihapus
    } else if (aksi === "hapus") {
      keranjang.splice(index, 1);
    }
    simpanData(KUNCI_KERANJANG, keranjang);
    rapikanPilihan();
    tampilkanKeranjang();
  });

  // Centang / hilangkan centang satu item
  $("#isiKeranjang").on("change", ".cek-item", function () {
    const kunci = kunciItem(ambilData(KUNCI_KERANJANG)[Number($(this).data("index"))]);
    const dipilih = ambilKunciTerpilih().filter(function (x) { return x !== kunci; });
    if ($(this).is(":checked")) { dipilih.push(kunci); }
    simpanKunciTerpilih(dipilih);
    tampilkanKeranjang();
  });

  // Centang / hilangkan centang semua item
  $("#pilihSemua").on("change", function () {
    simpanKunciTerpilih($(this).is(":checked") ? ambilData(KUNCI_KERANJANG).map(kunciItem) : []);
    tampilkanKeranjang();
  });

  // Tidak boleh lanjut bayar kalau belum ada yang dicentang
  $("#btnLanjut").on("click", function (e) {
    if (ambilTerpilih().length === 0) {
      e.preventDefault();
      tampilkanToast("Centang dulu produk yang mau dibayar");
    }
  });

  // Tombol kosongkan keranjang (confirm() = kotak tanya OK / Batal)
  $("#btnKosongkan").on("click", function () {
    if (confirm("Yakin ingin mengosongkan keranjang?")) {
      simpanData(KUNCI_KERANJANG, []);
      rapikanPilihan();
      tampilkanKeranjang();
    }
  });

  // Tombol pakai voucher
  $("#btnVoucher").on("click", function () {
    const kode = $("#kodeVoucher").val().trim().toUpperCase();

    if (kode === "") {
      tampilPesan("#pesanVoucher", "Ketik kode voucher dulu.", "text-danger");
    } else if (!voucher[kode]) {
      tampilPesan("#pesanVoucher", "Kode voucher tidak ditemukan.", "text-danger");
    } else {
      localStorage.setItem(KUNCI_VOUCHER, kode); // simpan kode yang dipakai
      tampilPesan("#pesanVoucher", voucher[kode].ket, "text-success");
      tampilkanKeranjang();
    }
  });

  tampilkanKeranjang();
});
