# ⚡ Web Portofolio Pribadi (3 Website + 2 Game)

Website portofolio interaktif bergaya **Neo-Brutalism & Vibrant Pop** yang dirancang khusus untuk menampilkan:
- **Biodata Singkat** (profil, domisili, pendidikan, email dengan tombol salin cepat, dan ringkasan fokus karya)
- **Prestasi & Penghargaan** (dengan filter *Kompetisi*, *Sertifikasi*, dan *Penghargaan*)
- **5 Projek Pilihan**:
  - **3 Projek Website**: Dilengkapi gambar thumbnail pratinjau, frame browser, modal pratinjau tampilan website (Live Preview Desktop/Tablet/Mobile), serta tombol langsung **Menuju Website**.
  - **2 Projek Game**: Dilengkapi gambar thumbnail pratinjau, genre & platform, serta modal **Pratinjau Gambar & Keterangan** (tanpa link website eksternal).
- **UI/UX Menarik**: 4 pilihan palet warna (*Pop Electric*, *Cyber Neon*, *Sunset Glow*, *Retro Pastel*), efek suara klik opsional (Web Audio API), animasi kartu 3D tilt, dan tampilan responsif di desktop maupun HP.

---

## 📁 Struktur Berkas

```text
webportopolio/
├── index.html                  # Halaman utama portofolio
├── style.css                   # Desain UI/UX, tema warna, & layout responsif
├── portfolio-data.js           # 👉 EDIT FILE INI untuk isi biodata, prestasi, & 5 projek Anda
├── script.js                   # Logika render dinamis, filter, modal preview, & interaksi
├── PortfolioServer.java        # Server lokal Java opsional untuk testing
├── assets/
│   ├── avatar.svg              # Foto profil default (bisa diganti .png/.jpg Anda)
│   └── thumbnails/             # Tempat menyimpan gambar pratinjau projek web & game Anda
│       ├── web-1.svg
│       ├── web-2.svg
│       ├── web-3.svg
│       ├── game-1.svg
│       └── game-2.svg
└── README.md                   # Panduan penggunaan
```

---

## ✏️ Cara Memasukkan Data & 5 Projek Secara Manual

Anda **cukup mengedit satu file saja**, yaitu `portfolio-data.js`:

1. **Mengisi Biodata Singkat**:
   - Buka `portfolio-data.js` bagian `biodata`.
   - Ubah `namaLengkap`, `gelarSingkat`, `domisili`, `pendidikan`, `email`, `whatsapp`, dan `tentangSaya`.
   - Jika ingin mengganti foto profil, taruh foto Anda di folder `assets/` (misalnya `assets/foto-saya.jpg`) lalu ubah `fotoProfil: "assets/foto-saya.jpg"`.

2. **Mengisi Prestasi**:
   - Edit daftar `prestasi` di `portfolio-data.js`. Anda bebas menambah atau mengurangi item prestasi.

3. **Memasukkan 3 Projek Website**:
   - Siapkan 3 gambar screenshot website Anda ke dalam folder `assets/thumbnails/` (misalnya `web-1.png`, `web-2.png`, `web-3.png`).
   - Edit bagian `projekWebsite` di `portfolio-data.js`:
     - `judul`: Nama website Anda
     - `gambarPratinjau`: Path gambar thumbnail (contoh: `"assets/thumbnails/web-1.png"`)
     - `urlWebsite`: Link website tujuan saat tombol **Menuju Website** diklik (contoh: `"https://websiteku.vercel.app"`)
     - `tampilanLiveIframe`: `true` untuk menampilkan pratinjau tampilan website langsung di modal (bisa diuji Desktop/Tablet/Mobile). *Catatan: Beberapa website eksternal memblokir embed iframe via header keamanan; pengunjung tetap bisa langsung klik tombol "Buka Tab Baru" atau "Menuju Website".*
     - `keterangan`, `fitur`, dan `teknologi`: Penjelasan singkat website Anda.

4. **Memasukkan 2 Projek Game**:
   - Siapkan gambar screenshot game Anda ke dalam folder `assets/thumbnails/` (misalnya `game-1.png`, `game-2.png`).
   - Edit bagian `projekGame` di `portfolio-data.js`:
     - `judul`, `genre`, `platform`, `tahun`
     - `gambarPratinjau`: Path gambar pratinjau utama game
     - `galeriPratinjau`: Daftar path gambar jika ingin menampilkan lebih dari 1 screenshot di modal pratinjau game
     - `keterangan`, `fitur`, dan `teknologi`: Penjelasan gameplay & tools pembuatannya.

---

## 🚀 Cara Menjalankan

### Cara 1: Langsung Buka di Browser
Klik ganda file `index.html` untuk membukanya langsung di browser.

### Cara 2: Menggunakan Server Lokal Java
Jalankan di terminal dalam folder proyek:
```bash
java PortfolioServer.java
```
Lalu buka `http://localhost:8080` di browser.
