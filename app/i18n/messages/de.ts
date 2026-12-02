/** German (Deutsch). Same shape as en.ts. */
import type { HubText, InfoText } from "../../lib/hubs";
import { chartHub, homeTable, paperTable, printTable, softwareTable } from "../build";
import type { Messages } from "./en";

const sizeLabels = [
  "8,5 × 11 Zoll (Letter)",
  "A4-Format",
  "5 × 7 Zoll",
  "4 × 6 Zoll",
  "8 × 10 Zoll",
  "18 × 24 Zoll",
  "24 × 36 Zoll",
  "2 × 2 Zoll",
  "Kartenformat (2,5 × 3,5)",
];

export const de: Messages = {
  ui: {
    common: {
      pageNames: { home: "Start", software: "Software", print: "Druck & Foto", sizes: "Formate", chart: "Tabelle" },
      quality: { archival: "Archivdruckqualität", proof: "Proofdruckqualität", screen: "Bildschirmauflösung" },
      qualityInline: { archival: "Archivdruckqualität", proof: "Proofdruckqualität", screen: "Bildschirmauflösung" },
      copied: "Kopiert!",
      copyFailed: "Kopieren fehlgeschlagen",
    },
    nav: {
      brandSub: "DPI- & PPI-RECHNER",
      homeAria: "Inches to Pixel Startseite",
      topAria: "Inches to Pixel, nach oben",
      pagesAria: "Seiten",
      pages: "Seiten",
      onThisPage: "Auf dieser Seite",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
      share: "Teilen",
      linkCopied: "Link kopiert",
      sections: { converter: "Rechner", visual: "Visueller Maßstab", slides: "Folien", presets: "Formate", guide: "DPI-Ratgeber", faq: "FAQ" },
      language: "Sprache",
      languageAria: "Sprache wählen",
      more: "Mehr",
      info: { about: "Über uns", contact: "Kontakt", privacy: "Datenschutzerklärung" },
    },
    /** 404 page. */
    notFound: {
      title: "Seite nicht gefunden",
      eyebrow: "Fehler 404",
      heading: "Diese Seite wurde nicht gefunden",
      body: "Die gesuchte Seite wurde möglicherweise verschoben, umbenannt oder hat nie existiert. Prüfen Sie die Adresse oder wählen Sie eine der Seiten unten.",
      home: "Zur Startseite",
      converter: "Umrechner öffnen",
      popular: "Beliebte Seiten",
    },
    theme: { toDark: "Zum dunklen Modus wechseln", toLight: "Zum hellen Modus wechseln", dark: "Dunkler Modus", light: "Heller Modus" },
    footer: { languages: "Sprachen" },
    contact: {
      formTitle: "Nachricht senden",
      directTitle: "Per E-Mail",
      directText: "Lieber mit dem eigenen E-Mail-Programm? Schreiben Sie uns an",
      name: "Ihr Name",
      email: "Ihre E-Mail-Adresse",
      message: "Nachricht",
      send: "Nachricht senden",
      sending: "Wird gesendet…",
      sent: "Vielen Dank! Ihre Nachricht wurde gesendet. Wir antworten an {email}.",
      failed: "Leider konnte Ihre Nachricht gerade nicht gesendet werden. Bitte schreiben Sie uns direkt an",
      invalidName: "Bitte geben Sie Ihren Namen ein.",
      invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      invalidMessage: "Bitte schreiben Sie eine Nachricht mit mindestens 10 Zeichen.",
      privacyNote: "Wir verwenden Ihren Namen und Ihre E-Mail-Adresse nur, um Ihnen zu antworten. Siehe unsere",
    },
    faq: { eyebrow: "Häufige Fragen", title: "EXPERTEN-", highlight: "ANTWORTEN" },
    hero: {
      badge: "Die Kunst des digitalen Maßstabs",
      badgeRule: "1 ZOLL = 96 PX",
      h1Before: "Zoll-in-",
      h1Highlight: "Pixel",
      h1After: "-Umrechner",
      shelfTitle: "Zielauflösung wählen (DPI / PPI)",
      tags: { standard: "Standard", fineArt: "Kunstdruck" },
      presets: [
        { label: "Web-Standard", desc: "Altes Web & Bildschirme" },
        { label: "CSS-Standard", desc: "W3C & Windows nativ" },
        { label: "Redaktionsentwurf", desc: "Zeitungen & Proofs" },
        { label: "Kunstdruck", desc: "Museums-Giclée & Bücher" },
        { label: "Retina-Display", desc: "OLED & Flaggschiff-Handys" },
      ],
      equations: [
        { label: "W3C-Regel", value: "1 in = 96 px", note: "CSS-Standard" },
        { label: "Museumsdruck-Regel", value: "1 in = 300 px", note: "bei 300 DPI" },
        { label: "Metrische Entsprechung", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Zoll-in-Pixel-Rechner",
      modeAria: "Rechnermodus",
      tabLengthShort: "Länge",
      tabLength: "Einzelne Länge (1D)",
      tabSizeShort: "B × H",
      tabSize: "2D-Maße (B × H)",
      resolution: "Auflösung",
      dpiRange: "1 bis {max} verwenden",
      enterAbove0: "Geben Sie eine Zahl größer als 0 ein.",
      physicalSize: "Physische Größe (Zoll)",
      swap: "Tauschen",
      swapTitle: "Breite und Höhe tauschen",
      ratioLocked: "Verhältnis gesperrt",
      lockRatio: "Verhältnis sperren",
      width: "Breite",
      height: "Höhe",
      lockHint: "Breite und Höhe ändern sich gemeinsam, damit {ratio} erhalten bleibt.",
      totalArea: "Gesamtfläche",
      sqIn: "Quadratzoll",
      aspectRatio: "Seitenverhältnis",
      digitalSize: "Digitale Größe (Pixel)",
      copySize: "Größe kopieren",
      totalPixels: "Pixel gesamt",
      megapixels: "Megapixel",
      ratioTitle: "Höhe aus der Breite per Seitenverhältnis setzen",
      ratios: ["1:1 Quadrat", "4:3 Klassisch", "16:9 Breitbild", "3:2 35-mm-Foto", "4:5 Galerie", "5:7 Druck"],
      centimeters: "Zentimeter",
      millimeters: "Millimeter",
      points: "Punkt (72 / Zoll)",
      surfaceArea: "Fläche",
      lengthInInches: "Länge in Zoll",
      lengthInPixels: "Länge in Pixeln",
      pixelsAt: "Pixel bei {dpi} DPI",
      copyPixels: "Pixel kopieren",
      formulaTitle: "Die Formel",
      formula: "Pixel = Zoll × DPI",
      reverse: "Umgekehrt: Zoll = Pixel ÷ DPI",
      copyCss: "CSS kopieren",
    },
    visual: {
      eyebrow: "Echtzeitansicht",
      title: "DER ARCHITEKTONISCHE",
      highlight: "VIEWPORT",
      description:
        "Sehen Sie, wie physische Zollmaße live zu digitalen Pixelstrukturen werden. Wechseln Sie zwischen Präzisionszeichnung, Juwelierlupe für Pixel und Galerieansicht.",
      modeAria: "Vorschaumodus",
      modes: { canvas: "Zeichenfläche", loupe: "Pixel-Lupe", gallery: "Galerie-Salon" },
      zoomOut: "Verkleinern",
      zoomIn: "Vergrößern",
      resetZoom: "Zoom zurücksetzen",
      summary: "{w} mal {h} Zoll, {wpx} mal {hpx} Pixel bei {dpi} DPI",
      loupeTitle: "Ein physischer Zoll unter der Lupe",
      loupeDesc: "Wie sich die Rasterdichte vom Bildschirm (72 DPI) über den CSS-Standard (96 DPI) bis zum Kunstdruck (300 DPI) verändert.",
      loupe72: "72 DPI · Altes Web",
      loupe72Note: "Grobe Pixelkanten mit bloßem Auge sichtbar.",
      loupe96: "96 DPI · W3C-CSS",
      loupe96Note: "1 Zoll entspricht genau 96 CSS-Pixeln.",
      loupe300: "300 DPI · Archiv",
      loupe300Note: "Nahtloser Halbton ohne Stufen.",
      yourSetting: "Ihre Einstellung:",
    },
    slides: {
      eyebrow: "Visuelle Masterclass & Foliensatz",
      title: "ZOLL IN PIXEL:",
      highlight: "VISUALS & FOLIEN",
      description:
        "Eine interaktive visuelle Reise durch die Umrechnung von Zoll in Raster, W3C-Standards, Retina-Subpixel-Geometrie und hochwertige Druckformate.",
      carouselAria: "Folien zu Zoll in Pixel",
      slide: "Folie",
      pauseAria: "Automatische Diashow anhalten",
      playAria: "Automatische Diashow starten",
      pause: "Pause",
      play: "Start",
      prev: "Vorherige Folie",
      next: "Nächste Folie",
      slideOf: "{n} von {total}: {title}",
      axiom: "Mathematisches Axiom:",
      calibrate: "RECHNER AUF DIESE WERTE EINSTELLEN",
      chooseSlide: "Folie wählen",
      slideLabel: "Folie {n}: {title}",
      specsTitle: "Technische Daten der Folie:",
      items: [
        {
          badge: "GRUNDLAGEN",
          title: "Die Entstehung des digitalen Zolls",
          subtitle: "Wie Dichte aus Strecke ein Rasterbild macht",
          quote: "Ein physischer Zoll ist in Bronze konstant; in der digitalen Welt bestimmt die Dichte seine Größe.",
          keyFormula: "Pixel = Zoll × DPI (Punkte pro Zoll)",
          description:
            "Anders als ein Lineal aus Messing oder Stahl hat ein digitaler Zoll keine feste Pixelzahl. Seine Pixelanzahl wächst direkt mit den DPI (Punkten pro Zoll) des Mediums.",
          specs: [
            { label: "72 DPI (Web 1.0)", value: "72 Pixel" },
            { label: "96 DPI (CSS-Standard)", value: "96 Pixel" },
            { label: "150 DPI (Redaktion)", value: "150 Pixel" },
            { label: "300 DPI (Kunstdruck)", value: "300 Pixel" },
            { label: "600 DPI (Ultrafein)", value: "600 Pixel" },
          ],
        },
        {
          badge: "DER FORMALE W3C-KANON",
          title: "Der 96-CSS-Pixel-Standard",
          subtitle: "Der mathematische Anker des weltweiten Webs",
          quote: "1in = 96px ist keine Näherung, sondern eine feste Konstante, die in den CSS-Spezifikationen des W3C verankert ist.",
          keyFormula: "1 Zoll ≡ 96 CSS-px ≡ 2,54 cm ≡ 72 pt ≡ 6 pc",
          description:
            "1996 legte das World Wide Web Consortium den Referenzpixel auf einen Betrachtungsabstand von 28 Zoll und einen Winkel von 0,0213 Grad fest. Damit entspricht 1 CSS-Zoll mathematisch genau 96 CSS-Pixeln.",
          specs: [
            { label: "Referenzabstand", value: "28 Zoll (71 cm)" },
            { label: "Sehwinkel", value: "0,0213 Grad" },
            { label: "US Letter (8,5×11\")", value: "816 × 1.056 px" },
            { label: "Punkt (pt) pro Zoll", value: "72 pt" },
            { label: "Pica (pc) pro Zoll", value: "6 pc" },
          ],
        },
        {
          badge: "GICLÉE-ARCHIVSTANDARDS",
          title: "Museums-Kunstdruck & 300 DPI",
          subtitle: "Die unmerkliche Schwelle des menschlichen Sehens",
          quote: "Echter Premium-Druck braucht mindestens 300 DPI: Dort verschmelzen einzelne Tintentröpfchen zu einem nahtlosen Farbton.",
          keyFormula: "Benötigte Pixel = Zielgröße in Zoll × 300 DPI",
          description:
            "Bei normalem Leseabstand von 12–14 Zoll kann die menschliche Netzhaut bis zu 300 Punkte pro Zoll unterscheiden. Unter 300 DPI beeinträchtigt treppenförmige Pixelbildung die Kantenschärfe.",
          specs: [
            { label: "Museumsstandard", value: "300-DPI-Giclée" },
            { label: "Rahmen 16×20\"", value: "4.800 × 6.000 px" },
            { label: "Sensorauflösung gesamt", value: "28,8 Megapixel" },
            { label: "Tröpfchendichte", value: "1.200–2.400 Tröpfchen" },
            { label: "Archivbeständigkeit", value: "Über 100 Jahre" },
          ],
        },
        {
          badge: "RETINA- & HIGH-DPI-DISPLAYS",
          title: "Das Device Pixel Ratio (DPR)",
          subtitle: "Physische Hardwarepixel vs. abstrakte CSS-Pixel",
          quote: "Auf einem 3x-Super-Retina-Display steht 1 CSS-Zoll weiter für 96 CSS-Einheiten, belegt aber 288 physische Dioden.",
          keyFormula: "Physische Gerätepixel = CSS-px × DPR (1x, 2x, 3x)",
          description:
            "Apples Super Retina XDR und moderne 4K/8K-Displays trennen physische Hardwarepixel von logischen CSS-Pixeln. Eine 96 px lange CSS-Linie wird auf einem iPhone 16 Pro mit fast 300 physischen OLED-Subpixeln dargestellt.",
          specs: [
            { label: "1 CSS-Zoll", value: "96 CSS-px" },
            { label: "Apple-DPR-Faktor", value: "3,00x Super Retina" },
            { label: "Physische Hardwarepixel", value: "288 Hardware-px" },
            { label: "Hardware-PPI", value: "460 PPI" },
            { label: "Subpixel-Anordnung", value: "Diamond-PenTile-OLED" },
          ],
        },
        {
          badge: "AUSGEWÄHLTE PROPORTIONEN",
          title: "Die Premium-Rahmenmatrix",
          subtitle: "Standardformate für Architektur und Kunst bei 300 DPI",
          quote: "Die goldenen Proportionen klassischer Bildrahmung, übersetzt in exakte digitale Vorgaben.",
          keyFormula: "Archivqualität (300 DPI) = makellose Galerieausstellung",
          description:
            "Vom klassischen Salonporträt bis zum großen Museumsstück entspricht jedes Rahmenformat in Zoll einer exakten Pixelfläche für eine fehlerfreie Reproduktion.",
          specs: [
            { label: "Galerieporträt 8 × 10\"", value: "2.400 × 3.000 px" },
            { label: "Salondruck 11 × 14\"", value: "3.300 × 4.200 px" },
            { label: "Sammlerrahmen 16 × 20\"", value: "4.800 × 6.000 px" },
            { label: "Großformat 24 × 36\"", value: "7.200 × 10.800 px" },
            { label: "Museumswandbild 40 × 60\"", value: "12.000 × 18.000 px" },
          ],
        },
      ],
      spectrum: {
        title: "1 PHYSISCHER ZOLL BEI VERSCHIEDENEN DICHTEN",
        bars: ["72 DPI (alter Bildschirm)", "96 DPI (W3C-CSS)", "150 DPI (Redaktionsproof)", "300 DPI (Kunst-Giclée)"],
        note: "Bei 300 DPI enthält 1 Zoll mehr als viermal so viele Pixel wie bei alten Web-Standards.",
      },
      w3c: {
        title: "W3C-REFERENZPIXEL & WINKEL",
        observer: "Betrachter",
        distance: "28\" Betrachtungsabstand (0,0213°)",
        cssInch: "CSS-Zoll",
        centimeters: "Zentimeter",
        typographyPt: "Typo-Punkt",
        picas: "Pica",
      },
      fineart: {
        title: "RASTER-PIXELUNG VS. DURCHGEHENDER GICLÉE-TON",
        printed72: "Mit 72 DPI gedruckt",
        jagged: "Sichtbare Treppenkanten (Aliasing)",
        archival300: "300 DPI Archiv",
        smooth: "Gestochen scharfe, glatte Kurve",
        summary: "16 × 20 Zoll bei 300 DPI = 4.800 × 6.000 Pixel (28,8 MP)",
      },
      retina: {
        title: "SUBPIXEL-GEOMETRIE & DEVICE PIXEL RATIO",
        rows: [
          { name: "1x-DPR-Display", device: "Älterer Standardmonitor", value: "1 CSS-px = 1 physisches px" },
          { name: "2x DPR (Retina)", device: "MacBook Pro & iPad Pro", value: "1 CSS-px = 4 physische px (2×2)" },
          { name: "3x DPR (Super Retina XDR)", device: "iPhone Pro OLED", value: "1 CSS-px = 9 physische px (3×3)" },
        ],
        summary: "1 Zoll auf dem iPhone 16 Pro = 96 CSS-px = ",
        summaryStrong: "288 physische Pixel",
      },
      framing: {
        title: "GALERIEWAND-PROPORTIONEN BEI 300 DPI",
        sensor: "Sensor: {mp}",
        note: "Für Großformate (ab 24×36\") sorgen hochauflösende Mittelformatsensoren oder KI-Hochskalierung für kornfreie Ergebnisse.",
      },
    },
    presets: {
      eyebrow: "Ausgewählter Formatindex",
      title: "DIE FORMAT-",
      highlight: "MATRIX",
      description:
        "Eine Sammlung von Referenzformaten für Museumsrahmung, Geschäftsdrucksachen, Flaggschiff-Displays und digitale Inhalte.",
      filterAria: "Formate nach Kategorie filtern",
      categories: {
        all: "Alle Formate",
        art: "Kunst & Rahmung",
        editorial: "Drucksachen & Bücher",
        device: "Geräte-Displays",
        social: "Digital & Social",
      },
      showing: "{shown} von {total} Formaten",
      recommended: "{dpi} DPI empfohlen",
      physicalSize: "Physische Größe",
      web: "96 DPI (Web)",
      print: "300 DPI (Druck)",
      use: "FORMAT ÜBERNEHMEN",
      useAria: "{name} mit {dpi} DPI im Rechner verwenden",
      items: [
        { name: "Klassisches Galerieporträt 8 × 10\"", description: "Ikonischer Standard für Museumsporträts und Kunstrahmung." },
        { name: "Ausstellungsdruck 11 × 14\"", description: "Standard-Archivdruck für Innenraumgalerien." },
        { name: "Sammler-Wandrahmen 16 × 20\"", description: "Beliebtes Format für Räume mit starker Wirkung." },
        { name: "Großformatiges Kunstwerk 24 × 36\"", description: "Zentrales Meisterwerk für hochwertige Wohnräume." },
        { name: "Architektonisches Wandbild 30 × 40\"", description: "Werk im Museumsmaßstab mit voller Tonwerttiefe." },
        { name: "US-Letter-Blatt 8,5 × 11\"", description: "Amerikanischer Standard für Geschäftsdokumente." },
        { name: "Internationales A4 8,27 × 11,69\"", description: "Weltweiter Papierstandard (ISO 216)." },
        { name: "Visitenkarte 3,5 × 2,0\"", description: "Standard für Visitenkarten mit Goldprägung." },
        { name: "Kunstbildband 12 × 12\"", description: "Quadratische Doppelseite eines Premium-Bildbands." },
        { name: "iPhone-16-Pro-Bildschirm (physisch)", description: "Physische Größe des Super-Retina-Flaggschiffdisplays." },
        { name: "16,2\"-MacBook-Pro-Display (physisch)", description: "Physische Größe des Liquid Retina XDR-Displays." },
        { name: "55\"-4K-Fernseher (physisch)", description: "Physische Maße eines UHD-Panels mit 3840×2160." },
        { name: "Quadratische Fläche 1080 × 1080 px", description: "Quadratisches 1080-px-Motiv in Zoll bei 96 DPI." },
        { name: "Hochformat-Reel/Story 1080 × 1920 px", description: "Mobile Vollbildfläche (Seitenverhältnis 9:16)." },
      ],
    },
    hubCalc: {
      titleIn: "Zoll-in-Pixel-Rechner",
      titlePx: "Pixel-in-Zoll-Rechner",
      size: "Format",
      customSize: "Eigenes Format",
      width: "Breite",
      height: "Höhe",
      dpi: "DPI",
      custom: "Eigene",
      dpiError: "Verwenden Sie einen DPI-Wert von 1 bis {max}.",
      result: "Ergebnis",
      resultSub: "{w} × {h} {unit} bei {dpi} DPI",
      enterBoth: "Geben Sie Breite und Höhe größer als 0 ein.",
      needMore: "Brauchen Sie Seitenverhältnis-Sperre, weitere Einheiten oder eine Vorschau?",
      openFull: "Vollständigen Rechner öffnen",
    },
    sizeLabels,
  },
  content: {
    meta: {
      siteTitle: "Zoll in Pixel umrechnen | Umrechner mit PPI",
      siteDescription:
        "Rechnen Sie Zoll mit dem gewünschten PPI in Pixel um. Lernen Sie die Formel, berechnen Sie Breite und Höhe und prüfen Sie Beispielmaße für Druck und CSS.",
    },
    page: {
      skipToConverter: "Zum Rechner springen",
      skipToCalculator: "Zum Rechner springen",
      breadcrumb: "Brotkrumennavigation",
      related: "Verwandte Seiten",
      relatedHome: "Zoll-in-Pixel-Rechner",
      hubFaqDescription: "Kurze Antworten auf die häufigsten Fragen zu diesem Thema.",
      lastUpdated: "Zuletzt aktualisiert: {date}",
    },
    footer: {
      blurb:
        "Kostenloser Zoll-in-Pixel-Rechner für Bildschirm und Druck. Rechnen Sie jede Größe mit jeder DPI um, prüfen Sie Druckformate und finden Sie gängige Werte an einem Ort.",
      openConverter: "Rechner öffnen",
      pages: "Seiten",
      copyright: "©2026 InchestoPixel.com",
      backToTop: "NACH OBEN",
    },
    // Content: Content/Home Page Content (1).docx
    home: {
      intro:
        "Rechnen Sie Zoll in Pixel um, indem Sie das Maß in Zoll mit der gewählten Auflösung multiplizieren. Bei 300 DPI/PPI entspricht 1 Zoll 300 Pixeln, bei 96 DPI/PPI 96 Pixeln. Das richtige Ergebnis hängt vom verwendeten DPI/PPI-Wert ab.",
      pixelsPerInch: {
        heading: "Wie viele Pixel hat ein Zoll?",
        intro:
          "Wie viele Pixel ein Zoll hat, hängt von der Auflösung ab, gemessen in Pixeln pro Zoll (PPI). Es gibt keine einheitliche Antwort für jedes Bild oder jeden Bildschirm.",
        lead: "Für eine Länge von einem Zoll:",
        items: [
          "Bei 72 PPI: 1 Zoll = 72 Pixel.",
          "Bei 96 PPI: 1 Zoll = 96 Pixel.",
          "Bei 150 PPI: 1 Zoll = 150 Pixel.",
          "Bei 300 PPI: 1 Zoll = 300 Pixel.",
        ],
        after:
          "Verlangt eine Druckvorgabe 300 DPI und meint damit die Bildauflösung, braucht ein ein Zoll breites Bild 300 Pixel in der Breite. Ein Bild von 1 × 1 Zoll bei 300 PPI braucht 300 × 300 Pixel, also insgesamt 90.000 Pixel.",
      },
      howTo: {
        heading: "So rechnen Sie Zoll in Pixel um",
        steps: [
          "Geben Sie das Maß in Zoll ein. Brüche geben Sie als vollständigen Dezimalwert ein: 2⅜ Zoll sind 2,375 Zoll.",
          "Verwenden Sie die für Ihr Projekt geforderte Auflösung. Prüfen Sie für den Druck die verlangte Bildauflösung (PPI).",
          "Berechnen Sie jede Abmessung einzeln. Rechnen Sie bei einem Bild Breite und Höhe mit derselben Auflösung um.",
        ],
        note: "Notieren Sie die Auflösung zusammen mit dem Ergebnis: „1.200 px bei 300 PPI“ sagt mehr aus als nur „1.200 px“.",
      },
      formula: {
        heading: "Umrechnungsformel und Beispiele",
        main: "Pixel = Zoll × PPI",
        dpiLead: "In Rechnern, die die Bildauflösung als DPI bezeichnen, schreibt man meist:",
        dpiMain: "Pixel = Zoll × DPI",
        explain: "Dabei ist Zoll die physische Länge, PPI die Zahl der Bildpixel pro Zoll und Pixel (px) die resultierende Anzahl entlang dieser Abmessung.",
        note: "PPI und DPI haben unterschiedliche technische Bedeutungen: PPI beschreibt Bildpixel, DPI beschreibt Druckerpunkte. Verwenden Sie für Bildabmessungen die geforderte Bild-PPI statt der beworbenen Hardware-DPI des Druckers.",
        whLead: "Für Breite und Höhe:",
        wh: ["Breite in px = Breite in Zoll × PPI", "Höhe in px = Höhe in Zoll × PPI"],
        examples: [
          {
            heading: "Beispiel 1: Eine CSS-Länge von 2 Zoll",
            lead: "CSS legt 1 in = 96 px fest, also:",
            math: ["2 × 96 = 192 CSS-px"],
            after: [
              "Das ist eine Beziehung zwischen CSS-Einheiten. Sie garantiert nicht, dass das Element auf jedem Bildschirm zwei physische Zoll misst.",
            ],
          },
          {
            heading: "Beispiel 2: Eine Seite von 8,5 × 11 Zoll bei 300 PPI",
            lead: "Rechnen Sie die Abmessungen einzeln um:",
            math: ["Breite: 8,5 × 300 = 2.550 px", "Höhe: 11 × 300 = 3.300 px"],
            after: [
              "Das Ergebnis ist 2.550 × 3.300 px, angegeben als Breite × Höhe. Das Beispiel geht davon aus, dass das Bild die gesamte Seite ohne zusätzlichen Beschnitt ausfüllt.",
            ],
          },
          {
            heading: "Beispiel 3: Ein Bruchmaß bei 150 PPI",
            lead: "Für eine Länge von 2⅜ Zoll:",
            math: ["2,375 × 150 = 356,25 px"],
            after: [
              "Das mathematische Ergebnis ist genau 356,25 px. Brauchen Sie eine Bildabmessung in ganzen Pixeln, ergibt das Runden auf den nächsten Pixel 356 px. Verlangt eine Vorgabe mindestens die berechnete Anzahl, runden Sie stattdessen auf 357 px auf.",
            ],
          },
        ],
        closing: "Rechnen Sie mit voller Genauigkeit und runden Sie erst das Endergebnis.",
      },
      reference: {
        heading: "Referenztabelle Zoll in Pixel",
        intro:
          "Suchen Sie Ihr Maß in der linken Spalte und lesen Sie in der Zeile bis zur geforderten Auflösung ab. Alle Umrechnungswerte sind in Pixeln (px) angegeben und exakt.",
        dpiNote:
          "Die DPI-Spaltenköpfe stehen hier für die [Bildauflösung in PPI](print), nicht für die Hardware-Auflösung des Druckers.",
        table: homeTable("de", { corner: "Größe (Zoll)", col: "{ppi} DPI" }),
        caption: "Zoll in Pixel bei 72, 96, 150 und 300 DPI",
        after:
          "Ein Bild mit 4 Zoll Breite × 6 Zoll Höhe bei 300 PPI braucht zum Beispiel 1.200 × 1.800 px. Schlagen Sie Breite und Höhe einzeln nach.",
      },
      guide: { eyebrow: "Auflösungs-Ratgeber", title: "Die richtige", highlight: "Auflösung wählen" },
      choosing: {
        paragraphs: [
          "Verwenden Sie für den Druck die Bildauflösung, die Ihr Druckdienstleister vorgibt. 300 PPI ist ein gängiger Zielwert für detailreiche Drucke, doch der passende Wert hängt vom Druckverfahren, vom Ausgangsbild und vom Betrachtungsabstand ab. Eine höhere Zahl allein garantiert kein besseres Ergebnis.",
          "Verwenden Sie für CSS-Layouts das feste Verhältnis von 96 px pro CSS-Zoll. Für ein physisches Maß auf dem Bildschirm brauchen Sie die tatsächliche Pixeldichte des Displays und müssen die Skalierung berücksichtigen; 96 ist keine universelle Monitor-PPI.",
        ],
        cardsLead: "Beachten Sie diese praktischen Grenzen:",
        cards: [
          {
            heading: "Seitenverhältnis beibehalten",
            text:
              "Dieselbe PPI für Breite und Höhe erhält ihr Verhältnis bis zur Rundung auf ganze Pixel. Ein Ausgangsbild mit anderen Proportionen muss eventuell beschnitten oder mit Rändern versehen werden.",
          },
          {
            heading: "Vorgesehenen Bildbereich prüfen",
            text:
              "Papierformat, Bildgröße und eine Druckdatei mit Beschnitt können unterschiedliche Abmessungen haben.",
          },
          {
            heading: "Berechnung und Bildbearbeitung trennen",
            text:
              "Eine höhere berechnete Pixelzahl fügt einem vorhandenen Bild keine Details hinzu. Ändern Sie die PPI ohne Neuberechnung, ändert sich die vorgesehene Druckgröße, die Pixelmaße bleiben aber gleich.",
          },
        ],
      },
      browse: "Nach Thema stöbern",
      faqDescription: "Antworten auf häufige Fragen zur Umrechnung von Zoll in Pixel.",
      faqs: [
        {
          question: "Kann ich Zoll in Pixel umrechnen, ohne DPI oder PPI zu kennen?",
          answer:
            "Ohne Auflösung gibt es keine einheitliche physische Umrechnung von Zoll in Pixel. Ermitteln Sie die geforderte PPI oder legen Sie eine Annahme ausdrücklich fest. CSS-Längen sind ein definierter Fall: Ein CSS-Zoll entspricht 96 CSS-Pixeln.",
        },
        {
          question: "Wie rechne ich Pixel zurück in Zoll um?",
          answer:
            "Verwenden Sie Zoll = Pixel ÷ PPI mit einem positiven PPI-Wert. Zum Beispiel: 1.800 px ÷ 300 PPI = 6 Zoll. Berechnen Sie Breite und Höhe einzeln, um die Druckmaße eines Bildes zu ermitteln.",
        },
        {
          question: "Verdoppelt eine doppelte Auflösung die Gesamtzahl der Pixel?",
          answer:
            "Bei gleicher physischer Größe verdoppelt sich jede Abmessung, die Gesamtzahl der Pixel vervierfacht sich also. Ein Bild von 4 × 6 Zoll hat bei 150 PPI 600 × 900 px und bei 300 PPI 1.200 × 1.800 px: 540.000 Pixel gegenüber 2.160.000 Pixeln.",
        },
      ],
    },
    sitemap: {
      label: "Sitemap",
      h1: "Sitemap",
      description: "Alle Seiten von Inches to Pixel: Rechner, Ratgeber, Referenztabellen und Informationen zur Website.",
      intro: "Alle Seiten von Inches to Pixel an einem Ort. Wählen Sie eine Seite oder wechseln Sie unten die Sprache.",
      tools: "Rechner und Ratgeber",
      info: "Über diese Website",
      languages: "Andere Sprachen",
    },
    info: {
      about: {
        h1: "Über uns",
        description:
          "Inches to Pixel ist ein kostenloses Tool, um Zoll bei jeder PPI in Pixel umzurechnen – mit Rechnern, Referenztabellen und klaren Erklärungen für Druck und Bildschirm.",
        intro:
          "Inches to Pixel (InchestoPixel.com) ist ein kostenloses Online-Tool, das physische Maße in Pixelmaße umrechnet. Es hilft Designern, Fotografen, Entwicklern und allen, die Bilder für Druck oder Bildschirm vorbereiten, genau zu wissen, wie viele Pixel sie brauchen.",
        sections: [
          {
            heading: "Was wir bieten",
            blocks: [
              {
                type: "list",
                items: [
                  "Einen Zoll-in-Pixel-Rechner für einzelne Längen und vollständige Formate Breite × Höhe.",
                  "Rechner für Software, Druck und Fotos sowie gängige Papierformate.",
                  "Referenztabellen und eine vollständige Umrechnungstabelle von 1/8 bis 96 Zoll.",
                  "Klare Erklärungen zu PPI, DPI und CSS-Pixeln mit Rechenbeispielen.",
                ],
              },
            ],
          },
          {
            heading: "So rechnen wir",
            blocks: [
              {
                type: "p",
                text: "Jedes Ergebnis beruht auf einer Formel: Pixel = Zoll × PPI. Unsere Tabellen werden mit derselben Formel berechnet, daher stimmen die Zahlen auf allen Seiten überein. Beispiele zeigen exakte Ergebnisse und weisen klar darauf hin, wenn ein Wert gerundet wurde.",
              },
            ],
          },
          {
            heading: "Unser Ansatz",
            blocks: [
              {
                type: "p",
                text: "Pixelmaße hängen von der gewählten Auflösung ab, daher stellen wir nie einen einzelnen Wert als allgemeingültig dar. Wir erklären den Unterschied zwischen Bildauflösung (PPI) und Druckerauflösung (DPI) und empfehlen, sich an die genauen Vorgaben Ihrer Druckerei oder Ihres Upload-Ziels zu halten.",
              },
            ],
          },
          {
            heading: "Kostenlos und in vielen Sprachen",
            blocks: [
              {
                type: "p",
                text: "Die Website ist kostenlos, braucht kein Konto und funktioniert auf Smartphones, Tablets und Computern. Sie ist auf Englisch, Spanisch, Russisch, Französisch, Deutsch, Italienisch, Portugiesisch, Indonesisch, Arabisch und Schwedisch verfügbar, mit hellem und dunklem Modus.",
              },
            ],
          },
          {
            heading: "Ihre Privatsphäre",
            blocks: [
              {
                type: "p",
                text: "Der Rechner läuft in Ihrem Browser, und die eingegebenen Werte werden weder an uns gesendet noch gespeichert. Einzelheiten finden Sie in unserer Datenschutzerklärung.",
              },
            ],
          },
        ],
      } as InfoText,
      contact: {
        h1: "Kontakt",
        description:
          "Kontaktieren Sie Inches to Pixel mit Fragen, Korrekturen oder Ideen. Senden Sie eine Nachricht über das Formular oder schreiben Sie an contact@inchestopixel.com.",
        intro:
          "Sie haben eine Frage zur Umrechnung von Zoll in Pixel, einen Fehler entdeckt oder eine Idee für die Website? Senden Sie uns eine Nachricht über das Formular unten – wir antworten per E-Mail.",
        sections: [],
      } as InfoText,
      privacy: {
        h1: "Datenschutzerklärung",
        description:
          "Wie Inches to Pixel mit Informationen umgeht: Der Rechner läuft in Ihrem Browser, es gibt keine Konten und personenbezogene Daten erhalten wir nur, wenn Sie das Kontaktformular nutzen.",
        intro:
          "Diese Datenschutzerklärung erläutert, welche Informationen Inches to Pixel (InchestoPixel.com) verarbeitet, wenn Sie die Website nutzen. Kurz gesagt: Der Rechner läuft in Ihrem Browser, es gibt keine Konten und die einzigen personenbezogenen Daten, die wir erhalten, sind die, die Sie uns über das Kontaktformular senden.",
        sections: [
          {
            heading: "Von Ihnen eingegebene Informationen",
            blocks: [
              {
                type: "p",
                text: "Die Werte, die Sie in die Rechner eingeben, etwa Zoll, Pixel und DPI, werden in Ihrem Browser berechnet. Sie werden nicht an uns gesendet und nicht auf unseren Servern gespeichert.",
              },
            ],
          },
          {
            heading: "Nachrichten, die Sie uns senden",
            blocks: [
              {
                type: "p",
                text: "Wenn Sie das Kontaktformular nutzen, erhalten wir Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht. Wir verwenden sie nur, um Ihre Nachricht zu lesen und zu beantworten, und bewahren sie nur so lange auf, wie es für diesen Austausch nötig ist.",
              },
              {
                type: "p",
                text: "Die Nachrichten werden von unserem E-Mail-Dienstleister Resend an unser Postfach zugestellt, der sie in unserem Auftrag nur zu diesem Zweck verarbeitet. Wenn Sie uns direkt eine E-Mail schreiben, wird Ihre Nachricht auf dieselbe Weise von unserem E-Mail-Anbieter verarbeitet.",
              },
            ],
          },
          {
            heading: "Auf Ihrem Gerät gespeicherte Informationen",
            blocks: [
              {
                type: "p",
                text: "Wenn Sie zwischen hellem und dunklem Modus wechseln, speichert die Website diese Wahl im lokalen Speicher Ihres Browsers, damit beim nächsten Besuch dasselbe Design verwendet wird. Diese Einstellung bleibt auf Ihrem Gerät, wird nicht an uns gesendet und dient nicht dazu, Sie zu identifizieren. Sie können sie jederzeit löschen, indem Sie die Websitedaten in Ihrem Browser entfernen.",
              },
              { type: "p", text: "Die Website verwendet keine Cookies für Werbung oder Tracking." },
            ],
          },
          {
            heading: "Automatisch erfasste Informationen",
            blocks: [
              {
                type: "p",
                text: "Wie bei den meisten Websites können die Server, die unsere Seiten ausliefern, technische Standardinformationen in Server-Logs aufzeichnen, etwa Ihre IP-Adresse, den Browsertyp, die aufgerufene Seite und den Zeitpunkt des Aufrufs. Diese Informationen dienen dazu, die Website bereitzustellen, sie zu schützen und Fehler zu beheben. Wir nutzen sie nicht, um Profile von Besuchern zu erstellen.",
              },
            ],
          },
          {
            heading: "Analyse, Werbung und Dritte",
            blocks: [
              {
                type: "p",
                text: "Die Website verwendet derzeit keine Analyse-Tools, Werbenetzwerke oder Social-Media-Tracking. Schriften werden von unserer eigenen Website geladen, sodass beim Aufruf einer Seite keine Informationen an einen Schriftanbieter gehen. Wir verkaufen oder teilen keine personenbezogenen Daten. Sollte sich das ändern, aktualisieren wir diese Erklärung, bevor die Änderung wirksam wird.",
              },
            ],
          },
          {
            heading: "Datenschutz für Kinder",
            blocks: [
              {
                type: "p",
                text: "Die Website ist ein allgemeines Werkzeug. Sie erhebt nicht wissentlich personenbezogene Daten von Kindern.",
              },
            ],
          },
          {
            heading: "Ihre Möglichkeiten",
            blocks: [
              {
                type: "p",
                text: "Wenn Sie uns geschrieben haben und möchten, dass wir Ihre Nachricht löschen, schreiben Sie an contact@inchestopixel.com – wir entfernen sie dann. Abgesehen von Kontaktnachrichten erheben wir über die Website keine personenbezogenen Daten, daher gibt es in der Regel nichts einzusehen, zu berichtigen oder zu löschen. Die im Browser gespeicherte Design-Einstellung können Sie jederzeit löschen.",
              },
            ],
          },
          {
            heading: "Änderungen dieser Erklärung",
            blocks: [
              {
                type: "p",
                text: "Wir können diese Datenschutzerklärung aktualisieren, wenn sich die Website ändert. Das Datum oben auf dieser Seite zeigt, wann sie zuletzt aktualisiert wurde.",
              },
            ],
          },
        ],
      } as InfoText,
    },
    hubs: {
      software: {
        nav: "Software",
        h1: "Zoll in Pixel in Software",
        seoTitle: "Zoll in Pixel in Software: PPI-Umrechnungsleitfaden",
        description:
          "Rechnen Sie Zoll mit dem PPI Ihres Projekts in Pixel um. Mit Rechenbeispielen und Erklärungen, wie Bildmaße, Resampling und Exporteinstellungen das Ergebnis beeinflussen.",
        answer:
          "Zoll rechnen Sie in Pixel um, indem Sie das Maß in Zoll mit den geforderten Pixeln pro Zoll (PPI) multiplizieren. Ein Zoll entspricht 300 px bei 300 PPI oder 96 px bei 96 PPI. Verwenden Sie in Software die Auflösung, die Ihre Ausgabe verlangt – nicht einen vermeintlich allgemeingültigen Standardwert.",
        sections: [
          {
            heading: "So rechnen Sie Ihre Maße um",
            blocks: [
              {
                type: "steps",
                items: [
                  "Bestimmen Sie die benötigte Breite oder Höhe in Zoll.",
                  "Wählen Sie den PPI-Wert für diese Ausgabe. Für den Druck prüfen Sie die Bildauflösungsvorgabe der Druckerei.",
                  "Berechnen Sie die Pixelanzahl aus Zollmaß und PPI.",
                  "Wiederholen Sie das für die andere Abmessung mit demselben PPI.",
                ],
              },
              {
                type: "note",
                text: "Behalten Sie bei einem vorhandenen Bild die Proportionen bei. Haben die geforderte Breite und Höhe ein anderes Seitenverhältnis, beschneiden Sie das Bild oder fügen Rand hinzu, statt es zu verzerren.",
              },
            ],
          },
          {
            heading: "Formel und Beispiele",
            blocks: [
              { type: "math", lines: ["Pixel = Zoll × PPI"], large: true },
              {
                type: "list",
                items: [
                  "Pixel (px): die Anzahl der Bildpixel entlang einer Abmessung.",
                  "Zoll (in): die vorgesehene physische Länge dieser Abmessung.",
                  "PPI: die Anzahl der Bildpixel pro Zoll bei dieser Größe.",
                ],
              },
              { type: "p", text: "Die Berechnung gilt getrennt für Breite und Höhe." },
              {
                type: "sub",
                heading: "Ein Bild mit 4 × 6 Zoll bei 300 PPI",
                blocks: [
                  { type: "math", lines: ["Breite: 4 × 300 = 1.200 px", "Höhe: 6 × 300 = 1.800 px"] },
                  {
                    type: "p",
                    text: "Die Ziel-Bildmaße sind 1.200 × 1.800 px, ohne zusätzlichen Beschnitt oder Rand.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Ein Bild mit 8 × 10 Zoll bei 150 PPI",
                blocks: [
                  { type: "math", lines: ["Breite: 8 × 150 = 1.200 px", "Höhe: 10 × 150 = 1.500 px"] },
                  {
                    type: "p",
                    text: "Das Ergebnis ist 1.200 × 1.500 px. Dieses Beispiel nutzt 150 PPI als vorgegebene Anforderung, nicht als Empfehlung für jeden Druckauftrag.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Ein Maß mit Nachkommastellen",
                blocks: [
                  { type: "p", text: "Für eine Breite von 2,125 Zoll bei 300 PPI:" },
                  { type: "math", lines: ["2,125 × 300 = 637,5 px"] },
                  {
                    type: "p",
                    text: "Das mathematische Ergebnis ist exakt, aber ein Rasterbild braucht eine ganzzahlige Breite. Auf den nächsten Pixel gerundet verwenden Sie 638 px. Bei 300 PPI entspricht das etwa 2,127 Zoll.",
                  },
                ],
              },
              {
                type: "note",
                text: "Runden Sie am Ende der Berechnung. Schreibt eine Produktionsvorgabe eine Mindestpixelzahl vor, runden Sie bei Bedarf auf.",
              },
            ],
          },
          {
            heading: "Schnelle Umrechnungstabelle",
            blocks: [
              {
                type: "p",
                text: "Diese Werte sind für den angegebenen PPI exakt. Die Spalten sind Rechenbeispiele, keine Standardeinstellungen von Programmen.",
              },
              {
                type: "table",
                caption: "Zoll in Pixel bei 96, 150 und 300 PPI",
                table: softwareTable("de", {
                  corner: "Länge (Zoll)",
                  cols: ["Bei 96 PPI (px)", "Bei 150 PPI (px)", "Bei 300 PPI (px)"],
                }),
              },
            ],
          },
          {
            heading: "Das Ergebnis in Ihrer Software anwenden",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: Größe ändern und Neuberechnen unterscheiden",
                blocks: [
                  {
                    type: "p",
                    text: "Vergleichen Sie vor jeder Änderung die Ziel-Pixelmaße mit den aktuellen Bildmaßen.",
                  },
                  {
                    type: "p",
                    text: "Ist „Neu berechnen“ deaktiviert, bleibt die Pixelzahl bei einer PPI-Änderung gleich und die vorgesehene Druckgröße ändert sich. Ist es aktiviert, kann eine Größen- oder Auflösungsänderung Pixel hinzufügen oder entfernen. Halten Sie Breite und Höhe beim Skalieren proportional. Adobe erklärt diese Zusammenhänge in seinem Leitfaden zu Bildgröße und Neuberechnung.",
                  },
                  {
                    type: "p",
                    text: "Ein höherer PPI-Wert allein erzeugt keine zusätzlichen Details. Vergrößern per Resampling fügt berechnete Pixel hinzu, stellt aber keine im Original fehlenden Details wieder her.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Illustrator: die Raster-Exportauflösung prüfen",
                blocks: [
                  {
                    type: "p",
                    text: "Vektorgrafiken haben keine feste Pixelzahl. Beim Export in ein Rasterformat wie PNG oder JPEG bestimmen die physische Größe der Grafik und die Exportauflösung die Ausgabemaße.",
                  },
                  {
                    type: "p",
                    text: "Ein 4 Zoll breiter Exportbereich bei 300 PPI braucht zum Beispiel 1.200 px Breite. Prüfen Sie die Maße der exportierten Datei, besonders wenn der Export zusätzliche Begrenzungen oder Ränder enthält. Die verfügbaren Einstellungen in Illustrator hängen vom Exportformat ab.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Figma: den Exportmaßstab berücksichtigen",
                blocks: [
                  {
                    type: "p",
                    text: "Berechnen Sie für ein Raster-Asset zuerst die benötigten Ausgabepixel und berücksichtigen Sie dann den Exportmaßstab. Ein 600 Pixel breiter Frame, mit 2× exportiert, ergibt ein 1.200 Pixel breites Bild. Wenden Sie keinen weiteren Multiplikator an, wenn Ihr Frame bereits die Zielmaße hat. Siehe die Exportformate und -einstellungen von Figma.",
                  },
                  {
                    type: "p",
                    text: "Für ein 4 Zoll breites Bild, das mit 300 PPI gedruckt werden soll, beträgt das Ziel 1.200 px Breite – unabhängig davon, mit welcher Kombination aus Frame und Maßstab Sie es erzeugen.",
                  },
                ],
              },
            ],
          },
          {
            heading: "Häufige Umrechnungsfehler vermeiden",
            blocks: [
              {
                type: "sub",
                heading: "PPI und DPI beschreiben Unterschiedliches",
                blocks: [
                  {
                    type: "p",
                    text: "PPI misst Bildpixel pro Zoll; DPI misst in der Regel Druckerpunkte pro Zoll. Verwendet eine Druckvorgabe „DPI“ für ein Bild, klären Sie, ob damit der geforderte Bild-PPI gemeint ist. Verwenden Sie nicht automatisch die Hardware-Punktauflösung des Druckers als Eingabe für den Rechner.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "CSS-Pixel sind logische Einheiten",
                blocks: [
                  {
                    type: "p",
                    text: "CSS definiert 1 Zoll als 96 CSS-Pixel. Das heißt weder, dass jedes Bild 96 PPI haben sollte, noch dass ein Element mit einem CSS-Zoll auf jedem Bildschirm einen physischen Zoll misst. Displays mit hoher Dichte können mehrere Gerätepixel pro CSS-Pixel verwenden. Siehe die W3C-Erklärung zu CSS-Einheiten.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Die fertige Ausgabe prüfen, nicht nur die Dokumentgröße",
                blocks: [
                  {
                    type: "p",
                    text: "Wenn Sie ein Bild für Canva, Procreate, Paint, InDesign, Word, PowerPoint oder Google Präsentationen vorbereiten, unterscheiden Sie zwischen den Pixelmaßen des Bildes und seiner platzierten Größe. Prüfen Sie die endgültigen Bildmaße und die vorgesehene Druckgröße, statt anzunehmen, dass der Programmname die Umrechnung bestimmt.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "Welchen PPI-Wert soll ich verwenden?",
            answer:
              "Verwenden Sie die Auflösung, die Ihr Ausgabeprozess verlangt. Für den Druck fragen Sie die Druckerei. Für ein in Pixeln angegebenes Bildschirm-Asset verwenden Sie diese Pixelmaße direkt; eine Umrechnung aus Zoll ist dann oft unnötig.",
          },
          {
            question: "Warum erscheint dasselbe Bild in verschiedenen Programmen unterschiedlich groß?",
            answer:
              "Ein Programm kann das Bild an die Seite anpassen, mit einer bestimmten Zoomstufe anzeigen oder die Auflösungs-Metadaten für die platzierte Größe nutzen. Die sichtbare Größe allein verrät nicht, ob sich die Pixelmaße geändert haben.",
          },
          {
            question: "Kann ich Zoll in Pixel in Excel oder Google Tabellen berechnen?",
            answer:
              "Ja. Steht in Zelle A2 der Zollwert und in B2 der PPI-Wert, verwenden Sie:\n=A2*B2\nUm einen positiven Wert auf den nächsten ganzen Pixel zu runden, verwenden Sie (im deutschen Excel):\n=RUNDEN(A2*B2;0)\nDas berechnet ein Pixelmaß; es ändert weder die Bildgröße noch die Spaltenbreite der Tabelle.",
          },
        ],
      } as HubText,
      // Content: Content/Inches to Pixels for Images.docx
      print: {
        nav: "Druck & Foto",
        h1: "Zoll-in-Pixel-Rechner für Druck und Fotos",
        description:
          "Rechnen Sie Zoll für Drucke und Fotos mit der benötigten PPI in Pixel um. Mit Formel, Rechenbeispielen und den Formaten 4×6, 5×7, 8×10 und 8,5×11 in Pixeln.",
        answer:
          "Rechnen Sie Zoll für Bilder und Fotos mit der benötigten Auflösung in Pixeln pro Zoll (PPI) in Pixel um. Pixel = Zoll × PPI, also entspricht 1 Zoll 300 Pixeln bei 300 PPI oder 150 Pixeln bei 150 PPI. Ohne festgelegte Auflösung hat ein Zoll keinen festen Pixelwert.",
        sections: [
          {
            heading: "So rechnen Sie Zoll in Pixel um",
            blocks: [
              {
                type: "steps",
                items: [
                  "Legen Sie die geplante Druckbreite und -höhe in Zoll fest.",
                  "Wählen Sie die Bildauflösung, die Ihre Druckerei oder Ihr Projekt verlangt.",
                  "Berechnen Sie jede Abmessung mit demselben PPI-Wert.",
                  "Verwenden Sie die ermittelte Breite und Höhe in Pixeln, wenn Sie Ihr Bild vorbereiten.",
                ],
              },
              {
                type: "note",
                text: "Achten Sie auf die richtige Reihenfolge von Breite und Höhe: Ein Querformatfoto ist breiter als hoch, ein Hochformatfoto höher als breit.",
              },
            ],
          },
          {
            heading: "Formel und Rechenbeispiele",
            blocks: [
              { type: "math", lines: ["Pixel = Zoll × PPI"], large: true },
              { type: "p", text: "Für ein vollständiges Bild:" },
              {
                type: "math",
                lines: ["Breite in Pixeln = Breite in Zoll × PPI", "Höhe in Pixeln = Höhe in Zoll × PPI"],
              },
              {
                type: "p",
                text: "„Zoll“ beschreibt das geplante physische Maß. „PPI“ bedeutet Pixel pro Zoll. Das Ergebnis ist die Pixelanzahl entlang jeder Kante, bei gleicher Pixeldichte horizontal und vertikal.",
              },
              {
                type: "sub",
                heading: "Ein Foto mit 6 × 4 Zoll bei 300 PPI",
                blocks: [
                  { type: "math", lines: ["Breite: 6 × 300 = 1.800 Pixel", "Höhe: 4 × 300 = 1.200 Pixel"] },
                  { type: "p", text: "Die benötigten Bildmaße sind 1.800 × 1.200 Pixel." },
                ],
              },
              {
                type: "sub",
                heading: "Ein Bild mit 8 × 10 Zoll bei 150 PPI",
                blocks: [
                  { type: "math", lines: ["Breite: 8 × 150 = 1.200 Pixel", "Höhe: 10 × 150 = 1.500 Pixel"] },
                  {
                    type: "p",
                    text: "Das Ergebnis ist 1.200 × 1.500 Pixel. Bei 300 PPI braucht dieselbe Druckgröße 2.400 × 3.000 Pixel – doppelt so viele Pixel an jeder Kante.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Ein Maß mit Bruchteilen eines Zolls",
                blocks: [
                  { type: "p", text: "Für eine Kante mit 2,125 Zoll bei 300 PPI:" },
                  { type: "math", lines: ["2,125 × 300 = 637,5 Pixel"] },
                  {
                    type: "p",
                    text: "Ein Bild besteht aus ganzen Pixeln, daher ergibt das Runden auf den nächsten ganzen Pixel 638 Pixel. Bei 300 PPI entspricht das etwa 2,1267 Zoll.",
                  },
                ],
              },
              {
                type: "note",
                text: "Runden Sie erst nach dem Multiplizieren. Schreibt eine Druckvorgabe eine Mindestpixelzahl vor, runden Sie bei Bedarf auf. Halten Sie sich an exakte Pixelmaße, die Ihre Druckerei vorgibt.",
              },
            ],
          },
          {
            heading: "Gängige Druckformate in Pixeln",
            blocks: [
              {
                type: "p",
                text: "Alle Werte sind für die angegebenen Maße und PPI exakt. Die Maße sind Breite × Höhe, ohne Rand oder Beschnitt.",
              },
              {
                type: "table",
                caption: "Gängige Druckformate in Pixeln bei 150, 300 und 600 PPI",
                table: printTable("de", {
                  corner: "Druckformat (Zoll)",
                  cols: ["Bei 150 PPI (Pixel)", "Bei 300 PPI (Pixel)", "Bei 600 PPI (Pixel)"],
                  row: "{w} × {h}",
                }),
              },
              { type: "p", text: "Für das Querformat tauschen Sie Breite und Höhe." },
            ],
          },
          {
            heading: "Bilder für den Druck vorbereiten",
            blocks: [
              {
                type: "sub",
                heading: "Bild-PPI verwenden, nicht die DPI des Druckers",
                blocks: [
                  {
                    type: "p",
                    text: "PPI beschreibt, wie viele Bildpixel auf jeden gedruckten Zoll kommen. DPI beschreibt die Ausgabepunkte pro Zoll des Druckers. Ein Drucker kann mehrere Punkte für einen Bildpixel verwenden, daher ist seine Hardware-DPI nicht der Wert, den Sie bei der Berechnung der Bildmaße automatisch eintragen sollten.",
                  },
                  {
                    type: "p",
                    text: "Verwenden Sie die für Ihren Auftrag geforderte Bildauflösung. Werte wie 72, 96, 150, 300 oder 600 PPI führen zu unterschiedlichen Ergebnissen; keiner ist ein allgemeingültiger Umrechnungsfaktor.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Die Proportionen des Fotos erhalten",
                blocks: [
                  {
                    type: "p",
                    text: "Behalten Sie beim Skalieren eines Fotos das ursprüngliche Verhältnis von Breite zu Höhe bei. Werden Breite und Höhe unabhängig geändert, können Gesichter und andere Motive verzerrt werden.",
                  },
                  {
                    type: "p",
                    text: "Weichen die Proportionen des Fotos von der Druckgröße ab, beschneiden Sie es passend oder behalten Sie das ganze Foto mit Rand. Ein Foto mit 6 × 4 hat zum Beispiel ein Verhältnis von 3:2, ein Querformatdruck mit 10 × 8 eines von 5:4. Um diesen Druck bei gleichen Bildproportionen zu füllen, muss beschnitten werden.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Das Originalbild vor dem Vergrößern prüfen",
                blocks: [
                  {
                    type: "p",
                    text: "Die berechneten Maße beschreiben ein Ziel. Sie sagen nichts darüber, ob ein vorhandenes Foto genug Details enthält.",
                  },
                  {
                    type: "p",
                    text: "Werden PPI-Metadaten ohne Neuberechnung geändert, bleiben die tatsächlichen Pixelmaße gleich. Resampling fügt Pixel hinzu oder entfernt sie, doch mehr Pixel stellen fehlende Details nicht automatisch wieder her.",
                  },
                  { type: "p", text: "Die Druckschärfe hängt auch von Fokus, Komprimierung und der Qualität des Ausgangsbildes ab." },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "Wie groß kann ich ein vorhandenes Foto drucken?",
            answer:
              "Teilen Sie jede Pixelabmessung durch den vorgesehenen PPI-Wert:\nDruckmaß in Zoll = Pixel ÷ PPI\nEin Bild mit 3.000 × 2.400 Pixeln entspricht 10 × 8 Zoll bei 300 PPI oder 20 × 16 Zoll bei 150 PPI, vor Beschnitt oder Skalierung beim Druck. Ein niedrigerer PPI-Wert verteilt dieselben Pixel auf eine größere Fläche.",
          },
          {
            question: "Wird mein Bild so groß gedruckt, wie es auf dem Bildschirm erscheint?",
            answer:
              "Nicht unbedingt. Die Größe auf dem Bildschirm hängt vom Display und der Ansichtsskalierung ab. Die Druckgröße hängt von den Pixelmaßen, der gewählten Druckauflösung und einer eventuellen Skalierung beim Drucken ab. Prüfen Sie die geplanten physischen Maße in den Druckeinstellungen.",
          },
          {
            question: "Verraten Pixelmaße die Dateigröße?",
            answer:
              "Nein. Pixelmaße beschreiben Breite und Höhe eines Bildes, die Dateigröße dagegen den Speicherplatz in Bytes, KB oder MB. Die Dateigröße hängt außerdem von Format, Komprimierung, Bildinhalt und Farbtiefe ab.\nJPEG-, PNG-, TIFF- und WebP-Bilder haben alle Pixelmaße. Diese Maße allein legen keine feste physische Druckgröße fest.",
          },
        ],
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Formate",
        h1: "Gängige Formate in Pixeln",
        seoTitle: "Gängige Formate in Pixeln bei 72, 96, 150 und 300 PPI",
        description:
          "A4, US Letter, Tabloid und Half Letter in Pixeln bei 72, 96, 150 und 300 PPI – mit Umrechnungsformeln und Tipps zur Druckvorbereitung.",
        answer:
          "Bei 300 PPI hat US Letter 2550 x 3300 Pixel und A4 2480 x 3508 Pixel. In der Tabelle unten finden Sie die Pixelmaße gängiger Papierformate, oder berechnen Sie ein eigenes Format aus Breite, Höhe und Auflösung.",
        sections: [
          {
            heading: "Gängige Papierformate in Pixeln",
            blocks: [
              {
                type: "p",
                text: "Alle Maße sind Breite x Höhe im Hochformat. PPI bedeutet Pixel pro Zoll; Umrechnungsprogramme nennen diese Einstellung oft DPI.",
              },
              {
                type: "table",
                caption: "Gängige Papierformate in Pixeln bei 72, 96, 150 und 300 PPI",
                table: paperTable("de", {
                  corner: "Papierformat",
                  inches: "Zoll",
                  names: ["US Letter", "A4", "Tabloid", "Half Letter", "Eigenes Format"],
                }),
              },
              {
                type: "p",
                text: "*A4 misst genau 210 x 297 mm. Die Zollmaße sind gerundet. Die Pixelwerte oben beruhen auf den Millimetermaßen und sind auf den nächsten ganzen Pixel gerundet.",
              },
            ],
          },
          {
            heading: "So rechnen Sie Zoll in Pixel um",
            blocks: [
              { type: "p", text: "Multiplizieren Sie jedes Zollmaß mit der benötigten Bildauflösung:" },
              {
                type: "math",
                lines: ["Breite in Pixeln = Breite in Zoll x PPI", "Höhe in Pixeln = Höhe in Zoll x PPI"],
              },
              {
                type: "p",
                text: "Für eine Seite mit 8,5 x 11 Zoll bei 300 PPI: 8,5 x 300 = 2550 Pixel Breite und 11 x 300 = 3300 Pixel Höhe. Für Maße in Millimetern gilt: Pixel = Millimeter ÷ 25,4 x PPI.",
              },
            ],
          },
          {
            heading: "Welche Auflösung sollten Sie verwenden?",
            blocks: [
              {
                type: "p",
                text: "Für viele hochwertige Drucke sind 300 PPI ein guter Ausgangspunkt. Halten Sie sich an die Vorgaben Ihrer Druckerei; große Drucke, die aus der Entfernung betrachtet werden, brauchen oft weniger Auflösung.",
              },
              {
                type: "p",
                text: "Für Websites und digitale Grafiken wählen Sie Pixelmaße, die zum vorgesehenen Bildschirm oder zur Plattform passen. CSS definiert 1 Zoll als 96 CSS-Pixel, doch das heißt nicht, dass jeder Bildschirm 96 physische Pixel pro Zoll hat. Weder 72 noch 96 PPI sind eine allgemeingültige Vorgabe für Webbilder.",
              },
            ],
          },
          {
            heading: "Das richtige Papierformat wählen",
            blocks: [
              {
                type: "sub",
                heading: "US Letter und 8 x 11 Zoll",
                blocks: [
                  {
                    type: "p",
                    text: "US Letter misst 8,5 x 11 Zoll. Eine echte Seite mit 8 x 11 Zoll ist schmaler und braucht bei 300 PPI 2400 x 3300 Pixel. Prüfen Sie das vorgesehene Papierformat, bevor Sie Ihre Datei anlegen.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "A4-Papier",
                blocks: [
                  {
                    type: "p",
                    text: "A4 misst 210 x 297 mm und ist schmaler und höher als US Letter. Rechnen Sie von Millimetern aus, um Rundungsfehler zu vermeiden: 210 ÷ 25,4 x 300 ergibt gerundet 2480 Pixel. Multipliziert man dagegen die gerundete Breite von 8,27 Zoll mit 300, erhält man 2481 Pixel.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloid und Half Letter",
                blocks: [
                  {
                    type: "p",
                    text: "Tabloid misst 11 x 17 Zoll und hat die doppelte Fläche von US Letter. Half Letter misst 5,5 x 8,5 Zoll und hat die halbe Fläche. Wählen Sie die Auflösung für Ihr Layout anhand der Tabelle.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "Sind DPI und PPI dasselbe?",
            answer:
              "Nein. PPI beschreibt Bildpixel pro Zoll, DPI dagegen die Punkte, die ein Drucker pro Zoll erzeugen kann. Verwenden Sie für die Umrechnung von Zoll in Pixel den vorgesehenen Bild-PPI, auch wenn ein Programm das Feld DPI nennt.",
          },
          {
            question: "Wie berechne ich die Maße im Querformat?",
            answer:
              "Tauschen Sie Breite und Höhe. Bei 300 PPI hat US Letter im Querformat 3300 x 2550 Pixel, Tabloid im Querformat 5100 x 3300 Pixel.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("de", {
        nav: "Tabelle",
        h1: "Umrechnungstabelle Zoll in Pixel",
        seoTitle: "Umrechnungstabelle Zoll in Pixel (72, 96, 150, 300 DPI)",
        description:
          "Tabelle Zoll in Pixel von 1/8 Zoll bis 96 Zoll bei 72, 96, 150 und 300 DPI, mit gängigen Umrechnungen und der Formel Pixel = Zoll × DPI.",
        answer: "Formel: Pixel = Zoll × DPI",
        chart: {
          heading: "Zoll in Pixel bei 72, 96, 150 und 300 DPI",
          caption: "Umrechnungstabelle Zoll in Pixel bei 72, 96, 150 und 300 DPI",
          corner: "Zoll",
          col: "{dpi} DPI (px)",
          eighth: "1/8 ({v})",
        },
        common: {
          heading: "Gängige Umrechnungen von Zoll in Pixel",
          items: ["1/8 Zoll", "1 Zoll", "2 Zoll", "2,5 Zoll", "3 Zoll", "4 Zoll", "6 Zoll", "8,5 Zoll", "11 Zoll"],
          body: "{label}: {px72} px bei 72 DPI, {px96} px bei 96 DPI, {px150} px bei 150 DPI und {px300} px bei 300 DPI.",
        },
        faq: [
          {
            question: "Wie viele Pixel hat ein Zoll?",
            answer:
              "Das hängt von der DPI ab. Ein Zoll entspricht 72 px bei 72 DPI, 96 px bei 96 DPI, 150 px bei 150 DPI und 300 px bei 300 DPI.",
          },
          {
            question: "Wie rechne ich Zoll in Pixel um?",
            answer:
              "Multiplizieren Sie die Zahl der Zoll mit der DPI. Beispiel: {#8.5} Zoll bei 300 DPI ergeben {#8.5} × 300 = {#2550} px.",
          },
          {
            question: "Wie rechne ich Pixel in Zoll um?",
            answer:
              "Teilen Sie die Pixelzahl durch die DPI. Beispiel: {#1200} px bei 300 DPI ergeben {#1200} ÷ 300 = 4 Zoll.",
          },
          {
            question: "Welche DPI sollte ich für Bildschirme und das Web verwenden?",
            answer:
              "Verwenden Sie 96 DPI für Web- und CSS-Arbeiten, da CSS 96 px pro Zoll festlegt. Manche Design- und ältere Programme verwenden 72 DPI als Standard.",
          },
          {
            question: "Welche DPI sollte ich für den Druck verwenden?",
            answer:
              "300 DPI ist der Standard für scharfe, hochwertige Drucke. Für große Poster und Banner, die aus der Entfernung betrachtet werden, reichen oft 150 DPI.",
          },
          {
            question: "Wie groß ist eine US-Letter-Seite bei 300 DPI in Pixeln?",
            answer:
              "US Letter misst {#8.5} × 11 Zoll, das sind {#2550} × {#3300} px bei 300 DPI.",
          },
          {
            question: "Warum haben manche Ergebnisse Nachkommastellen?",
            answer:
              "Manche Umrechnungen ergeben keine ganzen Zahlen, etwa 1/8 Zoll bei 150 DPI mit {#18.75} px. Pixel sind ganze Einheiten, daher wird das Ergebnis meist auf den nächsten Pixel gerundet (19 px).",
          },
          {
            question: "Ändert eine andere DPI die Pixelzahl eines Bildes?",
            answer:
              "Nein. Die DPI legt nur fest, wie viele Pixel pro Zoll gedruckt werden, und ändert damit die Druckgröße. Die Pixelmaße des Bildes bleiben gleich, solange Sie es nicht neu berechnen (Resampling).",
          },
        ],
      }),
    },
  },
};
