/** Indonesian (Bahasa Indonesia). Same shape as en.ts. */
import type { HubText, InfoText } from "../../lib/hubs";
import { chartHub, homeTable, paperTable, printTable, softwareTable } from "../build";
import type { Messages } from "./en";

const sizeLabels = [
  "8,5 × 11 inci (Letter)",
  "Ukuran A4",
  "5 × 7 inci",
  "4 × 6 inci",
  "8 × 10 inci",
  "18 × 24 inci",
  "24 × 36 inci",
  "2 × 2 inci",
  "Ukuran kartu (2,5 × 3,5)",
];

export const id: Messages = {
  ui: {
    common: {
      pageNames: { home: "Beranda", software: "Perangkat lunak", print: "Cetak & foto", sizes: "Ukuran", chart: "Tabel" },
      quality: { archival: "Kualitas cetak arsip", proof: "Kualitas cetak uji", screen: "Resolusi layar" },
      qualityInline: { archival: "kualitas cetak arsip", proof: "kualitas cetak uji", screen: "resolusi layar" },
      copied: "Tersalin!",
      copyFailed: "Gagal menyalin",
    },
    nav: {
      brandSub: "KONVERTER DPI & PPI",
      homeAria: "Beranda Inches to Pixel",
      topAria: "Inches to Pixel, kembali ke atas",
      pagesAria: "Halaman",
      pages: "Halaman",
      onThisPage: "Di halaman ini",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
      share: "Bagikan",
      linkCopied: "Tautan disalin",
      sections: { converter: "Konverter", visual: "Skala visual", slides: "Slide", presets: "Ukuran", guide: "Panduan DPI", faq: "FAQ" },
      language: "Bahasa",
      languageAria: "Pilih bahasa",
      more: "Lainnya",
      info: { about: "Tentang Kami", contact: "Hubungi Kami", privacy: "Kebijakan Privasi" },
    },
    /** 404 page. */
    notFound: {
      title: "Halaman tidak ditemukan",
      eyebrow: "Error 404",
      heading: "Halaman ini tidak dapat ditemukan",
      body: "Halaman yang Anda cari mungkin telah dipindahkan, diganti namanya, atau tidak pernah ada. Periksa alamatnya, atau pilih salah satu halaman di bawah.",
      home: "Kembali ke beranda",
      converter: "Buka konverter",
      popular: "Halaman populer",
    },
    theme: { toDark: "Beralih ke mode gelap", toLight: "Beralih ke mode terang", dark: "Mode gelap", light: "Mode terang" },
    footer: { languages: "Bahasa" },
    contact: {
      formTitle: "Kirim pesan kepada kami",
      directTitle: "Email kami",
      directText: "Lebih suka memakai aplikasi email Anda sendiri? Kirim ke",
      name: "Nama Anda",
      email: "Email Anda",
      message: "Pesan",
      send: "Kirim pesan",
      sending: "Mengirim…",
      sent: "Terima kasih! Pesan Anda sudah terkirim. Kami akan membalas ke {email}.",
      failed: "Maaf, pesan Anda belum dapat dikirim saat ini. Silakan kirim email langsung ke",
      invalidName: "Masukkan nama Anda.",
      invalidEmail: "Masukkan alamat email yang valid.",
      invalidMessage: "Tulis pesan minimal 10 karakter.",
      privacyNote: "Kami memakai nama dan email Anda hanya untuk membalas. Lihat",
    },
    faq: { eyebrow: "Pertanyaan umum", title: "PANDUAN", highlight: "AHLI" },
    hero: {
      badge: "Seni skala digital",
      badgeRule: "1 INCI = 96 PX",
      h1Before: "Konverter inci ke ",
      h1Highlight: "piksel",
      h1After: "",
      shelfTitle: "Pilih resolusi target (DPI / PPI)",
      tags: { standard: "Standar", fineArt: "Seni rupa" },
      presets: [
        { label: "Standar web", desc: "Web lama & layar" },
        { label: "Standar CSS", desc: "W3C & bawaan Windows" },
        { label: "Draf redaksi", desc: "Koran & cetak uji" },
        { label: "Cetak seni", desc: "Giclée museum & buku" },
        { label: "Layar Retina", desc: "OLED & ponsel unggulan" },
      ],
      equations: [
        { label: "Aturan W3C", value: "1 in = 96 px", note: "standar CSS" },
        { label: "Aturan cetak museum", value: "1 in = 300 px", note: "pada 300 DPI" },
        { label: "Padanan metrik", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Konverter inci ke piksel",
      modeAria: "Mode konverter",
      tabLengthShort: "Panjang",
      tabLength: "Satu panjang (1D)",
      tabSizeShort: "L × T",
      tabSize: "Dimensi 2D (L × T)",
      resolution: "Resolusi",
      dpiRange: "Gunakan 1 sampai {max}",
      enterAbove0: "Masukkan angka lebih dari 0.",
      physicalSize: "Ukuran fisik (inci)",
      swap: "Tukar",
      swapTitle: "Tukar lebar dan tinggi",
      ratioLocked: "Rasio terkunci",
      lockRatio: "Kunci rasio",
      width: "Lebar",
      height: "Tinggi",
      lockHint: "Lebar dan tinggi berubah bersamaan agar tetap {ratio}.",
      totalArea: "Luas total",
      sqIn: "inci²",
      aspectRatio: "Rasio aspek",
      digitalSize: "Ukuran digital (piksel)",
      copySize: "Salin ukuran",
      totalPixels: "Total piksel",
      megapixels: "Megapiksel",
      ratioTitle: "Atur tinggi dari lebar berdasarkan rasio aspek",
      ratios: ["1:1 Persegi", "4:3 Klasik", "16:9 Layar lebar", "3:2 Foto 35 mm", "4:5 Galeri", "5:7 Cetak"],
      centimeters: "Sentimeter",
      millimeters: "Milimeter",
      points: "Poin (72 / inci)",
      surfaceArea: "Luas permukaan",
      lengthInInches: "Panjang dalam inci",
      lengthInPixels: "Panjang dalam piksel",
      pixelsAt: "Piksel pada {dpi} DPI",
      copyPixels: "Salin piksel",
      formulaTitle: "Rumusnya",
      formula: "Piksel = Inci × DPI",
      reverse: "Kebalikannya: Inci = Piksel ÷ DPI",
      copyCss: "Salin CSS",
    },
    visual: {
      eyebrow: "Tampilan waktu nyata",
      title: "VIEWPORT",
      highlight: "ARSITEKTURAL",
      description:
        "Lihat skala fisik dalam inci berubah menjadi struktur piksel digital secara langsung. Beralih antara gambar teknik presisi, kaca pembesar piksel ala perhiasan, dan pameran galeri.",
      modeAria: "Mode pratinjau",
      modes: { canvas: "Kanvas teknik", loupe: "Kaca pembesar piksel", gallery: "Salon galeri" },
      zoomOut: "Perkecil",
      zoomIn: "Perbesar",
      resetZoom: "Atur ulang zoom",
      summary: "{w} kali {h} inci, {wpx} kali {hpx} piksel pada {dpi} DPI",
      loupeTitle: "Satu inci fisik di bawah kaca pembesar",
      loupeDesc: "Bagaimana kerapatan kisi berubah dari layar (72 DPI) ke standar CSS (96 DPI) hingga cetak seni (300 DPI).",
      loupe72: "72 DPI · Web lama",
      loupe72Note: "Tepi piksel kasar terlihat oleh mata.",
      loupe96: "96 DPI · CSS W3C",
      loupe96Note: "1 inci tepat sama dengan 96 piksel CSS.",
      loupe300: "300 DPI · Arsip",
      loupe300Note: "Nada kontinu tanpa jeda.",
      yourSetting: "Pengaturan Anda:",
    },
    slides: {
      eyebrow: "Kelas visual & slide",
      title: "INCI KE PIKSEL:",
      highlight: "VISUAL & SLIDE",
      description:
        "Penjelajahan visual interaktif tentang perubahan inci menjadi raster, standar W3C, geometri subpiksel Retina, dan skala cetak premium.",
      carouselAria: "Slide inci ke piksel",
      slide: "Slide",
      pauseAria: "Jeda tayangan slide otomatis",
      playAria: "Mulai tayangan slide otomatis",
      pause: "Jeda",
      play: "Putar",
      prev: "Slide sebelumnya",
      next: "Slide berikutnya",
      slideOf: "{n} dari {total}: {title}",
      axiom: "Aksioma matematis:",
      calibrate: "ATUR KONVERTER DENGAN SPESIFIKASI INI",
      chooseSlide: "Pilih slide",
      slideLabel: "Slide {n}: {title}",
      specsTitle: "Spesifikasi slide:",
      items: [
        {
          badge: "DASAR-DASAR",
          title: "Awal mula inci digital",
          subtitle: "Bagaimana kerapatan mengubah jarak menjadi gambar raster",
          quote: "Satu inci fisik tetap dalam perunggu; di dunia digital, besarnya ditentukan oleh kerapatan.",
          keyFormula: "Piksel = Inci × DPI (titik per inci)",
          description:
            "Berbeda dengan penggaris kuningan atau baja, inci digital tidak memiliki jumlah piksel yang tetap. Jumlah pikselnya bertambah langsung sesuai DPI (titik per inci) media.",
          specs: [
            { label: "72 DPI (Web 1.0)", value: "72 piksel" },
            { label: "96 DPI (standar CSS)", value: "96 piksel" },
            { label: "150 DPI (redaksi)", value: "150 piksel" },
            { label: "300 DPI (seni rupa)", value: "300 piksel" },
            { label: "600 DPI (sangat halus)", value: "600 piksel" },
          ],
        },
        {
          badge: "KANON RESMI W3C",
          title: "Standar 96 piksel CSS",
          subtitle: "Jangkar matematis web global",
          quote: "1in = 96px bukan perkiraan, melainkan konstanta tetap yang tertuang dalam spesifikasi CSS W3C.",
          keyFormula: "1 inci ≡ 96 px CSS ≡ 2,54 cm ≡ 72 pt ≡ 6 pc",
          description:
            "Pada 1996, World Wide Web Consortium menetapkan piksel acuan pada jarak pandang 28 inci dengan sudut 0,0213 derajat. Dari situ ditetapkan bahwa 1 inci CSS secara matematis sama dengan tepat 96 piksel CSS.",
          specs: [
            { label: "Jarak acuan", value: "28 inci (71 cm)" },
            { label: "Sudut pandang", value: "0,0213 derajat" },
            { label: "US Letter (8,5×11\")", value: "816 × 1.056 px" },
            { label: "Poin (pt) per inci", value: "72 pt" },
            { label: "Pika (pc) per inci", value: "6 pc" },
          ],
        },
        {
          badge: "STANDAR GICLÉE ARSIP",
          title: "Seni museum & 300 DPI",
          subtitle: "Ambang penglihatan manusia yang tak kasatmata",
          quote: "Cetak premium sejati membutuhkan minimal 300 DPI: di situ setiap tetes tinta melebur menjadi nada yang mulus.",
          keyFormula: "Piksel yang dibutuhkan = Inci target × 300 DPI",
          description:
            "Saat melihat cetakan galeri dari jarak baca normal 12–14 inci, retina manusia dapat membedakan hingga 300 titik per inci. Di bawah 300 DPI, pikselasi bertangga mengurangi ketajaman tepi.",
          specs: [
            { label: "Standar museum", value: "Giclée 300 DPI" },
            { label: "Bingkai 16×20\"", value: "4.800 × 6.000 px" },
            { label: "Total beban sensor", value: "28,8 megapiksel" },
            { label: "Kerapatan tetes tinta", value: "1.200–2.400 tetes" },
            { label: "Daya tahan arsip", value: "Lebih dari 100 tahun" },
          ],
        },
        {
          badge: "LAYAR RETINA & KERAPATAN TINGGI",
          title: "Rasio piksel perangkat (DPR)",
          subtitle: "Piksel perangkat keras fisik vs piksel CSS abstrak",
          quote: "Di layar Super Retina 3x, 1 inci CSS tetap bernilai 96 unit CSS, tetapi memakai 288 dioda fisik.",
          keyFormula: "Px fisik perangkat = Px CSS × DPR (1x, 2x, 3x)",
          description:
            "Layar Super Retina XDR Apple dan layar 4K/8K modern memisahkan piksel perangkat keras fisik dari piksel logis CSS. Garis CSS 96 px di iPhone 16 Pro digambar dengan hampir 300 mikro-subpiksel OLED fisik.",
          specs: [
            { label: "1 inci CSS", value: "96 px CSS" },
            { label: "Faktor DPR Apple", value: "3,00x Super Retina" },
            { label: "Px perangkat keras fisik", value: "288 px perangkat keras" },
            { label: "PPI perangkat keras", value: "460 PPI" },
            { label: "Susunan subpiksel", value: "OLED PenTile berlian" },
          ],
        },
        {
          badge: "PROPORSI PILIHAN",
          title: "Matriks bingkai premium",
          subtitle: "Ukuran arsitektural & seni rupa standar pada 300 DPI",
          quote: "Proporsi emas pembingkaian seni klasik, diterjemahkan menjadi spesifikasi digital yang tepat.",
          keyFormula: "Kualitas arsip (300 DPI) = Pameran galeri tanpa cela",
          description:
            "Dari potret salon klasik hingga karya museum berukuran besar, setiap ukuran bingkai dalam inci memiliki kanvas piksel tepat yang dibutuhkan untuk reproduksi tanpa cacat.",
          specs: [
            { label: "Potret galeri 8 × 10\"", value: "2.400 × 3.000 px" },
            { label: "Cetakan salon 11 × 14\"", value: "3.300 × 4.200 px" },
            { label: "Bingkai kolektor 16 × 20\"", value: "4.800 × 6.000 px" },
            { label: "Karya besar 24 × 36\"", value: "7.200 × 10.800 px" },
            { label: "Mural museum 40 × 60\"", value: "12.000 × 18.000 px" },
          ],
        },
      ],
      spectrum: {
        title: "1 INCI FISIK DI BERBAGAI KERAPATAN",
        bars: ["72 DPI (layar lama)", "96 DPI (CSS W3C)", "150 DPI (cetak uji redaksi)", "300 DPI (giclée seni)"],
        note: "Pada 300 DPI, 1 inci berisi lebih dari 4× lipat piksel dibanding standar web lama.",
      },
      w3c: {
        title: "PIKSEL ACUAN & SUDUT W3C",
        observer: "Pengamat",
        distance: "Jarak pandang 28\" (0,0213°)",
        cssInch: "Inci CSS",
        centimeters: "Sentimeter",
        typographyPt: "Poin tipografi",
        picas: "Pika",
      },
      fineart: {
        title: "PIKSELASI RASTER VS NADA GICLÉE KONTINU",
        printed72: "Dicetak 72 DPI",
        jagged: "Tepi bergerigi terlihat (aliasing)",
        archival300: "Arsip 300 DPI",
        smooth: "Lengkung mulus yang sangat tajam",
        summary: "16 × 20 inci pada 300 DPI = 4.800 × 6.000 piksel (28,8 MP)",
      },
      retina: {
        title: "GEOMETRI SUBPIKSEL & RASIO PIKSEL PERANGKAT",
        rows: [
          { name: "Layar 1x DPR", device: "Monitor standar lama", value: "1 px CSS = 1 px fisik" },
          { name: "2x DPR (Retina)", device: "MacBook Pro & iPad Pro", value: "1 px CSS = 4 px fisik (2×2)" },
          { name: "3x DPR (Super Retina XDR)", device: "iPhone Pro OLED", value: "1 px CSS = 9 px fisik (3×3)" },
        ],
        summary: "1 inci di iPhone 16 Pro = 96 px CSS = ",
        summaryStrong: "288 piksel fisik",
      },
      framing: {
        title: "PROPORSI DINDING GALERI PADA 300 DPI",
        sensor: "Sensor: {mp}",
        note: "Untuk karya besar (24×36\" ke atas), sensor format medium beresolusi tinggi atau pembesaran AI memastikan bebas grain.",
      },
    },
    presets: {
      eyebrow: "Indeks ukuran pilihan",
      title: "MATRIKS",
      highlight: "UKURAN",
      description:
        "Kumpulan ukuran acuan untuk bingkai museum, alat tulis redaksi, layar unggulan, dan aset digital.",
      filterAria: "Saring ukuran menurut kategori",
      categories: {
        all: "Semua format",
        art: "Seni & bingkai",
        editorial: "Redaksi & buku",
        device: "Layar perangkat",
        social: "Digital & media sosial",
      },
      showing: "Menampilkan {shown} dari {total} ukuran",
      recommended: "Disarankan {dpi} DPI",
      physicalSize: "Ukuran fisik",
      web: "96 DPI (web)",
      print: "300 DPI (cetak)",
      use: "GUNAKAN UKURAN INI",
      useAria: "Gunakan {name} pada {dpi} DPI di konverter",
      items: [
        { name: "Potret galeri klasik 8 × 10\"", description: "Standar ikonik potret museum dan bingkai seni." },
        { name: "Cetakan pameran 11 × 14\"", description: "Cetakan arsip standar untuk galeri interior." },
        { name: "Bingkai dinding kolektor 16 × 20\"", description: "Ukuran favorit untuk ruang yang ingin tampil menonjol." },
        { name: "Karya besar 24 × 36\"", description: "Karya utama untuk hunian premium." },
        { name: "Mural arsitektural 30 × 40\"", description: "Karya berskala museum dengan kedalaman nada penuh." },
        { name: "Kertas US Letter 8,5 × 11\"", description: "Kertas standar Amerika untuk dokumen." },
        { name: "A4 internasional 8,27 × 11,69\"", description: "Kertas standar global (ISO 216) untuk cetak internasional." },
        { name: "Kartu nama eksekutif 3,5 × 2,0\"", description: "Standar kartu nama khusus dengan cetak foil emas." },
        { name: "Buku seni monograf 12 × 12\"", description: "Halaman ganda persegi buku meja premium." },
        { name: "Layar iPhone 16 Pro (fisik)", description: "Ukuran fisik layar Super Retina unggulan." },
        { name: "Layar MacBook Pro 16,2\" (fisik)", description: "Ukuran fisik layar Liquid Retina XDR." },
        { name: "TV 4K 55\" (fisik)", description: "Ukuran fisik panel UHD 3840×2160." },
        { name: "Kanvas persegi 1080 × 1080 px", description: "Aset persegi 1080 px yang dinyatakan dalam inci pada 96 DPI." },
        { name: "Reel/Story vertikal 1080 × 1920 px", description: "Kanvas ponsel layar penuh (rasio 9:16)." },
      ],
    },
    hubCalc: {
      titleIn: "Kalkulator inci ke piksel",
      titlePx: "Kalkulator piksel ke inci",
      size: "Ukuran",
      customSize: "Ukuran khusus",
      width: "Lebar",
      height: "Tinggi",
      dpi: "DPI",
      custom: "Lainnya",
      dpiError: "Gunakan DPI dari 1 sampai {max}.",
      result: "Hasil",
      resultSub: "{w} × {h} {unit} pada {dpi} DPI",
      enterBoth: "Masukkan lebar dan tinggi lebih dari 0.",
      needMore: "Perlu kunci rasio, satuan lain, atau pratinjau visual?",
      openFull: "Buka konverter lengkap",
    },
    sizeLabels,
  },
  content: {
    meta: {
      siteTitle: "Konverter Inci ke Piksel | Konversi Ukuran dengan PPI",
      siteDescription:
        "Konversi inci ke piksel dengan PPI pilihan Anda. Pelajari rumusnya, hitung lebar dan tinggi, dan lihat contoh dimensi untuk cetak dan CSS.",
    },
    page: {
      skipToConverter: "Lompat ke konverter",
      skipToCalculator: "Lompat ke kalkulator",
      breadcrumb: "Navigasi jejak",
      related: "Halaman terkait",
      relatedHome: "Konverter inci ke piksel",
      hubFaqDescription: "Jawaban singkat untuk pertanyaan yang paling sering diajukan tentang topik ini.",
      lastUpdated: "Terakhir diperbarui: {date}",
    },
    footer: {
      blurb:
        "Konverter inci ke piksel gratis untuk layar dan cetak. Konversi ukuran apa pun pada DPI apa pun, periksa ukuran cetak, dan temukan nilai umum di satu tempat.",
      openConverter: "Buka konverter",
      pages: "Halaman",
      copyright: "©2026 InchestoPixel.com",
      backToTop: "KEMBALI KE ATAS",
    },
    // Content: Content/Home Page Content (1).docx
    home: {
      intro:
        "Konversikan inci ke piksel dengan mengalikan ukuran dalam inci dengan resolusi yang dipilih. Pada 300 DPI/PPI, 1 inci sama dengan 300 piksel; pada 96 DPI/PPI, sama dengan 96 piksel. Hasil yang benar bergantung pada nilai DPI/PPI yang Anda gunakan.",
      pixelsPerInch: {
        heading: "Berapa piksel dalam satu inci?",
        intro:
          "Jumlah piksel dalam satu inci bergantung pada resolusi, yang diukur dalam piksel per inci (PPI). Tidak ada satu jawaban untuk setiap gambar atau layar.",
        lead: "Untuk panjang satu inci:",
        items: [
          "Pada 72 PPI: 1 inci = 72 piksel.",
          "Pada 96 PPI: 1 inci = 96 piksel.",
          "Pada 150 PPI: 1 inci = 150 piksel.",
          "Pada 300 PPI: 1 inci = 300 piksel.",
        ],
        after:
          "Jika spesifikasi cetak meminta 300 DPI dan memakai istilah itu untuk resolusi gambar, gambar selebar satu inci membutuhkan 300 piksel melintang. Gambar 1 × 1 inci pada 300 PPI membutuhkan 300 × 300 piksel, atau total 90.000 piksel.",
      },
      howTo: {
        heading: "Cara mengonversi inci ke piksel",
        steps: [
          "Masukkan ukuran dalam inci. Untuk pecahan, gunakan nilai desimal lengkap: 2⅜ inci adalah 2,375 inci.",
          "Gunakan resolusi yang dibutuhkan proyek Anda. Untuk cetak, periksa PPI gambar yang diminta.",
          "Hitung setiap dimensi secara terpisah. Untuk gambar, konversikan lebar dan tinggi dengan resolusi yang sama.",
        ],
        note: "Simpan resolusi bersama hasilnya: “1.200 px pada 300 PPI” memberi konteks lebih banyak daripada “1.200 px” saja.",
      },
      formula: {
        heading: "Rumus konversi dan contoh",
        main: "Piksel = Inci × PPI",
        dpiLead: "Pada kalkulator yang menamai resolusi gambar sebagai DPI, rumus ini biasanya ditulis:",
        dpiMain: "Piksel = Inci × DPI",
        explain: "Di sini, inci adalah panjang fisik, PPI adalah jumlah piksel gambar per inci, dan piksel (px) adalah jumlah yang dihasilkan pada dimensi tersebut.",
        note: "PPI dan DPI memiliki arti teknis yang berbeda: PPI menggambarkan piksel gambar, sedangkan DPI menggambarkan titik printer. Untuk dimensi gambar, gunakan PPI gambar yang diminta, bukan DPI perangkat keras yang diiklankan printer.",
        whLead: "Untuk lebar dan tinggi:",
        wh: ["Lebar dalam px = lebar dalam inci × PPI", "Tinggi dalam px = tinggi dalam inci × PPI"],
        examples: [
          {
            heading: "Contoh 1: Panjang CSS 2 inci",
            lead: "CSS mendefinisikan 1 in = 96 px, sehingga:",
            math: ["2 × 96 = 192 px CSS"],
            after: [
              "Ini adalah hubungan satuan CSS. Hal ini tidak menjamin elemen berukuran dua inci fisik di setiap layar.",
            ],
          },
          {
            heading: "Contoh 2: Halaman 8,5 × 11 inci pada 300 PPI",
            lead: "Konversikan dimensinya secara terpisah:",
            math: ["Lebar: 8,5 × 300 = 2.550 px", "Tinggi: 11 × 300 = 3.300 px"],
            after: [
              "Hasilnya 2.550 × 3.300 px, ditulis sebagai lebar × tinggi. Contoh ini mengasumsikan gambar menempati seluruh ukuran halaman, tanpa bleed tambahan.",
            ],
          },
          {
            heading: "Contoh 3: Ukuran pecahan pada 150 PPI",
            lead: "Untuk panjang 2⅜ inci:",
            math: ["2,375 × 150 = 356,25 px"],
            after: [
              "Hasil matematisnya tepat 356,25 px. Jika Anda membutuhkan dimensi gambar dalam piksel bulat, pembulatan ke piksel terdekat menghasilkan 356 px. Jika spesifikasi mensyaratkan minimal jumlah hasil hitungan, bulatkan ke atas menjadi 357 px.",
            ],
          },
        ],
        closing: "Pertahankan presisi penuh selama perhitungan dan bulatkan hanya hasil akhirnya.",
      },
      reference: {
        heading: "Tabel referensi inci ke piksel",
        intro:
          "Cari ukuran Anda di kolom kiri, lalu baca ke kanan hingga resolusi yang dibutuhkan. Semua nilai konversi dalam piksel (px) dan bersifat tepat.",
        dpiNote:
          "Di sini, judul kolom DPI mengacu pada [resolusi gambar dalam PPI](print), bukan resolusi perangkat keras printer.",
        table: homeTable("id", { corner: "Ukuran (inci)", col: "{ppi} DPI" }),
        caption: "Inci ke piksel pada 72, 96, 150, dan 300 DPI",
        after:
          "Misalnya, gambar selebar 4 inci × setinggi 6 inci pada 300 PPI membutuhkan 1.200 × 1.800 px. Cari lebar dan tinggi secara terpisah.",
      },
      guide: { eyebrow: "Panduan resolusi", title: "Memilih", highlight: "resolusi yang tepat" },
      choosing: {
        paragraphs: [
          "Untuk mencetak, gunakan resolusi gambar yang ditentukan penyedia jasa cetak Anda. 300 PPI adalah target umum untuk cetakan detail, tetapi nilai yang sesuai bergantung pada proses cetak, gambar sumber, dan jarak pandang. Angka yang lebih tinggi saja tidak menjamin hasil yang lebih baik.",
          "Untuk tata letak CSS, gunakan hubungan tetap 96 px per inci CSS. Untuk ukuran fisik di layar, Anda memerlukan kepadatan piksel layar yang sebenarnya dan harus memperhitungkan penskalaan; 96 bukan PPI universal untuk monitor.",
        ],
        cardsLead: "Ingat batasan praktis berikut:",
        cards: [
          {
            heading: "Pertahankan rasio aspek",
            text:
              "Menggunakan PPI yang sama untuk lebar dan tinggi mempertahankan rasionya sebelum pembulatan ke piksel bulat. Gambar sumber dengan proporsi berbeda mungkin perlu dipotong atau diberi bingkai agar pas.",
          },
          {
            heading: "Periksa area gambar yang dimaksud",
            text:
              "Ukuran kertas, ukuran gambar, dan file cetak dengan bleed bisa memiliki dimensi yang berbeda.",
          },
          {
            heading: "Pisahkan perhitungan dari penyuntingan gambar",
            text:
              "Menghitung jumlah piksel yang lebih besar tidak menambah detail pada gambar yang sudah ada. Mengubah PPI-nya tanpa resampling mengubah ukuran cetak yang dimaksud, sementara dimensi pikselnya tetap sama.",
          },
        ],
      },
      browse: "Jelajahi menurut topik",
      faqDescription: "Jawaban atas pertanyaan umum tentang konversi inci ke piksel.",
      faqs: [
        {
          question: "Bisakah saya mengonversi inci ke piksel tanpa mengetahui DPI atau PPI?",
          answer:
            "Tanpa resolusi, tidak ada satu konversi fisik dari inci ke piksel. Dapatkan PPI yang dibutuhkan atau nyatakan asumsi secara eksplisit. Panjang CSS adalah kasus yang sudah ditetapkan: satu inci CSS sama dengan 96 piksel CSS.",
        },
        {
          question: "Bagaimana cara mengonversi piksel kembali ke inci?",
          answer:
            "Gunakan Inci = Piksel ÷ PPI, dengan nilai PPI positif. Misalnya, 1.800 px ÷ 300 PPI = 6 inci. Hitung lebar dan tinggi secara terpisah untuk menemukan dimensi cetak sebuah gambar.",
        },
        {
          question: "Apakah menggandakan resolusi menggandakan jumlah total piksel?",
          answer:
            "Untuk ukuran fisik yang sama, setiap dimensi menjadi dua kali lipat, sehingga jumlah total piksel menjadi empat kali lebih besar. Gambar 4 × 6 inci berukuran 600 × 900 px pada 150 PPI dan 1.200 × 1.800 px pada 300 PPI: 540.000 piksel dibandingkan 2.160.000 piksel.",
        },
      ],
    },
    sitemap: {
      label: "Peta Situs",
      h1: "Peta Situs",
      description: "Daftar semua halaman Inches to Pixel: konverter, panduan, tabel acuan, dan informasi situs.",
      intro: "Semua halaman Inches to Pixel di satu tempat. Pilih halaman untuk membukanya, atau ganti bahasa di bawah.",
      tools: "Konverter dan panduan",
      info: "Tentang situs ini",
      languages: "Bahasa lain",
    },
    info: {
      about: {
        h1: "Tentang Kami",
        description:
          "Inches to Pixel adalah alat gratis untuk mengonversi inci ke piksel pada PPI apa pun, dengan kalkulator, tabel acuan, dan penjelasan jelas untuk cetak dan layar.",
        intro:
          "Inches to Pixel (InchestoPixel.com) adalah alat online gratis untuk mengonversi ukuran fisik menjadi dimensi piksel. Alat ini membantu desainer, fotografer, pengembang, dan siapa pun yang menyiapkan gambar untuk cetak atau layar mengetahui dengan tepat berapa piksel yang dibutuhkan.",
        sections: [
          {
            heading: "Yang kami sediakan",
            blocks: [
              {
                type: "list",
                items: [
                  "Konverter inci ke piksel untuk satu panjang maupun ukuran lengkap lebar × tinggi.",
                  "Kalkulator untuk perangkat lunak, cetak dan foto, serta ukuran kertas umum.",
                  "Tabel acuan dan tabel konversi lengkap dari 1/8 inci sampai 96 inci.",
                  "Penjelasan jelas tentang PPI, DPI, dan piksel CSS, lengkap dengan contoh perhitungan.",
                ],
              },
            ],
          },
          {
            heading: "Cara kami menghitung",
            blocks: [
              {
                type: "p",
                text: "Setiap hasil memakai satu rumus: piksel = inci × PPI. Tabel kami dihitung dengan rumus yang sama, sehingga angka di semua halaman selalu sesuai. Contoh menunjukkan hasil yang tepat dan menyebutkan dengan jelas jika suatu nilai dibulatkan.",
              },
            ],
          },
          {
            heading: "Pendekatan kami",
            blocks: [
              {
                type: "p",
                text: "Dimensi piksel bergantung pada resolusi yang Anda pilih, jadi kami tidak pernah menyajikan satu nilai sebagai nilai universal. Kami menjelaskan perbedaan antara resolusi gambar (PPI) dan resolusi printer (DPI), dan menyarankan Anda mengikuti persyaratan persis dari percetakan atau tempat Anda mengunggah gambar.",
              },
            ],
          },
          {
            heading: "Gratis dan tersedia dalam banyak bahasa",
            blocks: [
              {
                type: "p",
                text: "Situs ini gratis, tidak memerlukan akun, dan berfungsi di ponsel, tablet, serta komputer. Tersedia dalam bahasa Inggris, Spanyol, Rusia, Prancis, Jerman, Italia, Portugis, Indonesia, Arab, dan Swedia, dengan mode terang dan gelap.",
              },
            ],
          },
          {
            heading: "Privasi Anda",
            blocks: [
              {
                type: "p",
                text: "Konverter berjalan di browser Anda, dan nilai yang Anda masukkan tidak dikirim kepada kami maupun disimpan. Kebijakan Privasi kami menjelaskan detailnya.",
              },
            ],
          },
        ],
      } as InfoText,
      contact: {
        h1: "Hubungi Kami",
        description:
          "Hubungi Inches to Pixel untuk pertanyaan, koreksi, atau ide. Kirim pesan lewat formulir atau email ke contact@inchestopixel.com.",
        intro:
          "Punya pertanyaan tentang konversi inci ke piksel, menemukan kesalahan, atau punya ide untuk situs ini? Kirim pesan lewat formulir di bawah dan kami akan membalas melalui email.",
        sections: [],
      } as InfoText,
      privacy: {
        h1: "Kebijakan Privasi",
        description:
          "Cara Inches to Pixel menangani informasi: konverter berjalan di browser, tidak ada akun, dan satu-satunya data pribadi yang kami terima adalah yang Anda kirim lewat formulir kontak.",
        intro:
          "Kebijakan Privasi ini menjelaskan informasi apa yang ditangani Inches to Pixel (InchestoPixel.com) saat Anda menggunakan situs. Singkatnya: konverter berjalan di browser Anda, tidak ada akun, dan satu-satunya data pribadi yang kami terima adalah yang Anda pilih untuk dikirim lewat formulir kontak.",
        sections: [
          {
            heading: "Informasi yang Anda masukkan",
            blocks: [
              {
                type: "p",
                text: "Nilai yang Anda ketik di konverter, seperti inci, piksel, dan DPI, dihitung di browser Anda. Nilai tersebut tidak dikirim kepada kami dan tidak disimpan di server kami.",
              },
            ],
          },
          {
            heading: "Pesan yang Anda kirim kepada kami",
            blocks: [
              {
                type: "p",
                text: "Jika Anda memakai formulir kontak, kami menerima nama, alamat email, dan pesan Anda. Kami menggunakannya hanya untuk membaca dan membalas pesan Anda, dan menyimpannya hanya selama diperlukan untuk percakapan tersebut.",
              },
              {
                type: "p",
                text: "Pesan dikirim ke kotak masuk kami oleh penyedia layanan email kami, Resend, yang memprosesnya atas nama kami hanya untuk mengirimkannya. Jika Anda mengirim email langsung, pesan Anda ditangani dengan cara yang sama oleh penyedia email kami.",
              },
            ],
          },
          {
            heading: "Informasi yang disimpan di perangkat Anda",
            blocks: [
              {
                type: "p",
                text: "Jika Anda beralih antara mode terang dan gelap, situs menyimpan pilihan itu di penyimpanan lokal browser agar tema yang sama dipakai pada kunjungan berikutnya. Pengaturan ini tetap di perangkat Anda, tidak dikirim kepada kami, dan tidak digunakan untuk mengenali Anda. Anda dapat menghapusnya kapan saja dengan membersihkan data situs di browser.",
              },
              { type: "p", text: "Situs ini tidak menggunakan cookie untuk iklan atau pelacakan." },
            ],
          },
          {
            heading: "Informasi yang dikumpulkan secara otomatis",
            blocks: [
              {
                type: "p",
                text: "Seperti kebanyakan situs web, server yang mengirimkan halaman kami dapat mencatat informasi teknis standar di log server, seperti alamat IP, jenis browser, halaman yang diminta, dan waktu permintaan. Informasi ini digunakan untuk menyediakan situs, menjaga keamanannya, dan memperbaiki masalah. Kami tidak menggunakannya untuk membuat profil pengunjung.",
              },
            ],
          },
          {
            heading: "Analitik, iklan, dan pihak ketiga",
            blocks: [
              {
                type: "p",
                text: "Saat ini situs tidak menggunakan alat analitik, jaringan iklan, atau pelacakan media sosial. Font disajikan dari situs kami sendiri, jadi memuat halaman tidak mengirim informasi Anda ke penyedia font. Kami tidak menjual atau membagikan data pribadi. Jika hal ini berubah, kami akan memperbarui kebijakan ini sebelum perubahan berlaku.",
              },
            ],
          },
          {
            heading: "Privasi anak",
            blocks: [
              {
                type: "p",
                text: "Situs ini adalah alat serbaguna. Situs ini tidak dengan sengaja mengumpulkan data pribadi anak-anak.",
              },
            ],
          },
          {
            heading: "Pilihan Anda",
            blocks: [
              {
                type: "p",
                text: "Jika Anda pernah menghubungi kami dan ingin pesan Anda dihapus, kirim email ke contact@inchestopixel.com dan kami akan menghapusnya. Selain pesan kontak, kami tidak mengumpulkan data pribadi melalui situs, jadi biasanya tidak ada yang perlu diakses, diperbaiki, atau dihapus. Anda dapat menghapus pengaturan tema yang tersimpan di browser kapan saja.",
              },
            ],
          },
          {
            heading: "Perubahan kebijakan ini",
            blocks: [
              {
                type: "p",
                text: "Kami dapat memperbarui Kebijakan Privasi ini saat situs berubah. Tanggal di bagian atas halaman ini menunjukkan kapan terakhir diperbarui.",
              },
            ],
          },
        ],
      } as InfoText,
    },
    hubs: {
      software: {
        nav: "Perangkat lunak",
        h1: "Inci ke Piksel di Perangkat Lunak",
        seoTitle: "Inci ke Piksel di Perangkat Lunak: Panduan Konversi PPI",
        description:
          "Konversi inci ke piksel dengan PPI proyek Anda. Lihat contoh perhitungan dan pelajari bagaimana dimensi gambar, resampling, dan pengaturan ekspor memengaruhi hasil.",
        answer:
          "Konversi inci ke piksel dengan mengalikan ukuran dalam inci dengan piksel per inci (PPI) yang dibutuhkan. Satu inci sama dengan 300 px pada 300 PPI, atau 96 px pada 96 PPI. Saat mengonversi di perangkat lunak, gunakan resolusi yang dibutuhkan keluaran Anda—bukan nilai bawaan yang dianggap universal.",
        sections: [
          {
            heading: "Cara mengonversi dimensi Anda",
            blocks: [
              {
                type: "steps",
                items: [
                  "Tentukan lebar atau tinggi yang Anda butuhkan dalam inci.",
                  "Pilih PPI yang dibutuhkan untuk keluaran itu. Untuk cetak, periksa spesifikasi resolusi gambar dari percetakan.",
                  "Hitung jumlah piksel dengan ukuran inci dan PPI.",
                  "Ulangi untuk dimensi lainnya dengan PPI yang sama.",
                ],
              },
              {
                type: "note",
                text: "Untuk gambar yang sudah ada, pertahankan proporsinya. Jika lebar dan tinggi yang dibutuhkan memiliki rasio aspek berbeda, pangkas gambar atau tambahkan ruang di sekitarnya alih-alih meregangkannya.",
              },
            ],
          },
          {
            heading: "Rumus dan contoh",
            blocks: [
              { type: "math", lines: ["Piksel = Inci × PPI"], large: true },
              {
                type: "list",
                items: [
                  "Piksel (px): jumlah piksel gambar di sepanjang satu dimensi.",
                  "Inci (in): panjang fisik yang dimaksud untuk dimensi itu.",
                  "PPI: jumlah piksel gambar per inci pada ukuran tersebut.",
                ],
              },
              { type: "p", text: "Perhitungan dilakukan terpisah untuk lebar dan tinggi." },
              {
                type: "sub",
                heading: "Gambar 4 × 6 inci pada 300 PPI",
                blocks: [
                  { type: "math", lines: ["Lebar: 4 × 300 = 1.200 px", "Tinggi: 6 × 300 = 1.800 px"] },
                  {
                    type: "p",
                    text: "Dimensi gambar target adalah 1.200 × 1.800 px, tanpa bleed atau bingkai tambahan.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Gambar 8 × 10 inci pada 150 PPI",
                blocks: [
                  { type: "math", lines: ["Lebar: 8 × 150 = 1.200 px", "Tinggi: 10 × 150 = 1.500 px"] },
                  {
                    type: "p",
                    text: "Hasilnya 1.200 × 1.500 px. Contoh ini memakai 150 PPI sebagai persyaratan yang ditentukan, bukan rekomendasi untuk setiap pekerjaan cetak.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Ukuran desimal",
                blocks: [
                  { type: "p", text: "Untuk lebar 2,125 inci pada 300 PPI:" },
                  { type: "math", lines: ["2,125 × 300 = 637,5 px"] },
                  {
                    type: "p",
                    text: "Hasil matematisnya tepat, tetapi gambar raster membutuhkan lebar bilangan bulat. Dibulatkan ke piksel terdekat, gunakan 638 px. Pada 300 PPI, itu setara dengan sekitar 2,127 inci.",
                  },
                ],
              },
              {
                type: "note",
                text: "Bulatkan di akhir perhitungan. Jika spesifikasi produksi menetapkan jumlah piksel minimum, bulatkan ke atas bila perlu untuk memenuhinya.",
              },
            ],
          },
          {
            heading: "Tabel konversi cepat",
            blocks: [
              {
                type: "p",
                text: "Nilai ini tepat untuk PPI yang disebutkan. Kolomnya adalah contoh perhitungan, bukan pengaturan bawaan perangkat lunak.",
              },
              {
                type: "table",
                caption: "Inci ke piksel pada 96, 150, dan 300 PPI",
                table: softwareTable("id", {
                  corner: "Panjang (inci)",
                  cols: ["Pada 96 PPI (px)", "Pada 150 PPI (px)", "Pada 300 PPI (px)"],
                }),
              },
            ],
          },
          {
            heading: "Terapkan hasilnya di perangkat lunak Anda",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: bedakan mengubah ukuran dan resampling",
                blocks: [
                  {
                    type: "p",
                    text: "Bandingkan dimensi piksel target dengan dimensi gambar saat ini sebelum melakukan perubahan.",
                  },
                  {
                    type: "p",
                    text: "Saat resampling dinonaktifkan, mengubah PPI tidak mengubah jumlah piksel tetapi mengubah ukuran cetak yang dimaksud. Saat resampling aktif, mengubah ukuran atau resolusi dapat menambah atau mengurangi piksel. Pertahankan lebar dan tinggi tetap proporsional saat mengubah ukuran. Adobe menjelaskan hubungan ini dalam panduan mengubah ukuran dan resampling.",
                  },
                  {
                    type: "p",
                    text: "Menaikkan PPI saja tidak menciptakan detail tambahan. Memperbesar dengan resampling menambahkan piksel hasil perhitungan; detail yang tidak ada di gambar asli tidak kembali.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Illustrator: periksa resolusi ekspor raster",
                blocks: [
                  {
                    type: "p",
                    text: "Karya vektor tidak memiliki jumlah piksel yang tetap. Saat Anda mengekspornya ke format raster seperti PNG atau JPEG, ukuran fisik karya dan resolusi ekspor menentukan dimensi keluaran.",
                  },
                  {
                    type: "p",
                    text: "Misalnya, area ekspor selebar 4 inci pada 300 PPI membutuhkan lebar 1.200 px. Periksa dimensi file hasil ekspor, terutama jika ekspor menyertakan batas atau padding tambahan. Pengaturan yang tersedia di Illustrator bergantung pada format ekspor.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Figma: perhitungkan skala ekspor",
                blocks: [
                  {
                    type: "p",
                    text: "Untuk aset raster, hitung dulu piksel keluaran yang dibutuhkan, lalu perhitungkan skala ekspor. Frame selebar 600 piksel yang diekspor pada 2× menghasilkan gambar selebar 1.200 piksel. Jangan menerapkan pengali lagi jika frame Anda sudah memakai dimensi keluaran target. Lihat format dan pengaturan ekspor Figma.",
                  },
                  {
                    type: "p",
                    text: "Untuk gambar selebar 4 inci yang akan dicetak pada 300 PPI, targetnya adalah lebar 1.200 px, apa pun kombinasi frame dan skala yang dipakai untuk membuatnya.",
                  },
                ],
              },
            ],
          },
          {
            heading: "Hindari kesalahan konversi yang umum",
            blocks: [
              {
                type: "sub",
                heading: "PPI dan DPI menjelaskan hal yang berbeda",
                blocks: [
                  {
                    type: "p",
                    text: "PPI mengukur piksel gambar per inci; DPI umumnya mengukur titik printer per inci. Jika spesifikasi cetak memakai “DPI” untuk gambar, pastikan apakah yang dimaksud adalah PPI gambar yang dibutuhkan. Jangan otomatis memakai resolusi titik perangkat keras printer sebagai masukan konverter.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Piksel CSS adalah satuan logis",
                blocks: [
                  {
                    type: "p",
                    text: "CSS mendefinisikan 1 inci sebagai 96 piksel CSS. Itu tidak berarti setiap gambar harus memakai 96 PPI, atau bahwa elemen berukuran satu inci CSS akan berukuran satu inci fisik di setiap layar. Layar berkerapatan tinggi dapat memakai beberapa piksel perangkat untuk satu piksel CSS. Lihat penjelasan W3C tentang satuan CSS.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Periksa hasil akhir, bukan hanya ukuran dokumen",
                blocks: [
                  {
                    type: "p",
                    text: "Saat menyiapkan gambar untuk Canva, Procreate, Paint, InDesign, Word, PowerPoint, atau Google Slides, bedakan dimensi piksel gambar dari ukuran saat ditempatkan. Periksa dimensi gambar akhir dan ukuran cetak yang dimaksud, alih-alih menganggap nama aplikasi menentukan konversinya.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "PPI berapa yang sebaiknya saya gunakan?",
            answer:
              "Gunakan resolusi yang dibutuhkan alur kerja keluaran Anda. Untuk cetak, tanyakan kepada percetakan. Untuk aset layar yang ditentukan dalam piksel, gunakan dimensi piksel itu secara langsung; konversi inci mungkin tidak diperlukan.",
          },
          {
            question: "Mengapa gambar yang sama tampak berbeda ukurannya di aplikasi yang berbeda?",
            answer:
              "Aplikasi dapat menyesuaikan gambar dengan halaman, menampilkannya pada tingkat zoom tertentu, atau memakai metadata resolusi untuk menentukan ukuran saat ditempatkan. Ukuran yang terlihat saja tidak memberi tahu apakah dimensi pikselnya berubah.",
          },
          {
            question: "Bisakah saya menghitung inci ke piksel di Excel atau Google Sheets?",
            answer:
              "Bisa. Jika sel A2 berisi inci dan B2 berisi PPI, gunakan:\n=A2*B2\nUntuk membulatkan ukuran positif ke piksel bulat terdekat, gunakan:\n=ROUND(A2*B2;0)\n(Pemisah argumen bisa berupa koma atau titik koma, tergantung pengaturan wilayah.) Ini menghitung dimensi piksel; tidak mengubah ukuran gambar atau lebar kolom spreadsheet.",
          },
        ],
      } as HubText,
      // Content: Content/Inches to Pixels for Images.docx
      print: {
        nav: "Cetak & foto",
        h1: "Konverter Inci ke Piksel untuk Cetak dan Foto",
        description:
          "Konversi inci ke piksel untuk cetakan dan foto dengan PPI yang dibutuhkan. Lihat rumus, contoh perhitungan, dan ukuran 4×6, 5×7, 8×10, serta 8,5×11 dalam piksel.",
        answer:
          "Konversi inci ke piksel untuk gambar dan foto dengan resolusi yang dibutuhkan dalam piksel per inci (PPI). Piksel = inci × PPI, jadi 1 inci sama dengan 300 piksel pada 300 PPI atau 150 piksel pada 150 PPI. Tanpa resolusi yang ditentukan, satu inci tidak memiliki nilai piksel yang tetap.",
        sections: [
          {
            heading: "Cara mengonversi inci ke piksel",
            blocks: [
              {
                type: "steps",
                items: [
                  "Tentukan lebar dan tinggi cetak yang dimaksud dalam inci.",
                  "Pilih resolusi gambar yang diminta percetakan atau proyek Anda.",
                  "Hitung setiap dimensi dengan nilai PPI yang sama.",
                  "Gunakan lebar dan tinggi piksel yang dihasilkan saat menyiapkan gambar Anda.",
                ],
              },
              {
                type: "note",
                text: "Jaga urutan lebar dan tinggi dengan benar: foto lanskap lebih lebar daripada tingginya, sedangkan foto potret lebih tinggi daripada lebarnya.",
              },
            ],
          },
          {
            heading: "Rumus dan contoh perhitungan",
            blocks: [
              { type: "math", lines: ["Piksel = inci × PPI"], large: true },
              { type: "p", text: "Untuk gambar utuh:" },
              {
                type: "math",
                lines: ["Lebar dalam piksel = lebar dalam inci × PPI", "Tinggi dalam piksel = tinggi dalam inci × PPI"],
              },
              {
                type: "p",
                text: "“Inci” menggambarkan ukuran fisik yang dimaksud. “PPI” berarti piksel per inci. Hasilnya adalah jumlah piksel di sepanjang setiap sisi, dengan asumsi kerapatan piksel yang sama secara horizontal dan vertikal.",
              },
              {
                type: "sub",
                heading: "Foto 6 × 4 inci pada 300 PPI",
                blocks: [
                  { type: "math", lines: ["Lebar: 6 × 300 = 1.800 piksel", "Tinggi: 4 × 300 = 1.200 piksel"] },
                  { type: "p", text: "Dimensi gambar yang dibutuhkan adalah 1.800 × 1.200 piksel." },
                ],
              },
              {
                type: "sub",
                heading: "Gambar 8 × 10 inci pada 150 PPI",
                blocks: [
                  { type: "math", lines: ["Lebar: 8 × 150 = 1.200 piksel", "Tinggi: 10 × 150 = 1.500 piksel"] },
                  {
                    type: "p",
                    text: "Hasilnya 1.200 × 1.500 piksel. Pada 300 PPI, ukuran cetak yang sama membutuhkan 2.400 × 3.000 piksel—dua kali lipat piksel di setiap sisi.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Ukuran dengan pecahan inci",
                blocks: [
                  { type: "p", text: "Untuk sisi berukuran 2,125 inci pada 300 PPI:" },
                  { type: "math", lines: ["2,125 × 300 = 637,5 piksel"] },
                  {
                    type: "p",
                    text: "Gambar harus memakai piksel bulat, jadi membulatkan ke piksel bulat terdekat menghasilkan 638 piksel. Pada 300 PPI, itu setara dengan sekitar 2,1267 inci.",
                  },
                ],
              },
              {
                type: "note",
                text: "Bulatkan hanya setelah mengalikan. Jika spesifikasi cetak menetapkan jumlah piksel minimum, bulatkan ke atas bila perlu untuk memenuhinya. Ikuti dimensi piksel persis yang diberikan percetakan Anda.",
              },
            ],
          },
          {
            heading: "Ukuran cetak umum dalam piksel",
            blocks: [
              {
                type: "p",
                text: "Semua nilai di bawah tepat untuk dimensi dan PPI yang disebutkan. Ukuran ditulis lebar × tinggi dan tidak termasuk bingkai atau bleed.",
              },
              {
                type: "table",
                caption: "Ukuran cetak umum dalam piksel pada 150, 300, dan 600 PPI",
                table: printTable("id", {
                  corner: "Ukuran cetak (inci)",
                  cols: ["Pada 150 PPI (piksel)", "Pada 300 PPI (piksel)", "Pada 600 PPI (piksel)"],
                  row: "{w} × {h}",
                }),
              },
              { type: "p", text: "Untuk orientasi lanskap, tukar lebar dan tinggi." },
            ],
          },
          {
            heading: "Menyiapkan gambar untuk dicetak",
            blocks: [
              {
                type: "sub",
                heading: "Gunakan PPI gambar, bukan DPI printer",
                blocks: [
                  {
                    type: "p",
                    text: "PPI menggambarkan jumlah piksel gambar untuk setiap inci yang dicetak. DPI menggambarkan titik per inci yang dihasilkan printer. Printer bisa memakai beberapa titik untuk mereproduksi satu piksel gambar, jadi resolusi DPI perangkat kerasnya bukan angka yang otomatis dimasukkan saat menghitung dimensi gambar.",
                  },
                  {
                    type: "p",
                    text: "Gunakan persyaratan resolusi gambar untuk pekerjaan Anda. Nilai seperti 72, 96, 150, 300, atau 600 PPI menghasilkan angka berbeda; tidak ada yang merupakan faktor konversi universal.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Pertahankan proporsi foto",
                blocks: [
                  {
                    type: "p",
                    text: "Pertahankan rasio lebar-tinggi asli saat mengubah ukuran foto. Mengubah lebar dan tinggi secara terpisah dapat meregangkan wajah dan objek lainnya.",
                  },
                  {
                    type: "p",
                    text: "Jika proporsi foto berbeda dari ukuran cetak, pangkas foto agar pas atau pertahankan foto utuh dengan bingkai. Misalnya, foto 6 × 4 memiliki rasio 3:2, sedangkan cetakan lanskap 10 × 8 memiliki rasio 5:4. Untuk memenuhi cetakan itu sambil mempertahankan proporsi gambar, foto harus dipangkas.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Periksa gambar asli sebelum memperbesarnya",
                blocks: [
                  {
                    type: "p",
                    text: "Dimensi hasil perhitungan menggambarkan target. Dimensi itu tidak menunjukkan apakah foto yang ada memiliki detail yang cukup.",
                  },
                  {
                    type: "p",
                    text: "Mengubah metadata PPI tanpa resampling tidak mengubah dimensi piksel sebenarnya. Resampling menambah atau mengurangi piksel, tetapi menambah jumlah piksel tidak otomatis memulihkan detail yang hilang.",
                  },
                  { type: "p", text: "Ketajaman cetakan juga bergantung pada fokus, kompresi, dan kualitas gambar sumber." },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "Seberapa besar saya bisa mencetak foto yang sudah ada?",
            answer:
              "Bagi setiap dimensi piksel dengan PPI yang dimaksud:\nDimensi cetak dalam inci = piksel ÷ PPI\nGambar 3.000 × 2.400 piksel setara dengan 10 × 8 inci pada 300 PPI, atau 20 × 16 inci pada 150 PPI, sebelum pemangkasan atau penskalaan saat mencetak. PPI yang lebih rendah menyebarkan piksel yang sama ke area yang lebih luas.",
          },
          {
            question: "Apakah gambar saya akan tercetak seukuran tampilannya di layar?",
            answer:
              "Belum tentu. Ukuran di layar bergantung pada tampilan dan skala tayangan. Ukuran cetak bergantung pada dimensi piksel, resolusi cetak yang dipilih, dan penskalaan apa pun saat mencetak. Periksa dimensi fisik yang dimaksud di pengaturan cetak.",
          },
          {
            question: "Apakah dimensi piksel menunjukkan ukuran file?",
            answer:
              "Tidak. Dimensi piksel menggambarkan lebar dan tinggi gambar, sedangkan ukuran file mengukur penyimpanan dalam byte, KB, atau MB. Ukuran file juga bergantung pada format, kompresi, isi gambar, dan kedalaman bit.\nGambar JPEG, PNG, TIFF, dan WebP semuanya memiliki dimensi piksel. Dimensi itu saja tidak menentukan ukuran cetak fisik yang tetap.",
          },
        ],
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Ukuran",
        h1: "Ukuran Umum dalam Piksel",
        seoTitle: "Ukuran Umum dalam Piksel pada 72, 96, 150, dan 300 PPI",
        description:
          "Ukuran A4, US Letter, Tabloid, dan Half Letter dalam piksel pada 72, 96, 150, dan 300 PPI. Lengkap dengan rumus konversi dan tips persiapan cetak.",
        answer:
          "Pada 300 PPI, US Letter berukuran 2550 x 3300 piksel, dan A4 berukuran 2480 x 3508 piksel. Gunakan tabel di bawah untuk menemukan dimensi piksel ukuran kertas umum, atau hitung ukuran khusus dari lebar, tinggi, dan resolusinya.",
        sections: [
          {
            heading: "Ukuran kertas umum dalam piksel",
            blocks: [
              {
                type: "p",
                text: "Semua dimensi ditulis lebar x tinggi dalam orientasi potret. PPI berarti piksel per inci; alat konversi sering menyebut pengaturan ini DPI.",
              },
              {
                type: "table",
                caption: "Ukuran kertas umum dalam piksel pada 72, 96, 150, dan 300 PPI",
                table: paperTable("id", {
                  corner: "Ukuran kertas",
                  inches: "Inci",
                  names: ["US Letter", "A4", "Tabloid", "Half Letter", "Khusus"],
                }),
              },
              {
                type: "p",
                text: "*A4 tepat berukuran 210 x 297 mm. Ukurannya dalam inci adalah perkiraan. Nilai piksel di atas memakai ukuran milimeter dan dibulatkan ke piksel bulat terdekat.",
              },
            ],
          },
          {
            heading: "Cara mengonversi inci ke piksel",
            blocks: [
              { type: "p", text: "Kalikan setiap dimensi dalam inci dengan resolusi gambar yang dibutuhkan:" },
              {
                type: "math",
                lines: ["Lebar dalam piksel = lebar dalam inci x PPI", "Tinggi dalam piksel = tinggi dalam inci x PPI"],
              },
              {
                type: "p",
                text: "Untuk halaman 8,5 x 11 inci pada 300 PPI: 8,5 x 300 = lebar 2550 piksel, dan 11 x 300 = tinggi 3300 piksel. Untuk ukuran dalam milimeter, gunakan piksel = milimeter ÷ 25,4 x PPI.",
              },
            ],
          },
          {
            heading: "Resolusi apa yang sebaiknya digunakan?",
            blocks: [
              {
                type: "p",
                text: "Untuk banyak cetakan berkualitas tinggi, 300 PPI adalah titik awal yang baik. Ikuti spesifikasi percetakan Anda; cetakan besar yang dilihat dari jauh mungkin membutuhkan resolusi lebih rendah.",
              },
              {
                type: "p",
                text: "Untuk situs web dan grafis digital, pilih dimensi piksel yang sesuai dengan layar atau platform tujuan. CSS mendefinisikan 1 inci sebagai 96 piksel CSS, tetapi itu tidak berarti setiap layar memiliki 96 piksel fisik per inci. Baik 72 maupun 96 PPI bukan persyaratan universal untuk gambar web.",
              },
            ],
          },
          {
            heading: "Memilih ukuran kertas yang tepat",
            blocks: [
              {
                type: "sub",
                heading: "US Letter dan 8 x 11 inci",
                blocks: [
                  {
                    type: "p",
                    text: "US Letter berukuran 8,5 x 11 inci. Halaman 8 x 11 inci yang sebenarnya lebih sempit dan membutuhkan 2400 x 3300 piksel pada 300 PPI. Periksa ukuran kertas yang dimaksud sebelum membuat file.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Kertas A4",
                blocks: [
                  {
                    type: "p",
                    text: "A4 berukuran 210 x 297 mm, lebih sempit dan lebih tinggi daripada US Letter. Hitung dari milimeter untuk menghindari kesalahan pembulatan: 210 ÷ 25,4 x 300 dibulatkan menjadi 2480 piksel. Jika lebar yang sudah dibulatkan, 8,27 inci, dikalikan 300, hasilnya justru 2481 piksel.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloid dan Half Letter",
                blocks: [
                  {
                    type: "p",
                    text: "Tabloid berukuran 11 x 17 inci dan luasnya dua kali US Letter. Half Letter berukuran 5,5 x 8,5 inci dan luasnya setengahnya. Gunakan tabel untuk memilih resolusi tata letak Anda.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "Apakah DPI dan PPI sama?",
            answer:
              "Tidak. PPI menggambarkan piksel gambar per inci, sedangkan DPI menggambarkan titik yang dapat dihasilkan printer per inci. Untuk menghitung inci ke piksel, gunakan PPI gambar yang dimaksud meskipun alat Anda menamai kolom itu DPI.",
          },
          {
            question: "Bagaimana menghitung dimensi lanskap?",
            answer:
              "Tukar lebar dan tingginya. Pada 300 PPI, US Letter lanskap berukuran 3300 x 2550 piksel; Tabloid lanskap berukuran 5100 x 3300 piksel.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("id", {
        nav: "Tabel",
        h1: "Tabel Konversi Inci ke Piksel",
        seoTitle: "Tabel Konversi Inci ke Piksel (72, 96, 150, 300 DPI)",
        description:
          "Tabel inci ke piksel dari 1/8 inci hingga 96 inci pada 72, 96, 150, dan 300 DPI, lengkap dengan konversi umum dan rumus Piksel = Inci × DPI.",
        answer: "Rumus: Piksel = Inci × DPI",
        chart: {
          heading: "Inci ke piksel pada 72, 96, 150, dan 300 DPI",
          caption: "Tabel konversi inci ke piksel pada 72, 96, 150, dan 300 DPI",
          corner: "Inci",
          col: "{dpi} DPI (px)",
          eighth: "1/8 ({v})",
        },
        common: {
          heading: "Konversi Inci ke Piksel yang Umum",
          items: ["1/8 inci", "1 inci", "2 inci", "2,5 inci", "3 inci", "4 inci", "6 inci", "8,5 inci", "11 inci"],
          body: "{label} sama dengan {px72} px pada 72 DPI, {px96} px pada 96 DPI, {px150} px pada 150 DPI, dan {px300} px pada 300 DPI.",
        },
        faq: [
          {
            question: "Berapa piksel dalam satu inci?",
            answer:
              "Tergantung DPI-nya. Satu inci sama dengan 72 px pada 72 DPI, 96 px pada 96 DPI, 150 px pada 150 DPI, dan 300 px pada 300 DPI.",
          },
          {
            question: "Bagaimana cara mengonversi inci ke piksel?",
            answer:
              "Kalikan jumlah inci dengan DPI. Misalnya, {#8.5} inci pada 300 DPI adalah {#8.5} × 300 = {#2550} px.",
          },
          {
            question: "Bagaimana cara mengonversi piksel ke inci?",
            answer:
              "Bagi jumlah piksel dengan DPI. Misalnya, {#1200} px pada 300 DPI adalah {#1200} ÷ 300 = 4 inci.",
          },
          {
            question: "DPI berapa yang sebaiknya dipakai untuk layar dan web?",
            answer:
              "Gunakan 96 DPI untuk pekerjaan web dan CSS, karena CSS mendefinisikan 96 px per inci. Beberapa alat desain dan perangkat lunak lama memakai 72 DPI sebagai standar.",
          },
          {
            question: "DPI berapa yang sebaiknya dipakai untuk mencetak?",
            answer:
              "300 DPI adalah standar untuk hasil cetak yang tajam dan berkualitas tinggi. 150 DPI sering kali cukup untuk poster dan spanduk besar yang dilihat dari jauh.",
          },
          {
            question: "Berapa ukuran piksel halaman US Letter pada 300 DPI?",
            answer:
              "US Letter berukuran {#8.5} × 11 inci, yaitu {#2550} × {#3300} px pada 300 DPI.",
          },
          {
            question: "Mengapa beberapa hasil memiliki desimal?",
            answer:
              "Beberapa konversi tidak menghasilkan bilangan bulat, misalnya 1/8 inci pada 150 DPI, yaitu {#18.75} px. Piksel adalah satuan bulat, jadi hasilnya biasanya dibulatkan ke piksel terdekat (19 px).",
          },
          {
            question: "Apakah mengubah DPI mengubah jumlah piksel dalam gambar?",
            answer:
              "Tidak. DPI hanya menentukan berapa piksel yang dicetak per inci, sehingga yang berubah adalah ukuran cetaknya. Dimensi piksel gambar tetap sama kecuali Anda melakukan resampling.",
          },
        ],
      }),
    },
  },
};
