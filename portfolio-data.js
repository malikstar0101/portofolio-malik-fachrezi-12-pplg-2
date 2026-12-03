/**
 * ============================================================================
 * FILE KONFIGURASI DATA PORTOFOLIO (EDIT MANUAL DI SINI!)
 * ============================================================================
 * Semua biodata singkat, prestasi, 3 projek website, dan 2 projek game
 * diatur dari satu file ini saja agar mudah diubah kapan saja.
 *
 * CARA MENGGANTI GAMBAR THUMBNAIL:
 * 1. Simpan gambar screenshot Anda (.png / .jpg / .webp) ke dalam folder:
 *    assets/thumbnails/
 * 2. Ubah nilai "gambarPratinjau" di bawah, misalnya:
 *    gambarPratinjau: "assets/thumbnails/web-saya-1.png"
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. BIODATA SINGKAT
  // --------------------------------------------------------------------------
  biodata: {
    brandPrefix: "MU",
    brandAccent: "",
    namaLengkap: "Malik Fachrezi",
    panggilan: "mlik",
    gelarSingkat: "Web & Game Developer",
    headline: "Membangun <span class=\"highlight-text\">Website Interaktif</span> & <span class=\"highlight-accent\">Game Kreatif</span> yang Berkesan.",
    ringkasanHero:
      "Halo! Saya seorang siswa jurusan pengembangan perangkat lunak & gim",
    fotoProfil: "",
    statusKetersediaan: "Sibuk",
    domisili: "Indonesia",
    pendidikan: "Pelajar",
    email: "malikfachrezii@gmail.com",
    whatsapp: "https://wa.me/62881011345693",
    whatsappLabel: "+62 881-0113-45693",
    bahasa: "Indonesia, Inggris, Jepang(dasar)",
    fokusUtama: "Game Development",
    tentangSaya:
      "Saya menyukai jenis game atau website yang unik,.",
    poinSingkat: [
      {
        ikon: "🌐",
        judul: "Web Development",
        isi: "Membangun tampilan web responsif, cepat, dan ramah pengguna dari nol."
      },
      {
        ikon: "🎮",
        judul: "Game Creation",
        isi: "Merancang gameplay, kontrol responsif, serta visual dunia game yang seru."
      },
      {
        ikon: "🎨",
        judul: "UI/UX Menarik",
        isi: "Mengutamakan kenyamanan navigasi, kontras warna, dan detail mikro-interaksi."
      },
      {
        ikon: "🚀",
        judul: "Terus Belajar",
        isi: "Aktif mengasah skill melalui eksperimen projek mandiri dan kompetisi."
      }
    ],
    sosmed: {
      github: "https://github.com/",
      linkedin: "https://linkedin.com/",
      instagram: "https://instagram.com/",
      itchio: "https://itch.io/"
    }
  },

  // --------------------------------------------------------------------------
  // 2. PRESTASI & PENGHARGAAN
  //    Kategori yang didukung: "kompetisi", "sertifikasi", "penghargaan"
  // --------------------------------------------------------------------------
  prestasi: [
    {
      kategori: "Olimpiade LKI X NEXTRA",
      peringkat: "Juara 1 🥇",
      warnaBadge: "gold",
      ikon: "fa-solid fa-trophy",
      tahun: "2025 • Tingkat Nasional",
      judul: "Bahasa Indonesia Tingkat SMA",
      penyelenggara: "Festival Teknologi & Inovasi",
      keterangan:
        "Merancang antarmuka website interaktif dengan skor aksesibilitas tinggi, alur navigasi intuitif, dan performa optimal.",
      tag: ["UI/UX Design", "Frontend", "Prototyping"]
    },
    {
      kategori: "kompetisi",
      peringkat: "Finalis 🎖️",
      warnaBadge: "purple",
      ikon: "fa-solid fa-gamepad",
      tahun: "2024 • Game Jam",
      judul: "Top 10 Karya Game Kreatif",
      penyelenggara: "Nusantara Indie Game Jam",
      keterangan:
        "Mengembangkan prototipe game 2D bertema petualangan lokal dalam waktu 48 jam dengan mekanik puzzle yang unik.",
      tag: ["Game Design", "2D Mechanics", "Teamwork"]
    },
    {
      kategori: "sertifikasi",
      peringkat: "Certified 📜",
      warnaBadge: "green",
      ikon: "fa-solid fa-certificate",
      tahun: "2024 • Sertifikasi",
      judul: "Pengembangan Web Frontend Modern",
      penyelenggara: "Program Sertifikasi Developer",
      keterangan:
        "Menyelesaikan proyek akhir pembuatan aplikasi web responsif berbasis HTML5, CSS3, dan JavaScript ES6.",
      tag: ["HTML5", "CSS3", "JavaScript"]
    },
    {
      kategori: "penghargaan",
      peringkat: "Best Project ⭐",
      warnaBadge: "blue",
      ikon: "fa-solid fa-medal",
      tahun: "2024 • Pameran Karya",
      judul: "Karya Inovasi Digital Terbaik",
      penyelenggara: "Expo Karya Mahasiswa / Sekolah",
      keterangan:
        "Dipilih sebagai karya dengan presentasi visual dan pengalaman pengguna terbaik di kategori media interaktif.",
      tag: ["Best UI", "Interactive Media"]
    }
  ],

  // --------------------------------------------------------------------------
  // 3. PROJEK WEBSITE (TEPAT 3 PROJEK)
  //    Menampilkan: Thumbnail + Tampilan Website (Live Preview) + Tombol Menuju Website
  // --------------------------------------------------------------------------
  projekWebsite: [
    {
      id: "web-1",
      judul: "Website Biodata Singkat",
      tahun: "2025",
      tag: "Website",
      gambarPratinjau: "screenshot 2025-09-15 155936.png",
      urlWebsite: "latihan baru.html",
      tampilanLiveIframe: true,
      keterangan:
        "Sebuah Website biodata yang sederhana dibuat dengan HTML dan CSS",
      fitur: [
        "Antarmuka responsif untuk desktop maupun mobile",
        "Navigasi cepat dan tampilan data yang rapi",
        "Klik tombol Kunjungi Website untuk membuka halaman aslinya"
      ],
      teknologi: ["HTML5", "CSS", ""]
    },
    {
      id: "web-2",
      judul: "Website Dummy Toko Online",
      tahun: "2026",
      tag: "Website",
      gambarPratinjau: "webolahragafoto.png",
      urlWebsite: "index1.html",
      tampilanLiveIframe: true,
      keterangan:
        "Sebuah website dummy untuk keperluan tugas saat PKL, Membuat website toko online pakaian olahraga",
      fitur: [
        "Tata letak visual modern dengan kontras warna menarik",
        "Halaman katalog / konten tersusun sistematis",
        "Tombol langsung menuju website aktif"
      ],
      teknologi: ["HTML5", "CSS", "JavaScript"]
    },
    {
      id: "web-3",
      judul: "Website Arsip Digital",
      tahun: "2026",
      tag: "Website",
      gambarPratinjau: "26.11.2026_23.18.29_REC.png",
      urlWebsite: "https://example.com",
      tampilanLiveIframe: true,
      keterangan:
        "Website yang dibuat dengan tim, web ini seperti google drive tujuan nya mengsimpan dan mengsortir file",
      fitur: [
        "Animasi halus dan micro-interaction yang responsif",
        "Struktur konten jelas dan mudah dipahami pengunjung",
        "Dapat dipratinjau langsung atau dibuka di tab baru"
      ],
      teknologi: ["HTML5", "CSS", "JavaScript"]
    }
  ],

  // --------------------------------------------------------------------------
  // 4. PROJEK GAME (TEPAT 2 PROJEK)
  //    Menampilkan: Gambar Pratinjau & Keterangan Saja (Tanpa tombol website)
  // --------------------------------------------------------------------------
  projekGame: [
    {
      id: "game-1",
      judul: "JUMP ON IT-SCRATCH",
      tahun: "2025",
      genre: "2D Platformer",
      platform: "PC / Windows",
      gambarPratinjau: "gemscratchfoto.png",
      galeriPratinjau: ["gemscratchfoto.png"],
      keterangan:
        "Game 2D jummper platformer menghindari musuh dan rintangan",
      fitur: [
        "Kontrol karakter lincah dengan mekanik lompat & rintangan",
        "Desain level bertahap dengan tantangan musuh dan koin",
        "Gaya visual retro pixel-art yang penuh warna"
      ],
      teknologi: ["Game Engine", "2D Sprite", "Level Design"]
    },
    {
      id: "game-2",
      judul: "WNTR MOUNT-ROBLOX",
      tahun: "2025",
      genre: "Adventure",
      platform: "Roblox",
      gambarPratinjau: "rblx.jpeg",
      galeriPratinjau: ["rblx.jpeg"],
      keterangan:
        "Sebuah game tentang mendaki gunung yang indah",
      fitur: [
        "Pertarungan arcade cepat dengan efek visual neon",
        "Sistem gelombang musuh, power-up, dan skor tertinggi",
        "UI HUD ringkas untuk memantau nyawa dan stage"
      ],
      teknologi: ["Game Engine", "Roblox Studio", "Java"]
    }
  ]
};
