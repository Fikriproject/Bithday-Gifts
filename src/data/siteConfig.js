/**
 * KONFIGURASI UTAMA WEBSITE ULANG TAHUN
 * -------------------------------------
 * Edit file ini untuk mengubah nama, tanggal, pesan amplop,
 * lagu latar (BGM), kartu tali cokelat, tumpukan foto pull-tab,
 * cerita scrapbook, dan surat ulang tahun akhir.
 */

export const siteConfig = {
  recipientName: "Sayang", // Ganti dengan nama panggilan pacarmu
  senderName: "Aku yang selalu sayang kamu", // Ganti dengan namamu
  birthdayDate: "Hari Spesialmu", // Contoh: "12 Mei 2026"
  birthdayAge: "22", // Opsional, tampil di prangko/stempel & kue

  // Musik latar utama (BGM).
  // Cara pakai lagu sendiri: taruh file MP3 ke folder public/assets/audio/bgm.mp3
  // lalu ubah src di bawah menjadi "/assets/audio/bgm.mp3".
  bgm: {
    src: null,
    title: "Kotak Musik Kenangan",
    volume: 0.42,
  },

  // Bagian 1: Amplop Pembuka
  envelope: {
    toLabel: "Untukmu, yang paling kusayang",
    postmark: "SPECIAL DELIVERY • VINTAGE ARCHIVE",
    subtitle: "Sebuah buku kliping antik berisi kenangan, suara, dan doa untuk hari ulang tahunmu.",
    buttonText: "Buka Segel Amplop",
  },

  // Bagian 2: Halaman Scrapbook Parallax
  scrapbook: {
    chapterLabel: "BAB I — BUKU KLIPING KENANGAN",
    headline: "Selamat Ulang Tahun,",
    typewriterLines: [
      "Terima kasih sudah hadir dan membuat hari-hariku terasa jauh lebih hangat.",
      "Setiap tawa, obrolan larut malam, dan perjalanan kecil kita kusimpan rapi di halaman ini.",
    ],
    polaroids: [
      {
        id: "p1",
        src: "/assets/photos/Flip Card/4.jpeg",
        date: "Momen Pertama",
        caption: "Awal cerita yang tak pernah kuduga seindah ini",
        backNote: "Di hari ini aku langsung tahu, kamu orang yang spesial. Terima kasih sudah mau melangkah bareng aku.",
        tilt: -4,
        tape: "rose",
      },
      {
        id: "p2",
        src: "/assets/photos/Flip Card/5.jpeg",
        date: "Tawa Favoritku",
        caption: "Senyummu selalu jadi obat paling ampuh",
        backNote: "Setiap kali lihat foto ini, rasanya semua capek langsung hilang. Jangan pernah berhenti tersenyum ya.",
        tilt: 3.5,
        tape: "sage",
      },
      {
        id: "p3",
        src: "/assets/photos/Flip Card/6.jpeg",
        date: "Langkah Bersama",
        caption: "Dari hal sederhana sampai petualangan jauh",
        backNote: "Mau ke mana pun tujuannya, selama bareng kamu semuanya selalu terasa seperti pulang.",
        tilt: -2.5,
        tape: "gold",
      },
    ],
    timelineNotes: [
      {
        year: "Bab 01",
        title: "Pertemuan yang Manis",
        text: "Dari sapaan canggung sampai obrolan yang tak pernah kehabisan topik.",
      },
      {
        year: "Bab 02",
        title: "Ribuan Hal Kecil",
        text: "Kopi sore, hujan mendadak, lagu di perjalanan, dan tawa yang tak terhitung.",
      },
      {
        year: "Bab 03",
        title: "Hari Ini & Seterusnya",
        text: "Semoga tahun barumu dipenuhi hal baik, kesehatan, dan mimpi-mimpi yang terwujud.",
      },
    ],
  },

  // FITUR KHUSUS A: Kartu Lipat Terikat Tali Cokelat
  twineCard: {
    tagLabel: "Buka Ikatan",
    coverSubtitle: "BINGKISAN KECIL • EDISI ULANG TAHUN",
    coverTitle: "Sebuah Catatan Terikat Tali",
    coverHint: "Klik simpul tali cokelat untuk melepas ikatan & membuka kartu",
    insideDate: "Arsip Hati • No. 01",
    insideTitle: "Alasan Kenapa Kamu Begitu Berarti",
    insidePhoto: "/assets/photos/Catatan terikat tali/WhatsApp Image 2026-12-29 at 16.44.37.jpeg",
    insidePhotoCaption: "Potret kesayanganku",
    insideMessage:
      "Di antara ribuan hari yang pernah kulewati, hari-hari bersamamu adalah halaman yang paling ingin kuulang. Terima kasih sudah menjadi rumah paling tenang, teman tertawa paling seru, dan alasan senyumku setiap pagi.",
    insideQuote: "“Setiap hal kecil bersamamu pantas disimpan selamanya.”",
  },

  // FITUR KHUSUS B: Tumpukan Foto dengan Penarik (Waterfall Pull-Tab)
  waterfallPhotos: {
    sectionLabel: "ALBUM TARIK • WATERFALL SCRAPBOOK",
    title: "Tarik Pita di Bawah untuk Membuka Tumpukan Foto",
    subtitle:
      "Pegang dan tarik penarik cokelatnya pelan-pelan ke bawah — makin jauh kamu tarik, makin banyak foto kenangan yang terbuka bergantian!",
    pullLabel: "TARIK KE BAWAH ↓",
    cards: [
      {
        id: "wf-1",
        src: "/assets/photos/Tarik Foto/1.jpeg",
        date: "01 • KAFE",
        title: "Kopi Hangat Sore Itu",
        note: "Awal dari obrolan panjang yang bikin kita lupa waktu.",
      },
      {
        id: "wf-2",
        src: "/assets/photos/Tarik Foto/2.jpeg",
        date: "02 • SENJA",
        title: "Jalan Santai di Taman",
        note: "Langkah pelan di bawah langit jingga bersama tawa kecilmu.",
      },
      {
        id: "wf-3",
        src: "/assets/photos/Tarik Foto/3.jpeg",
        date: "03 • BIOSKOP",
        title: "Dua Tiket Malam Minggu",
        note: "Rebutan popcorn dan bahas film sampai jalan pulang.",
      },
      {
        id: "wf-4",
        src: "/assets/photos/Tarik Foto/4.jpeg",
        date: "04 • PANTAI",
        title: "Angin Laut & Ombak",
        note: "Menyimpan suara ombak dan senyummu di hari yang cerah.",
      },
      {
        id: "wf-5",
        src: "/assets/photos/Tarik Foto/5.jpeg",
        date: "05 • NYAMAN",
        title: "Sudut Hangat Kita",
        note: "Tidak perlu ke mana-mana, cukup ada kamu semuanya sudah lengkap.",
      },
      {
        id: "wf-6",
        src: "/assets/photos/Tarik Foto/6.jpeg",
        date: "06 • HARI INI",
        title: "Selamat Ulang Tahun, Sayang!",
        note: "Foto rahasia di dasar tumpukan: semoga kita selalu bersama ya ♥",
      },
    ],
  },

  // Bagian 3: Pengaturan Mini-Game, Misi & Cutscene Malam Berbintang
  game: {
    chapterLabel: "BAB II — PETA KENANGAN INTERAKTIF",
    title: "Jalan-Jalan di Peta Kenangan Kita",
    subtitle:
      "Gerakkan karakter kecil kita mengelilingi peta. Dekati setiap tempat untuk membuka foto & mendengarkan suara kenangan di sana!",
    characterName: "Kita",
    characterColors: {
      dress: "#c98a8b",
      hair: "#4a3228",
      skin: "#f6d7be",
      accent: "#f5efe6",
    },
    // Warna karakter KAMU saat muncul di adegan malam berbintang!
    partnerColors: {
      jacket: "#4f6272",
      shirt: "#f5efe6",
      hair: "#2d1f19",
      skin: "#f0cbb0",
      pants: "#3a2d28",
      hasGlasses: false, // Ubah ke true kalau kamu berkacamata
    },
    mission: {
      badge: "MISI RAHASIA",
      title: "Jelajahi 7 Lokasi Secara Berurutan",
      description:
        "Cari dan kunjungi lokasi #1 (Bima) sampai #7 (UMC) yang tersebar di peta secara berurutan, ngobrol dengan penjaganya, dan buka setiap kenangan rahasianya. Ada hadiah spesial begitu #1–#7 selesai!",
      startButton: "Mulai dari #1 Bima ✨",
    },
    starryEnding: {
      rewardBadge: "MISI SELESAI • 7 / 7",
      rewardTitle: "Semua 7 Kenangan Berhasil Terkumpul!",
      rewardSubtitle:
        "Dari Bima sampai UMC, kamu sudah menemukan seluruh secret di peta kita. Ada satu hadiah momen spesial yang menunggumu di bawah langit malam...",
      openRewardButton: "Terima Hadiah ✨",
      cutsceneQuote:
        "“Di antara jutaan bintang yang jatuh malam ini, tetap cuma kamu satu-satunya doa dan harapanku.”",
      cutsceneSub: "Terima kasih sudah berjalan sejauh ini bersamaku, sayang.",
    },
  },

  // Bagian 4: Grand Finale — Surat Ulang Tahun, Tiup Lilin & Clue Kado Fisik
  finale: {
    chapterLabel: "BAB III — SURAT & HARAPAN",
    title: "Satu Kejutan Terakhir Untukmu",
    letterGreeting: "Untukmu yang berulang tahun hari ini,",
    letterParagraphs: [
      "Selamat bertambah usia, sayang. Terima kasih sudah bertahan, bertumbuh, dan tetap menjadi pribadi yang hangat serta luar biasa sampai hari ini.",
      "Lewat buku kecil dan peta kenangan ini, aku cuma ingin kamu ingat betapa berharganya setiap detik yang pernah kita lewati bersama—dari hal paling receh sampai momen yang bikin kita terharu.",
      "Di usiamu yang baru ini, aku berdoa semoga semesta selalu lembut padamu. Semoga semua langkahmu dimudahkan, hatimu selalu tenang, dan kita masih bisa menambah ratusan halaman baru di scrapbook ini di tahun-tahun berikutnya.",
      "Sekarang, pejamkan mata sebentar, buat satu permohonan paling tulus... lalu tiup lilinnya ya!",
    ],
    letterClosing: "Dengan seluruh rasa sayang,",
    wishPrompt: "Tahan tombol (atau tap lilin) untuk meniup lilin dan membuat harapan!",
    afterBlowMessage: "Yeay! Semoga semua harapan baikmu di tahun ini terkabul satu per satu!",
    // Kejutan Sweet Alert Box Hadiah + Kartu Gosok setelah tiup lilin!
    // Edit clueText sesuai lokasi / petunjuk kado fisik aslimu!
    giftSurprise: {
      delayMs: 2600,
      alertBadge: "TUNGGU DULU... ADA KEJUTAN!",
      alertTitle: "Ada Hadiah Nyata Untukmu",
      alertSubtitle:
        "Eits, belum selesai! Selain buku kenangan ini, aku juga menyiapkan hadiah fisik khusus buat kamu. Buka kotaknya dan gosok kartu emas di dalamnya!",
      openBoxButton: "Buka Kotak Hadiah",
      scratchInstruction: "Gosok lapisan emas dengan jarimu / mouse",
      clueTitle: "CLUE HADIAH FISIK DARIKU",
      clueText:
        "Coba cek di tempat favoritmu menyimpan barang (atau di balik bantal / dalam tasmu sekarang) — ada bingkisan kecil berpita cokelat menunggumu! ♥",
      clueFooter: "Selamat mencari kadonya, sayang!",
    },
    // Secret Ending saat menyalakan & meniup lilin sampai 3 kali!
    secretBlowEnding: {
      requiredBlows: 3,
      delayMs: 1200,
      secondBlowBadge: "✦ MAKE A WISH ×2 ✦",
      secondBlowMessage:
        "Eh, ditiup lagi? Nambah satu harapan lagi ya! (Psst... coba nyalain lalu tiup sekali lagi deh, siapa tahu ada sesuatu yang muncul!)",
      thirdBlowBadge: "★ SECRET ENDING TERBUKA • 3× WISH ★",
      badge: "SECRET ENDING • 3× MAKE A WISH",
      title: "Ketahuan! 3 Kali Tiup Lilin",
      subtitle: "Kamu berhasil menemukan kejutan rahasia yang tersembunyi di kue ulang tahun ini!",
      message:
        "Waduh, sampai 3 kali nyalain terus tiup lilin? Rakus amat ulang tahunnya — tapi nggak apa-apa banget! Semoga bukan cuma 3, tapi semua doa kecil sampai harapan terbesarmu tahun ini dikabulkan satu per satu. Terima kasih sudah penasaran sampai nemuin rahasia kecil ini ya, sayang!",
      photoCaption: "Bonus foto rahasia spesial buat kamu yang kepo ♥",
      photos: [
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 13.53.04.jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#1) ♥",
        },
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 13.53.10 (3).jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#2) ♥",
        },
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 13.53.10.jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#3) ♥",
        },
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 13.53.11 (1).jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#4) ♥",
        },
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 13.53.13 (1).jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#5) ♥",
        },
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 13.53.15 (2).jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#6) ♥",
        },
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 13.53.20 (3).jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#7) ♥",
        },
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 16.42.25.jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#8) ♥",
        },
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 16.44.38.jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#9) ♥",
        },
        {
          src: "/assets/photos/Tiup lilin 3x easter egg/WhatsApp Image 2026-12-29 at 16.44.39.jpeg",
          caption: "Bonus foto rahasia spesial buat kamu (#10) ♥",
        },
      ],
      couponBadge: "KUPON RAHASIA • SPECIAL EDITION",
      couponTitle: "3 Permintaan Bebas Dariku",
      couponDetail:
        "Berlaku kapan saja: boleh minta 3 hal apa pun ke aku tanpa penolakan (makan favorit, jalan-jalan dadakan, atau peluk kapan pun kamu mau)!",
      buttonText: "Simpan Rahasia Ini ♥",
    },
  },
};
