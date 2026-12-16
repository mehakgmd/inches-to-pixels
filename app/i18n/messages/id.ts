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
      quality: { archival: "Kualitas cetak tinggi", proof: "Kualitas cetak uji", screen: "Resolusi layar" },
      qualityInline: { archival: "kualitas cetak tinggi", proof: "kualitas cetak uji", screen: "resolusi layar" },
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
      info: { about: "Tentang Kami", contact: "Hubungi Kami", privacy: "Kebijakan Privasi", terms: "Ketentuan Penggunaan" },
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
      rateLimited:
        "Anda telah mengirim beberapa pesan dalam waktu singkat. Tunggu beberapa menit lalu coba lagi, atau kirim email ke",
      invalidName: "Masukkan nama Anda.",
      invalidEmail: "Masukkan alamat email yang valid.",
      invalidMessage: "Tulis pesan minimal 10 karakter.",
      privacyNote: "Kami memakai nama dan email Anda hanya untuk membalas. Lihat",
    },
    faq: { eyebrow: "FAQ", title: "Pertanyaan yang", highlight: "Sering Diajukan" },
    hero: {
      badge: "Kalkulator piksel gratis",
      badgeRule: "Layar & cetak",
      h1Before: "Konverter inci ke ",
      h1Highlight: "piksel",
      h1After: "",
      shelfTitle: "Pilih resolusi target (DPI / PPI)",
      tags: { standard: "Standar", fineArt: "Cetak" },
      presets: [
        { label: "Layar dasar", desc: "Bawaan umum di aplikasi gambar" },
        { label: "Standar CSS", desc: "CSS W3C & Windows 100%" },
        { label: "Cetak draf", desc: "Proof & poster besar" },
        { label: "Cetak berkualitas", desc: "Foto, buku & dilihat dekat" },
        { label: "Ponsel kerapatan tinggi", desc: "mis. layar iPhone 11 Pro" },
      ],
      equations: [
        { label: "Aturan W3C", value: "1 in = 96 px", note: "standar CSS" },
        { label: "Aturan cetak", value: "1 in = 300 px", note: "pada 300 DPI" },
        { label: "Konversi metrik", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Kalkulator inci ke piksel",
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
      pixelsAt: "Ukuran dalam piksel",
      copyPixels: "Salin piksel",
      formulaTitle: "Rumusnya",
      formula: "Piksel = Inci × DPI/PPI",
      reverse: "Kebalikannya: Inci = Piksel ÷ DPI/PPI",
      copyCss: "Salin CSS",
    },
    visual: {
      eyebrow: "Tampilan waktu nyata",
      title: "Pratinjau langsung",
      highlight: "inci ke piksel",
      description:
        "Pratinjau bagaimana ukuran inci pilihan Anda menjadi piksel pada PPI yang dipilih. Ubah resolusi untuk membandingkan hasilnya.",
      modeAria: "Mode pratinjau",
      modes: { canvas: "Kanvas", loupe: "Zoom piksel", gallery: "Cetakan berbingkai" },
      zoomOut: "Perkecil",
      zoomIn: "Perbesar",
      resetZoom: "Atur ulang zoom",
      summary: "{w} kali {h} inci, {wpx} kali {hpx} piksel pada {dpi} DPI",
      loupeTitle: "Satu inci fisik di bawah kaca pembesar",
      loupeDesc: "Bagaimana kerapatan piksel berubah dari 72 DPI ke acuan CSS 96 DPI hingga cetakan 300 DPI.",
      loupe72: "72 DPI · Resolusi rendah",
      loupe72Note: "Tepi piksel kasar terlihat oleh mata.",
      loupe96: "96 DPI · Acuan CSS",
      loupe96Note: "1 inci tepat sama dengan 96 piksel CSS.",
      loupe300: "300 DPI · Cetak detail",
      loupe300Note: "Detail halus dan tepi mulus.",
      yourSetting: "Pengaturan Anda:",
    },
    slides: {
      eyebrow: "Penjelasan dalam lima slide",
      title: "Inci ke piksel:",
      highlight: "panduan visual",
      description:
        "Lima slide singkat tentang bagaimana PPI, piksel CSS, ukuran cetak, dan layar berkerapatan tinggi mengubah jumlah piksel dalam satu inci.",
      carouselAria: "Slide inci ke piksel",
      slide: "Slide",
      pauseAria: "Jeda tayangan slide otomatis",
      playAria: "Mulai tayangan slide otomatis",
      pause: "Jeda",
      play: "Putar",
      prev: "Slide sebelumnya",
      next: "Slide berikutnya",
      slideOf: "{n} dari {total}: {title}",
      axiom: "Rumus:",
      calibrate: "GUNAKAN UKURAN INI DI KONVERTER",
      chooseSlide: "Pilih slide",
      slideLabel: "Slide {n}: {title}",
      specsTitle: "Nilai utama:",
      items: [
        {
          badge: "DASAR KERAPATAN PIKSEL",
          title: "Mengapa satu inci tidak punya jumlah piksel tetap",
          subtitle: "Jumlah piksel bergantung pada resolusi yang dipilih",
          quote: "Satu inci fisik tidak pernah berubah, tetapi jumlah piksel di dalamnya bergantung pada resolusi.",
          keyFormula: "Piksel = Inci × DPI/PPI",
          description:
            "Satu inci fisik selalu 2,54 cm, tetapi gambar digital tidak punya jumlah piksel per inci yang tetap. Kalikan ukuran dalam inci dengan resolusi dalam piksel per inci (PPI, sering disebut DPI) untuk mendapatkan jumlah piksel.",
          specs: [
            { label: "72 DPI", value: "72 piksel" },
            { label: "96 DPI (acuan CSS)", value: "96 piksel" },
            { label: "150 DPI", value: "150 piksel" },
            { label: "300 DPI (cetak detail)", value: "300 piksel" },
            { label: "600 DPI", value: "600 piksel" },
          ],
        },
        {
          badge: "STANDAR CSS W3C",
          title: "Standar 96 piksel CSS",
          subtitle: "Cara CSS mendefinisikan inci",
          quote: "Dalam CSS, 1in ditetapkan tepat 96px, sehingga inci dan piksel CSS selalu dikonversi dengan rasio yang sama.",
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
          badge: "RESOLUSI CETAK",
          title: "300 DPI untuk cetakan detail",
          subtitle: "Target umum untuk dilihat dari dekat, bukan aturan mutlak",
          quote: "300 PPI adalah target yang banyak dipakai untuk cetakan yang dilihat dari dekat; cetakan besar yang dilihat dari jauh sering kali cukup dengan lebih rendah.",
          keyFormula: "Piksel yang dibutuhkan = Inci cetak × DPI/PPI",
          description:
            "Banyak layanan cetak merekomendasikan sekitar 300 PPI untuk foto dan dokumen yang dilihat sambil dipegang. Poster dan cetakan besar lain biasanya dilihat dari jauh, sehingga 150–240 PPI sering sudah tampak tajam. DPI printer (titik tinta per inci) adalah pengaturan yang berbeda dari PPI gambar.",
          specs: [
            { label: "16 × 20\" pada 300 DPI", value: "4.800 × 6.000 px" },
            { label: "16 × 20\" pada 240 DPI", value: "3.840 × 4.800 px" },
            { label: "16 × 20\" pada 150 DPI", value: "2.400 × 3.000 px" },
            { label: "Ukuran gambar pada 300 DPI", value: "28,8 megapiksel" },
            { label: "DPI printer", value: "Titik tinta, bukan piksel" },
          ],
        },
        {
          badge: "LAYAR BERKERAPATAN TINGGI",
          title: "Rasio piksel perangkat (DPR)",
          subtitle: "Piksel CSS vs piksel fisik layar",
          quote: "Satu inci CSS selalu 96 piksel CSS; berapa piksel fisik yang menampilkannya bergantung pada layar.",
          keyFormula: "Piksel perangkat = Piksel CSS × DPR",
          description:
            "Layar berkerapatan tinggi menampilkan setiap piksel CSS dengan beberapa piksel fisik. iPhone 16 Pro memiliki rasio piksel perangkat 3 dan sekitar 460 PPI, sehingga garis 96 px CSS memakai 288 piksel perangkat dan panjangnya sekitar 0,63 inci fisik.",
          specs: [
            { label: "1 inci CSS", value: "96 px CSS" },
            { label: "iPhone 16 Pro DPR", value: "3" },
            { label: "Piksel perangkat yang dipakai", value: "288 px" },
            { label: "Kerapatan layar", value: "460 PPI" },
            { label: "Panjang fisik", value: "≈ 0,63 in" },
          ],
        },
        {
          badge: "UKURAN BINGKAI UMUM",
          title: "Ukuran bingkai pada 300 DPI",
          subtitle: "Ukuran piksel untuk ukuran cetak dan bingkai populer",
          quote: "Setelah resolusi cetak dipilih, setiap ukuran bingkai punya target piksel yang tetap.",
          keyFormula: "Piksel = Inci × 300",
          description:
            "Inilah ukuran piksel yang dibutuhkan untuk mencetak ukuran bingkai umum pada 300 PPI. Untuk cetakan besar yang dilihat dari jauh, PPI yang lebih rendah sering sudah cukup.",
          specs: [
            { label: "Cetakan 8 × 10\"", value: "2.400 × 3.000 px" },
            { label: "Cetakan 11 × 14\"", value: "3.300 × 4.200 px" },
            { label: "Cetakan 16 × 20\"", value: "4.800 × 6.000 px" },
            { label: "Poster 24 × 36\"", value: "7.200 × 10.800 px" },
            { label: "Cetakan besar 40 × 60\"", value: "12.000 × 18.000 px" },
          ],
        },
      ],
      spectrum: {
        title: "PIKSEL DALAM SATU INCI PADA RESOLUSI BERBEDA",
        bars: ["72 DPI", "96 DPI (acuan CSS)", "150 DPI", "300 DPI (cetak detail)"],
        note: "Pada 300 DPI, satu inci memuat lebih dari 4× piksel dalam satu baris dibanding 72 DPI.",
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
        title: "RESOLUSI CETAK RENDAH VS TINGGI",
        printed72: "Dicetak pada 72 DPI",
        jagged: "Tepi bergerigi terlihat (aliasing)",
        archival300: "Dicetak pada 300 DPI",
        smooth: "Tepi halus dan tajam",
        summary: "16 × 20 inci pada 300 DPI = 4.800 × 6.000 piksel (28,8 MP)",
      },
      retina: {
        title: "RASIO PIKSEL PERANGKAT (DPR)",
        rows: [
          { name: "1x DPR", device: "Monitor kerapatan standar", value: "1 CSS px = 1 px perangkat" },
          { name: "2x DPR", device: "MacBook & iPad Retina", value: "1 CSS px = 4 px perangkat (2×2)" },
          { name: "3x DPR", device: "Model iPhone Pro", value: "1 CSS px = 9 px perangkat (3×3)" },
        ],
        summary: "96 px CSS di iPhone 16 Pro = ",
        summaryStrong: "288 piksel perangkat (≈ 0,63 in)",
      },
      framing: {
        title: "UKURAN BINGKAI UMUM PADA 300 DPI",
        sensor: "Ukuran gambar: {mp}",
        note: "Cetakan besar (24 × 36\" ke atas) butuh jumlah piksel yang sangat banyak pada 300 DPI. Pembesaran membuat gambar lebih besar tetapi tidak menambah detail asli, jadi poster sering memakai PPI yang lebih rendah.",
      },
    },
    presets: {
      eyebrow: "Preset ukuran",
      title: "Ukuran populer",
      highlight: "untuk cetak dan layar",
      description:
        "Ukuran umum untuk cetak, kertas, layar, dan media sosial beserta ukuran pikselnya. Pilih salah satu untuk memuatnya ke konverter.",
      filterAria: "Saring ukuran menurut kategori",
      categories: {
        all: "Semua ukuran",
        art: "Foto & bingkai",
        editorial: "Kertas & cetak",
        device: "Layar",
        social: "Media sosial",
      },
      showing: "Menampilkan {shown} dari {total} ukuran",
      recommended: "Disarankan {dpi} DPI",
      physicalSize: "Ukuran fisik",
      web: "96 DPI (web)",
      print: "300 DPI (cetak)",
      use: "GUNAKAN UKURAN INI",
      useAria: "Gunakan {name} pada {dpi} DPI di konverter",
      items: [
        { name: "Cetakan foto 8 × 10\"", description: "Ukuran populer untuk potret dan foto berbingkai." },
        { name: "Cetakan 11 × 14\"", description: "Ukuran bingkai umum untuk foto dan cetakan seni." },
        { name: "Cetakan 16 × 20\"", description: "Cetakan dinding besar untuk foto dan karya seni." },
        { name: "Poster 24 × 36\"", description: "Ukuran standar poster besar." },
        { name: "Cetakan besar 30 × 40\"", description: "Cetakan dinding ekstra besar atau poster pajangan." },
        { name: "US Letter 8,5 × 11\"", description: "Ukuran kertas standar di AS dan Kanada." },
        { name: "Kertas A4 8,27 × 11,69\"", description: "Ukuran kertas internasional (ISO 216), 210 × 297 mm." },
        { name: "Kartu nama 3,5 × 2\"", description: "Ukuran kartu nama standar di AS dan Kanada." },
        { name: "Buku foto persegi 12 × 12\"", description: "Ukuran umum buku foto persegi dan halaman album." },
        { name: "Layar iPhone 16 Pro", description: "Layar 6,3 inci: 1.206 × 2.622 px pada 460 PPI." },
        { name: "Layar MacBook Pro 16 inci", description: "Layar 16,2 inci: 3.456 × 2.234 px pada 254 PPI." },
        { name: "Layar TV 4K 55\"", description: "Panel UHD 3.840 × 2.160 pada sekitar 80 PPI." },
        { name: "Postingan persegi 1.080 × 1.080 px", description: "Postingan media sosial persegi dalam inci pada 96 DPI." },
        { name: "Story atau Reel 1.080 × 1.920 px", description: "Story atau video vertikal layar penuh (9:16)." },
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
      siteTitle: "Konverter Inci ke Piksel (in ke px) - DPI/PPI yang Dapat Diatur",
      siteDescription:
        "Konverter dan kalkulator inci ke piksel gratis dan instan untuk DPI apa pun. Konversi (in ke px) pada 72, 96, 150, 300, atau DPI kustom untuk mendapatkan ukuran piksel yang tepat.",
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
        "Konverter inci ke piksel gratis untuk layar, cetak, dan keperluan apa pun. Konversi ukuran apa pun pada DPI & PPI berapa pun, periksa ukuran, dan temukan nilai umum di satu tempat.",
      openConverter: "Buka konverter",
      pages: "Halaman",
      copyright: "©2026 InchestoPixel.com",
      /** Shown after the copyright; {heart} becomes a heart icon. */
      madeWith: "Dibuat dengan {heart}",
      love: "cinta",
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
          "Di sini, judul kolom DPI mengacu pada [resolusi gambar dalam PPI](print), bukan resolusi perangkat keras printer. Untuk panjang lainnya, lihat [tabel konversi inci ke piksel](chart).",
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
            heading: "Sumber dan standar",
            blocks: [
              {
                type: "p",
                text: "Nilai kami mengikuti standar yang dipublikasikan. Rasio tetap 96 piksel CSS per inci berasal dari [spesifikasi CSS Values and Units](https://www.w3.org/TR/css-values-3/#absolute-lengths) dari W3C, yang juga mendefinisikan 1 inci sebagai 2,54 cm, 72 poin, dan 6 pica. A4 dan ukuran kertas seri A lainnya berasal dari standar ISO 216 (A4 berukuran 210 × 297 mm). Contoh perangkat memakai resolusi dan kerapatan piksel yang dipublikasikan oleh produsen, seperti [spesifikasi teknis iPhone 16 Pro dari Apple](https://support.apple.com/en-us/121031).",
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
      terms: {
        h1: "Ketentuan Penggunaan",
        description: "Ketentuan penggunaan Inches to Pixel: konverter gratis yang disediakan apa adanya, cara Anda boleh memakai situs dan hasilnya, serta batas tanggung jawab kami.",
        intro: "Ketentuan Penggunaan ini berlaku untuk penggunaan Anda atas Inches to Pixel (InchestoPixel.com), termasuk konverter, kalkulator, tabel referensi, dan panduannya. Harap baca dengan saksama. Dengan menggunakan situs ini, Anda menyetujui ketentuan ini.",
        sections: [
          {
            heading: "Persetujuan atas ketentuan ini",
            blocks: [
              {
                type: "p",
                text: "Dengan mengakses atau menggunakan situs ini, Anda menyatakan telah membaca, memahami, dan menyetujui Ketentuan Penggunaan ini. Jika Anda tidak setuju, jangan gunakan situs ini."
              }
            ]
          },
          {
            heading: "Tentang layanan",
            blocks: [
              {
                type: "p",
                text: "Inches to Pixel adalah alat online gratis yang mengonversi ukuran fisik, seperti inci, menjadi dimensi piksel pada DPI atau PPI pilihan Anda, dan sebaliknya. Situs ini juga menyediakan tabel referensi dan penjelasan untuk kebutuhan cetak dan layar."
              },
              {
                type: "p",
                text: "Layanan ini gratis. Anda tidak memerlukan akun, dan perhitungan dijalankan di browser Anda."
              }
            ]
          },
          {
            heading: "Menggunakan situs",
            blocks: [
              {
                type: "p",
                text: "Anda boleh menggunakan situs ini untuk keperluan pribadi, pendidikan, dan komersial, termasuk proyek klien. Saat menggunakannya, Anda setuju untuk tidak:"
              },
              {
                type: "list",
                items: [
                  "Menggunakan situs dengan cara apa pun yang melanggar hukum atau peraturan yang berlaku.",
                  "Mencoba mendapatkan akses tanpa izin ke situs, servernya, atau sistem terkait.",
                  "Mengganggu atau membebani situs, misalnya dengan permintaan otomatis, scraping, atau serangan.",
                  "Menyalin, menerbitkan ulang, atau menjual situs atau sebagian besar kontennya sebagai milik Anda.",
                  "Mengirim pesan yang melanggar hukum, kasar, atau menyesatkan melalui formulir kontak."
                ]
              }
            ]
          },
          {
            heading: "Ketepatan hasil",
            blocks: [
              {
                type: "p",
                text: "Konversi menggunakan rumus standar: piksel = inci × DPI/PPI. Kami berupaya menjaga kalkulator dan tabel tetap benar, tetapi hasil dapat dibulatkan ke piksel utuh, dan resolusi yang tepat bergantung pada proyek Anda."
              },
              {
                type: "p",
                text: "Selalu periksa nilai penting, seperti ukuran cetak, bleed, dan persyaratan resolusi, dengan percetakan, penerbit, atau spesifikasi yang Anda ikuti sebelum produksi akhir. Anda bertanggung jawab atas cara Anda menggunakan hasilnya."
              }
            ]
          },
          {
            heading: "Bukan nasihat profesional",
            blocks: [
              {
                type: "p",
                text: "Konten di situs ini adalah informasi umum untuk membantu Anda memahami ukuran gambar dan resolusi. Konten ini bukan nasihat profesional di bidang cetak, desain, atau teknis untuk situasi khusus Anda."
              }
            ]
          },
          {
            heading: "Hak kekayaan intelektual",
            blocks: [
              {
                type: "p",
                text: "Desain, teks, grafis, logo, dan kode situs ini adalah milik Inches to Pixel dan dilindungi oleh hak cipta serta hukum lainnya. Anda boleh membagikan tautan ke halaman mana pun. Anda tidak boleh menyalin atau menggunakan ulang sebagian besar situs tanpa izin tertulis dari kami."
              },
              {
                type: "p",
                text: "Angka yang Anda hitung adalah milik Anda dan bebas digunakan dalam pekerjaan Anda."
              }
            ]
          },
          {
            heading: "Tautan ke situs lain",
            blocks: [
              {
                type: "p",
                text: "Beberapa halaman menautkan ke situs lain, seperti halaman bantuan perangkat lunak. Kami menyediakan tautan ini demi kemudahan. Kami tidak mengendalikan situs tersebut dan tidak bertanggung jawab atas konten, ketersediaan, atau praktik privasinya."
              }
            ]
          },
          {
            heading: "Ketersediaan dan perubahan situs",
            blocks: [
              {
                type: "p",
                text: "Kami berupaya menjaga situs tetap tersedia, tetapi kami tidak menjamin situs akan selalu online, tanpa gangguan, atau bebas dari kesalahan. Kami dapat mengubah, menambah, atau menghapus fitur, halaman, atau konten kapan saja tanpa pemberitahuan."
              }
            ]
          },
          {
            heading: "Penafian jaminan",
            blocks: [
              {
                type: "p",
                text: "Situs dan kontennya disediakan “apa adanya” dan “sebagaimana tersedia”, tanpa jaminan apa pun, baik tersurat maupun tersirat, termasuk jaminan ketepatan, kesesuaian untuk tujuan tertentu, dan tidak adanya pelanggaran."
              }
            ]
          },
          {
            heading: "Batasan tanggung jawab",
            blocks: [
              {
                type: "p",
                text: "Sejauh diizinkan oleh hukum, Inches to Pixel tidak bertanggung jawab atas kerugian atau kerusakan langsung, tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan, atau ketidakmampuan menggunakan, situs atau hasilnya. Ini termasuk biaya cetak ulang, pekerjaan yang hilang, atau hilangnya keuntungan."
              },
              {
                type: "p",
                text: "Tidak ada isi ketentuan ini yang membatasi hak Anda yang tidak dapat dibatasi menurut hukum yang berlaku bagi Anda."
              }
            ]
          },
          {
            heading: "Privasi",
            blocks: [
              {
                type: "p",
                text: "[Kebijakan Privasi](privacy) kami menjelaskan informasi apa yang ditangani situs ini dan bagaimana caranya. Dengan menggunakan situs ini, Anda juga menyetujui kebijakan tersebut."
              }
            ]
          },
          {
            heading: "Perubahan atas ketentuan ini",
            blocks: [
              {
                type: "p",
                text: "Kami dapat memperbarui Ketentuan Penggunaan ini dari waktu ke waktu. Tanggal di bagian atas halaman ini menunjukkan kapan terakhir diperbarui. Jika Anda terus menggunakan situs setelah ada perubahan, Anda menyetujui ketentuan yang diperbarui."
              }
            ]
          },
          {
            heading: "Hubungi kami",
            blocks: [
              {
                type: "p",
                text: "Jika Anda memiliki pertanyaan tentang Ketentuan Penggunaan ini, gunakan [formulir kontak](contact) kami atau kirim email ke contact@inchestopixel.com."
              }
            ]
          }
        ]
      } as InfoText,
    },
    hubs: {
      // Content: Content/Software Page Content.docx
      software: {
        nav: "Perangkat lunak",
        h1: "Inci ke Piksel di Software",
        seoTitle: "Inci ke Piksel di Software: Panduan Konversi & Ukuran",
        description: "Konversikan inci ke piksel dengan DPI/PPI pilihan Anda. Lihat rumus, contoh perhitungan, dan panduan ukuran untuk aplikasi desain, dokumen, slide, dan spreadsheet.",
        answer: "Konversikan inci ke piksel untuk desain, dokumen, atau presentasi Anda dengan mengalikan ukuran dengan resolusi yang dibutuhkan: piksel = inci × PPI. Misalnya, 1 inci sama dengan 300 piksel pada 300 PPI, atau 96 piksel pada 96 PPI. Nilai yang tepat bergantung pada hasil akhir yang Anda tuju.",
        sections: [
          {
            heading: "Cara mengonversi inci ke piksel di software",
            blocks: [
              {
                type: "steps",
                items: [
                  "Tentukan ukuran dalam inci. Untuk gambar persegi panjang, pisahkan lebar dan tinggi.",
                  "Pilih piksel per inci yang dibutuhkan untuk hasil akhir. Gunakan spesifikasi penyedia jasa cetak Anda atau konvensi desain layar yang relevan.",
                  "Kalikan setiap ukuran dengan resolusi tersebut.",
                  "Gunakan dimensi piksel yang dihasilkan saat menyiapkan gambar, lalu periksa dimensi file yang diekspor."
                ]
              },
              {
                type: "note",
                text: "Jika tujuan Anda sudah menentukan ukuran dalam piksel, gunakan ukuran itu secara langsung."
              }
            ]
          },
          {
            heading: "Rumus dan contoh perhitungan",
            blocks: [
              {
                type: "math",
                lines: [
                  "Piksel = inci × PPI"
                ],
                large: true
              },
              {
                type: "list",
                items: [
                  "Piksel: jumlah piksel gambar sepanjang satu dimensi.",
                  "Inci: panjang fisik yang dimaksud untuk dimensi tersebut.",
                  "PPI: piksel per inci."
                ]
              },
              {
                type: "p",
                text: "Untuk konversi kebalikannya:"
              },
              {
                type: "math",
                lines: [
                  "Inci = piksel ÷ PPI"
                ],
                large: true
              },
              {
                type: "note",
                text: "Rumus ini juga bisa ditulis piksel = inci × DPI. Untuk ukuran gambar, ini berarti “DPI” dipakai dengan arti piksel gambar per inci. Spesifikasi fisik titik per inci pada printer adalah ukuran yang berbeda."
              },
              {
                type: "sub",
                heading: "Contoh: Gambar 4 × 6 inci pada 300 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Untuk gambar selebar 4 inci dan setinggi 6 inci:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Lebar: 4 × 300 = 1.200 piksel",
                      "Tinggi: 6 × 300 = 1.800 piksel"
                    ]
                  },
                  {
                    type: "p",
                    text: "Ukuran gambar yang dibutuhkan adalah 1.200 × 1.800 piksel, ditulis sebagai lebar × tinggi. Di sini, 300 PPI adalah persyaratan proyek yang eksplisit, bukan nilai bawaan universal."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Contoh: Lebar 2 inci di CSS",
                blocks: [
                  {
                    type: "p",
                    text: "CSS mendefinisikan 1 inci sebagai 96 piksel CSS, sehingga:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2 × 96 = 192 piksel CSS"
                    ]
                  },
                  {
                    type: "p",
                    text: "Ini adalah hubungan satuan CSS yang tepat. Hal ini tidak menjamin elemen berukuran 2 inci fisik di layar, dan piksel CSS belum tentu sama satu banding satu dengan piksel perangkat."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Contoh: Ukuran pecahan",
                blocks: [
                  {
                    type: "p",
                    text: "Untuk lebar 2⅜ inci pada 150 PPI, pertahankan nilai desimal lengkapnya:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2,375 × 150 = 356,25 piksel"
                    ]
                  },
                  {
                    type: "p",
                    text: "Hasil matematisnya tepat, tetapi gambar raster membutuhkan lebar dalam piksel bulat. Jika dibulatkan ke piksel terdekat, lebarnya 356 piksel. Jika spesifikasi mensyaratkan lebar yang sama atau melebihi hasil hitungan, bulatkan ke atas menjadi 357 piksel."
                  }
                ]
              },
              {
                type: "note",
                text: "Bulatkan hanya hasil akhirnya."
              }
            ]
          },
          {
            heading: "Tabel referensi inci ke piksel",
            blocks: [
              {
                type: "p",
                text: "Setiap sel menunjukkan piksel untuk satu dimensi pada PPI yang tertera. Terapkan perhitungan secara terpisah untuk lebar dan tinggi. Untuk panjang 1/8 inci hingga 96 inci, lihat [tabel konversi inci ke piksel](chart)."
              },
              {
                type: "table",
                caption: "Inci ke piksel pada 72, 96, 150, 300, dan 600 PPI",
                table: softwareTable("id", { corner: "Inci", col: "{ppi} PPI" })
              },
              {
                type: "p",
                text: "Ini adalah nilai aritmetika yang tepat, bukan pengaturan yang disarankan untuk setiap proyek. Untuk CSS, kolom 96 menggambarkan piksel CSS, bukan selalu kepadatan piksel gambar."
              }
            ]
          },
          {
            heading: "Menerapkan hasilnya di software Anda",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: bedakan mengubah ukuran dan resampling",
                blocks: [
                  {
                    type: "p",
                    text: "Di Photoshop, ukuran fisik, resolusi, dan dimensi piksel saling terkait. Mengubah resolusi tanpa resampling mengubah ukuran cetak yang dimaksud sambil mempertahankan jumlah piksel. Resampling mengubah jumlah piksel. Periksa operasi mana yang dibutuhkan proyek Anda sebelum menerapkan konversi. [Penjelasan Adobe tentang ukuran gambar dan resampling](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html) (dalam bahasa Inggris)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Illustrator dan InDesign: pisahkan ukuran halaman dari output gambar",
                blocks: [
                  {
                    type: "p",
                    text: "Untuk pekerjaan di Illustrator atau Adobe InDesign, tentukan dulu apakah persyaratannya menyangkut halaman fisik atau gambar raster. Gunakan konversi untuk menghitung piksel yang dibutuhkan gambar pada ukuran cetak yang dimaksud. Untuk ukuran foto dan cetak, lihat [inci ke piksel untuk cetak dan foto](print)."
                  },
                  {
                    type: "p",
                    text: "Saat mengekspor karya dari Illustrator, periksa opsi resolusi format yang dipilih; ukuran dokumen dalam inci saja tidak menentukan dimensi raster akhir. [Panduan ekspor Illustrator dari Adobe](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/export-artwork-from-illustrator.html) (dalam bahasa Inggris)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Figma, Canva, dan Paint: periksa gambar akhir",
                blocks: [
                  {
                    type: "p",
                    text: "Untuk gambar yang disiapkan di Figma, Canva, atau Microsoft Paint, jadikan dimensi hasil hitungan sebagai target file raster akhir. Pastikan lebar dan tingginya setelah menyimpan atau mengekspor."
                  },
                  {
                    type: "p",
                    text: "Di Figma, periksa skala dan dimensi ekspor selain dimensi desain. Keduanya bagian dari alur ekspor yang dijelaskan dalam [dokumentasi ekspor Figma](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma) (dalam bahasa Inggris)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "PowerPoint, Word, dan Google Slides: gunakan ukuran penempatan yang dimaksud",
                blocks: [
                  {
                    type: "p",
                    text: "Saat menyiapkan gambar untuk PowerPoint, Word, atau Google Slides, hitung dari ukuran tampilan gambar tersebut. Gambar yang akan menempati 4 inci pada halaman cetak membutuhkan lebar 1.200 piksel pada 300 PPI yang ditentukan."
                  },
                  {
                    type: "p",
                    text: "Pisahkan dimensi slide atau halaman dari persyaratan ekspor gambar. Google Slides mendukung ukuran halaman khusus dalam inci, sentimeter, poin, atau piksel, tetapi pengaturan itu tidak boleh dianggap sebagai aturan resolusi ekspor yang universal. [Panduan ukuran halaman Google Slides](https://support.google.com/docs/answer/3447672?co=GENIE.Platform%3DDesktop&hl=en-uk) (dalam bahasa Inggris)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Excel dan Google Sheets: hitung dengan rumus",
                blocks: [
                  {
                    type: "p",
                    text: "Jika sel A2 berisi inci dan B2 berisi PPI, gunakan rumus ini di Excel atau Google Sheets:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=A2*B2"
                    ]
                  },
                  {
                    type: "p",
                    text: "Untuk membulatkan hasil ke piksel bulat terdekat:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=ROUND(A2*B2;0)"
                    ]
                  },
                  {
                    type: "p",
                    text: "Rumus ini menghitung dimensi gambar; tidak mengatur ukuran fisik sel. Untuk pekerjaan tata letak di Excel, periksa satuan ukuran dan tampilan secara terpisah. [Panduan Microsoft tentang lebar kolom dan tinggi baris](https://support.microsoft.com/en-gb/excel/change-the-column-width-and-row-height?appver=zxl900&helpid=20926&ns=excel&syslcid=2057&uilcid=2057&version=90) (dalam bahasa Inggris)."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Bagaimana cara mengubah inci ke piksel di Photoshop?",
            answer: "Di Photoshop, buka Image > Image Size lalu ubah satuan lebar dan tinggi menjadi Pixels. Photoshop menghitung dimensi piksel dari ukuran dan resolusi gambar:\n\nPiksel = inci × PPI\n\nMisalnya, gambar selebar 5 inci pada 300 PPI memiliki lebar 1.500 piksel. Mengubah satuan ukur saja tidak mengubah ukuran gambar. Pengaturan Resample menentukan apakah perubahan ukuran dapat menambah atau mengurangi piksel."
          },
          {
            question: "Mengapa dimensi piksel hasil ekspor berbeda dari ukuran artboard Illustrator saya?",
            answer: "Ukuran artboard dalam inci tidak menentukan dimensi piksel hasil ekspor tanpa resolusi ekspor. Untuk ekspor raster:\n\nPiksel ekspor = inci artboard × PPI ekspor\n\nMisalnya, artboard selebar 4 inci yang diekspor pada 300 PPI menghasilkan lebar 1.200 piksel, dengan asumsi ekspor memakai batas artboard. Periksa resolusi dan area ekspor jika hasilnya berbeda dari perhitungan Anda."
          },
          {
            question: "Bagaimana cara mengonversi inci ke piksel untuk frame Figma?",
            answer: "Pertama, tentukan resolusi output yang dibutuhkan. Kalikan lebar dan tinggi yang dimaksud dalam inci dengan PPI tersebut untuk menghitung dimensi gambar raster target.\n\nMisalnya, gambar yang akan dicetak selebar 8,5 inci × setinggi 11 inci pada 300 PPI membutuhkan:\n\nLebar: 8,5 × 300 = 2.550 piksel\nTinggi: 11 × 300 = 3.300 piksel\n\nPeriksa skala ekspor dan dimensi output di Figma agar gambar akhir sesuai target tersebut. Perhitungan ini menentukan persyaratan gambar raster; tidak otomatis menetapkan ukuran halaman fisik PDF."
          },
          {
            question: "Berapa ukuran piksel yang dibutuhkan untuk desain Canva 8,5 × 11 inci pada 300 PPI?",
            answer: "Anda membutuhkan 2.550 × 3.300 piksel, ditulis sebagai lebar × tinggi:\n\n8,5 × 300 = lebar 2.550 piksel\n11 × 300 = tinggi 3.300 piksel\n\nDimensi ini mencakup area jadi 8,5 × 11 inci. Jika percetakan Anda mensyaratkan bleed, hitung area tambahan itu secara terpisah dan ikuti spesifikasinya. Canva juga menyarankan untuk memeriksa persyaratan bleed dari penyedia jasa cetak Anda."
          },
          {
            question: "Rumus apa yang mengonversi inci ke piksel di Excel?",
            answer: "Jika A2 berisi inci dan B2 berisi PPI, masukkan:\n\n=A2*B2\n\nMisalnya, 2,5 inci pada 300 PPI sama dengan 750 piksel. Untuk membulatkan hasil pecahan ke piksel bulat terdekat, gunakan:\n\n=ROUND(A2*B2;0)\n\nKedua rumus juga berfungsi di Google Sheets. Hitung lebar dan tinggi secara terpisah, dan bulatkan hanya hasil akhirnya."
          }
        ]
      } as HubText,
      // Content: Content/Images Content.docx
      print: {
        nav: "Cetak & foto",
        h1: "Inci ke Piksel untuk Cetak dan Foto",
        seoTitle: "Kalkulator Inci ke Piksel untuk Cetak dan Foto",
        description: "Konversikan inci ke piksel untuk cetak foto dan poster. Hitung dimensi gambar pada PPI pilihan Anda, lengkap dengan ukuran cetak umum, contoh, dan tips cropping.",
        answer: "Untuk cetak dan foto, konversikan inci ke piksel dengan mengalikan setiap dimensi dengan resolusi pilihan Anda dalam piksel per inci (PPI). Foto 4 × 6 inci pada 300 PPI membutuhkan 1.200 × 1.800 piksel. Inci saja tidak dapat menentukan dimensi piksel: PPI-lah yang menentukan.",
        sections: [
          {
            heading: "Cara mengonversi ukuran cetak Anda",
            blocks: [
              {
                type: "steps",
                items: [
                  "Tentukan lebar dan tinggi gambar yang diinginkan dalam inci.",
                  "Pilih PPI target sesuai persyaratan penyedia jasa cetak Anda.",
                  "Hitung setiap dimensi dengan PPI yang sama.",
                  "Bandingkan hasilnya dengan dimensi piksel gambar Anda setelah di-crop."
                ]
              },
              {
                type: "note",
                text: "Gunakan ukuran area gambar yang dicetak. Jika tata letak Anda memiliki bingkai, area tersebut bisa lebih kecil daripada kertasnya."
              }
            ]
          },
          {
            heading: "Rumus inci ke piksel",
            blocks: [
              {
                type: "math",
                lines: [
                  "Lebar piksel = Lebar dalam inci × PPI",
                  "Tinggi piksel = Tinggi dalam inci × PPI"
                ],
                large: true
              },
              {
                type: "p",
                text: "Lebar dan tinggi menggambarkan ukuran fisik cetakan. PPI berarti piksel per inci; hasilnya diukur dalam piksel, disingkat px. Hitung setiap sisi secara terpisah, bukan dengan mengalikan lebar dan tinggi. Hubungan ini juga memungkinkan Anda menghitung ukuran cetak dengan membagi piksel dengan PPI."
              },
              {
                type: "sub",
                heading: "Contoh: foto 4 × 6 inci pada 300 PPI",
                blocks: [
                  {
                    type: "math",
                    lines: [
                      "Lebar: 4 × 300 = 1.200 px",
                      "Tinggi: 6 × 300 = 1.800 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Dimensi yang dibutuhkan adalah 1.200 × 1.800 px. Untuk cetakan lanskap 6 × 4 inci, tukar posisinya."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Contoh: foto 8 × 10 inci pada 240 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Jika penyedia jasa cetak Anda menerima 240 PPI:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Lebar: 8 × 240 = 1.920 px",
                      "Tinggi: 10 × 240 = 2.400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Hasilnya 1.920 × 2.400 px. Pada 300 PPI, ukuran cetak yang sama membutuhkan 2.400 × 3.000 px."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Contoh: poster 24 × 36 inci pada 150 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Jika 150 PPI sesuai untuk printer dan jarak pandangnya:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Lebar: 24 × 150 = 3.600 px",
                      "Tinggi: 36 × 150 = 5.400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Hasilnya 3.600 × 5.400 px. Resolusi yang lebih rendah bisa cocok untuk cetakan besar yang dilihat dari jauh, tetapi spesifikasi penyedia jasa cetak sebaiknya menjadi acuan pilihan Anda."
                  }
                ]
              },
              {
                type: "note",
                text: "Pembulatan: Gunakan ukuran inci lengkap selama perhitungan dan bulatkan hanya dimensi piksel akhirnya. Misalnya, 2,333 inci × 300 PPI = 699,9 piksel, atau sekitar 700 px. Jika Anda harus memenuhi PPI minimum, bulatkan hasil pecahan ke atas. Pembulatan ke piksel bulat dapat sedikit mengubah ukuran fisik yang tepat atau proporsinya."
              }
            ]
          },
          {
            heading: "Ukuran cetak foto dalam piksel",
            blocks: [
              {
                type: "p",
                text: "Ini adalah perhitungan tepat untuk dimensi yang disebutkan, tanpa bleed dan bingkai. Kolom 150 PPI hanya sebagai perbandingan, bukan rekomendasi untuk semua cetakan. Untuk ukuran kertas seperti US Letter dan A4, lihat [ukuran kertas umum dalam piksel](sizes)."
              },
              {
                type: "table",
                caption: "Ukuran cetak foto dalam piksel pada 150 dan 300 PPI",
                table: printTable("id", { corner: "Ukuran cetak (inci)", cols: ["Pada 150 PPI (px)", "Pada 300 PPI (px)"], row: "{w} × {h}" })
              }
            ]
          },
          {
            heading: "Memilih PPI untuk cetakan Anda",
            blocks: [
              {
                type: "p",
                text: "300 PPI adalah titik awal yang baik untuk cetak foto detail yang dilihat dari dekat. Gunakan nilai lain jika penyedia jasa cetak memintanya. Target yang lebih rendah, seperti 240 PPI, bisa cocok untuk alur kerja tertentu; nilai itu bukan definisi universal “kualitas foto standar”."
              },
              {
                type: "p",
                text: "Poster dan spanduk besar bisa menoleransi PPI yang lebih rendah karena dilihat dari jarak yang lebih jauh. Ukuran saja tidak menentukan resolusi yang tepat: poster dengan teks kecil yang dibaca dari dekat punya kebutuhan berbeda dengan papan yang dilihat dari jauh."
              }
            ]
          },
          {
            heading: "Periksa detail ini sebelum mencetak",
            blocks: [
              {
                type: "sub",
                heading: "PPI dan DPI menggambarkan hal yang berbeda",
                blocks: [
                  {
                    type: "p",
                    text: "PPI menggambarkan kerapatan piksel gambar pada ukuran cetak tertentu. DPI menggambarkan titik keluaran printer. DPI yang diiklankan sebuah printer bukan nilai yang otomatis dimasukkan ke perhitungan ukuran gambar. Gunakan PPI gambar yang diminta."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Sesuaikan proporsi foto",
                blocks: [
                  {
                    type: "p",
                    text: "Cetakan 4 × 6 memiliki rasio aspek 2:3; cetakan 8 × 10 memiliki rasio 4:5. Foto yang sama tidak bisa mengisi kedua bentuk tanpa diubah."
                  },
                  {
                    type: "p",
                    text: "Untuk menjaga proporsi, crop gambar agar pas atau sisakan bingkai. Meregangkannya akan mengubah bentuk orang dan objek. Periksa sisa dimensi piksel setelah di-crop."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Tambahkan bleed hanya jika diminta",
                blocks: [
                  {
                    type: "p",
                    text: "Bleed memperluas desain melewati tepi potong akhir agar pergeseran kecil saat memotong tidak meninggalkan garis putih. Ikuti ukuran yang diminta percetakan Anda."
                  },
                  {
                    type: "p",
                    text: "Misalnya, jika percetakan meminta bleed 0,125 inci di setiap sisi desain 4 × 6 inci:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Lebar penuh: 4 + 0,125 + 0,125 = 4,25 inci",
                      "Tinggi penuh: 6 + 0,125 + 0,125 = 6,25 inci",
                      "Pada 300 PPI: 1.275 × 1.875 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Ukuran akhir setelah dipotong tetap 4 × 6 inci."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Periksa piksel yang benar-benar Anda miliki",
                blocks: [
                  {
                    type: "p",
                    text: "Menambah dimensi piksel melalui resampling tidak otomatis mengembalikan detail foto yang hilang. Mengubah pengaturan PPI saja tanpa resampling tidak mengubah jumlah piksel."
                  },
                  {
                    type: "p",
                    text: "Periksa resolusi efektif pada ukuran cetak akhir:"
                  },
                  {
                    type: "math",
                    lines: [
                      "PPI efektif = Dimensi piksel ÷ Dimensi cetak dalam inci"
                    ]
                  },
                  {
                    type: "p",
                    text: "Gambar 2.400 × 3.000 px yang dicetak 8 × 10 inci memiliki 300 PPI di kedua sisinya. Periksa kedua dimensi setelah di-crop dan pastikan tata letak cetak menggunakan ukuran yang dimaksud."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Bisakah saya mencetak gambar berlabel 72 PPI?",
            answer: "Bisa. Label itu saja tidak menunjukkan apakah gambar memiliki cukup piksel. Misalnya, gambar 1.200 × 1.800 px menghasilkan 300 PPI saat dicetak 4 × 6 inci, terlepas dari pengaturan 72 PPI sebelumnya. Dimensi piksel sebenarnya dan ukuran cetak akhir yang menentukan PPI efektif."
          },
          {
            question: "Apakah memenuhi target piksel menjamin foto yang tajam?",
            answer: "Tidak. Perhitungan ini menentukan kerapatan piksel pada ukuran yang dipilih. Foto yang sudah buram, sangat terkompresi, atau tidak fokus tetap bisa terlihat kurang baik meskipun dimensi pikselnya memenuhi target. Periksa gambar sumbernya, bukan hanya dimensinya."
          },
          {
            question: "Apakah mengubah DPI mengubah jumlah piksel dalam gambar?",
            answer: "Tidak. DPI hanya menentukan berapa piksel yang dicetak per inci, sehingga mengubah ukuran cetak. Dimensi piksel gambar tetap sama kecuali Anda melakukan resampling."
          },
          {
            question: "PPI berapa yang sebaiknya digunakan untuk mencetak?",
            answer: "300 PPI adalah titik awal yang baik untuk cetakan detail yang dilihat dari dekat. Namun, resolusi yang tepat bergantung pada ukuran cetak, jarak pandang, kualitas gambar, dan spesifikasi penyedia jasa cetak. PPI menggambarkan kerapatan piksel gambar, sedangkan DPI menggambarkan resolusi titik printer."
          }
        ]
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Ukuran",
        crumb: "Ukuran umum",
        h1: "Ukuran Umum dalam Piksel",
        seoTitle: "Ukuran Umum dalam Piksel pada 72, 96, 150, dan 300 PPI",
        description:
          "Ukuran A4, US Letter, Tabloid, dan Half Letter dalam piksel pada 72, 96, 150, dan 300 PPI. Lengkap dengan rumus konversi dan tips persiapan cetak.",
        answer:
          "Pada 300 PPI, US Letter berukuran 2.550 × 3.300 piksel, dan A4 berukuran 2.480 × 3.508 piksel. Gunakan tabel di bawah untuk menemukan dimensi piksel ukuran kertas umum, atau hitung ukuran khusus dari lebar, tinggi, dan resolusinya.",
        sections: [
          {
            heading: "Ukuran kertas umum dalam piksel",
            blocks: [
              {
                type: "p",
                text: "Semua dimensi ditulis lebar × tinggi dalam orientasi potret. PPI berarti piksel per inci; alat konversi sering menyebut pengaturan ini DPI.",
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
                text: "*A4 tepat berukuran 210 × 297 mm. Ukurannya dalam inci adalah perkiraan. Nilai piksel di atas memakai ukuran milimeter dan dibulatkan ke piksel bulat terdekat.",
              },
            ],
          },
          {
            heading: "Cara mengonversi inci ke piksel",
            blocks: [
              { type: "p", text: "Kalikan setiap dimensi dalam inci dengan resolusi gambar yang dibutuhkan:" },
              {
                type: "math",
                lines: ["Lebar dalam piksel = lebar dalam inci × PPI", "Tinggi dalam piksel = tinggi dalam inci × PPI"],
              },
              {
                type: "p",
                text: "Untuk halaman 8,5 × 11 inci pada 300 PPI: 8,5 × 300 = lebar 2.550 piksel, dan 11 × 300 = tinggi 3.300 piksel. Untuk ukuran dalam milimeter, gunakan piksel = milimeter ÷ 25,4 × PPI.",
              },
            ],
          },
          {
            heading: "Resolusi apa yang sebaiknya digunakan?",
            blocks: [
              {
                type: "p",
                text: "Untuk banyak cetakan berkualitas tinggi, 300 PPI adalah titik awal yang baik. Ikuti spesifikasi percetakan Anda; cetakan besar yang dilihat dari jauh mungkin membutuhkan resolusi lebih rendah. Untuk memilih resolusi cetakan, lihat [cara memilih PPI untuk cetak foto](print).",
              },
              {
                type: "p",
                text: "Untuk situs web dan grafis digital, pilih dimensi piksel yang sesuai dengan layar atau platform tujuan. CSS mendefinisikan 1 inci sebagai 96 piksel CSS, tetapi itu tidak berarti setiap layar memiliki 96 piksel fisik per inci. Baik 72 maupun 96 PPI bukan persyaratan universal untuk gambar web. Untuk gambar di aplikasi desain dan perkantoran, lihat [inci ke piksel di perangkat lunak](software).",
              },
            ],
          },
          {
            heading: "Memilih ukuran kertas yang tepat",
            blocks: [
              {
                type: "sub",
                heading: "US Letter dan 8 × 11 inci",
                blocks: [
                  {
                    type: "p",
                    text: "US Letter berukuran 8,5 × 11 inci. Halaman 8 × 11 inci yang sebenarnya lebih sempit dan membutuhkan 2.400 × 3.300 piksel pada 300 PPI. Periksa ukuran kertas yang dimaksud sebelum membuat file.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Kertas A4",
                blocks: [
                  {
                    type: "p",
                    text: "A4 berukuran 210 × 297 mm, lebih sempit dan lebih tinggi daripada US Letter. Hitung dari milimeter untuk menghindari kesalahan pembulatan: 210 ÷ 25,4 × 300 dibulatkan menjadi 2.480 piksel. Jika lebar yang sudah dibulatkan, 8,27 inci, dikalikan 300, hasilnya justru 2.481 piksel.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloid dan Half Letter",
                blocks: [
                  {
                    type: "p",
                    text: "Tabloid berukuran 11 × 17 inci dan luasnya dua kali US Letter. Half Letter berukuran 5,5 × 8,5 inci dan luasnya setengahnya. Gunakan tabel untuk memilih resolusi tata letak Anda.",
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
              "Tukar lebar dan tingginya. Pada 300 PPI, US Letter lanskap berukuran 3.300 × 2.550 piksel; Tabloid lanskap berukuran 5.100 × 3.300 piksel.",
          },
          {
            question: "DPI berapa yang sebaiknya dipakai untuk layar dan web?",
            answer:
              "Gunakan 96 DPI untuk pekerjaan web dan CSS, karena CSS mendefinisikan 96 px per inci. Beberapa alat desain dan perangkat lunak lama memakai 72 DPI sebagai standar.",
          },
          {
            question: "Berapa ukuran piksel halaman US Letter pada 300 PPI?",
            answer:
              "US Letter berukuran 8,5 × 11 inci, yaitu 2.550 × 3.300 px pada 300 PPI.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("id", {
        nav: "Tabel",
        crumb: "Tabel konversi",
        h1: "Tabel Konversi Inci ke Piksel",
        seoTitle: "Tabel Konversi Inci ke Piksel (72, 96, 150, 300 DPI)",
        description:
          "Tabel inci ke piksel dari 1/8 inci hingga 96 inci pada 72, 96, 150, dan 300 DPI, lengkap dengan konversi umum dan rumus Piksel = Inci × DPI.",
        answer: "Rumus: Piksel = Inci × DPI",
        intro:
          "Tabel ini mengonversi panjang dari 1/8 inci hingga 96 inci ke piksel pada 72, 96, 150, dan 300 DPI. Di sini, DPI berarti resolusi gambar dalam piksel per inci. Cari panjang Anda di kolom pertama lalu baca nilainya di kolom resolusi Anda, atau gunakan konverter di bawah untuk nilai lainnya. Untuk ukuran kertas lengkap seperti US Letter dan A4, lihat [ukuran kertas umum dalam piksel](sizes).",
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
            question: "Mengapa beberapa hasil memiliki desimal?",
            answer:
              "Beberapa konversi tidak menghasilkan bilangan bulat, misalnya 1/8 inci pada 150 DPI, yaitu {#18.75} px. Piksel adalah satuan bulat, jadi hasilnya biasanya dibulatkan ke piksel terdekat (19 px).",
          },
        ],
      }),
    },
  },
};
