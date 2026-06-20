/* =============================================
   Ma'had Fahmussalam Al-Aziziyah - JavaScript
   ============================================= */

/* ====== NAVIGASI HALAMAN ====== */

/**
 * Menampilkan halaman yang dipilih dan menyembunyikan yang lain.
 * @param {string} name - Nama halaman (beranda | profil | galeri | kontak | pendaftaran)
 */
function showPage(name) {
  // Sembunyikan semua halaman
  document.querySelectorAll('.page').forEach(function (p) {
    p.classList.remove('active');
  });

  // Hapus kelas active dari semua link navbar
  document.querySelectorAll('.navbar-nav a').forEach(function (a) {
    a.classList.remove('active');
  });

  // Tampilkan halaman yang dipilih
  document.getElementById('page-' + name).classList.add('active');

  // Tandai link navbar yang aktif
  var nav = document.getElementById('nav-' + name);
  if (nav) nav.classList.add('active');

  // Scroll ke atas halaman
  window.scrollTo(0, 0);

  return false;
}

/* ====== HERO SLIDER ====== */

var currentSlide = 0;
var slides = document.querySelectorAll('.slide');
var dots   = document.querySelectorAll('.dot');
var sliderInterval;

/**
 * Memperbarui tampilan slide aktif dan titik navigasi.
 */
function updateSlider() {
  slides.forEach(function (s, i) {
    s.classList.toggle('active', i === currentSlide);
  });
  dots.forEach(function (d, i) {
    d.classList.toggle('active', i === currentSlide);
  });
}

/**
 * Pindah slide ke arah tertentu.
 * @param {number} dir - Arah: +1 (maju) atau -1 (mundur)
 */
function changeSlide(dir) {
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  updateSlider();
}

/**
 * Langsung melompat ke slide tertentu.
 * @param {number} i - Indeks slide tujuan
 */
function goSlide(i) {
  currentSlide = i;
  updateSlider();
}

/** Mulai auto-play slider setiap 4 detik. */
function startSlider() {
  sliderInterval = setInterval(function () {
    changeSlide(1);
  }, 4000);
}

// Inisialisasi slider saat halaman siap
startSlider();

/* ====== PROFIL - NAVIGASI SIDEBAR ====== */

/**
 * Scroll ke bagian profil yang dipilih dan tandai tombol sidebar aktif.
 * @param {string} id - ID bagian (sejarah | visimisi | kurikulum)
 */
function scrollToProfil(id) {
  // Hapus kelas active dari semua tombol sidebar
  document.querySelectorAll('.profil-sidebar-btn').forEach(function (b) {
    b.classList.remove('active');
  });

  // Tandai tombol yang diklik sebagai aktif
  event.target.classList.add('active');

  // Scroll ke bagian yang dituju
  var el = document.getElementById('profil-' + id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/* ====== GALERI - FILTER KATEGORI ====== */

/**
 * Menyaring tampilan galeri berdasarkan kategori yang dipilih.
 * @param {string} cat  - Kategori (semua | kegiatan | bangunan | acara)
 * @param {Element} btn - Tombol yang diklik
 */
function filterGaleri(cat, btn) {
  // Hapus kelas active dari semua tombol kategori
  document.querySelectorAll('.galeri-cat-btn').forEach(function (b) {
    b.classList.remove('active');
  });

  // Tandai tombol yang dipilih
  btn.classList.add('active');

  // Peta kategori ke ID seksi galeri
  var sections = {
    kegiatan : 'galeri-kegiatan',
    bangunan : 'galeri-bangunan',
    acara    : 'galeri-acara'
  };

  if (cat === 'semua') {
    // Tampilkan semua seksi
    Object.values(sections).forEach(function (id) {
      document.getElementById(id).style.display = '';
    });
  } else {
    // Tampilkan hanya seksi yang sesuai, sembunyikan yang lain
    Object.entries(sections).forEach(function (entry) {
      var key = entry[0];
      var id  = entry[1];
      document.getElementById(id).style.display = (key === cat) ? '' : 'none';
    });
  }
}

/* ====== KONTAK - KIRIM PESAN ====== */

/**
 * Menangani pengiriman pesan dari formulir kontak.
 */
function kirimPesan() {
  alert('Pesan berhasil dikirim! Terima kasih telah menghubungi kami.');
}

/* ====== PENDAFTARAN - DAFTAR SEKARANG ====== */

/**
 * Menampilkan informasi pendaftaran lebih lanjut.
 */
function daftarSekarang() {
  alert('Silakan hubungi kami di (0123) 4567 890 untuk informasi pendaftaran lebih lanjut.');
}
