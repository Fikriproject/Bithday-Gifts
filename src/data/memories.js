/**
 * DAFTAR 7 LOKASI BERURUTAN (#1–#7), PENJAGA NPC, & KENANGAN DI MINI-GAME PETA
 * -----------------------------------------------------------------------------
 * Urutan wajib: #1 Bima -> #2 Gacoan -> #3 Bioskop -> #4 Fotobooth -> #5 Kuningan -> #6 WMK -> #7 UMC
 *
 * Cara mengganti dengan foto & sound aslimu:
 * 1. Masukkan file foto (.jpg / .png / .webp) ke folder: public/assets/photos/
 * 2. Masukkan file suara/lagu/voice note (.mp3 / .wav) ke folder: public/assets/audio/
 * 3. Ubah nilai `photos[].src` dan `audio.src` di bawah ini sesuai nama filemu!
 */

export const memories = [
  {
    id: "bima",
    title: "Bima",
    shortLabel: "Bima",
    date: "Lokasi #01",
    stampCode: "BIMA #01",
    buildingType: "bima",
    mapPosition: { x: 215, y: 225 },
    accentColor: "#7e9271",
    npc: {
      name: "Penjaga Bima",
      role: "Penjaga Area Bima",
      outfitColor: "#7e9271",
      hairColor: "#4a3225",
      hatColor: "#d6b98c",
      greeting:
        "Halo! Selamat datang di lokasi pertama, Bima! Aku menyimpan foto dan cerita seru kita di sini. Mau kubukakan secret di Bima sekarang?",
    },
    story:
      "Perjalanan kenangan kita dimulai dari Bima! Dari jalan santai, angin sore, sampai obrolan kecil yang selalu bikin betah berlama-lama bareng kamu.",
    audio: {
      src: null, // Contoh: "/assets/audio/bima.mp3"
      fallbackTheme: "park",
      label: "Suasana Sore di Bima",
      typeLabel: "Sound Kenangan",
    },
    photos: [
      {
        src: "/assets/photos/memory-bima.svg",
        caption: "Momen manis kita di Bima",
        date: "Bima",
      },
      {
        src: "/assets/photos/memory-park-1.svg",
        caption: "Jalan santai sore hari bersamamu",
        date: "Bima",
      },
    ],
  },
  {
    id: "gacoan",
    title: "Gacoan",
    shortLabel: "Gacoan",
    date: "Lokasi #02",
    stampCode: "GACOAN #02",
    buildingType: "gacoan",
    mapPosition: { x: 815, y: 175 },
    accentColor: "#b9735b",
    npc: {
      name: "Mas Gacoan",
      role: "Pelayan Mie Gacoan",
      outfitColor: "#b9735b",
      hairColor: "#3a261c",
      hatColor: "#faf2e2",
      greeting:
        "Hei, pelanggan setia! Pesanan mie pedas & udang keju favorit kalian sudah siap, plus ada kenangan rahasia dari meja kita dulu. Mau buka secret di Gacoan?",
    },
    story:
      "Makan bareng di Gacoan selalu jadi momen paling seru—dari antre bareng, kepedesan bareng, sampai ketawa-ketawa sambil rebutan dimsum!",
    audio: {
      src: null, // Contoh: "/assets/audio/gacoan.mp3"
      fallbackTheme: "cafe",
      label: "Makan Seru di Gacoan",
      typeLabel: "Sound Kenangan",
    },
    photos: [
      {
        src: "/assets/photos/memory-gacoan.svg",
        caption: "Mie pedas & tawa paling hangat",
        date: "Gacoan",
      },
      {
        src: "/assets/photos/memory-cafe-1.svg",
        caption: "Meja favorit tempat kita cerita panjang",
        date: "Gacoan",
      },
    ],
  },
  {
    id: "bioskop",
    title: "Bioskop",
    shortLabel: "Bioskop",
    date: "Lokasi #03",
    stampCode: "BIOSKOP #03",
    buildingType: "bioskop",
    mapPosition: { x: 1025, y: 365 },
    accentColor: "#b97779",
    npc: {
      name: "Pak Bimo",
      role: "Penjaga Tiket Bioskop",
      outfitColor: "#8f4f52",
      hairColor: "#4b3830",
      hatColor: "#c59b5f",
      greeting:
        "Selamat datang kembali di Bioskop! Dua potongan tiket dan kenangan nonton bareng kalian masih tersimpan rapi di ruang proyektor. Mau buka secret di Bioskop?",
    },
    story:
      "Dari pilih kursi bareng, rebutan popcorn, sampai diskusi seru soal adegan film sepulangnya. Nonton film apa pun selalu terasa jauh lebih menyenangkan kalau duduk di sebelahmu.",
    audio: {
      src: null, // Contoh: "/assets/audio/bioskop.mp3"
      fallbackTheme: "cinema",
      label: "Soundtrack Malam di Bioskop",
      typeLabel: "Sound Kenangan",
    },
    photos: [
      {
        src: "/assets/photos/memory-cinema-1.svg",
        caption: "Dua tiket yang selalu kusimpan rapi",
        date: "Bioskop",
      },
      {
        src: "/assets/photos/memory-cinema-2.svg",
        caption: "Habis nonton bareng sambil ketawa",
        date: "Bioskop",
      },
    ],
  },
  {
    id: "fotobooth",
    title: "Fotobooth",
    shortLabel: "Fotobooth",
    date: "Lokasi #04",
    stampCode: "FOTO #04",
    buildingType: "fotobooth",
    mapPosition: { x: 475, y: 170 },
    accentColor: "#c98a8b",
    npc: {
      name: "Kak Nara",
      role: "Penjaga Bilik Fotobooth",
      outfitColor: "#c98a8b",
      hairColor: "#543a2b",
      hatColor: "#f3e3c3",
      greeting:
        "Cekrek! Masih ingat pose-pose lucu dan panik hitungan mundur di dalam bilik ini? Strip foto rahasia kalian kusimpan di sini. Mau buka secret di Fotobooth?",
    },
    story:
      "Masuk bilik sempit, bingung gaya dalam 3 detik, lalu ketawa lihat hasil cetakannya! Setiap strip fotobooth kita jadi barang paling lucu sekaligus paling berharga buatku.",
    audio: {
      src: null, // Contoh: "/assets/audio/fotobooth.mp3"
      fallbackTheme: "home",
      label: "Momen Cekrek di Fotobooth",
      typeLabel: "Sound / Voice Note",
    },
    photos: [
      {
        src: "/assets/photos/memory-fotobooth.svg",
        caption: "Strip foto penuh gaya random kita",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/scrapbook-2.svg",
        caption: "Senyum favoritku di setiap jepretan",
        date: "Fotobooth",
      },
    ],
  },
  {
    id: "kuningan",
    title: "Kuningan",
    shortLabel: "Kuningan",
    date: "Lokasi #05",
    stampCode: "KUNINGAN #05",
    buildingType: "kuningan",
    mapPosition: { x: 205, y: 635 },
    accentColor: "#6d98a6",
    npc: {
      name: "Pemandu Alam",
      role: "Penjaga Lereng Kuningan",
      outfitColor: "#5c8594",
      hairColor: "#402d24",
      hatColor: "#d6b98c",
      greeting:
        "Sejuk banget ya udara di Kuningan! Pemandangan indah dan kenangan perjalanan kalian ke sini tersimpan di pondok ini. Mau kubukakan secret di Kuningan?",
    },
    story:
      "Perjalanan ke Kuningan dengan udara sejuk, jalan berkelok, dan pemandangan hijau bikin semua rasa penat hilang. Terima kasih sudah jadi teman perjalanan terbaikku!",
    audio: {
      src: null, // Contoh: "/assets/audio/kuningan.mp3"
      fallbackTheme: "beach",
      label: "Angin Sejuk Perjalanan Kuningan",
      typeLabel: "Sound Kenangan",
    },
    photos: [
      {
        src: "/assets/photos/memory-kuningan.svg",
        caption: "Udara sejuk & pemandangan indah Kuningan",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/memory-park-2.svg",
        caption: "Berhenti sejenak menikmati suasana",
        date: "Kuningan",
      },
    ],
  },
  {
    id: "wmk",
    title: "WMK",
    shortLabel: "WMK",
    date: "Lokasi #06",
    stampCode: "WMK #06",
    buildingType: "wmk",
    mapPosition: { x: 565, y: 625 },
    accentColor: "#c59b5f",
    npc: {
      name: "Sora",
      role: "Penjaga WMK",
      outfitColor: "#b88c4f",
      hairColor: "#4a3225",
      hatColor: "#b97779",
      greeting:
        "Hai, akhirnya sampai di WMK! Di sudut hangat tempat biasa kalian duduk ada kenangan manis yang kutitipkan. Mau buka secret di WMK sekarang?",
    },
    story:
      "Duduk santai di WMK sambil ngobrol dari hal receh sampai mimpi masa depan. Rasanya waktu selalu berjalan terlalu cepat setiap kali kita sedang di sini.",
    audio: {
      src: null, // Contoh: "/assets/audio/wmk.mp3"
      fallbackTheme: "cafe",
      label: "Obrolan Hangat di WMK",
      typeLabel: "Sound / Voice Note",
    },
    photos: [
      {
        src: "/assets/photos/memory-wmk.svg",
        caption: "Lampu hangat & cerita seru di WMK",
        date: "WMK",
      },
      {
        src: "/assets/photos/memory-home-1.svg",
        caption: "Suasana nyaman yang selalu bikin rindu",
        date: "WMK",
      },
    ],
  },
  {
    id: "umc",
    title: "UMC",
    shortLabel: "UMC",
    date: "Lokasi #07 • Terakhir",
    stampCode: "UMC #07",
    buildingType: "umc",
    mapPosition: { x: 935, y: 630 },
    accentColor: "#b97779",
    isFinaleSpot: true,
    npc: {
      name: "Pembawa Kejutan",
      role: "Penjaga Gerbang UMC",
      outfitColor: "#b97779",
      hairColor: "#3f2b20",
      hatColor: "#c59b5f",
      greeting:
        "Akhirnya kamu tiba di lokasi terakhir, UMC! Semua jejak dari Bima sampai WMK membawamu ke sini. Mau buka secret terakhir di UMC dan menerima hadiah misimu?",
    },
    story:
      "UMC menjadi penutup perjalanan peta kenangan kita hari ini—tempat penuh cerita, perjuangan, dan momen berharga bersama. Selamat ulang tahun, sayang! Tutup halaman ini untuk menerima hadiah spesial misimu!",
    audio: {
      src: null, // Contoh: "/assets/audio/umc.mp3"
      fallbackTheme: "birthday",
      label: "Melodi Spesial Penutup di UMC",
      typeLabel: "Pesan Spesial",
    },
    photos: [
      {
        src: "/assets/photos/memory-umc.svg",
        caption: "Kenangan tak terlupakan di UMC",
        date: "UMC",
      },
      {
        src: "/assets/photos/memory-birthday-1.svg",
        caption: "Selamat ulang tahun, sayang!",
        date: "Hari Spesialmu",
      },
    ],
  },
];
