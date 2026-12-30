# INFO PROYEK & RIWAYAT LENGKAP — Website Ulang Tahun Vintage Scrapbook

> **Tujuan Dokumen Ini**: Ringkasan lengkap seluruh perencanaan, riwayat percakapan, arsitektur kode, status terkini, dan panduan lanjut pengerjaan. Jika berpindah perangkat (*device*) atau membuka sesi baru, cukup baca dokumen ini tanpa perlu menelusuri seluruh kode maupun chat lama.

---

## 1. Gambaran Umum Proyek

- **Tujuan**: Website kado ulang tahun romantis & interaktif untuk pacar.
- **Tema Visual**: *Vintage Paper-Craft Scrapbook* (kertas perkamen tua bernoda teh, *analog film grain*, renda kertas *doily*, bunga & daun kering, noda kopi tipis, sobekan buku tua, prangko antik, tiket jadul, klip kuningan, sudut bingkai foto klasik/*photo corners*, dan pita *washi tape*).
- **Palet Warna Utama**:
  - Latar kertas: `#efe4d2` / `#faf2e2`, Kraft: `#d4bc9c` / `#b79875`, Tinta cokelat tua: `#3f2b20`
  - Aksen: *Dusty Rose* (`#b97779`), *Sage Green* (`#7e9271`), *Warm Gold* (`#b88c4f`), *Terracotta* (`#a9634b`)
- **Tipografi (Google Fonts)**: *Playfair Display*, *Cormorant Garamond*, *Caveat* (tulisan tangan), *Special Elite* (mesin tik).
- **Tech Stack**:
  - **React 19 + Vite 6 + Tailwind CSS v4** (`@tailwindcss/vite`)
  - **Framer Motion** (transisi amplop, kartu tali, modal, kotak hadiah, animasi UI)
  - **GSAP (`ScrollTrigger`)** (animasi parallax multi-layer scrapbook)
  - **HTML5 Canvas 2D** (mini-game Paper Craft 2D, cutscene malam berbintang, fisika api lilin + korek api, dan kartu gosok/*scratch card*)
  - **Howler.js + Web Audio API** (pemutar MP3/WAV dengan *audio ducking* otomatis + fallback kotak musik vintage & efek suara bawaan)
  - **canvas-confetti** & **lucide-react**
- **Target Perangkat**: Responsif **HP (Android & iPhone Safari)** dan **Laptop/PC**.
- **Status Build Terakhir**: `npm run build` sukses bersih (0 error). **88 foto asli** sudah dikompres ringan (`66,67 MB → 10,84 MB`), **8 file audio reff MP3** (`5,98 MB`) sudah terhubung, fitur **Secret Ending 3× Tiup Lilin** aktif, **optimasi performa Android** diterapkan, dan situs sudah live lewat **Nginx + Cloudflare Tunnel** di `https://birthday.poslaksana.my.id`.

---

## 2. Riwayat Lengkap Percakapan & Evolusi Fitur (Kronologis)

### Tahap 1 — Perencanaan & Keputusan Konsep Awal
- Permintaan awal: website ulang tahun tema *vintage scrapbook* penuh animasi & parallax, plus mini-game karakter berjalan mendatangi lokasi kenangan berisi foto & sound pilihan.
- Keputusan yang disepakati:
  1. Gaya visual mini-game: **Paper Craft / Hand-drawn 2D** agar menyatu dengan tema scrapbook.
  2. Target perangkat: **HP & Laptop** (responsif, kontrol sentuh + keyboard).
  3. Pengelolaan konten: **Folder aset + 1–2 file konfigurasi sederhana** (`siteConfig.js` & `memories.js`), bukan halaman admin.
  4. Target waktu pengerjaan: **1–3 minggu** (fitur lengkap + polish).

### Tahap 2 — Pembuatan Proyek Dasar (MVP Lengkap)
- Inisialisasi proyek React + Vite di folder workspace, instalasi seluruh dependensi, dan pembuatan 14 kartu pos SVG vintage *placeholder*.
- Dibangun alur utama:
  1. **Amplop Pembuka Bersegel Lilin** (klik pertama sekaligus membuka izin *autoplay* audio browser).
  2. **Pemutar Vinyl BGM Mengambang** di pojok kanan bawah.
  3. **Halaman Scrapbook Parallax** (teks mesin tik + Polaroid 3D yang bisa diklik untuk dibalik membaca catatan rahasia di belakangnya + timeline 3 bab).
  4. **Mini-Game Peta 2D** + **Pop-up Album Memori** (carousel foto Polaroid + pemutar sound dengan *audio ducking* otomatis mengecilkan BGM).
  5. **Grand Finale**: surat ulang tahun yang bisa dilipat/dibuka + kue ulang tahun dengan interaksi tiup lilin (klik & mikrofon) + konfeti.

### Tahap 3 — Peningkatan Nuansa Lebih Vintage & 2 Fitur Interaktif Baru
- Feedback user: nuansa kurang vintage (sempat mengirim 8 file referensi, namun yang terunggah masih berupa file Windows shortcut `.lnk`, sehingga diputuskan memperkaya ornamen klasik dulu sambil memakai foto sementara) + permintaan 2 interaksi khas scrapbook handmade:
  1. **Ornamen Vintage Klasik** (`VintageOrnaments.jsx`): *LaceDoily*, *PressedRose*, *PressedBotanical*, *CoffeeRingStain*, *AntiqueStamp*, *TornBookScrap*, *VintageTicket*, *BrassPaperclip*, *PhotoCorners*, *VintageFlourish*, plus tekstur kertas perkamen tua & *analog film grain*.
  2. **Kartu Terikat Tali Cokelat** (`TwineTiedCard.jsx`): kartu lipat 2 pintu (*gatefold*) terikat tali goni cokelat + simpul pita + ranting bunga kering.
  3. **Tumpukan Foto dengan Penarik / Waterfall Pull-Tab** (`WaterfallPhotoStack.jsx`): tumpukan 6 foto berengsel akordeon dengan pita penarik cokelat — makin jauh ditarik ke bawah, makin banyak foto terlipat terbuka bergantian sampai foto rahasia ke-6.

### Tahap 4 — 4 Perbaikan Realisme & Interaksi (Dari Hasil Preview Laptop)
1. **Kartu Tali Cokelat**: diperbarui agar tag/ujung tali **bisa ditarik (*drag*)** untuk mengurai simpul pita secara fisik (lingkaran pita mengecil & ekor tali memanjang), dan saat klik **Ikat Kembali** memutar animasi bertahap (pintu menutup → tali melilit dari tepi → bunga kering terselip → simpul pita melingkar & mengencang).
2. **Tumpukan Foto Pull-Tab**: tinggi kontainer tumpukan ditambah agar strip slot cokelat tidak menutupi baris ke-2 teks pada Polaroid.
3. **Mini-Game Upgrade**:
   - Ditambahkan tombol **Fullscreen**.
   - Ditambahkan **Joystick Analog 360°** bergaya vintage (mendukung jempol HP & mouse) di samping `WASD`/Panah & *Tap-to-Walk*.
   - Animasi peta lebih hidup (kupu-kupu, partikel cahaya emas, ayunan tangan-kaki karakter, cahaya hangat bangunan).
   - **NPC Penjaga di Setiap Lokasi**: saat karakter mendekat, pintu terbuka mengeluarkan cahaya hangat, NPC berjalan keluar melambai, dan membuka **kotak dialog obrolan** menawarkan membuka *secret* di lokasi tersebut.
4. **Animasi Lilin Realistis** (`BirthdayFinale.jsx`):
   - Api lilin 3 lapis (oranye-emas-biru) berbasis fisika di Canvas 2D: **meliuk mengikuti arah & kekuatan tiupan** (baik klik maupun mikrofon *real-time*), garis angin melintas, ketiga lilin padam berurutan meninggalkan **bara merah di sumbu** dan **kepulan asap melayang halus**.
   - Saat klik **Nyalakan Lilin Lagi**, muncul animasi **batang korek api kayu menyala** yang menyentuh tiap sumbu satu per satu dengan percikan api & suara gesekan korek.

### Tahap 5 — Uji Coba di HP (iPhone Safari) & Perbaikan Mobile
- Server dijalankan dengan `--host` (`http://192.168.1.18:5173/`) untuk tes langsung di HP.
- Perbaikan dari screenshot iPhone Safari:
  1. **Lintasan penarik Tumpukan Foto** diperpanjang (`MAX_PULL_PX + 132`) agar pegangan *"SEMUA TERBUKA ♥"* tidak menimpa tombol *Tarik +1 Foto* / *Tutup Tumpukan* saat ditarik 100%.
  2. **Navigasi Atas**: label diringkas di layar HP (*Scrapbook, Tali, Tarik, Peta, Kue*) agar semua 5 tombol muat utuh tanpa terpotong.
  3. **Amplop Pembuka di Safari iOS**: tutup amplop diubah memakai transisi `scaleY` + layering bersih agar tidak glitch 3D di Safari iOS.
  4. **Bug Fullscreen Mini-Game di Safari HP**: `clip-path` (`torn-top`) yang sebelumnya menjebak `position: fixed` dipisahkan ke `<div>` dekorasi latar belakang, fullscreen memakai `fixed inset-0 z-[100] h-[100dvh] w-[100vw]`, posisi `window.scrollY` disimpan & dikembalikan saat keluar fullscreen, dan dialog NPC melebar penuh di HP saat terbuka.

### Tahap 6 — Finishing Proporsi, Konsistensi & Detail UX
- Menambahkan **scroll-spy** (highlight aktif otomatis di navigasi atas) + `scroll-mt` presisi di tiap seksi.
- Menyeragamkan palet warna vintage di seluruh komponen (`VinylAudioPlayer`, `MemoryModal`, dll.).
- Menambahkan **gesture swipe foto kiri/kanan** + titik indikator di `MemoryModal`.
- Menambahkan **`viewport-fit=cover`** di `index.html` + padding `env(safe-area-inset-*)` untuk iPhone ber-notch/Dynamic Island, tombol mute/unmute di dalam mode fullscreen, **kompas antik** di sudut peta, dan badge perayaan *"MAKE A WISH GRANTED"*.

### Tahap 7 — *Element of Surprise*, Peta Acak Organik, & Penguncian Urutan Ketat
- **Peta Acak / Organik**: posisi lokasi tidak lagi grid 2×3, melainkan tersebar alami dengan sungai berkelok, 3 jembatan kayu, & jalan setapak melingkar.
- **Misi Awal + Penguncian Urutan Ketat (`#1 → #7`)**:
  - Setiap lokasi diberi **lencana nomor urut** (target aktif berkilau emas/rose, sudah dibuka hijau sage `✓`, belum gilirannya terkunci `🔒`).
  - Tidak bisa loncat urutan: terkunci di level state `App.jsx`, bar paspor atas (tampil notifikasi peringatan bila diklik loncat), dan dialog NPC (NPC mengingatkan untuk menyelesaikan lokasi sebelumnya dahulu + tombol arahkan otomatis ke lokasi yang wajib dibuka).
- **Hadiah Misi Selesai Otomatis → Cutscene Malam Berbintang (`StarryNightCutscene.jsx`)**:
  - Begitu lokasi terakhir ditutup, **Kartu Notifikasi Misi Selesai** otomatis muncul (menggunakan `rewardShownRef` agar timer tidak terbatalkan saat *re-render*).
  - Klik **"Terima Hadiah ✨"** → langsung masuk adegan malam berbintang: langit berubah malam penuh kunang-kunang → karakter **kamu** berjalan datang → **berhadapan & berpegangan tangan** → **merangkul bahunya** → berdua **menatap langit malam penuh bintang jatuh (*shooting stars*)** dengan puisi penutup. Setelah itu peta berubah jadi mode malam berbintang & adegan bisa ditonton ulang kapan saja.
- **Sweet Alert Box Hadiah + Kartu Gosok Clue Kado Fisik (`GiftScratchModal.jsx`)**:
  - Setelah lilin ditiup + **jeda dramatis 2,6 detik**, muncul pop-up **kotak kado vintage bergetar**.
  - Saat dibuka, muncul **Kartu Gosok (*Scratch Card*)** berlapis foil emas yang bisa digosok jari/mouse untuk menyingkap **clue hadiah fisik** (terbuka otomatis + konfeti setelah ±52% tergosok, plus tombol *Buka Lagi Clue Hadiah Fisik* di bawah kue).

### Tahap 8 — Penyesuaian 7 Lokasi Nyata
- Seluruh lokasi mini-game diubah menjadi **7 lokasi berurutan** lengkap dengan ilustrasi bangunan *paper-craft* khas & kartu pos *placeholder* masing-masing:
  1. **#1 Bima** (`bima`) — kiri atas `(215, 225)`
  2. **#2 Gacoan** (`gacoan`) — kanan atas `(815, 175)`
  3. **#3 Bioskop** (`bioskop`) — kanan tengah `(1025, 365)`
  4. **#4 Fotobooth** (`fotobooth`) — tengah atas `(475, 170)`
  5. **#5 Kuningan** (`kuningan`) — kiri bawah `(205, 635)`
  6. **#6 WMK** (`wmk`) — tengah bawah `(565, 625)`
  7. **#7 UMC** (`umc`) — kanan bawah `(935, 630)` *(lokasi penutup misi `7/7`)*

### Tahap 9 — Secret Ending 3× Tiup Lilin & Integrasi 88 Foto Asli
- **Secret Ending 3× Tiup Lilin (`SecretWishModal.jsx` + `BirthdayFinale.jsx`)**:
  - **Tiup ke-1**: Setelah jeda `2.6` detik (`delayMs: 2600`), otomatis membuka **Kartu Gosok Clue Kado Fisik** (`GiftScratchModal`).
  - **Tiup ke-2**: **Tidak** membuka pop-up kartu gosok otomatis; hanya menampilkan badge `✦ MAKE A WISH ×2 ✦` dan pesan petunjuk lucu untuk mencoba tiup sekali lagi.
  - **Tiup ke-3**: **Tidak** membuka pop-up kartu gosok otomatis; setelah jeda `1.2` detik, memutar konfeti ekstra dan membuka **Secret Ending Modal** (`SecretWishModal`) berisi **galeri carousel Polaroid 10 foto** (*swipeable*, tombol panah, keyboard `ArrowLeft`/`ArrowRight`/`Escape`), pesan spesial, dan kupon vintage *"3 Permintaan Bebas Dariku"*.
  - **Tiup ke-4 dst.**: Tidak ada pop-up otomatis; baik **Clue Hadiah Fisik** maupun **Secret Ending (3× Tiup)** tetap bisa dibuka ulang lewat tombol di bawah kue.
  - Seluruh teks, daftar foto, dan kupon *Secret Ending* dapat diedit di `siteConfig.finale.secretBlowEnding`.
- **Integrasi 88 Foto Asli di 11 Folder (`public/assets/photos/`, total ~66.7 MB)**:
  - **Mini-Game (`src/data/memories.js` — 68 foto)**:
    - `Bima/` (10 foto), `Gacoan/` (4 foto), `Bioskop/` (4 foto), `Foto Booth/` (13 foto), `Kuningan/` (21 foto), `WMK UGM/` (13 foto), `UMC/` (3 foto).
  - **Section Non-Mini-Game (`src/data/siteConfig.js` — 20 foto)**:
    - `Flip Card/` (3 foto, urutan `4.jpeg` → `5.jpeg` → `6.jpeg`) → `scrapbook.polaroids`
    - `Catatan terikat tali/` (1 foto) → `twineCard.insidePhoto`
    - `Tarik Foto/` (6 foto, urutan `1.jpeg` → `6.jpeg`) → `waterfallPhotos.cards`
    - `Tiup lilin 3x easter egg/` (10 foto) → `finale.secretBlowEnding.photos`
- **Peningkatan Tampilan Foto Responsif**:
  - `MemoryModal.jsx`, `ScrapbookParallax.jsx`, `TwineTiedCard.jsx`, `WaterfallPhotoStack.jsx`, dan `SecretWishModal.jsx` diperbarui memakai `encodeURI()` (aman untuk nama folder/file berspasi) serta frame `object-contain` dengan latar belakang blur sepia lembut agar foto *portrait* maupun *landscape* tampil utuh tanpa terpotong.
  - Titik indikator carousel di `MemoryModal.jsx` dan `SecretWishModal.jsx` memakai `flex-wrap` agar rapi di layar HP untuk 10–21 foto.

### Tahap 10 — Integrasi 8 Audio Reff, Perbaikan Kartu Gosok, Deploy Server, & Optimasi Performa Android
- **8 Audio MP3 (`public/assets/audio/`, total `5,98 MB`)**:
  - `bgm.mp3` (piano looping) + 7 potongan reff dengan *fade-in/fade-out* halus 128 kbps untuk `#1 Bima` (`bima.mp3`), `#2 Gacoan` (`gacoan.mp3`), `#3 Bioskop` (`bioskop.mp3`), `#4 Fotobooth` (`fotobooth.mp3`), `#5 Kuningan` (`kuningan.mp3`), `#6 WMK` (`wmk.mp3`), dan `#7 UMC` (`umc.mp3`).
  - `audioManager.js` diperbarui dengan `encodeURI()`.
- **Perbaikan Kartu Gosok (`GiftScratchModal.jsx`)**:
  - Tinggi kartu gosok menjadi dinamis (`min-h-[210px] w-full max-w-[380px]`) dan kanvas foil emas mengukur dimensi aktual kartu lewat `cardRef` agar teks clue panjang tidak terpotong.
- **Deploy Server (`fikri@omega`)**:
  - Folder sendiri di `/var/www/birthday`, disajikan Nginx `127.0.0.1:8089` → Cloudflare Tunnel `https://birthday.poslaksana.my.id`.
- **Optimasi Performa Android (mengatasi lag di Realme 8 5G / GPU Mali-G57)**:
  - Seluruh 88 foto di-resize (`max 1280px`) & dikompres `ffmpeg` (`-q:v 4`): **`66,67 MB → 10,84 MB`** (hemat **83,7%**, VRAM ~10× lebih ringan).
  - Menambahkan helper `src/utils/assetUrl.js` (`photoUrl()` dengan cache-busting `?v=2` agar Nginx `immutable` 30 hari langsung memuat versi ringan).
  - Menghapus duplikasi `<img blur-md>` di seluruh 5 komponen foto + menambah `decoding="async"` / `loading="lazy"`.
  - Membatasi filter SVG fullscreen `.vintage-grain::after` khusus desktop (`min-width: 769px` & `pointer: fine`) serta mematikan `drop-shadow` SVG `.paper-sticker` dan `backdrop-blur` di elemen mengambang/modal pada mobile.
  - Menambahkan `IntersectionObserver` pada `MemoryGameCanvas.jsx` & `BirthdayFinale.jsx` agar loop 60fps berhenti saat kanvas di luar layar, menurunkan batas `dpr` mobile (`1.35`–`1.5`), dan menonaktifkan `ctx.shadowBlur` per frame di mobile.

---

## 3. Struktur File Proyek Saat Ini

```text
Bithday-Gifts/
├── index.html                           # Font Google vintage & viewport-fit=cover
├── package.json                         # Dependensi (React, Vite, Tailwind v4, GSAP, Framer Motion, Howler, confetti)
├── vite.config.js                       # Plugin React + Tailwind v4
├── README.md                            # Panduan singkat jalan lokal & deploy
├── info.md                              # Dokumen riwayat & handoff ini
├── public/
│   └── assets/
│       ├── audio/                       # 8 file MP3 aktif (bgm.mp3 + 7 potongan reff lokasi, ~5.98 MB)
│       └── photos/                      # 88 foto asli sudah terhubung (+ SVG placeholder lama)
│           ├── Bima/                    # 10 foto (#1 Bima)
│           ├── Gacoan/                  # 4 foto (#2 Gacoan)
│           ├── Bioskop/                 # 4 foto (#3 Bioskop)
│           ├── Foto Booth/              # 13 foto (#4 Fotobooth)
│           ├── Kuningan/                # 21 foto (#5 Kuningan)
│           ├── WMK UGM/                 # 13 foto (#6 WMK)
│           ├── UMC/                     # 3 foto (#7 UMC)
│           ├── Flip Card/               # 3 foto (4.jpeg - 6.jpeg)
│           ├── Catatan terikat tali/    # 1 foto (TwineTiedCard)
│           ├── Tarik Foto/              # 6 foto (1.jpeg - 6.jpeg, WaterfallPhotoStack)
│           └── Tiup lilin 3x easter egg/ # 10 foto (galeri SecretWishModal)
└── src/
    ├── main.jsx                         # Entry point React
    ├── index.css                        # Tema vintage: perkamen tua, kraft, grain, washi tape, twine, 3D flip, torn edges
    ├── App.jsx                          # Alur utama, navigasi scroll-spy, state visitedIds & penguncian urutan ketat #1–#7
    ├── data/
    │   ├── siteConfig.js                # ★ EDIT DI SINI: nama, tanggal, BGM, Polaroid, Kartu Tali, Album Tarik, warna karakter kamu, misi, surat akhir, & clue kado fisik
    │   └── memories.js                  # ★ EDIT DI SINI: 7 lokasi (#1 Bima - #7 UMC), cerita, NPC, foto, & audio tiap tempat
    ├── utils/
    │   ├── assetUrl.js                  # Helper encodeURI + cache-busting (?v=2) untuk foto terkompresi
    │   └── audioManager.js              # Engine Howler.js + audio ducking + fallback musik kotak musik & SFX (kertas, tali, angin, korek, NPC, langkah)
    └── components/
        ├── EnvelopeIntro.jsx            # Amplop pembuka bersegel lilin + trigger BGM
        ├── VinylAudioPlayer.jsx         # Pemutar vinyl BGM mengambang
        ├── VintageOrnaments.jsx         # Ornamen SVG (Doily, Mawar, Daun, Kopi, Prangko, Sobekan Buku, Tiket, Klip, PhotoCorners, Flourish)
        ├── ScrapbookParallax.jsx        # Hero mesin tik, GSAP parallax, integrasi TwineTiedCard & WaterfallPhotoStack, Polaroid 3D flip, timeline
        ├── TwineTiedCard.jsx            # Kartu lipat 2 pintu terikat tali cokelat (tarik untuk urai + animasi ikat kembali bertahap)
        ├── WaterfallPhotoStack.jsx      # Tumpukan 6 foto pull-tab akordeon (seret pita ke bawah untuk membuka bergantian)
        ├── MemoryGameCanvas.jsx         # Engine mini-game Canvas 2D: 7 bangunan khas, peta acak, Joystick 360°, Fullscreen iOS-safe, NPC, Misi & Reward 7/7
        ├── MemoryModal.jsx              # Pop-up album foto Polaroid (swipeable di HP, object-contain + blur sepia) + cerita + pemutar sound kenangan
        ├── StarryNightCutscene.jsx      # Cutscene 4 fase malam berbintang (kamu datang -> pegangan tangan -> merangkul -> bintang jatuh)
        ├── BirthdayFinale.jsx           # Surat ulang tahun lipat + kanvas kue & fisika api lilin (klik/mic) + animasi korek api + trigger kartu gosok (#1) & secret ending (#3)
        ├── GiftScratchModal.jsx         # Sweet Alert kotak hadiah vintage + kartu gosok (Canvas Scratch Card) clue kado fisik
        └── SecretWishModal.jsx          # Pop-up Secret Ending 3× tiup lilin: galeri carousel Polaroid 10 foto + pesan spesial + kupon 3 permintaan
```

---

## 4. Checklist yang Belum Diisi (Tinggal Masukkan Konten Aslimu)

- [x] **Masukkan foto-foto asli** ke `public/assets/photos/`, kompres ringan (`66,67 MB → 10,84 MB`), dan hubungkan seluruh 88 path di `src/data/siteConfig.js` (20 foto) dan `src/data/memories.js` (68 foto).
- [ ] **Edit identitas, caption, & teks personal** di `src/data/siteConfig.js`:
  - `recipientName` (nama pacar), `senderName` (namamu), `birthdayDate`, `birthdayAge`.
  - `characterColors` (warna baju/rambut pacarmu) & `partnerColors` (warna jaket/rambut kamu + `hasGlasses: true/false` di cutscene malam berbintang).
  - `twineCard`, `waterfallPhotos.cards`, `scrapbook.polaroids`, `finale.letterParagraphs`.
  - `finale.giftSurprise.clueText` → **ganti dengan petunjuk lokasi kado fisik aslimu!**
  - `finale.secretBlowEnding` → sesuaikan pesan, caption 10 foto rahasia, dan isi kupon *"3 Permintaan Bebas Dariku"*.
- [x] **Masukkan audio asli** ke `public/assets/audio/` (`bgm.mp3` + 7 potongan reff lokasi: `bima.mp3`, `gacoan.mp3`, `bioskop.mp3`, `fotobooth.mp3`, `kuningan.mp3`, `wmk.mp3`, `umc.mp3`).
- [ ] *(Opsional)* Jika ingin menyesuaikan ornamen dengan 8 gambar referensi yang dulu sempat terunggah sebagai shortcut `.lnk`, cukup unggah file gambar `.jpg`/`.png` aslinya di device baru.
- [x] **Deploy HTTPS** ke server sendiri (`fikri@omega`, `/var/www/birthday`, Nginx `127.0.0.1:8089` + Cloudflare Tunnel `https://birthday.poslaksana.my.id`).

---

## 5. Cara Menjalankan di Device Baru

1. Pastikan **Node.js (v18+ / v22)** sudah terinstal.
2. Clone repository dari GitHub (atau `git pull` jika folder sudah ada di device baru):
   ```bash
   git clone https://github.com/Fikriproject/Bithday-Gifts.git
   cd Bithday-Gifts
   ```
3. Buka terminal di dalam folder proyek lalu jalankan:
   ```bash
   npm install
   npm run dev -- --host
   ```
4. Buka di laptop lewat `http://localhost:5173/`, atau buka di HP (Wi-Fi yang sama) lewat alamat `Network: http://192.168.x.x:5173/` yang muncul di terminal.
5. Untuk memastikan siap publish tanpa error:
   ```bash
   npm run build
   ```
6. Untuk publish online gratis (HTTPS): upload ke GitHub lalu impor di [Vercel](https://vercel.com) atau [Netlify](https://netlify.com) (framework preset: **Vite**, output directory: `dist`).

---

## 6. Prompt Siap Pakai Saat Lanjut di Device / Sesi Baru

Jika kamu membuka sesi chat baru di perangkat lain, cukup salin dan kirim pesan ini:

> *"Baca file `info.md` di root proyek ini untuk memahami seluruh rencana, fitur, riwayat perubahan, dan struktur kode website ulang tahun vintage scrapbook ini. Setelah itu, bantu saya melanjutkan ke tahap berikutnya: [tulis kebutuhanmu, misal: memasukkan foto & audio asli / mengubah tampilan karakter / deploy ke Vercel]."*
