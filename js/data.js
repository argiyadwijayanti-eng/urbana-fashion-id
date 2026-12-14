const produk = [
  {
    id: 1, nama: "Celana Kulot High-Waist", kategori: "Bawahan",
    harga: 229000, diskon: 0, label: "Terlaris",
    rating: 4.8, terjual: 320, unggulan: true,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Pinggang elastis, jatuh lebar dan memanjangkan kaki.",
    tips: "Potongan lebar memberi volume di bagian bawah.",
    varian: [
      { nama: "Hitam", hex: "#2B2B2B", gambar: "img/kulot 1.avif" },
      { nama: "Denim", hex: "#4F6785", gambar: "img/kulot 2.avif" }
    ]
  },
  {
    id: 2, nama: "Rok Plisket A-Line", kategori: "Bawahan",
    harga: 179000, diskon: 0, label: "Baru",
    rating: 4.7, terjual: 210, unggulan: true,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L"],
    deskripsi: "Rok plisket panjang berpinggang karet, ringan saat berjalan.",
    tips: "Garis A jatuh lembut dari pinggang.",
    varian: [
      { nama: "Krem", hex: "#E9D5B7", gambar: "img/a line 1.avif" },
      { nama: "Mocha", hex: "#A68A78", gambar: "img/a line 2.jpg" }
    ]
  },
  {
    id: 3, nama: "Rok Motif Batik", kategori: "Bawahan",
    harga: 199000, diskon: 10, label: "Diskon",
    rating: 4.6, terjual: 150, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Rok panjang bermotif batik modern untuk santai atau kantor.",
    tips: "Motif menarik perhatian ke bagian bawah.",
    varian: [
      { nama: "Motif Cokelat", hex: "#6B4A2F", gambar: "img/batik 1.webp" },
      { nama: "Motif Abu", hex: "#9AA0A0", gambar: "img/batik 2.webp" }
    ]
  },
  {
    id: 4, nama: "Blouse V-Neck Wrap", kategori: "Atasan",
    harga: 169000, diskon: 0, label: "Terlaris",
    rating: 4.9, terjual: 410, unggulan: true,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Blouse wrap beludru lembut, kerah V, lengan panjang.",
    tips: "Kerah V memberi garis vertikal yang melangsingkan.",
    varian: [
      { nama: "Ungu", hex: "#5B2A86", gambar: "img/v neck 1.avif" },
      { nama: "Hitam", hex: "#2B2B2B", gambar: "img/v neck 2.avif" }
    ]
  },
  {
    id: 5, nama: "Dress A-Line Midi", kategori: "Dress",
    harga: 289000, diskon: 0, label: "Baru",
    rating: 4.8, terjual: 95, unggulan: true,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Dress A-line midi dengan siluet jatuh yang anggun.",
    tips: "Siluet A melebar halus ke bawah.",
    varian: [
      { nama: "Navy", hex: "#2F4160", gambar: "img/a line midi 1.webp" },
      { nama: "Hitam", hex: "#000000", gambar: "img/a line midi 2.webp" }
    ]
  },
  {
    id: 6, nama: "Cardigan Rajut Longgar", kategori: "Outerwear",
    harga: 219000, diskon: 15, label: "Diskon",
    rating: 4.7, terjual: 180, unggulan: false,
    bentuk: ["Rectangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Cardigan rajut tebal bertekstur, nyaman dipakai berlapis.",
    tips: "Potongan terbuka membuat garis vertikal.",
    varian: [
      { nama: "Krem", hex: "#EDE3D3", gambar: "img/sweater 1.avif" },
      { nama: "Karamel", hex: "#B97A2B", gambar: "img/sweater 2.avif" }
    ]
  },
  {
    id: 7, nama: "Kemeja Linen Santai", kategori: "Atasan",
    harga: 159000, diskon: 0, label: "",
    rating: 4.7, terjual: 117, unggulan: false,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Kemeja linen potongan santai dengan kesan ringan dan adem, mudah dipakai dari kerja sampai akhir pekan.",
    tips: "Biarkan jatuh longgar atau ikat di pinggang untuk menyeimbangkan pinggul.",
    varian: [
      { nama: "Putih", hex: "#F2EEE6", gambar: "img/Kemeja Linen Santai.jpg" }
    ]
  },
  {
    id: 8, nama: "Kaos Boat Neck", kategori: "Atasan",
    harga: 99000, diskon: 0, label: "",
    rating: 4.8, terjual: 128, unggulan: false,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Kaos kerah boat neck bermotif garis yang melebarkan garis bahu secara visual.",
    tips: "Garis dan kerah lebar menambah volume di atas, pas untuk menyeimbangkan pinggul.",
    varian: [
      { nama: "Garis Navy", hex: "#2F4160", gambar: "img/Kaos Boat Neck.jpg" }
    ]
  },
  {
    id: 9, nama: "Blouse Peplum", kategori: "Atasan",
    harga: 169000, diskon: 20, label: "Diskon",
    rating: 4.9, terjual: 139, unggulan: false,
    bentuk: ["Rectangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Blouse dengan detail peplum di bagian pinggang yang memberi kesan lekuk.",
    tips: "Peplum menciptakan ilusi pinggang, cocok untuk tubuh yang lurus.",
    varian: [
      { nama: "Sage", hex: "#7C8F45", gambar: "img/blouse peplum sage.jpg" }
    ]
  },
  {
    id: 10, nama: "Knit Top Kerah V", kategori: "Atasan",
    harga: 139000, diskon: 0, label: "",
    rating: 4.5, terjual: 150, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Atasan rajut kerah V dengan potongan pas badan dan tekstur halus.",
    tips: "Kerah V memecah lebar bahu, padukan dengan bawahan yang mengembang.",
    varian: [
      { nama: "Cokelat", hex: "#6B4A2F", gambar: "img/Knit Top Kerah V.jpg" }
    ]
  },
  {
    id: 11, nama: "Tunik Katun", kategori: "Atasan",
    harga: 149000, diskon: 0, label: "",
    rating: 4.6, terjual: 161, unggulan: false,
    bentuk: ["Rectangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Tunik katun panjang yang nyaman dan jatuh santai untuk dipakai harian.",
    tips: "Tambahkan ikat pinggang agar siluet lebih berlekuk.",
    varian: [
      { nama: "Terakota", hex: "#B9532F", gambar: "img/tunik katun teracotta.jpg" }
    ]
  },
  {
    id: 12, nama: "Celana Flare", kategori: "Bawahan",
    harga: 209000, diskon: 0, label: "",
    rating: 4.7, terjual: 172, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Celana flare yang melebar dari lutut ke bawah dan memberi volume di bagian kaki.",
    tips: "Volume di kaki menyeimbangkan bahu yang lebih lebar.",
    varian: [
      { nama: "Navy", hex: "#2F4160", gambar: "img/celana flare navy.jpg" }
    ]
  },
  {
    id: 13, nama: "Celana Palazzo", kategori: "Bawahan",
    harga: 199000, diskon: 10, label: "Diskon",
    rating: 4.8, terjual: 183, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Celana palazzo berpotongan lebar dan jatuh, terasa lega dan elegan.",
    tips: "Padukan dengan atasan sederhana supaya fokus ada pada siluet bawah.",
    varian: [
      { nama: "Krem", hex: "#E9D5B7", gambar: "img/celana palzzo.jpg" }
    ]
  },
  {
    id: 14, nama: "Rok Tiered Maxi", kategori: "Bawahan",
    harga: 189000, diskon: 0, label: "",
    rating: 4.9, terjual: 194, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Rok maxi bertingkat yang mengembang lembut dan bergerak ringan saat berjalan.",
    tips: "Tingkatan rok menambah volume bawah untuk menyeimbangkan bahu.",
    varian: [
      { nama: "Sage", hex: "#7C8F45", gambar: "img/Rok Tiered Maxi sage.jpg" }
    ]
  },
  {
    id: 15, nama: "Jeans Straight", kategori: "Bawahan",
    harga: 249000, diskon: 0, label: "",
    rating: 4.5, terjual: 205, unggulan: false,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Jeans potongan lurus yang klasik dan mudah dipadukan dengan atasan apa saja.",
    tips: "Masukkan atasan ke dalam jeans agar lekuk pinggang terlihat.",
    varian: [
      { nama: "Denim", hex: "#4F6785", gambar: "img/jeans straight navy.jpg" }
    ]
  },
  {
    id: 16, nama: "Rok Pensil Midi", kategori: "Bawahan",
    harga: 169000, diskon: 0, label: "",
    rating: 4.6, terjual: 216, unggulan: false,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Rok pensil midi berwarna hitam yang mengikuti lekuk tubuh dengan rapi.",
    tips: "Mengikuti lekuk alami, cocok untuk tampilan kerja yang rapi.",
    varian: [
      { nama: "Hitam", hex: "#2B2B2B", gambar: "img/rok pensil midi.jpg" }
    ]
  },
  {
    id: 17, nama: "Dress Wrap", kategori: "Dress",
    harga: 279000, diskon: 0, label: "",
    rating: 4.7, terjual: 227, unggulan: false,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Dress model wrap dengan tali lilit di pinggang yang bisa diatur sesuai kenyamanan.",
    tips: "Lilitan menonjolkan pinggang, pas untuk bentuk jam pasir.",
    varian: [
      { nama: "Terakota", hex: "#B9532F", gambar: "img/dress wrap teracotta.jpg" }
    ]
  },
  {
    id: 18, nama: "Dress Kemeja Bertali", kategori: "Dress",
    harga: 259000, diskon: 15, label: "Diskon",
    rating: 4.8, terjual: 238, unggulan: false,
    bentuk: ["Rectangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Dress berkerah kemeja dengan tali di pinggang, kesan rapi tapi tetap santai.",
    tips: "Ikat tali agak kencang untuk menciptakan lekuk di pinggang.",
    varian: [
      { nama: "Khaki", hex: "#C9A46E", gambar: "img/Dress Kemeja Bertali khaki.jpg" }
    ]
  },
  {
    id: 19, nama: "Dress Empire", kategori: "Dress",
    harga: 269000, diskon: 0, label: "",
    rating: 4.9, terjual: 249, unggulan: false,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Dress empire dengan sambungan di bawah dada dan rok yang jatuh longgar.",
    tips: "Garis di bawah dada mengalihkan perhatian dari pinggul.",
    varian: [
      { nama: "Mustard", hex: "#E8B04A", gambar: "img/dress empire mustard.jpg" }
    ]
  },
  {
    id: 20, nama: "Blazer Longgar", kategori: "Outerwear",
    harga: 289000, diskon: 0, label: "",
    rating: 4.5, terjual: 260, unggulan: false,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Blazer longgar yang membingkai tubuh untuk tampilan kerja maupun santai.",
    tips: "Bahu yang terstruktur menyeimbangkan pinggul yang lebih lebar.",
    varian: [
      { nama: "Cokelat", hex: "#7A4A32", gambar: "img/blazzer coklat.jpg" }
    ]
  },
  {
    id: 21, nama: "Jaket Denim Crop", kategori: "Outerwear",
    harga: 239000, diskon: 0, label: "",
    rating: 4.6, terjual: 271, unggulan: false,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Jaket denim model crop yang berhenti di atas pinggang, kesan kasual dan segar.",
    tips: "Panjang crop memperlihatkan pinggang, padukan dengan bawahan berpinggang tinggi.",
    varian: [
      { nama: "Denim", hex: "#4F6785", gambar: "img/jaket denim crop.jpg" }
    ]
  },
  {
    id: 22, nama: "Syal Rajut", kategori: "Aksesoris",
    harga: 89000, diskon: 0, label: "",
    rating: 4.7, terjual: 282, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Syal rajut hangat berwarna terakota yang melengkapi outfit sehari-hari.",
    tips: "Lilitkan di leher atau sampirkan di bahu, warnanya serasi dengan warna netral.",
    varian: [
      { nama: "Terakota", hex: "#B9532F", gambar: "img/Syal Rajut.jpg" }
    ]
  },
  {
    id: 23, nama: "Tote Bag Kanvas", kategori: "Aksesoris",
    harga: 119000, diskon: 10, label: "Diskon",
    rating: 4.8, terjual: 293, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Tote bag kanvas dengan ruang lega untuk membawa keperluan sehari-hari.",
    tips: "Warna natural mudah dipadukan dengan hampir semua pakaian.",
    varian: [
      { nama: "Natural", hex: "#C9A46E", gambar: "img/Tote Bag Kanvas.jpg" }
    ]
  },
  {
    id: 24, nama: "Topi Bucket", kategori: "Aksesoris",
    harga: 79000, diskon: 0, label: "",
    rating: 4.9, terjual: 304, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Topi bucket warna krem yang melindungi dari terik matahari dan memberi sentuhan kasual.",
    tips: "Cocok untuk gaya santai, padukan dengan atasan polos.",
    varian: [
      { nama: "Krem", hex: "#E9D5B7", gambar: "img/Topi Bucket.jpg" }
    ]
  },
  {
    id: 25, nama: "Kaos V-Neck Basic", kategori: "Atasan",
    harga: 89000, diskon: 0, label: "Baru",
    rating: 4.5, terjual: 20, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Kaos hitam kerah V yang simpel dan bisa jadi dasar banyak gaya.",
    tips: "Kerah V memberi garis vertikal yang menyamarkan bahu lebar.",
    varian: [
      { nama: "Hitam", hex: "#000000", gambar: "img/Kaos V-Neck Basic.jpg" }
    ]
  },
  {
    id: 26, nama: "Blouse Kerah V Satin", kategori: "Atasan",
    harga: 179000, diskon: 0, label: "Baru",
    rating: 4.6, terjual: 27, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Blouse satin navy berkerah V dengan kilau halus untuk tampilan yang lebih formal.",
    tips: "Kerah V dan jatuhnya bahan membuat bagian atas tampak lebih ramping.",
    varian: [
      { nama: "Navy", hex: "#2F4160", gambar: "img/Blouse Kerah V Satin.jpg" }
    ]
  },
  {
    id: 27, nama: "Celana Cargo Wide Leg", kategori: "Bawahan",
    harga: 239000, diskon: 0, label: "Baru",
    rating: 4.7, terjual: 34, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Celana cargo potongan wide leg dengan saku, sporty namun tetap rapi.",
    tips: "Volume di bagian bawah menambah keseimbangan untuk bahu yang lebar.",
    varian: [
      { nama: "Sage", hex: "#7C8F45", gambar: "img/Celana Cargo Wide Leg.jpg" }
    ]
  },
  {
    id: 28, nama: "Rok Rampel Midi", kategori: "Bawahan",
    harga: 169000, diskon: 0, label: "Baru",
    rating: 4.8, terjual: 41, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Rok midi dengan detail rampel yang mengembang manis dan bergerak ringan.",
    tips: "Rampel memberi volume bawah, pakai atasan polos agar tetap seimbang.",
    varian: [
      { nama: "Krem", hex: "#E9D5B7", gambar: "img/Rok Rampel Midi.jpg" }
    ]
  },
  {
    id: 29, nama: "Jumpsuit Wide Leg", kategori: "Dress",
    harga: 299000, diskon: 0, label: "Baru",
    rating: 4.9, terjual: 48, unggulan: false,
    bentuk: ["Inverted Triangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Jumpsuit hitam dengan celana wide leg, praktis karena satu potong sudah jadi outfit.",
    tips: "Celana lebar menyeimbangkan bahu, tambahkan ikat pinggang untuk menegaskan pinggang.",
    varian: [
      { nama: "Hitam", hex: "#2B2B2B", gambar: "img/Jumpsuit Wide Leg.jpg" }
    ]
  },
  {
    id: 30, nama: "Blouse Lengan Balon", kategori: "Atasan",
    harga: 159000, diskon: 0, label: "Baru",
    rating: 4.5, terjual: 55, unggulan: false,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Blouse berlengan balon yang menambah volume di bagian atas.",
    tips: "Volume di lengan menyeimbangkan pinggul yang lebih lebar.",
    varian: [
      { nama: "Krem", hex: "#E9D5B7", gambar: "img/Blouse Lengan Balon.jpg" }
    ]
  },
  {
    id: 31, nama: "Atasan Off Shoulder", kategori: "Atasan",
    harga: 149000, diskon: 0, label: "Baru",
    rating: 4.6, terjual: 62, unggulan: false,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Atasan putih model off shoulder yang memperlihatkan bahu dan tulang selangka.",
    tips: "Garis bahu terbuka melebarkan tampilan atas dan menyeimbangkan pinggul.",
    varian: [
      { nama: "Putih", hex: "#F2EEE6", gambar: "img/Atasan Off Shoulder.jpg" }
    ]
  },
  {
    id: 32, nama: "Sweater Garis", kategori: "Atasan",
    harga: 189000, diskon: 0, label: "Baru",
    rating: 4.7, terjual: 69, unggulan: false,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Sweater bermotif garis navy yang hangat dan nyaman untuk cuaca sejuk.",
    tips: "Garis horizontal menambah lebar bagian atas, cocok untuk bentuk pir.",
    varian: [
      { nama: "Navy", hex: "#2F4160", gambar: "img/Sweater Garis.jpg" }
    ]
  },
  {
    id: 33, nama: "Celana Bootcut", kategori: "Bawahan",
    harga: 219000, diskon: 10, label: "Diskon",
    rating: 4.8, terjual: 76, unggulan: false,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Celana bootcut hitam yang sedikit melebar di bagian bawah.",
    tips: "Lebar di bagian bawah menyeimbangkan pinggul dan memanjangkan kaki.",
    varian: [
      { nama: "Hitam", hex: "#2B2B2B", gambar: "img/Celana Bootcut.jpg" }
    ]
  },
  {
    id: 34, nama: "Dress Fit and Flare", kategori: "Dress",
    harga: 269000, diskon: 0, label: "Baru",
    rating: 4.9, terjual: 83, unggulan: false,
    bentuk: ["Pear"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Dress dengan bagian atas pas badan dan rok yang mengembang.",
    tips: "Rok mengembang menyamarkan pinggul, sementara pinggang tetap terlihat.",
    varian: [
      { nama: "Terakota", hex: "#B9532F", gambar: "img/Dress Fit and Flare.jpg" }
    ]
  },
  {
    id: 35, nama: "Atasan Wrap Lilit", kategori: "Atasan",
    harga: 155000, diskon: 0, label: "Baru",
    rating: 4.5, terjual: 90, unggulan: false,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Atasan model wrap yang dililit di pinggang dengan warna terakota yang hangat.",
    tips: "Lilitan menonjolkan pinggang yang kecil.",
    varian: [
      { nama: "Terakota", hex: "#B9532F", gambar: "img/Atasan Wrap Lilit.jpg" }
    ]
  },
  {
    id: 36, nama: "Celana High Waist Slim", kategori: "Bawahan",
    harga: 199000, diskon: 0, label: "Baru",
    rating: 4.6, terjual: 97, unggulan: false,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Celana slim berpinggang tinggi yang rapi mengikuti bentuk kaki.",
    tips: "Pinggang tinggi menegaskan pinggang, masukkan atasan ke dalam.",
    varian: [
      { nama: "Cokelat", hex: "#6B4A2F", gambar: "img/Celana High Waist Slim.jpg" }
    ]
  },
  {
    id: 37, nama: "Dress Bodycon Midi", kategori: "Dress",
    harga: 249000, diskon: 0, label: "Baru",
    rating: 4.7, terjual: 104, unggulan: false,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Dress hitam bodycon panjang midi yang mengikuti lekuk tubuh.",
    tips: "Pas untuk menonjolkan lekuk alami, pilih ukuran yang nyaman dipakai.",
    varian: [
      { nama: "Hitam", hex: "#2B2B2B", gambar: "img/Dress Bodycon Midi.jpg" }
    ]
  },
  {
    id: 38, nama: "Dress Belt Satin", kategori: "Dress",
    harga: 289000, diskon: 0, label: "Baru",
    rating: 4.8, terjual: 111, unggulan: false,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Dress satin warna sage dengan ikat pinggang yang menegaskan pinggang.",
    tips: "Ikat pinggang membuat pinggang kecil jadi pusat perhatian.",
    varian: [
      { nama: "Sage", hex: "#7C8F45", gambar: "img/Dress Belt Satin.jpg" }
    ]
  },
  {
    id: 39, nama: "Blazer Pinggang", kategori: "Outerwear",
    harga: 279000, diskon: 0, label: "Baru",
    rating: 4.9, terjual: 118, unggulan: false,
    bentuk: ["Hourglass"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Blazer krem dengan potongan menyempit di bagian pinggang.",
    tips: "Potongan di pinggang menjaga lekuk tetap terlihat saat memakai outer.",
    varian: [
      { nama: "Krem", hex: "#E9D5B7", gambar: "img/Blazer Pinggang.jpg" }
    ]
  },
  {
    id: 40, nama: "Blouse Ruffle", kategori: "Atasan",
    harga: 165000, diskon: 0, label: "Baru",
    rating: 4.5, terjual: 125, unggulan: false,
    bentuk: ["Rectangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Blouse mustard dengan detail ruffle yang memberi kesan feminin.",
    tips: "Ruffle menambah volume di bagian dada sehingga siluet lebih berlekuk.",
    varian: [
      { nama: "Mustard", hex: "#E8B04A", gambar: "img/Blouse Ruffle.jpg" }
    ]
  },
  {
    id: 41, nama: "Rok Lipit Pendek", kategori: "Bawahan",
    harga: 139000, diskon: 0, label: "Baru",
    rating: 4.6, terjual: 132, unggulan: false,
    bentuk: ["Rectangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Rok navy model lipit pendek yang bergerak lincah.",
    tips: "Lipit menambah volume di pinggul, membantu bentuk lurus terlihat lebih berlekuk.",
    varian: [
      { nama: "Navy", hex: "#2F4160", gambar: "img/Rok Lipit Pendek.jpg" }
    ]
  },
  {
    id: 42, nama: "Celana Paperbag", kategori: "Bawahan",
    harga: 189000, diskon: 15, label: "Diskon",
    rating: 4.7, terjual: 139, unggulan: false,
    bentuk: ["Rectangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Celana paperbag krem dengan pinggang berkerut seperti kantong kertas.",
    tips: "Kerutan di pinggang menciptakan lekuk, tambah ikat pinggang agar lebih tegas.",
    varian: [
      { nama: "Krem", hex: "#E9D5B7", gambar: "img/Celana Paperbag.jpg" }
    ]
  },
  {
    id: 43, nama: "Dress Layer", kategori: "Dress",
    harga: 259000, diskon: 0, label: "Baru",
    rating: 4.8, terjual: 146, unggulan: false,
    bentuk: ["Rectangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Dress sage dengan lapisan bertingkat yang memberi volume dan gerak.",
    tips: "Lapisan menambah dimensi pada tubuh yang lurus.",
    varian: [
      { nama: "Sage", hex: "#7C8F45", gambar: "img/Dress Layer.jpg" }
    ]
  },
  {
    id: 44, nama: "Outer Rompi Rajut", kategori: "Outerwear",
    harga: 159000, diskon: 0, label: "Baru",
    rating: 4.9, terjual: 153, unggulan: false,
    bentuk: ["Rectangle"],
    ukuran: ["S", "M", "L", "XL"],
    deskripsi: "Rompi rajut cokelat tanpa lengan untuk dipakai berlapis.",
    tips: "Pakai di atas atasan polos agar siluet lebih berdimensi.",
    varian: [
      { nama: "Cokelat", hex: "#6B4A2F", gambar: "img/Outer Rompi Rajut.jpg" }
    ]
  },
  {
    id: 45, nama: "Tas Selempang", kategori: "Aksesoris",
    harga: 129000, diskon: 0, label: "Baru",
    rating: 4.5, terjual: 160, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Tas selempang cokelat berukuran praktis untuk aktivitas harian.",
    tips: "Praktis dibawa ke mana saja, warna cokelatnya serasi dengan nuansa hangat.",
    varian: [
      { nama: "Cokelat", hex: "#6B4A2F", gambar: "img/Tas Selempang.jpg" }
    ]
  },
  {
    id: 46, nama: "Ikat Pinggang", kategori: "Aksesoris",
    harga: 69000, diskon: 0, label: "Baru",
    rating: 4.6, terjual: 167, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Ikat pinggang hitam dengan aksen logam untuk menegaskan pinggang.",
    tips: "Pakai di atas dress, tunik, atau blazer longgar untuk menciptakan lekuk.",
    varian: [
      { nama: "Hitam", hex: "#2B2B2B", gambar: "img/Ikat Pinggang.jpg" }
    ]
  },
  {
    id: 47, nama: "Kalung Rantai", kategori: "Aksesoris",
    harga: 59000, diskon: 0, label: "Baru",
    rating: 4.7, terjual: 174, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Kalung berantai dengan aksen warna mustard yang menambah kilau.",
    tips: "Padukan dengan kerah V atau atasan polos supaya kalungnya terlihat.",
    varian: [
      { nama: "Mustard", hex: "#E8B04A", gambar: "img/Kalung Rantai.jpg" }
    ]
  },
  {
    id: 48, nama: "Topi Baret", kategori: "Aksesoris",
    harga: 75000, diskon: 0, label: "Baru",
    rating: 4.8, terjual: 181, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Topi baret hitam yang memberi sentuhan klasik pada tampilan sehari-hari.",
    tips: "Miringkan sedikit ke samping untuk tampilan yang lebih playful.",
    varian: [
      { nama: "Hitam", hex: "#2B2B2B", gambar: "img/Topi Baret.jpg" }
    ]
  },
  {
    id: 49, nama: "Pashmina Ceruty Babydoll", kategori: "Hijab",
    harga: 79000, diskon: 0, label: "Baru",
    rating: 4.9, terjual: 0, unggulan: true,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Pashmina ceruty lembut, gampang dibentuk dan gak licin.",
    tips: "Cocok untuk semua bentuk badan, tinggal atur volume-nya.",
    varian: [
      { nama: "Hitam", hex: "#2B2B2B", gambar: "img/pashmina-hitam.jpg" },
      { nama: "Krem", hex: "#E9D5B7", gambar: "img/pashmina-krem.jpg" }
    ]
  },
  {
    id: 50, nama: "Segi Empat Voal Polos", kategori: "Hijab",
    harga: 59000, diskon: 0, label: "Baru",
    rating: 4.8, terjual: 0, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Segi empat voal adem, tegak di dahi dan gak gampang geser.",
    tips: "Paling gampang buat daily, bisa dibentuk ramping atau bervolume.",
    varian: [
      { nama: "Sage", hex: "#7C8F45", gambar: "img/voal-sage.jpg" },
      { nama: "Terakota", hex: "#B9532F", gambar: "img/voal-terakota.jpg" }
    ]
  },
  {
    id: 51, nama: "Bergo Jersey Instant", kategori: "Hijab",
    harga: 69000, diskon: 10, label: "Diskon",
    rating: 4.7, terjual: 0, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Bergo instan jersey, tinggal slup, cocok buat yang buru-buru.",
    tips: "Praktis buat sehari-hari, gak perlu jarum pentul.",
    varian: [
      { nama: "Navy", hex: "#2F4160", gambar: "img/bergo-navy.jpg" }
    ]
  },
  {
    id: 52, nama: "Hijab Sport Instant", kategori: "Hijab",
    harga: 85000, diskon: 0, label: "Baru",
    rating: 4.8, terjual: 0, unggulan: false,
    bentuk: ["Inverted Triangle", "Pear", "Hourglass", "Rectangle"],
    ukuran: ["All Size"],
    deskripsi: "Hijab sport bahan jersey adem, nyaman buat olahraga dan aktivitas.",
    tips: "Adem dan gak gerah, cocok buat yang aktif.",
    varian: [
      { nama: "Putih", hex: "#F2EEE6", gambar: "img/hijab-sport-putih.jpg" }
    ]
  }
];

function masihAda(id) { return produk.some(function (p) { return p.id === id; }); }

function ambilArrayTersimpan(kunci) {
  try {
    const data = JSON.parse(localStorage.getItem(kunci));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

const keranjangLama = ambilArrayTersimpan("urbana_keranjang_v3");
localStorage.setItem("urbana_keranjang_v3", JSON.stringify(keranjangLama.filter(function (i) { return i && masihAda(i.id); })));
const favoritLama = ambilArrayTersimpan("urbana_favorit_v3");
localStorage.setItem("urbana_favorit_v3", JSON.stringify(favoritLama.filter(masihAda)));

const voucher = {
  URBANA10: { persen: 10, minimal: 100000, ket: "Diskon 10% (min. belanja Rp 100.000)" },
  MAHASISWA15: { persen: 15, minimal: 250000, ket: "Diskon 15% (min. belanja Rp 250.000)" }
};

const daftarOngkir = [
  { kota: "Serang", biaya: 10000 },
  { kota: "Jakarta", biaya: 15000 },
  { kota: "Bandung", biaya: 20000 },
  { kota: "Kota lain di Pulau Jawa", biaya: 25000 },
  { kota: "Luar Pulau Jawa", biaya: 40000 }
];

const GRATIS_ONGKIR_MINIMAL = 500000;

const testimoni = [
  { nama: "Nadia", kota: "Serang", rating: 5, teks: "Celana kulotnya pas dan siluetnya jadi seimbang." },
  { nama: "Rani", kota: "Jakarta", rating: 5, teks: "Blouse V-neck-nya nyaman banget." },
  { nama: "Salsa", kota: "Bandung", rating: 4, teks: "Fitur cek bentuk badannya membantu buat milih baju." }
];

const faq = [
  { tanya: "Bentuk badan apa saja yang bisa dicek?", jawab: "Inverted Triangle, Pear, Hourglass, dan Rectangle." },
  { tanya: "Bagaimana cara belanja?", jawab: "Pilih produk, tentukan warna dan ukuran, masukkan keranjang, lalu checkout." },
  { tanya: "Apakah ada gratis ongkir?", jawab: "Ada, untuk belanja Rp 500.000 atau lebih." },
  { tanya: "Bagaimana melihat status pesanan?", jawab: "Buka halaman Pesanan Saya." }
];