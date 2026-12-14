// ===== RUANG GAYA (bentuk-badan.html) =====
// Fitur: siluet hidup, 4 bentuk badan, rekomendasi, simpan ukuran, padu padan outfit.

const KUNCI_UKURAN = "urbana_ukuran";

const saranBentuk = {
  "Inverted Triangle": { penjelasan: "Dada atau bahu lebih lebar dari pinggul.",
    tips: ["Pilih bawahan yang mengembang.", "Kerah V menyamarkan bahu.", "Hindari bantalan bahu."] },
  "Pear": { penjelasan: "Pinggul lebih lebar dari dada.",
    tips: ["Pilih atasan cerah atau berdetail.", "Bawahan A-line yang jatuh lembut.", "Hindari saku besar di pinggul."] },
  "Hourglass": { penjelasan: "Dada dan pinggul seimbang, pinggang kecil.",
    tips: ["Tonjolkan pinggang dengan model wrap.", "Pilih bahan yang jatuh mengikuti lekuk."] },
  "Rectangle": { penjelasan: "Dada, pinggang, dan pinggul hampir sama.",
    tips: ["Tambah lekuk dengan ikat pinggang atau peplum.", "Rok mengembang membantu membentuk siluet."] }
};

let bentukSaya = "Rectangle";

function perbaruiSiluet() {
  const d = Number($("#dada").val());
  const w = Number($("#pinggang").val());
  const h = Number($("#pinggul").val());
  $("#vDada").text(d);
  $("#vPinggang").text(w);
  $("#vPinggul").text(h);

  // Setengah lebar tiap bagian, lalu digambar sebagai garis SVG
  const a = d * 0.55, b = w * 0.5, c = h * 0.55;
  $("#garisTubuh").attr("d",
    `M${100 - a},58 L${100 + a},58 C${100 + a},90 ${100 + b},100 ${100 + b},125 ` +
    `C${100 + b},150 ${100 + c},155 ${100 + c},185 L${100 + c * 0.7},250 L${100 - c * 0.7},250 ` +
    `L${100 - c},185 C${100 - c},155 ${100 - b},150 ${100 - b},125 C${100 - b},100 ${100 - a},90 ${100 - a},58 Z`);

  // Validasi: pinggang tidak boleh melebihi dada DAN pinggul
  const salah = w > Math.max(d, h);
  $("#errorBentuk").text("Pinggang lebih besar dari dada dan pinggul. Coba ukur ulang.").toggleClass("d-none", !salah);
  $("#formBentuk [type=submit]").prop("disabled", salah);

  bentukSaya = tentukanBentuk(d, w, h);
  let penjelasan = saranBentuk[bentukSaya].penjelasan;
  if (bentukSaya !== "Inverted Triangle" && d >= h * 1.02) { penjelasan += " Kamu juga mendekati Inverted Triangle."; }
  $("#namaBentuk").text(bentukSaya);
  $("#penjelasanBentuk").text(penjelasan);
  $("#tipsBentuk").html(saranBentuk[bentukSaya].tips.map(function (t) { return "<li>" + t + "</li>"; }).join(""));

  hitungPadu();
}

// ===== PADU PADAN: pilih satu atasan + satu bawahan =====
const pilihanPadu = [
  { judul: "Atasan", daftar: produk.filter(function (p) { return p.kategori === "Atasan" || p.kategori === "Outerwear"; }), no: 0, warna: 0 },
  { judul: "Bawahan", daftar: produk.filter(function (p) { return p.kategori === "Bawahan"; }), no: 0, warna: 0 }
];

function gambarPadu() {
  $("#areaPadu").empty();
  pilihanPadu.forEach(function (slot, s) { // LOOPING dua slot
    const p = slot.daftar[slot.no];
    let warna = "";
    p.varian.forEach(function (v, i) {
      warna += `<button type="button" class="swatch pilih-warna ${i === slot.warna ? "aktif" : ""}" data-slot="${s}" data-warna="${i}" style="background:${v.hex}" aria-label="Warna ${v.nama}"></button>`;
    });
    const ukuran = p.ukuran.map(function (u) { return "<option>" + u + "</option>"; }).join("");
    const lama = slot.ukuran || "";
    $("#areaPadu").append(`
      <div class="col-sm-6"><article class="etalase">
        <img src="${p.varian[slot.warna].gambar}" alt="${p.nama}">
        <h3 class="h6 mt-2">${p.nama}</h3>
        <p class="harga mb-2">${rupiah(hargaAkhir(p))}</p>
        <div class="mb-2">${warna}</div>
        <div class="d-flex justify-content-center gap-2">
          <button type="button" class="btn btn-outline-dark btn-sm geser" data-slot="${s}" data-arah="-1" aria-label="${slot.judul} sebelumnya">&lsaquo;</button>
          <select class="form-select form-select-sm w-auto pilih-ukuran" data-slot="${s}" aria-label="Ukuran ${slot.judul}"><option value="">Ukuran</option>${ukuran}</select>
          <button type="button" class="btn btn-outline-dark btn-sm geser" data-slot="${s}" data-arah="1" aria-label="${slot.judul} berikutnya">&rsaquo;</button>
        </div>
      </article></div>`);
    $(`.pilih-ukuran[data-slot="${s}"]`).val(lama);
  });
  hitungPadu();
}

// Skor: setiap item yang cocok dengan bentuk badan bernilai 50%
function hitungPadu() {
  let skor = 0, total = 0;
  for (const slot of pilihanPadu) {
    const p = slot.daftar[slot.no];
    if (p.bentuk.includes(bentukSaya)) { skor += 50; }
    total += hargaAkhir(p);
  }
  $("#skor").text(skor + "%");
  $("#barSkor").css("width", skor + "%");
  $("#totalPadu").text(rupiah(total));
}

$(document).ready(function () {
  // Ambil ukuran yang pernah disimpan
  const simpanan = JSON.parse(localStorage.getItem(KUNCI_UKURAN));
  if (simpanan) {
    $("#dada").val(simpanan.dada);
    $("#pinggang").val(simpanan.pinggang);
    $("#pinggul").val(simpanan.pinggul);
  }
  gambarPadu();
  perbaruiSiluet();

  $("#dada, #pinggang, #pinggul").on("input", perbaruiSiluet);

  // Simpan ukuran, lalu lanjut ke langkah 2 (Pilih produk) dengan katalog terfilter sesuai bentuk badan
  $("#formBentuk").on("submit", function (e) {
    e.preventDefault();
    simpanData(KUNCI_UKURAN, { dada: $("#dada").val(), pinggang: $("#pinggang").val(), pinggul: $("#pinggul").val() });
    window.location.href = "katalog.html?bentuk=" + encodeURIComponent(bentukSaya);
  });

  $("#btnUlang").on("click", function () {
    localStorage.removeItem(KUNCI_UKURAN);
    document.getElementById("formBentuk").reset();
    perbaruiSiluet();
  });

  $("#areaPadu").on("click", ".geser", function () {
    const slot = pilihanPadu[$(this).data("slot")];
    // % membuat nomor berputar: setelah produk terakhir kembali ke pertama
    slot.no = (slot.no + Number($(this).data("arah")) + slot.daftar.length) % slot.daftar.length;
    slot.warna = 0;
    slot.ukuran = "";
    gambarPadu();
  });
  $("#areaPadu").on("click", ".pilih-warna", function () {
    pilihanPadu[$(this).data("slot")].warna = Number($(this).data("warna"));
    gambarPadu();
  });
  $("#areaPadu").on("change", ".pilih-ukuran", function () {
    pilihanPadu[$(this).data("slot")].ukuran = $(this).val();
  });

  $("#btnAcak").on("click", function () {
    for (const slot of pilihanPadu) {
      slot.no = Math.floor(Math.random() * slot.daftar.length);
      slot.warna = Math.floor(Math.random() * slot.daftar[slot.no].varian.length);
      slot.ukuran = "";
    }
    gambarPadu();
  });

  $("#btnBeliPadu").on("click", function () {
    if (pilihanPadu.some(function (s) { return !s.ukuran; })) {
      tampilkanToast("Pilih ukuran atasan dan bawahan dulu");
      return;
    }
    for (const s of pilihanPadu) { tambahKeKeranjang(s.daftar[s.no].id, s.ukuran, s.warna, 1); }
    tampilkanToast("Outfit masuk keranjang");
  });
});