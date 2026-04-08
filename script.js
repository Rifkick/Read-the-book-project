// ===========================
// DATA 10 BUKU
// ===========================
const books = [
  {
    id: 1,
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    genre: "Novel",
    year: 2005,
    emoji: "📚",
    coverColor: "#E6F1FB",
    badge: "Fiksi",
    badgeBg: "#185FA5",
    badgeText: "#ffffff",
    genreBg: "#E6F1FB",
    genreText: "#185FA5",
    // Ganti dengan path file PDF kamu, contoh: "pdf/laskar_pelangi.pdf"
    pdfFile: "pdf/laskar_pelangi.pdf"
  },
  {
    id: 2,
    title: "Bumi Manusia",
    author: "Pramoedya Ananta Toer",
    genre: "Sejarah",
    year: 1980,
    emoji: "🌍",
    coverColor: "#EAF3DE",
    badge: "Sejarah",
    badgeBg: "#3B6D11",
    badgeText: "#ffffff",
    genreBg: "#EAF3DE",
    genreText: "#3B6D11",
    pdfFile: "pdf/bumi_manusia.pdf"
  },
  {
    id: 3,
    title: "Sang Pemimpi",
    author: "Andrea Hirata",
    genre: "Novel",
    year: 2006,
    emoji: "⭐",
    coverColor: "#FAEEDA",
    badge: "Fiksi",
    badgeBg: "#BA7517",
    badgeText: "#ffffff",
    genreBg: "#FAEEDA",
    genreText: "#BA7517",
    pdfFile: "pdf/sang_pemimpi.pdf"
  },
  {
    id: 4,
    title: "Dilan 1990",
    author: "Pidi Baiq",
    genre: "Roman",
    year: 2014,
    emoji: "❤️",
    coverColor: "#FBEAF0",
    badge: "Roman",
    badgeBg: "#993556",
    badgeText: "#ffffff",
    genreBg: "#FBEAF0",
    genreText: "#993556",
    pdfFile: "pdf/dilan_1990.pdf"
  },
  {
    id: 5,
    title: "Negeri 5 Menara",
    author: "Ahmad Fuadi",
    genre: "Novel",
    year: 2009,
    emoji: "🕌",
    coverColor: "#EEEDFE",
    badge: "Religi",
    badgeBg: "#534AB7",
    badgeText: "#ffffff",
    genreBg: "#EEEDFE",
    genreText: "#534AB7",
    pdfFile: "pdf/negeri_5_menara.pdf"
  },
  {
    id: 6,
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Help",
    year: 2018,
    emoji: "⚡",
    coverColor: "#E1F5EE",
    badge: "Non-Fiksi",
    badgeBg: "#0F6E56",
    badgeText: "#ffffff",
    genreBg: "#E1F5EE",
    genreText: "#0F6E56",
    pdfFile: "pdf/atomic_habits.pdf"
  },
  {
    id: 7,
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiksi",
    year: 1988,
    emoji: "✨",
    coverColor: "#FAECE7",
    badge: "Fiksi",
    badgeBg: "#993C1D",
    badgeText: "#ffffff",
    genreBg: "#FAECE7",
    genreText: "#993C1D",
    pdfFile: "pdf/the_alchemist.pdf"
  },
  {
    id: 8,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    genre: "Ilmiah",
    year: 2011,
    emoji: "🦴",
    coverColor: "#F1EFE8",
    badge: "Ilmiah",
    badgeBg: "#5F5E5A",
    badgeText: "#ffffff",
    genreBg: "#F1EFE8",
    genreText: "#5F5E5A",
    pdfFile: "pdf/sapiens.pdf"
  },
  {
    id: 9,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    genre: "Keuangan",
    year: 1997,
    emoji: "💰",
    coverColor: "#FCEBEB",
    badge: "Bisnis",
    badgeBg: "#A32D2D",
    badgeText: "#ffffff",
    genreBg: "#FCEBEB",
    genreText: "#A32D2D",
    pdfFile: "pdf/rich_dad_poor_dad.pdf"
  },
  {
    id: 10,
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    genre: "Filsafat",
    year: 2018,
    emoji: "🏛️",
    coverColor: "#E6F1FB",
    badge: "Filsafat",
    badgeBg: "#185FA5",
    badgeText: "#ffffff",
    genreBg: "#E6F1FB",
    genreText: "#185FA5",
    pdfFile: "pdf/filosofi_teras.pdf"
  }
];


// ===========================
// RENDER KARTU BUKU
// ===========================
function renderBooks() {
  const grid = document.getElementById("bookGrid");
  grid.innerHTML = "";

  books.forEach(function (book) {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="card-cover" style="background:${book.coverColor}">
        <span>${book.emoji}</span>
        <span class="card-badge" style="background:${book.badgeBg}; color:${book.badgeText}">
          ${book.badge}
        </span>
      </div>
      <div class="card-body">
        <div class="card-title">${book.title}</div>
        <div class="card-author">${book.author}</div>
        <span class="card-genre" style="background:${book.genreBg}; color:${book.genreText}">
          ${book.genre} &middot; ${book.year}
        </span>
        <button class="btn-read" onclick="openPDF(${book.id})">
          Read the Book
        </button>
      </div>
    `;

    grid.appendChild(card);
  });
}


// ===========================
// FUNGSI NAVIGASI KE HALAMAN PDF
// ===========================
function openPDF(bookId) {
  // Cari data buku berdasarkan ID
  const book = books.find(function (b) {
    return b.id === bookId;
  });

  if (!book) {
    console.error("Buku tidak ditemukan: ID " + bookId);
    return;
  }

  // Isi informasi judul & penulis di topbar PDF
  document.getElementById("pdfPageTitle").textContent = book.title;
  document.getElementById("pdfPageAuthor").textContent = book.author + " · " + book.year;

  // Set src iframe ke file PDF
  const iframe = document.getElementById("pdfIframe");
  const fallback = document.getElementById("pdfFallback");
  const openLink = document.getElementById("pdfOpenLink");

  iframe.src = book.pdfFile;
  openLink.href = book.pdfFile;

  document.getElementById("pdfFallbackTitle").textContent = book.pdfFile;

  // Tampilkan halaman PDF, sembunyikan halaman utama
  document.getElementById("homePage").style.display = "none";
  const pdfPage = document.getElementById("pdfPage");
  pdfPage.classList.add("active");

  // Scroll ke atas
  window.scrollTo(0, 0);

  // Jika iframe gagal memuat, tampilkan fallback
  iframe.onerror = function () {
    iframe.style.display = "none";
    fallback.classList.add("visible");
  };

  // Deteksi jika iframe kosong setelah 2 detik (fallback tambahan)
  setTimeout(function () {
    try {
      if (
        iframe.contentDocument === null ||
        iframe.contentDocument.body.innerHTML === ""
      ) {
        iframe.style.display = "none";
        fallback.classList.add("visible");
      }
    } catch (e) {
      // Cross-origin — PDF kemungkinan sudah ter-load di browser
    }
  }, 2000);
}


// ===========================
// FUNGSI KEMBALI KE HALAMAN UTAMA
// ===========================
function goHome() {
  // Hentikan PDF yang sedang diputar
  const iframe = document.getElementById("pdfIframe");
  iframe.src = "";

  // Reset fallback
  const fallback = document.getElementById("pdfFallback");
  fallback.classList.remove("visible");
  iframe.style.display = "block";

  // Sembunyikan halaman PDF, tampilkan halaman utama
  document.getElementById("pdfPage").classList.remove("active");
  document.getElementById("homePage").style.display = "block";

  // Scroll ke atas
  window.scrollTo(0, 0);
}


// ===========================
// INISIALISASI SAAT HALAMAN DIMUAT
// ===========================
document.addEventListener("DOMContentLoaded", function () {
  renderBooks();
});
