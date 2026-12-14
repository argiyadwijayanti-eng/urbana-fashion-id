
// Halaman Checkout
// Menampilkan pesanan, menghitung ongkir, dan menyimpan data pembelian.

const form = document.getElementById("formCheckout");
const pilihKota = document.getElementById("kota");


// 1. Menghitung ongkir
function hitungOngkir(subtotal) {
  // Gratis ongkir jika belanja sudah mencapai batas minimal
  if (subtotal >= GRATIS_ONGKIR_MINIMAL) {
    return 0;
  }

  // Mengambil biaya ongkir sesuai kota yang dipilih
  const kota = daftarOngkir.find(function (k) {
    return k.kota === pilihKota.value;
  });

  return kota ? kota.biaya : 0;
}


// 2. Menampilkan ringkasan belanja
function tampilkanRingkasan() {
  const daftar = document.getElementById("ringkasan");
  daftar.innerHTML = "";

  // Mengambil barang yang sudah dipilih di keranjang
  const dipilih = ambilTerpilih();

  if (dipilih.length === 0) {
    daftar.innerHTML = `
      <li class="list-group-item">
        Belum ada produk yang dipilih.
        <a href="keranjang.html">Pilih di keranjang</a>
      </li>
    `;
  }

  // Menampilkan produk beserta jumlah dan harganya
  for (const item of dipilih) {
    const p = cariProduk(item.id);
    const v = cariVarian(p, item);

    daftar.innerHTML += `
      <li class="list-group-item d-flex justify-content-between">
        <span>
          ${p.nama} - ${v.nama} (${item.ukuran}) x${item.qty}
        </span>
        <span>${rupiah(hargaAkhir(p) * item.qty)}</span>
      </li>
    `;
  }

  // Menghitung subtotal, diskon, ongkir, dan total bayar
  const subtotal = hitungSubtotal();
  const diskon = hitungDiskon(subtotal);
  const ongkir = hitungOngkir(subtotal);

  document.getElementById("rSubtotal").textContent =
    rupiah(subtotal);

  document.getElementById("rDiskon").textContent =
    "- " + rupiah(diskon);

  document.getElementById("rOngkir").textContent =
    (ongkir === 0 && subtotal >= GRATIS_ONGKIR_MINIMAL)
      ? "GRATIS"
      : rupiah(ongkir);

  document.getElementById("rTotal").textContent =
    rupiah(subtotal - diskon + ongkir);
}


// 3. Validasi form
function tandai(elemen, benar) {
  // Memberi tanda sesuai hasil pemeriksaan input
  elemen.classList.toggle("is-invalid", !benar);
  elemen.classList.toggle("is-valid", benar);

  return benar;
}

function validasiForm() {
  const nama = document.getElementById("nama");
  const hp = document.getElementById("hp");
  const email = document.getElementById("email");
  const alamat = document.getElementById("alamat");
  const metode = document.getElementById("metode");
  const setuju = document.getElementById("setuju");

  const hasil = [
    // Nama harus diisi minimal 3 karakter
    tandai(nama, nama.value.trim().length >= 3),

    // Nomor HP harus diawali 08 dan berjumlah 10-13 digit
    tandai(hp, /^08\d{8,11}$/.test(hp.value.trim())),

    // Mengecek apakah email sudah sesuai format
    tandai(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())),

    // Kota harus dipilih
    tandai(pilihKota, pilihKota.value !== ""),

    // Alamat minimal 10 karakter
    tandai(alamat, alamat.value.trim().length >= 10),

    // Metode pembayaran harus dipilih
    tandai(metode, metode.value !== ""),

    // Kotak persetujuan harus dicentang
    tandai(setuju, setuju.checked)
  ];

  // Semua data harus benar agar bisa lanjut checkout
  return !hasil.includes(false);
}


// 4. Menyimpan pesanan
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const dipilih = ambilTerpilih();

  // Cek apakah ada barang yang dipilih
  if (dipilih.length === 0) {
    alert("Belum ada produk yang dipilih. Centang dulu di keranjang.");
    return;
  }

  // Cek data pembeli sebelum pesanan diproses
  if (!validasiForm()) {
    return;
  }

  // Menyimpan detail barang yang dibeli
  const itemPesanan = [];

  for (const item of dipilih) {
    const p = cariProduk(item.id);

    itemPesanan.push({
      id: item.id,
      nama: p.nama,
      harga: hargaAkhir(p),
      ukuran: item.ukuran,
      warna: cariVarian(p, item).nama,
      qty: item.qty
    });
  }

  // Menghitung total pembayaran
  const subtotal = hitungSubtotal();
  const diskon = hitungDiskon(subtotal);
  const ongkir = hitungOngkir(subtotal);

  // Mengumpulkan data pesanan dan data pembeli
  const pesanan = {
    kode: "URB-" + Date.now(),
    tanggal: new Date().toLocaleString("id-ID"),
    status: "Diproses",

    nama: document.getElementById("nama").value.trim(),
    hp: document.getElementById("hp").value.trim(),
    email: document.getElementById("email").value.trim(),
    kota: pilihKota.value,
    alamat: document.getElementById("alamat").value.trim(),
    metode: document.getElementById("metode").value,

    item: itemPesanan,
    subtotal: subtotal,
    diskon: diskon,
    ongkir: ongkir,
    total: subtotal - diskon + ongkir
  };

  // Menyimpan data pesanan ke localStorage
  const semua = ambilData(KUNCI_PESANAN);
  semua.push(pesanan);
  simpanData(KUNCI_PESANAN, semua);

  // Menghapus barang yang sudah berhasil dibeli dari keranjang
  const kunciDibayar = dipilih.map(kunciItem);

  simpanData(
    KUNCI_KERANJANG,
    ambilData(KUNCI_KERANJANG).filter(function (i) {
      return !kunciDibayar.includes(kunciItem(i));
    })
  );

  // Menghapus pilihan barang dan voucher yang sudah digunakan
  rapikanPilihan();
  localStorage.removeItem(KUNCI_VOUCHER);

  // Menampilkan pemberitahuan bahwa checkout berhasil
  document.getElementById("areaCheckout").classList.add("d-none");
  document.getElementById("sukses").classList.remove("d-none");

  document.getElementById("kodePesanan").textContent =
    pesanan.kode;

  document.getElementById("totalSukses").textContent =
    rupiah(pesanan.total);

  updateBadge();
});


// 5. Mengatur pilihan kota
document.addEventListener("DOMContentLoaded", function () {

  // Menampilkan daftar kota beserta biaya ongkirnya
  for (const k of daftarOngkir) {
    pilihKota.innerHTML += `
      <option value="${k.kota}">
        ${k.kota} - ${rupiah(k.biaya)}
      </option>
    `;
  }

  // Menampilkan ringkasan saat halaman dibuka
  tampilkanRingkasan();

  // Memperbarui ongkir jika kota diganti
  pilihKota.addEventListener("change", tampilkanRingkasan);
});
