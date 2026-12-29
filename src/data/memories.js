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
      "Kamu sadar gak siih ayang kalo bima tuh selalu punya ruang tersendiri di hati kita, kalo kita jalan jalan dan gatau mau kemana pilihan akhirnya selalu bima, yaa walaupun kita tahu di bima gitu gitu aja hehe, tapi asal bareng kamu jadinya istimewa hehe.",
    audio: {
      src: null, // Contoh: "/assets/audio/bima.mp3"
      fallbackTheme: "park",
      label: "Suasana Sore di Bima",
      typeLabel: "Sound Kenangan",
    },
    photos: [
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.52.59 (2).jpeg",
        caption: "Ini pas ayang dapet post card straykids (#1)",
        date: "Bima",
      },
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.53.00.jpeg",
        caption: "Ini random siih kita jalan jalan aja ke bima hehe (#2)",
        date: "Bima",
      },
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.53.02 (1).jpeg",
        caption: "Ternyata sebelum ishowspeed ayang lebih dulu pake emote ini wkwk, lucunyooo (#3)",
        date: "Bima",
      },
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.53.02.jpeg",
        caption: "Ini kalo aku ga salah kita abis ujian deh trus jalan jalan ke bimaaa (#4)",
        date: "Bima",
      },
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.53.03 (2).jpeg",
        caption: "Ini pas kita duduk di warung tutup, abis itu mau bikin lope eh melenceng dikit wkwk, walaupun melenceng aku tetep lope kok sama kamu hehe (#5)",
        date: "Bima",
      },
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.53.04 (1).jpeg",
        caption: "Yeayyy foto random di bimna lagi (#6)",
        date: "Bima",
      },
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.53.19 (1).jpeg",
        caption: "Foto di alfa sekitaraan IAIN sama Bima (#7)",
        date: "Bima",
      },
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.53.19.jpeg",
        caption: "Ini pas kita makan seblak mas bondit kesuakaan ayang (#8)",
        date: "Bima",
      },
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.53.20 (1).jpeg",
        caption: "Foto di alfa lagi tapi gayanya bedaa (#9)",
        date: "Bima",
      },
      {
        src: "/assets/photos/Bima/WhatsApp Image 2026-12-29 at 13.53.20.jpeg",
        caption: "More and more foto di alfa tapi ini yang menurut aku paling lucu hehe (#10)",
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
      "Yeayyy udah di Gacoan tempat makan favorit tapi kalo rame bikin kita mager dan bete, Kalo kata aku mah gacoan buka depan kampus ga siih ayang nanti kita makan udang kejuu sama mie nya tiapp hariiii! hehehe",
    audio: {
      src: null, // Contoh: "/assets/audio/gacoan.mp3"
      fallbackTheme: "cafe",
      label: "Makan Seru di Gacoan",
      typeLabel: "Sound Kenangan",
    },
    photos: [
      {
        src: "/assets/photos/Gacoan/WhatsApp Image 2026-12-29 at 13.53.00 (1).jpeg",
        caption: "Foto depan mukaa favorit akuuu hehehe (#1)",
        date: "Gacoan",
      },
      {
        src: "/assets/photos/Gacoan/WhatsApp Image 2026-12-29 at 13.53.18 (2).jpeg",
        caption: "Ini sebenernya di wizmie siih tapi sama sama mie dan ujang kedu lahh yaa wkwk (#2)",
        date: "Gacoan",
      },
      {
        src: "/assets/photos/Gacoan/WhatsApp Image 2026-12-29 at 13.53.23 (2).jpeg",
        caption: "Foto sebelum makaanan datangg yeayyy (#3)",
        date: "Gacoan",
      },
      {
        src: "/assets/photos/Gacoan/WhatsApp Image 2026-12-29 at 13.53.23 (3).jpeg",
        caption: "Waktunyaaa makaan abis itu kekenyangan again and again wkwk (#4)",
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
      "Ihhh tauuu gak siiih aku kangen kita nonton bioskop lagii tauuu tapi film nya belum ada yang menarikk lagiii sekarang tuuh nyebelinn, ayo dong film adain yang menarik aku mau nonton lagi sama ayang akuu, iya ga sayang?.",
    audio: {
      src: null, // Contoh: "/assets/audio/bioskop.mp3"
      fallbackTheme: "cinema",
      label: "Soundtrack Malam di Bioskop",
      typeLabel: "Sound Kenangan",
    },
    photos: [
      {
        src: "/assets/photos/Bioskop/WhatsApp Image 2026-12-29 at 13.52.59.jpeg",
        caption: "Fotooo sebelum film mulaii, cekreekk (#1)",
        date: "Bioskop",
      },
      {
        src: "/assets/photos/Bioskop/WhatsApp Image 2026-12-29 at 13.53.12 (3).jpeg",
        caption: "Mau pura pura tidur tapi keburu ke foto wkwk, ah jadi maloee (#2)",
        date: "Bioskop",
      },
      {
        src: "/assets/photos/Bioskop/WhatsApp Image 2026-12-29 at 13.53.12 (4).jpeg",
        caption: "Pengen peluk ayang tapi kagok hehehe (#3)",
        date: "Bioskop",
      },
      {
        src: "/assets/photos/Bioskop/WhatsApp Image 2026-12-29 at 13.53.18 (3).jpeg",
        caption: "Ayang sudah gaya lucu tapi aku masih stayy dengan jempol bapa bapa itu wkwk (#4)",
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
      "Kayaknya kalo misalkan ada info foto booth baru di cirebon yang viral kita selalu pengen cobain, tapi pas udah di dalem aku selalu mati gaya wkwk, maaf yaa sayang gaya aku selalu gitu gitu aja wkwk.",
    audio: {
      src: null, // Contoh: "/assets/audio/fotobooth.mp3"
      fallbackTheme: "home",
      label: "Momen Cekrek di Fotobooth",
      typeLabel: "Sound / Voice Note",
    },
    photos: [
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.11 (2).jpeg",
        caption: "Gaya yang paling akuu sukaa karna lucuuu (#1)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.12.jpeg",
        caption: "Ini jugaa lucuuuu, kamu nya apa lagi mwehehehehe (#2)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.15 (3).jpeg",
        caption: "Miror selfie cekrek (#3)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.16 (1).jpeg",
        caption: "Yang ini selfie beneran cekrek (#4)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.16 (2).jpeg",
        caption: "Aishh gaya jempol itu lagiii  (#5)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.16 (3).jpeg",
        caption: "Ini kita ber2 lucuuuu  (#6)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.16.jpeg",
        caption: "Miror selfie lagiii yeayyyy (#7)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.17.jpeg",
        caption: "Lucuunyooo pacall akuuu (#8)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.22 (1).jpeg",
        caption: "Ini Foto studio terakhir kita lucuuu tapi kacanya kotor isshhh (#9)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.22 (2).jpeg",
        caption: "Beda gaya yang iniii tapi tetap lucuuu (#10)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.22.jpeg",
        caption: "Ini juga lucuuuuu (#11)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.23 (1).jpeg",
        caption: "Yang ini model nihh, eh tapi bukan deng ini mah bidadari akuuu avvv (#12)",
        date: "Fotobooth",
      },
      {
        src: "/assets/photos/Foto Booth/WhatsApp Image 2026-12-29 at 13.53.23.jpeg",
        caption: "Miror rangkul ayang yeayyy (#13)",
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
      "Kita kalo ada moment spesial selalu ke kuningan, karna kuningan selalu punya hal yang cirebon ga punya, walaupun cuman acara acara spesial tapi justru itu yang membuat kuningan spesial buat kita!",
    audio: {
      src: null, // Contoh: "/assets/audio/kuningan.mp3"
      fallbackTheme: "beach",
      label: "Angin Sejuk Perjalanan Kuningan",
      typeLabel: "Sound Kenangan",
    },
    photos: [
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.00 (2).jpeg",
        caption: "Iniii ayanggg lucuuu bangettttt >~< (#1)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.00 (3).jpeg",
        caption: "Bidadari sedang menatap langit (#2)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.01 (1).jpeg",
        caption: "Ini ayang mau foto tapi angin nya lagi gede jadi kerudung nya tidak slay wkwk (#3)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.01 (2).jpeg",
        caption: "Uwiinggg ayang naik ayunann gemoyyy (#4)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.01 (3).jpeg",
        caption: "Hmmmm yang ini detik detik sebelum... ahh sudahlah maaf ayang huhu (#5)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.01.jpeg",
        caption: "You always my pwincess for meee (#6)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.13 (2).jpeg",
        caption: "Yeaayyy miror di arunikaaa (#7)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.13 (3).jpeg",
        caption: "Pemandangan aja kalah indah sama kamu hehe (#8)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.14 (1).jpeg",
        caption: "avv di blakang gangggu ayang aja yaaa wkwk (#9)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.14 (2).jpeg",
        caption: "Sopan dan anggun aku sebut itu ayang (#10)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.14 (3).jpeg",
        caption: "Selfieee cekrekkk (#11)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.14.jpeg",
        caption: "Sudaaah aku bilang pemandangan aja kalah indahhh (#12)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.15 (1).jpeg",
        caption: "Lucuuuu gakk siiih fotoo ini (#13)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.15.jpeg",
        caption: "Cieee saling liat liatan wkwk (#14)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.17 (1).jpeg",
        caption: "Ini di wamil sukamukti makan kwitiwaw (#15)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.17 (2).jpeg",
        caption: "Selfie sebelum makanan dataaaang (#16)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.17 (3).jpeg",
        caption: "Yeayyy makanan nya sudah datangggg (#17)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.18 (1).jpeg",
        caption: "Maam esklim walna walni banyak toping nyaaa di wamilll (#18)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.18.jpeg",
        caption: "Ayang ayang pamerin kwetiwaw nya ayoo, cekrek (#19)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.21 (1).jpeg",
        caption: "Ini ayang waktu temenin aku abis cukuurrrrr hehehe (#20)",
        date: "Kuningan",
      },
      {
        src: "/assets/photos/Kuningan/WhatsApp Image 2026-12-29 at 13.53.21.jpeg",
        caption: "Huppp dan unchhh lucuuunyooo kitaaaaa (#21)",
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
      "WMK buat aku bukan cuman sekedar kegiatan, tapi sebuah kenangan dan moment indah yang gaakan pernah aku lupain, selain karna seru nya, di sini aku selalu di temenin sama ayang kita selalu bareng ayang selalu di samping aku semangatin aku secara langsung saat lagi pusing dan bingung harus ngapain, aku bersyukur ada kamuuu disini.",
    audio: {
      src: null, // Contoh: "/assets/audio/wmk.mp3"
      fallbackTheme: "cafe",
      label: "Obrolan Hangat di WMK",
      typeLabel: "Sound / Voice Note",
    },
    photos: [
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.05 (1).jpeg",
        caption: "Ini foto pas kunjungan ke 2 kalo ga salah hehehe (#1)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.05 (2).jpeg",
        caption: "Kalo yang ini selfie pas survey kunjungan pertama yeayyy (#2)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.05.jpeg",
        caption: "Nahhh ini foto kunjungan pertama nyaa, mas adam slay banget btw wkwk (#3)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.07 (1).jpeg",
        caption: "Salah satu moment favorit aku di WMK ini, soalnya jalan jalan sama ayang (#4)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.07 (2).jpeg",
        caption: "Ini mas kita mau ke kebun tehhh, kita sengaja paling belakang biar bisa fotooo wkwk (#5)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.07 (3).jpeg",
        caption: "Selfie nya juga ga lupa dong hehehe (#6)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.07.jpeg",
        caption: "Ini pas ada monev dan alat kita sudah hampir jadi (#7)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.08 (1).jpeg",
        caption: "Duduk sama ayang di biss hehehe (#8)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.08.jpeg",
        caption: "Whopppp team assemble (#9)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.09 (1).jpeg",
        caption: "NAHHH KAAAN MODELL INI EMANG BIDADARI, APA AKU BILANG (#10)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.09 (2).jpeg",
        caption: "Cekrekkk senggol dong (#11)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.09 (3).jpeg",
        caption: "Unchhhh (#12)",
        date: "WMK",
      },
      {
        src: "/assets/photos/WMK UGM/WhatsApp Image 2026-12-29 at 13.53.09.jpeg",
        caption: "Ini ayang lagi jelasin ke Hydromate ke pengunjung keren nyooo pacall akuuu (#13)",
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
      "UMC menjadi tempat paling aku syukurin bisa ada di sini, karna aku bisa menemukan wanita hebat nyaaa akuu di sini walaupun pertemuan pertama kita kurang enak tapi akhirnyaaa aku bisa jadi pacalll ayanggg yeayyy, UMC bukan sekedar tempat belajar tapi tempat penuh cerita, perjuangan, dan momen berharga bersama. Selamat ulang tahun, sayang! Love Youu",
    audio: {
      src: null, // Contoh: "/assets/audio/umc.mp3"
      fallbackTheme: "birthday",
      label: "Melodi Spesial Penutup di UMC",
      typeLabel: "Pesan Spesial",
    },
    photos: [
      {
        src: "/assets/photos/UMC/WhatsApp Image 2026-12-29 at 13.53.21 (2).jpeg",
        caption: "Yeayyy aku wisudaaa, makasih ayang sudah selalu ada buat aku (#1)",
        date: "UMC",
      },
      {
        src: "/assets/photos/UMC/WhatsApp Image 2026-12-29 at 13.53.21 (3).jpeg",
        caption: "Terimakasih sudah menjadi bagian terindah di hidup akuu (#2)",
        date: "UMC",
      },
      {
        src: "/assets/photos/UMC/WhatsApp Image 2026-12-29 at 13.53.21 (4).jpeg",
        caption: "Terimakasih karna kamu memilih akuu, Love you (#3)",
        date: "UMC",
      },
    ],
  },
];
