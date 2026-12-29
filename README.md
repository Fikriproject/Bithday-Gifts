# Website Ulang Tahun — Vintage Scrapbook & Mini-Game Memori

Website ulang tahun interaktif bertema **Vintage Paper-Craft Scrapbook** lengkap dengan amplop pembuka bersegel lilin, halaman parallax dengan Polaroid yang bisa dibalik, mini-game peta kenangan 2D (berjalan pakai keyboard atau *tap-to-walk* di HP), pop-up foto + pemutar sound, serta surat & kue tiup lilin di akhir.

## Cara Menjalankan di Komputer Lokal

```bash
npm install
npm run dev
```

Lalu buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`).

## Cara Mengganti Foto, Teks, dan Sound Aslimu

1. **Ganti Nama, Tanggal, BGM Utama, dan Surat Akhir**
   Edit file `src/data/siteConfig.js`.

2. **Masukkan Foto Kenanganmu**
   - Taruh file foto (`.jpg`, `.png`, atau `.webp`) ke folder `public/assets/photos/`.
   - Hubungkan nama filenya di `src/data/siteConfig.js` (bagian `scrapbook.polaroids`) dan `src/data/memories.js` (bagian `photos` di setiap tempat).

3. **Masukkan Lagu / Voice Note**
   - Taruh file audio (`.mp3` atau `.wav`) ke folder `public/assets/audio/`.
   - Isi `src: "/assets/audio/nama-file.mp3"` di `src/data/siteConfig.js` (untuk musik latar) dan `src/data/memories.js` (untuk sound khusus tiap lokasi di peta).
   - Saat suara kenangan di pop-up diputar, volume musik latar otomatis mengecil (*audio ducking*).

## Cara Publish Gratis ke Internet (Vercel)

1. Jalankan `npm run build` untuk memastikan tidak ada error.
2. Upload proyek ini ke GitHub, lalu hubungkan ke [Vercel](https://vercel.com) (atau jalankan `npx vercel`), dan kamu akan langsung mendapat link publik untuk dikirim ke pacarmu!
