# URBANA Toko Pakaian Online

URBANA adalah website toko pakaian online yang dibuat untuk memenuhi tugas UAS Pemrograman Web 1. Website ini membantu pengguna memilih pakaian berdasarkan bentuk badan.

## Teknologi

- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- jQuery
- LocalStorage

## Fitur

- Cek bentuk badan dan rekomendasi outfit
- Katalog produk dengan fitur pencarian dan filter
- Favorit dan keranjang belanja
- Voucher dan perhitungan ongkir
- Checkout dan riwayat pesanan
- Pengaturan profil dan mode gelap

## Halaman Website

- login.html
- index.html
- bentuk-badan.html
- katalog.html
- favorit.html
- keranjang.html
- checkout.html
- riwayat.html
- akun.html

## Alur Belanja

1. Cek bentuk badan: geser lingkar dada, pinggang, dan pinggul.
2. Pilih produk: katalog terfilter sesuai bentuk badan.
3. Keranjang: atur jumlah, centang produk yang dibayar, pakai voucher.
4. Bayar: isi data pengiriman, pilih kota dan metode pembayaran.

5. Selesai: setelah pesanan berstatus **Selesai**, pembeli bisa memberi penilaian (1-5 bintang + komentar) di halaman Pesanan Saya.

## Penilaian Produk

- Tombol **Beri penilaian** muncul per produk pada pesanan yang berstatus Selesai, dan setiap produk hanya bisa dinilai satu kali per pesanan.
- Validasi: bintang wajib dipilih, komentar maksimal 200 karakter (boleh kosong).
- Ulasan tersimpan di LocalStorage dan tampil di jendela detail produk serta di bagian "Ulasan pembeli" pada beranda.
- Rating di kartu produk = rata-rata gabungan. Rating awal dari `data.js` dihitung setara 10 penilaian, lalu ulasan pembeli ditambahkan, sehingga satu ulasan tidak langsung mengubah rating secara drastis.

## Struktur Folder

- `css/style.css`
- `js/`: data, app, akun, login, kartu, beranda, katalog, bentuk, favorit, keranjang, checkout, riwayat
- `img/`: foto produk dan `placeholder.svg`

## Cara Menjalankan

1. Clone atau download repository.
2. Buka folder project di Visual Studio Code.
3. Jalankan index.html menggunakan Live Server.
4. Buat akun melalui halaman login.

## Catatan

Website belum menggunakan backend. Data akun, keranjang, favorit, dan pesanan disimpan di LocalStorage browser.

## Voucher

- `URBANA10`: diskon 10%, minimal belanja Rp 100.000
- `MAHASISWA15`: diskon 15%, minimal belanja Rp 250.000
- Gratis ongkir untuk belanja mulai Rp 500.000

## Catatan Pengembangan

Website ini masih berupa simulasi front-end. Proses pembayaran dan perubahan status pesanan belum terhubung ke layanan sungguhan. Foto produk disimpan di folder `img/` agar dapat dimuat secara lokal.

## Link


