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
      quality: { archival: "Hohe Druckqualität", proof: "Proofdruckqualität", screen: "Bildschirmauflösung" },
      qualityInline: { archival: "Hohe Druckqualität", proof: "Proofdruckqualität", screen: "Bildschirmauflösung" },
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
      info: { about: "Über uns", contact: "Kontakt", privacy: "Datenschutzerklärung", terms: "Nutzungsbedingungen" },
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
      rateLimited:
        "Sie haben in kurzer Zeit mehrere Nachrichten gesendet. Bitte warten Sie einige Minuten und versuchen Sie es erneut, oder schreiben Sie uns an",
      invalidName: "Bitte geben Sie Ihren Namen ein.",
      invalidEmail: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      invalidMessage: "Bitte schreiben Sie eine Nachricht mit mindestens 10 Zeichen.",
      privacyNote: "Wir verwenden Ihren Namen und Ihre E-Mail-Adresse nur, um Ihnen zu antworten. Siehe unsere",
    },
    faq: { eyebrow: "FAQ", title: "Häufige", highlight: "Fragen" },
    hero: {
      badge: "Kostenloser Pixelrechner",
      badgeRule: "Bildschirm & Druck",
      h1Before: "Zoll-in-",
      h1Highlight: "Pixel",
      h1After: "-Umrechner",
      shelfTitle: "Zielauflösung wählen (DPI / PPI)",
      tags: { standard: "Standard", fineArt: "Druck" },
      presets: [
        { label: "Einfacher Bildschirm", desc: "Häufiger Standard in Bildprogrammen" },
        { label: "CSS-Standard", desc: "W3C-CSS & Windows 100 %" },
        { label: "Entwurfsdruck", desc: "Probedrucke & große Poster" },
        { label: "Hochwertiger Druck", desc: "Fotos, Bücher & Nahbetrachtung" },
        { label: "Smartphone mit hoher Dichte", desc: "z. B. iPhone-11-Pro-Display" },
      ],
      equations: [
        { label: "W3C-Regel", value: "1 in = 96 px", note: "CSS-Standard" },
        { label: "Druckregel", value: "1 in = 300 px", note: "bei 300 DPI" },
        { label: "Metrische Umrechnung", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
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
      pixelsAt: "Größe in Pixeln",
      copyPixels: "Pixel kopieren",
      formulaTitle: "Die Formel",
      formula: "Pixel = Zoll × DPI/PPI",
      reverse: "Umgekehrt: Zoll = Pixel ÷ DPI/PPI",
      copyCss: "CSS kopieren",
    },
    visual: {
      eyebrow: "Echtzeitansicht",
      title: "Live-Vorschau:",
      highlight: "Zoll in Pixel",
      description:
        "Sehen Sie, wie Ihre gewählten Zollmaße beim eingestellten PPI in Pixel umgerechnet werden. Ändern Sie die Auflösung, um das Ergebnis zu vergleichen.",
      modeAria: "Vorschaumodus",
      modes: { canvas: "Fläche", loupe: "Pixel-Zoom", gallery: "Gerahmter Druck" },
      zoomOut: "Verkleinern",
      zoomIn: "Vergrößern",
      resetZoom: "Zoom zurücksetzen",
      summary: "{w} mal {h} Zoll, {wpx} mal {hpx} Pixel bei {dpi} DPI",
      loupeTitle: "Ein physischer Zoll unter der Lupe",
      loupeDesc: "Wie sich die Pixeldichte von 72 DPI über die CSS-Referenz von 96 DPI bis zu einem Druck mit 300 DPI verändert.",
      loupe72: "72 DPI · Niedrige Auflösung",
      loupe72Note: "Grobe Pixelkanten mit bloßem Auge sichtbar.",
      loupe96: "96 DPI · CSS-Referenz",
      loupe96Note: "1 Zoll entspricht genau 96 CSS-Pixeln.",
      loupe300: "300 DPI · Detailreicher Druck",
      loupe300Note: "Feine Details und glatte Kanten.",
      yourSetting: "Ihre Einstellung:",
    },
    slides: {
      eyebrow: "Erklärt in fünf Folien",
      title: "Zoll in Pixel:",
      highlight: "visueller Leitfaden",
      description:
        "Fünf kurze Folien dazu, wie PPI, CSS-Pixel, Druckformate und Bildschirme mit hoher Pixeldichte die Anzahl der Pixel pro Zoll verändern.",
      carouselAria: "Folien zu Zoll in Pixel",
      slide: "Folie",
      pauseAria: "Automatische Diashow anhalten",
      playAria: "Automatische Diashow starten",
      pause: "Pause",
      play: "Start",
      prev: "Vorherige Folie",
      next: "Nächste Folie",
      slideOf: "{n} von {total}: {title}",
      axiom: "Formel:",
      calibrate: "DIESE MASSE IM RECHNER VERWENDEN",
      chooseSlide: "Folie wählen",
      slideLabel: "Folie {n}: {title}",
      specsTitle: "Wichtige Werte:",
      items: [
        {
          badge: "GRUNDLAGEN DER PIXELDICHTE",
          title: "Warum ein Zoll keine feste Pixelanzahl hat",
          subtitle: "Die Pixelanzahl hängt von der gewählten Auflösung ab",
          quote: "Ein physischer Zoll ändert sich nie, doch wie viele Pixel er enthält, hängt von der Auflösung ab.",
          keyFormula: "Pixel = Zoll × DPI/PPI",
          description:
            "Ein physischer Zoll misst immer 2,54 cm, doch ein digitales Bild hat keine feste Anzahl an Pixeln pro Zoll. Multiplizieren Sie die Größe in Zoll mit der Auflösung in Pixeln pro Zoll (PPI, oft DPI genannt), um die Pixelanzahl zu erhalten.",
          specs: [
            { label: "72 DPI", value: "72 Pixel" },
            { label: "96 DPI (CSS-Referenz)", value: "96 Pixel" },
            { label: "150 DPI", value: "150 Pixel" },
            { label: "300 DPI (detailreicher Druck)", value: "300 Pixel" },
            { label: "600 DPI", value: "600 Pixel" },
          ],
        },
        {
          badge: "W3C-CSS-STANDARD",
          title: "Der 96-CSS-Pixel-Standard",
          subtitle: "Wie CSS den Zoll definiert",
          quote: "In CSS ist 1in als genau 96px definiert, daher werden CSS-Zoll und CSS-Pixel immer im selben Verhältnis umgerechnet.",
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
          badge: "DRUCKAUFLÖSUNG",
          title: "300 DPI für detailreiche Drucke",
          subtitle: "Ein üblicher Richtwert für nahes Betrachten, keine feste Regel",
          quote: "300 PPI ist ein weit verbreiteter Richtwert für Drucke, die aus der Nähe betrachtet werden; große Drucke, die man aus größerer Entfernung sieht, brauchen oft weniger.",
          keyFormula: "Benötigte Pixel = Druckgröße in Zoll × DPI/PPI",
          description:
            "Viele Druckdienste empfehlen etwa 300 PPI für Fotos und Dokumente, die man in der Hand hält. Poster und andere große Drucke betrachtet man meist aus größerer Entfernung, daher wirken 150–240 PPI oft scharf. Die DPI eines Druckers (Tintenpunkte pro Zoll) sind eine andere Einstellung als die PPI des Bildes.",
          specs: [
            { label: "16 × 20\" bei 300 DPI", value: "4.800 × 6.000 px" },
            { label: "16 × 20\" bei 240 DPI", value: "3.840 × 4.800 px" },
            { label: "16 × 20\" bei 150 DPI", value: "2.400 × 3.000 px" },
            { label: "Bildgröße bei 300 DPI", value: "28,8 Megapixel" },
            { label: "Drucker-DPI", value: "Tintenpunkte, keine Pixel" },
          ],
        },
        {
          badge: "BILDSCHIRME MIT HOHER DICHTE",
          title: "Das Device Pixel Ratio (DPR)",
          subtitle: "CSS-Pixel und physische Bildschirmpixel",
          quote: "Ein CSS-Zoll sind immer 96 CSS-Pixel; wie viele physische Pixel ihn darstellen, hängt vom Bildschirm ab.",
          keyFormula: "Gerätepixel = CSS-Pixel × DPR",
          description:
            "Bildschirme mit hoher Pixeldichte stellen jedes CSS-Pixel mit mehreren physischen Pixeln dar. Das iPhone 16 Pro hat ein Gerätepixelverhältnis von 3 und etwa 460 PPI, daher nutzt eine 96 CSS-px lange Linie 288 Gerätepixel und misst rund 0,63 physische Zoll.",
          specs: [
            { label: "1 CSS-Zoll", value: "96 CSS-px" },
            { label: "iPhone 16 Pro DPR", value: "3" },
            { label: "Genutzte Gerätepixel", value: "288 px" },
            { label: "Pixeldichte", value: "460 PPI" },
            { label: "Physische Länge", value: "≈ 0,63 in" },
          ],
        },
        {
          badge: "GÄNGIGE RAHMENGRÖSSEN",
          title: "Rahmengrößen bei 300 DPI",
          subtitle: "Pixelmaße für beliebte Druck- und Rahmengrößen",
          quote: "Sobald die Druckauflösung feststeht, hat jede Rahmengröße ein festes Pixelziel.",
          keyFormula: "Pixel = Zoll × 300",
          description:
            "Das sind die Pixelmaße, die für gängige Rahmengrößen bei 300 PPI nötig sind. Für große Drucke, die man aus der Entfernung betrachtet, reicht oft ein niedrigerer PPI-Wert.",
          specs: [
            { label: "Druck 8 × 10\"", value: "2.400 × 3.000 px" },
            { label: "Druck 11 × 14\"", value: "3.300 × 4.200 px" },
            { label: "Druck 16 × 20\"", value: "4.800 × 6.000 px" },
            { label: "Poster 24 × 36\"", value: "7.200 × 10.800 px" },
            { label: "Großdruck 40 × 60\"", value: "12.000 × 18.000 px" },
          ],
        },
      ],
      spectrum: {
        title: "PIXEL IN EINEM ZOLL BEI VERSCHIEDENEN AUFLÖSUNGEN",
        bars: ["72 DPI", "96 DPI (CSS-Referenz)", "150 DPI", "300 DPI (detailreicher Druck)"],
        note: "Bei 300 DPI enthält ein Zoll in der Breite mehr als viermal so viele Pixel wie bei 72 DPI.",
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
        title: "NIEDRIGE UND HOHE DRUCKAUFLÖSUNG",
        printed72: "Gedruckt mit 72 DPI",
        jagged: "Sichtbare Treppenkanten (Aliasing)",
        archival300: "Gedruckt mit 300 DPI",
        smooth: "Glatte, scharfe Kanten",
        summary: "16 × 20 Zoll bei 300 DPI = 4.800 × 6.000 Pixel (28,8 MP)",
      },
      retina: {
        title: "GERÄTEPIXELVERHÄLTNIS (DPR)",
        rows: [
          { name: "1x DPR", device: "Monitor mit Standarddichte", value: "1 CSS px = 1 Gerätepixel" },
          { name: "2x DPR", device: "MacBook & iPad mit Retina", value: "1 CSS px = 4 Gerätepixel (2×2)" },
          { name: "3x DPR", device: "iPhone-Pro-Modelle", value: "1 CSS px = 9 Gerätepixel (3×3)" },
        ],
        summary: "96 CSS-px auf dem iPhone 16 Pro = ",
        summaryStrong: "288 Gerätepixel (≈ 0,63 in)",
      },
      framing: {
        title: "GÄNGIGE RAHMENGRÖSSEN BEI 300 DPI",
        sensor: "Bildgröße: {mp}",
        note: "Große Drucke (ab 24 × 36\") brauchen bei 300 DPI sehr viele Pixel. Hochskalieren vergrößert ein Bild, fügt aber keine echten Details hinzu, deshalb wird für Poster oft ein niedrigerer PPI-Wert verwendet.",
      },
    },
    presets: {
      eyebrow: "Größenvorlagen",
      title: "Beliebte Formate",
      highlight: "für Druck und Bildschirm",
      description:
        "Gängige Druck-, Papier-, Bildschirm- und Social-Media-Größen mit ihren Pixelmaßen. Wählen Sie eine aus, um sie in den Rechner zu laden.",
      filterAria: "Formate nach Kategorie filtern",
      categories: {
        all: "Alle Größen",
        art: "Fotos & Rahmen",
        editorial: "Papier & Druck",
        device: "Bildschirme",
        social: "Social Media",
      },
      showing: "{shown} von {total} Formaten",
      recommended: "{dpi} DPI empfohlen",
      physicalSize: "Physische Größe",
      web: "96 DPI (Web)",
      print: "300 DPI (Druck)",
      use: "FORMAT ÜBERNEHMEN",
      useAria: "{name} mit {dpi} DPI im Rechner verwenden",
      items: [
        { name: "Fotoabzug 8 × 10\"", description: "Beliebte Größe für Porträts und gerahmte Fotos." },
        { name: "Druck 11 × 14\"", description: "Gängige Rahmengröße für Fotos und Kunstdrucke." },
        { name: "Druck 16 × 20\"", description: "Großer Wanddruck für Fotos und Kunstwerke." },
        { name: "Poster 24 × 36\"", description: "Standardgröße für große Poster." },
        { name: "Großdruck 30 × 40\"", description: "Übergroßer Wanddruck oder Ausstellungsplakat." },
        { name: "US Letter 8,5 × 11\"", description: "Standardpapierformat in den USA und Kanada." },
        { name: "A4-Papier 8,27 × 11,69\"", description: "Internationales Papierformat (ISO 216), 210 × 297 mm." },
        { name: "Visitenkarte 3,5 × 2\"", description: "Standardgröße für Visitenkarten in den USA und Kanada." },
        { name: "Quadratisches Fotobuch 12 × 12\"", description: "Gängige Größe für quadratische Fotobücher und Albumseiten." },
        { name: "iPhone 16 Pro Display", description: "6,3-Zoll-Display: 1.206 × 2.622 px bei 460 PPI." },
        { name: "Display des 16-Zoll-MacBook Pro", description: "16,2-Zoll-Display: 3.456 × 2.234 px bei 254 PPI." },
        { name: "4K-Fernseher 55\"", description: "UHD-Panel mit 3.840 × 2.160 bei etwa 80 PPI." },
        { name: "Quadratischer Post mit 1.080 × 1.080 px", description: "Quadratischer Social-Media-Post, in Zoll bei 96 DPI angegeben." },
        { name: "Story oder Reel mit 1.080 × 1.920 px", description: "Vertikale Story oder Video im Vollbild (9:16)." },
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
      siteTitle: "Zoll in Pixel Umrechner (in in px) - DPI/PPI frei wählbar",
      siteDescription:
        "Kostenloser, sofortiger Zoll-in-Pixel-Umrechner und Rechner für jede DPI. Rechnen Sie (in in px) mit 72, 96, 150, 300 oder eigener DPI um und erhalten Sie exakte Pixelmaße.",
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
        "Kostenloser Zoll-in-Pixel-Umrechner für Bildschirm, Druck und alles andere. Rechnen Sie jede Größe mit jeder DPI und PPI um, prüfen Sie Formate und finden Sie gängige Werte an einem Ort.",
      openConverter: "Rechner öffnen",
      pages: "Seiten",
      copyright: "©2026 InchestoPixel.com",
      /** Shown after the copyright; {heart} becomes a heart icon. */
      madeWith: "Mit {heart} gemacht",
      love: "Liebe",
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
          "Die DPI-Spaltenköpfe stehen hier für die [Bildauflösung in PPI](print), nicht für die Hardware-Auflösung des Druckers. Weitere Längen finden Sie in der [Umrechnungstabelle Zoll in Pixel](chart).",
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
            heading: "Quellen und Standards",
            blocks: [
              {
                type: "p",
                text: "Unsere Werte folgen veröffentlichten Standards. Das feste Verhältnis von 96 CSS-Pixeln pro Zoll stammt aus der [Spezifikation CSS Values and Units](https://www.w3.org/TR/css-values-3/#absolute-lengths) des W3C, die 1 Zoll außerdem als 2,54 cm, 72 Punkt und 6 Pica definiert. A4 und die übrigen A-Papierformate stammen aus der Norm ISO 216 (A4 misst 210 × 297 mm). Gerätebeispiele verwenden die vom Hersteller veröffentlichte Auflösung und Pixeldichte, etwa aus den [technischen Daten des iPhone 16 Pro von Apple](https://support.apple.com/en-us/121031).",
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
      terms: {
        h1: "Nutzungsbedingungen",
        description: "Die Bedingungen für die Nutzung von Inches to Pixel: ein kostenloser Umrechner ohne Gewähr, wie Sie die Website und ihre Ergebnisse nutzen dürfen und die Grenzen unserer Haftung.",
        intro: "Diese Nutzungsbedingungen gelten für Ihre Nutzung von Inches to Pixel (InchestoPixel.com), einschließlich der Umrechner, Rechner, Referenztabellen und Anleitungen. Bitte lesen Sie sie sorgfältig. Mit der Nutzung der Website stimmen Sie diesen Bedingungen zu.",
        sections: [
          {
            heading: "Annahme der Bedingungen",
            blocks: [
              {
                type: "p",
                text: "Indem Sie die Website aufrufen oder nutzen, bestätigen Sie, dass Sie diese Nutzungsbedingungen gelesen und verstanden haben und ihnen zustimmen. Wenn Sie nicht zustimmen, nutzen Sie die Website bitte nicht."
              }
            ]
          },
          {
            heading: "Über den Dienst",
            blocks: [
              {
                type: "p",
                text: "Inches to Pixel ist ein kostenloses Online-Werkzeug, das physische Maße wie Zoll bei einer gewählten DPI oder PPI in Pixelmaße umrechnet und umgekehrt. Die Website bietet außerdem Referenztabellen und Erklärungen für Druck und Bildschirm."
              },
              {
                type: "p",
                text: "Der Dienst ist kostenlos. Sie brauchen kein Konto, und die Berechnungen laufen in Ihrem Browser."
              }
            ]
          },
          {
            heading: "Nutzung der Website",
            blocks: [
              {
                type: "p",
                text: "Sie dürfen die Website für private, schulische und gewerbliche Arbeiten nutzen, auch für Kundenprojekte. Bei der Nutzung verpflichten Sie sich, Folgendes zu unterlassen:"
              },
              {
                type: "list",
                items: [
                  "die Website auf eine Weise zu nutzen, die gegen geltende Gesetze oder Vorschriften verstößt;",
                  "sich unbefugt Zugang zur Website, ihren Servern oder verbundenen Systemen zu verschaffen;",
                  "die Website zu stören oder zu überlasten, etwa durch automatisierte Anfragen, Scraping oder Angriffe;",
                  "die Website oder wesentliche Teile ihres Inhalts zu kopieren, erneut zu veröffentlichen oder als eigene zu verkaufen;",
                  "über das Kontaktformular rechtswidrige, beleidigende oder irreführende Nachrichten zu senden."
                ]
              }
            ]
          },
          {
            heading: "Genauigkeit der Ergebnisse",
            blocks: [
              {
                type: "p",
                text: "Die Umrechnungen verwenden die Standardformel: Pixel = Zoll × DPI/PPI. Wir bemühen uns, Rechner und Tabellen korrekt zu halten, doch Ergebnisse können auf ganze Pixel gerundet sein, und die richtige Auflösung hängt von Ihrem Projekt ab."
              },
              {
                type: "p",
                text: "Prüfen Sie wichtige Werte wie Druckformate, Beschnittzugabe und Auflösungsvorgaben vor der endgültigen Produktion immer mit Ihrer Druckerei, Ihrem Verlag oder der geltenden Spezifikation. Sie sind dafür verantwortlich, wie Sie die Ergebnisse verwenden."
              }
            ]
          },
          {
            heading: "Keine fachliche Beratung",
            blocks: [
              {
                type: "p",
                text: "Die Inhalte der Website sind allgemeine Informationen, die Ihnen helfen, Bildgrößen und Auflösung zu verstehen. Sie sind keine fachliche Beratung zu Druck, Design oder Technik für Ihre konkrete Situation."
              }
            ]
          },
          {
            heading: "Geistiges Eigentum",
            blocks: [
              {
                type: "p",
                text: "Design, Texte, Grafiken, Logo und Code der Website gehören Inches to Pixel und sind durch das Urheberrecht und andere Gesetze geschützt. Sie dürfen Links zu jeder Seite teilen. Wesentliche Teile der Website dürfen Sie ohne unsere schriftliche Genehmigung nicht kopieren oder weiterverwenden."
              },
              {
                type: "p",
                text: "Die Werte, die Sie berechnen, gehören Ihnen und dürfen frei in Ihren eigenen Arbeiten verwendet werden."
              }
            ]
          },
          {
            heading: "Links zu anderen Websites",
            blocks: [
              {
                type: "p",
                text: "Einige Seiten verlinken auf andere Websites, etwa Hilfeseiten von Programmen. Diese Links dienen Ihrer Bequemlichkeit. Wir haben keinen Einfluss auf diese Websites und sind nicht für deren Inhalte, Verfügbarkeit oder Datenschutzpraktiken verantwortlich."
              }
            ]
          },
          {
            heading: "Verfügbarkeit und Änderungen der Website",
            blocks: [
              {
                type: "p",
                text: "Wir bemühen uns, die Website verfügbar zu halten, garantieren aber nicht, dass sie jederzeit online, ohne Unterbrechung oder fehlerfrei ist. Wir können Funktionen, Seiten oder Inhalte jederzeit ohne Ankündigung ändern, hinzufügen oder entfernen."
              }
            ]
          },
          {
            heading: "Gewährleistungsausschluss",
            blocks: [
              {
                type: "p",
                text: "Die Website und ihre Inhalte werden „wie besehen“ und „wie verfügbar“ bereitgestellt, ohne ausdrückliche oder stillschweigende Gewährleistung jeglicher Art, einschließlich der Gewährleistung für Richtigkeit, Eignung für einen bestimmten Zweck und Nichtverletzung von Rechten."
              }
            ]
          },
          {
            heading: "Haftungsbeschränkung",
            blocks: [
              {
                type: "p",
                text: "Soweit gesetzlich zulässig, haftet Inches to Pixel nicht für direkte, indirekte, zufällige oder Folgeschäden oder -verluste, die aus der Nutzung oder der Unmöglichkeit der Nutzung der Website oder ihrer Ergebnisse entstehen. Dazu gehören Kosten für Neudrucke, verlorene Arbeit und entgangener Gewinn."
              },
              {
                type: "p",
                text: "Nichts in diesen Bedingungen schränkt Rechte ein, die Ihnen nach dem für Sie geltenden Recht zustehen und nicht eingeschränkt werden können."
              }
            ]
          },
          {
            heading: "Datenschutz",
            blocks: [
              {
                type: "p",
                text: "Unsere [Datenschutzerklärung](privacy) erklärt, welche Informationen die Website verarbeitet und wie. Mit der Nutzung der Website akzeptieren Sie auch diese Erklärung."
              }
            ]
          },
          {
            heading: "Änderungen dieser Bedingungen",
            blocks: [
              {
                type: "p",
                text: "Wir können diese Nutzungsbedingungen von Zeit zu Zeit aktualisieren. Das Datum oben auf dieser Seite zeigt, wann sie zuletzt aktualisiert wurden. Wenn Sie die Website nach einer Änderung weiter nutzen, akzeptieren Sie die aktualisierten Bedingungen."
              }
            ]
          },
          {
            heading: "Kontakt",
            blocks: [
              {
                type: "p",
                text: "Wenn Sie Fragen zu diesen Nutzungsbedingungen haben, nutzen Sie bitte unser [Kontaktformular](contact) oder schreiben Sie an contact@inchestopixel.com."
              }
            ]
          }
        ]
      } as InfoText,
    },
    hubs: {
      // Content: Content/Software Page Content.docx
      software: {
        nav: "Software",
        h1: "Zoll in Pixel in Programmen",
        seoTitle: "Zoll in Pixel in Programmen: Umrechnung und Größen",
        description: "Rechnen Sie Zoll mit der gewählten DPI/PPI in Pixel um. Mit Formel, Rechenbeispielen und Größentipps für Design-Apps, Dokumente, Präsentationen und Tabellen.",
        answer: "Rechnen Sie Zoll für Ihr Design, Dokument oder Ihre Präsentation in Pixel um, indem Sie das Maß mit der geforderten Auflösung multiplizieren: Pixel = Zoll × PPI. So entspricht 1 Zoll bei 300 PPI 300 Pixeln und bei 96 PPI 96 Pixeln. Der richtige Wert hängt von der vorgesehenen Ausgabe ab.",
        sections: [
          {
            heading: "So rechnen Sie Zoll in Programmen in Pixel um",
            blocks: [
              {
                type: "steps",
                items: [
                  "Ermitteln Sie das Maß in Zoll. Behandeln Sie bei einem rechteckigen Bild Breite und Höhe getrennt.",
                  "Wählen Sie die für Ihre Ausgabe geforderten Pixel pro Zoll. Nutzen Sie die Vorgabe Ihres Druckdienstleisters oder die passende Konvention für Bildschirmdesign.",
                  "Multiplizieren Sie jedes Maß mit dieser Auflösung.",
                  "Verwenden Sie die ermittelten Pixelmaße beim Vorbereiten des Bildes und prüfen Sie anschließend die Maße der exportierten Datei."
                ]
              },
              {
                type: "note",
                text: "Gibt Ihr Ziel bereits eine Größe in Pixeln vor, verwenden Sie diese direkt."
              }
            ]
          },
          {
            heading: "Formel und Rechenbeispiele",
            blocks: [
              {
                type: "math",
                lines: [
                  "Pixel = Zoll × PPI"
                ],
                large: true
              },
              {
                type: "list",
                items: [
                  "Pixel: die Anzahl der Bildpixel entlang einer Abmessung.",
                  "Zoll: die vorgesehene physische Länge dieser Abmessung.",
                  "PPI: Pixel pro Zoll."
                ]
              },
              {
                type: "p",
                text: "Für die umgekehrte Umrechnung:"
              },
              {
                type: "math",
                lines: [
                  "Zoll = Pixel ÷ PPI"
                ],
                large: true
              },
              {
                type: "note",
                text: "Die Formel wird auch als Pixel = Zoll × DPI geschrieben. Für die Bildgröße setzt das voraus, dass „DPI“ hier Bildpixel pro Zoll bedeutet. Die physische Punktdichte eines Druckers ist eine andere Messgröße."
              },
              {
                type: "sub",
                heading: "Beispiel: Ein Bild von 4 × 6 Zoll bei 300 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Für ein Bild mit 4 Zoll Breite und 6 Zoll Höhe:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Breite: 4 × 300 = 1.200 Pixel",
                      "Höhe: 6 × 300 = 1.800 Pixel"
                    ]
                  },
                  {
                    type: "p",
                    text: "Die erforderliche Bildgröße beträgt 1.200 × 1.800 Pixel, angegeben als Breite × Höhe. 300 PPI ist hier eine ausdrückliche Projektvorgabe, kein universeller Standardwert."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Beispiel: Eine Breite von 2 Zoll in CSS",
                blocks: [
                  {
                    type: "p",
                    text: "CSS legt 1 Zoll als 96 CSS-Pixel fest, also:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2 × 96 = 192 CSS-Pixel"
                    ]
                  },
                  {
                    type: "p",
                    text: "Das ist eine exakte Beziehung zwischen CSS-Einheiten. Sie garantiert nicht, dass das Element auf dem Bildschirm 2 physische Zoll misst, und CSS-Pixel entsprechen nicht unbedingt eins zu eins den Gerätepixeln."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Beispiel: Ein Bruchmaß",
                blocks: [
                  {
                    type: "p",
                    text: "Behalten Sie bei einer Breite von 2⅜ Zoll und 150 PPI den vollständigen Dezimalwert bei:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2,375 × 150 = 356,25 Pixel"
                    ]
                  },
                  {
                    type: "p",
                    text: "Das mathematische Ergebnis ist exakt, doch ein Rasterbild braucht eine ganzzahlige Pixelbreite. Auf den nächsten Pixel gerundet beträgt die Breite 356 Pixel. Verlangt die Vorgabe, die berechnete Breite zu erreichen oder zu überschreiten, runden Sie stattdessen auf 357 Pixel auf."
                  }
                ]
              },
              {
                type: "note",
                text: "Runden Sie nur das Endergebnis."
              }
            ]
          },
          {
            heading: "Referenztabelle Zoll in Pixel",
            blocks: [
              {
                type: "p",
                text: "Jede Zelle zeigt die Pixel für eine Abmessung bei der angegebenen PPI. Wenden Sie die Berechnung getrennt auf Breite und Höhe an. Für Längen von 1/8 Zoll bis 96 Zoll finden Sie alle Werte in der [Umrechnungstabelle Zoll in Pixel](chart)."
              },
              {
                type: "table",
                caption: "Zoll in Pixel bei 72, 96, 150, 300 und 600 PPI",
                table: softwareTable("de", { corner: "Zoll", col: "{ppi} PPI" })
              },
              {
                type: "p",
                text: "Das sind exakte Rechenwerte, keine empfohlenen Einstellungen für jedes Projekt. Für CSS beschreibt die Spalte 96 CSS-Pixel und nicht unbedingt die Pixeldichte eines Bildes."
              }
            ]
          },
          {
            heading: "Das Ergebnis in Ihrer Software anwenden",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: Größe ändern und Neuberechnung unterscheiden",
                blocks: [
                  {
                    type: "p",
                    text: "In Photoshop hängen physische Größe, Auflösung und Pixelmaße zusammen. Ändern Sie die Auflösung ohne Neuberechnung, ändert sich die vorgesehene Druckgröße, die Pixelzahl bleibt aber erhalten. Eine Neuberechnung (Resampling) ändert die Pixelzahl. Prüfen Sie vor einer Umrechnung, welchen Vorgang Ihr Projekt braucht. [Adobes Erklärung zu Bildgröße und Neuberechnung](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html) (auf Englisch)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Illustrator und InDesign: Seitenformat und Bildausgabe trennen",
                blocks: [
                  {
                    type: "p",
                    text: "Klären Sie bei Arbeiten in Illustrator oder Adobe InDesign zuerst, ob sich die Vorgabe auf eine physische Seite oder auf ein Rasterbild bezieht. Berechnen Sie mit der Umrechnung, wie viele Pixel ein Bild bei seiner vorgesehenen Druckgröße braucht. Für Foto- und Druckformate lesen Sie [Zoll in Pixel für Druck und Fotos](print)."
                  },
                  {
                    type: "p",
                    text: "Prüfen Sie beim Export von Illustrator-Grafiken die Auflösungsoptionen des gewählten Formats; ein Dokumentformat in Zoll legt die endgültigen Rastermaße allein nicht fest. [Adobes Anleitung zum Export aus Illustrator](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/export-artwork-from-illustrator.html) (auf Englisch)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Figma, Canva und Paint: das fertige Bild prüfen",
                blocks: [
                  {
                    type: "p",
                    text: "Betrachten Sie bei einem Bild aus Figma, Canva oder Microsoft Paint die berechneten Maße als Ziel für die fertige Rasterdatei. Prüfen Sie Breite und Höhe nach dem Speichern oder Exportieren."
                  },
                  {
                    type: "p",
                    text: "Prüfen Sie in Figma neben den Designmaßen auch Exportskalierung und Exportmaße. Sie gehören zum Exportablauf, der in der [Export-Dokumentation von Figma](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma) (auf Englisch) beschrieben ist."
                  }
                ]
              },
              {
                type: "sub",
                heading: "PowerPoint, Word und Google Slides: von der vorgesehenen Platzierung ausgehen",
                blocks: [
                  {
                    type: "p",
                    text: "Berechnen Sie ein Bild für PowerPoint, Word oder Google Slides anhand der Größe, in der es erscheinen soll. Ein Bild, das 4 Zoll einer gedruckten Seite einnehmen soll, braucht bei vorgegebenen 300 PPI 1.200 Pixel in der Breite."
                  },
                  {
                    type: "p",
                    text: "Halten Sie Folien- oder Seitenmaße getrennt von den Exportanforderungen an das Bild. Google Slides unterstützt benutzerdefinierte Seitengrößen in Zoll, Zentimetern, Punkten oder Pixeln, doch diese Einstellung ist keine universelle Regel für die Exportauflösung. [Hilfe zur Seitengröße in Google Slides](https://support.google.com/docs/answer/3447672?co=GENIE.Platform%3DDesktop&hl=en-uk) (auf Englisch)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Excel und Google Sheets: mit einer Formel rechnen",
                blocks: [
                  {
                    type: "p",
                    text: "Enthält Zelle A2 Zoll und B2 die PPI, verwenden Sie in Excel oder Google Sheets diese Formel:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=A2*B2"
                    ]
                  },
                  {
                    type: "p",
                    text: "Um das Ergebnis auf den nächsten ganzen Pixel zu runden:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=RUNDEN(A2*B2;0)"
                    ]
                  },
                  {
                    type: "p",
                    text: "Damit berechnen Sie Bildmaße; die physische Größe einer Zelle wird dadurch nicht festgelegt. Prüfen Sie für Layouts in Excel Maßeinheiten und Ansicht separat. [Microsoft-Hilfe zu Spaltenbreite und Zeilenhöhe](https://support.microsoft.com/en-gb/excel/change-the-column-width-and-row-height?appver=zxl900&helpid=20926&ns=excel&syslcid=2057&uilcid=2057&version=90) (auf Englisch)."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Wie stelle ich in Photoshop von Zoll auf Pixel um?",
            answer: "Öffnen Sie in Photoshop Bild > Bildgröße und stellen Sie die Einheiten für Breite und Höhe auf Pixel. Photoshop berechnet die Pixelmaße aus Größe und Auflösung des Bildes:\n\nPixel = Zoll × PPI\n\nEin Bild mit 5 Zoll Breite bei 300 PPI ist zum Beispiel 1.500 Pixel breit. Nur die Maßeinheit zu ändern, verändert die Bildgröße nicht. Die Option „Neu berechnen“ legt fest, ob beim Ändern der Größe Pixel hinzugefügt oder entfernt werden können."
          },
          {
            question: "Warum weichen meine exportierten Pixelmaße von der Größe meiner Illustrator-Zeichenfläche ab?",
            answer: "Die Größe einer Zeichenfläche in Zoll bestimmt ohne Exportauflösung nicht ihre exportierten Pixelmaße. Für einen Rasterexport gilt:\n\nExportierte Pixel = Zoll der Zeichenfläche × Export-PPI\n\nEine 4 Zoll breite Zeichenfläche, die mit 300 PPI exportiert wird, ergibt zum Beispiel eine Breite von 1.200 Pixeln, sofern der Export die Grenzen der Zeichenfläche verwendet. Prüfen Sie Exportauflösung und Exportbereich, wenn das Ergebnis von Ihrer Berechnung abweicht."
          },
          {
            question: "Wie rechne ich Zoll für einen Figma-Frame in Pixel um?",
            answer: "Legen Sie zuerst die geforderte Ausgabeauflösung fest. Multiplizieren Sie die vorgesehene Breite und Höhe in Zoll mit dieser PPI, um die Zielmaße des Rasterbildes zu berechnen.\n\nEin Bild, das 8,5 Zoll breit × 11 Zoll hoch mit 300 PPI gedruckt werden soll, braucht zum Beispiel:\n\nBreite: 8,5 × 300 = 2.550 Pixel\nHöhe: 11 × 300 = 3.300 Pixel\n\nPrüfen Sie in Figma Exportskalierung und Ausgabemaße, damit das fertige Bild diesem Ziel entspricht. Die Berechnung legt die Anforderungen an das Rasterbild fest, nicht automatisch das physische Seitenformat eines PDFs."
          },
          {
            question: "Welche Pixelgröße brauche ich für ein Canva-Design mit 8,5 × 11 Zoll bei 300 PPI?",
            answer: "Sie brauchen 2.550 × 3.300 Pixel, angegeben als Breite × Höhe:\n\n8,5 × 300 = 2.550 Pixel Breite\n11 × 300 = 3.300 Pixel Höhe\n\nDiese Maße decken die fertige Fläche von 8,5 × 11 Zoll ab. Verlangt Ihre Druckerei Beschnitt, berücksichtigen Sie diese zusätzliche Fläche separat und folgen Sie ihren Vorgaben. Auch Canva empfiehlt, die Beschnittvorgaben Ihres Druckdienstleisters zu prüfen."
          },
          {
            question: "Mit welcher Formel rechne ich in Excel Zoll in Pixel um?",
            answer: "Wenn A2 Zoll und B2 die PPI enthält, geben Sie ein:\n\n=A2*B2\n\nZum Beispiel ergeben 2,5 Zoll bei 300 PPI 750 Pixel. Um ein Ergebnis mit Nachkommastellen auf den nächsten ganzen Pixel zu runden, verwenden Sie:\n\n=RUNDEN(A2*B2;0)\n\nBeide Formeln funktionieren auch in Google Sheets. Berechnen Sie Breite und Höhe getrennt und runden Sie nur das Endergebnis."
          }
        ]
      } as HubText,
      // Content: Content/Images Content.docx
      print: {
        nav: "Druck & Foto",
        h1: "Zoll in Pixel für Druck und Fotos",
        seoTitle: "Zoll-in-Pixel-Rechner für Druck und Fotos",
        description: "Rechnen Sie Zoll für Fotoabzüge und Poster in Pixel um. Berechnen Sie die Bildmaße mit der gewählten PPI – mit gängigen Druckformaten, Beispielen und Tipps zum Zuschneiden.",
        answer: "Für Druck und Fotos rechnen Sie Zoll in Pixel um, indem Sie jede Seite mit der gewählten Auflösung in Pixel pro Zoll (PPI) multiplizieren. Ein Foto mit 4 × 6 Zoll braucht bei 300 PPI 1.200 × 1.800 Pixel. Zoll allein bestimmen keine Pixelmaße: Die PPI sind entscheidend.",
        sections: [
          {
            heading: "So rechnen Sie Ihr Druckformat um",
            blocks: [
              {
                type: "steps",
                items: [
                  "Bestimmen Sie die gewünschte Bildbreite und -höhe in Zoll.",
                  "Wählen Sie eine Ziel-PPI nach den Vorgaben Ihres Druckdienstleisters.",
                  "Berechnen Sie jede Seite mit derselben PPI.",
                  "Vergleichen Sie das Ergebnis nach einem eventuellen Zuschnitt mit den Pixelmaßen Ihres Bildes."
                ]
              },
              {
                type: "note",
                text: "Verwenden Sie die Größe der bedruckten Bildfläche. Hat Ihr Layout einen Rand, kann diese Fläche kleiner als das Papier sein."
              }
            ]
          },
          {
            heading: "Formel für Zoll in Pixel",
            blocks: [
              {
                type: "math",
                lines: [
                  "Pixelbreite = Breite in Zoll × PPI",
                  "Pixelhöhe = Höhe in Zoll × PPI"
                ],
                large: true
              },
              {
                type: "p",
                text: "Breite und Höhe beschreiben das physische Druckformat. PPI bedeutet Pixel pro Zoll; die Ergebnisse werden in Pixeln gemessen, abgekürzt px. Berechnen Sie jede Seite einzeln, statt Breite und Höhe miteinander zu multiplizieren. Mit derselben Beziehung berechnen Sie auch die Druckgröße, indem Sie Pixel durch PPI teilen."
              },
              {
                type: "sub",
                heading: "Beispiel: Foto mit 4 × 6 Zoll bei 300 PPI",
                blocks: [
                  {
                    type: "math",
                    lines: [
                      "Breite: 4 × 300 = 1.200 px",
                      "Höhe: 6 × 300 = 1.800 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Die benötigten Maße sind 1.200 × 1.800 px. Für einen Querformat-Abzug mit 6 × 4 Zoll vertauschen Sie die Werte."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Beispiel: Foto mit 8 × 10 Zoll bei 240 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Wenn Ihr Druckdienstleister 240 PPI akzeptiert:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Breite: 8 × 240 = 1.920 px",
                      "Höhe: 10 × 240 = 2.400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Das Ergebnis ist 1.920 × 2.400 px. Bei 300 PPI braucht dasselbe Druckformat 2.400 × 3.000 px."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Beispiel: Poster mit 24 × 36 Zoll bei 150 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Wenn 150 PPI für den Drucker und den Betrachtungsabstand passen:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Breite: 24 × 150 = 3.600 px",
                      "Höhe: 36 × 150 = 5.400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Das Ergebnis ist 3.600 × 5.400 px. Niedrigere Auflösungen können bei großen Drucken funktionieren, die aus größerer Entfernung betrachtet werden, doch die Vorgabe des Druckdienstleisters sollte Ihre Wahl bestimmen."
                  }
                ]
              },
              {
                type: "note",
                text: "Runden: Rechnen Sie mit den vollständigen Zollmaßen und runden Sie nur die endgültigen Pixelmaße. Zum Beispiel ergeben 2,333 Zoll × 300 PPI = 699,9 Pixel, also etwa 700 px. Müssen Sie eine Mindest-PPI erreichen, runden Sie Bruchergebnisse auf. Das Runden auf ganze Pixel kann die exakte physische Größe oder die Proportionen leicht verändern."
              }
            ]
          },
          {
            heading: "Fotoformate in Pixel",
            blocks: [
              {
                type: "p",
                text: "Das sind exakte Berechnungen für die angegebenen Maße, ohne Beschnittzugabe und Ränder. Die Spalte mit 150 PPI dient dem Vergleich und ist keine Empfehlung für jeden Druck. Für Papierformate wie US Letter und A4 lesen Sie [gängige Papierformate in Pixeln](sizes)."
              },
              {
                type: "table",
                caption: "Fotoformate in Pixel bei 150 und 300 PPI",
                table: printTable("de", { corner: "Druckformat (Zoll)", cols: ["Bei 150 PPI (px)", "Bei 300 PPI (px)"], row: "{w} × {h}" })
              }
            ]
          },
          {
            heading: "Die richtige PPI für Ihren Druck wählen",
            blocks: [
              {
                type: "p",
                text: "300 PPI sind ein guter Ausgangspunkt für detailreiche Fotoabzüge, die aus der Nähe betrachtet werden. Verwenden Sie einen anderen Wert, wenn Ihr Druckdienstleister ihn verlangt. Ein niedrigeres Ziel wie 240 PPI kann für einen bestimmten Arbeitsablauf geeignet sein; es ist keine allgemeingültige Definition von „Standard-Fotoqualität“."
              },
              {
                type: "p",
                text: "Große Poster und Banner vertragen oft weniger PPI, weil man sie aus größerer Entfernung betrachtet. Die Größe allein legt die richtige Auflösung nicht fest: Ein Poster mit kleiner Schrift, das aus der Nähe gelesen wird, hat andere Anforderungen als eine Anzeige, die man aus der Ferne sieht."
              }
            ]
          },
          {
            heading: "Prüfen Sie diese Punkte vor dem Drucken",
            blocks: [
              {
                type: "sub",
                heading: "PPI und DPI beschreiben verschiedene Dinge",
                blocks: [
                  {
                    type: "p",
                    text: "PPI beschreibt die Dichte der Bildpixel bei einer bestimmten Druckgröße. DPI beschreibt die Ausgabepunkte eines Druckers. Die beworbene DPI eines Druckers ist nicht der Wert, den Sie automatisch in eine Bildgrößenberechnung eintragen. Verwenden Sie die geforderte Bild-PPI."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Passen Sie die Proportionen des Fotos an",
                blocks: [
                  {
                    type: "p",
                    text: "Ein Abzug mit 4 × 6 hat ein Seitenverhältnis von 2:3, ein Abzug mit 8 × 10 eines von 4:5. Dasselbe Foto kann nicht beide Formate unverändert füllen."
                  },
                  {
                    type: "p",
                    text: "Um die Proportionen zu erhalten, schneiden Sie das Bild passend zu oder lassen Ränder. Durch Strecken verändern sich die Formen von Personen und Objekten. Prüfen Sie nach dem Zuschnitt die verbleibenden Pixelmaße."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Beschnittzugabe nur bei Bedarf hinzufügen",
                blocks: [
                  {
                    type: "p",
                    text: "Die Beschnittzugabe führt das Motiv über die endgültige Schnittkante hinaus, damit kleine Schnittabweichungen keine weißen Streifen hinterlassen. Halten Sie sich an den Wert, den Ihre Druckerei verlangt."
                  },
                  {
                    type: "p",
                    text: "Verlangt eine Druckerei zum Beispiel 0,125 Zoll Beschnitt auf jeder Seite eines Designs mit 4 × 6 Zoll:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Gesamtbreite: 4 + 0,125 + 0,125 = 4,25 Zoll",
                      "Gesamthöhe: 6 + 0,125 + 0,125 = 6,25 Zoll",
                      "Bei 300 PPI: 1.275 × 1.875 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Das fertig beschnittene Format bleibt 4 × 6 Zoll."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Prüfen Sie die Pixel, die Sie tatsächlich haben",
                blocks: [
                  {
                    type: "p",
                    text: "Wenn Sie die Pixelmaße durch Neuberechnung (Resampling) erhöhen, kehren fehlende Fotodetails nicht automatisch zurück. Ändern Sie nur die PPI-Einstellung ohne Neuberechnung, bleibt die Pixelanzahl gleich."
                  },
                  {
                    type: "p",
                    text: "Prüfen Sie die effektive Auflösung bei der endgültigen Druckgröße:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Effektive PPI = Pixelmaß ÷ gedrucktes Maß in Zoll"
                    ]
                  },
                  {
                    type: "p",
                    text: "Ein Bild mit 2.400 × 3.000 px, gedruckt in 8 × 10 Zoll, hat auf beiden Seiten 300 PPI. Prüfen Sie nach dem Zuschnitt beide Maße und stellen Sie sicher, dass das Drucklayout die vorgesehene Größe verwendet."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Kann ich ein Bild drucken, das mit 72 PPI gekennzeichnet ist?",
            answer: "Ja. Die Angabe allein sagt nicht, ob das Bild genug Pixel hat. Ein Bild mit 1.200 × 1.800 px liefert zum Beispiel 300 PPI, wenn es in 4 × 6 Zoll gedruckt wird – unabhängig von einer früheren Einstellung von 72 PPI. Die tatsächlichen Pixelmaße und die endgültige Druckgröße bestimmen die effektive PPI."
          },
          {
            question: "Garantiert das Erreichen der Pixel-Vorgabe ein scharfes Foto?",
            answer: "Nein. Die Berechnung legt die Pixeldichte bei der gewählten Größe fest. Ein Foto, das bereits unscharf, stark komprimiert oder schlecht fokussiert ist, kann trotzdem schlecht aussehen, auch wenn seine Pixelmaße die Vorgabe erfüllen. Prüfen Sie das Ausgangsbild ebenso wie seine Maße."
          },
          {
            question: "Ändert eine andere DPI die Anzahl der Pixel in einem Bild?",
            answer: "Nein. Die DPI legt nur fest, wie viele Pixel pro Zoll gedruckt werden, und ändert damit die Druckgröße. Die Pixelmaße des Bildes bleiben gleich, solange Sie es nicht neu berechnen."
          },
          {
            question: "Welchen PPI-Wert sollte ich für den Druck verwenden?",
            answer: "300 PPI sind ein guter Ausgangspunkt für detailreiche Drucke, die aus der Nähe betrachtet werden. Die richtige Auflösung hängt jedoch von der Druckgröße, dem Betrachtungsabstand, der Bildqualität und den Vorgaben des Druckdienstleisters ab. PPI beschreibt die Pixeldichte des Bildes, DPI dagegen die Punktauflösung des Druckers."
          }
        ]
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Formate",
        crumb: "Gängige Formate",
        h1: "Gängige Formate in Pixeln",
        seoTitle: "Gängige Formate in Pixeln bei 72, 96, 150 und 300 PPI",
        description:
          "A4, US Letter, Tabloid und Half Letter in Pixeln bei 72, 96, 150 und 300 PPI – mit Umrechnungsformeln und Tipps zur Druckvorbereitung.",
        answer:
          "Bei 300 PPI hat US Letter 2.550 × 3.300 Pixel und A4 2.480 × 3.508 Pixel. In der Tabelle unten finden Sie die Pixelmaße gängiger Papierformate, oder berechnen Sie ein eigenes Format aus Breite, Höhe und Auflösung.",
        sections: [
          {
            heading: "Gängige Papierformate in Pixeln",
            blocks: [
              {
                type: "p",
                text: "Alle Maße sind Breite × Höhe im Hochformat. PPI bedeutet Pixel pro Zoll; Umrechnungsprogramme nennen diese Einstellung oft DPI.",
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
                text: "*A4 misst genau 210 × 297 mm. Die Zollmaße sind gerundet. Die Pixelwerte oben beruhen auf den Millimetermaßen und sind auf den nächsten ganzen Pixel gerundet.",
              },
            ],
          },
          {
            heading: "So rechnen Sie Zoll in Pixel um",
            blocks: [
              { type: "p", text: "Multiplizieren Sie jedes Zollmaß mit der benötigten Bildauflösung:" },
              {
                type: "math",
                lines: ["Breite in Pixeln = Breite in Zoll × PPI", "Höhe in Pixeln = Höhe in Zoll × PPI"],
              },
              {
                type: "p",
                text: "Für eine Seite mit 8,5 × 11 Zoll bei 300 PPI: 8,5 × 300 = 2.550 Pixel Breite und 11 × 300 = 3.300 Pixel Höhe. Für Maße in Millimetern gilt: Pixel = Millimeter ÷ 25,4 × PPI.",
              },
            ],
          },
          {
            heading: "Welche Auflösung sollten Sie verwenden?",
            blocks: [
              {
                type: "p",
                text: "Für viele hochwertige Drucke sind 300 PPI ein guter Ausgangspunkt. Halten Sie sich an die Vorgaben Ihrer Druckerei; große Drucke, die aus der Entfernung betrachtet werden, brauchen oft weniger Auflösung. Hilfe bei der Wahl der Auflösung für Drucke finden Sie unter [PPI für Fotodrucke wählen](print).",
              },
              {
                type: "p",
                text: "Für Websites und digitale Grafiken wählen Sie Pixelmaße, die zum vorgesehenen Bildschirm oder zur Plattform passen. CSS definiert 1 Zoll als 96 CSS-Pixel, doch das heißt nicht, dass jeder Bildschirm 96 physische Pixel pro Zoll hat. Weder 72 noch 96 PPI sind eine allgemeingültige Vorgabe für Webbilder. Für Bilder in Design- und Office-Programmen lesen Sie [Zoll in Pixel in Software](software).",
              },
            ],
          },
          {
            heading: "Das richtige Papierformat wählen",
            blocks: [
              {
                type: "sub",
                heading: "US Letter und 8 × 11 Zoll",
                blocks: [
                  {
                    type: "p",
                    text: "US Letter misst 8,5 × 11 Zoll. Eine echte Seite mit 8 × 11 Zoll ist schmaler und braucht bei 300 PPI 2.400 × 3.300 Pixel. Prüfen Sie das vorgesehene Papierformat, bevor Sie Ihre Datei anlegen.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "A4-Papier",
                blocks: [
                  {
                    type: "p",
                    text: "A4 misst 210 × 297 mm und ist schmaler und höher als US Letter. Rechnen Sie von Millimetern aus, um Rundungsfehler zu vermeiden: 210 ÷ 25,4 × 300 ergibt gerundet 2.480 Pixel. Multipliziert man dagegen die gerundete Breite von 8,27 Zoll mit 300, erhält man 2.481 Pixel.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloid und Half Letter",
                blocks: [
                  {
                    type: "p",
                    text: "Tabloid misst 11 × 17 Zoll und hat die doppelte Fläche von US Letter. Half Letter misst 5,5 × 8,5 Zoll und hat die halbe Fläche. Wählen Sie die Auflösung für Ihr Layout anhand der Tabelle.",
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
              "Tauschen Sie Breite und Höhe. Bei 300 PPI hat US Letter im Querformat 3.300 × 2.550 Pixel, Tabloid im Querformat 5.100 × 3.300 Pixel.",
          },
          {
            question: "Welche DPI sollte ich für Bildschirme und das Web verwenden?",
            answer:
              "Verwenden Sie 96 DPI für Web- und CSS-Arbeiten, da CSS 96 px pro Zoll festlegt. Manche Design- und ältere Programme verwenden 72 DPI als Standard.",
          },
          {
            question: "Wie groß ist eine US-Letter-Seite bei 300 PPI in Pixeln?",
            answer:
              "US Letter misst 8,5 × 11 Zoll, das sind 2.550 × 3.300 px bei 300 PPI.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("de", {
        nav: "Tabelle",
        crumb: "Umrechnungstabelle",
        h1: "Umrechnungstabelle Zoll in Pixel",
        seoTitle: "Umrechnungstabelle Zoll in Pixel (72, 96, 150, 300 DPI)",
        description:
          "Tabelle Zoll in Pixel von 1/8 Zoll bis 96 Zoll bei 72, 96, 150 und 300 DPI, mit gängigen Umrechnungen und der Formel Pixel = Zoll × DPI.",
        answer: "Formel: Pixel = Zoll × DPI",
        intro:
          "Diese Tabelle rechnet Längen von 1/8 Zoll bis 96 Zoll in Pixel bei 72, 96, 150 und 300 DPI um. DPI steht hier für die Bildauflösung in Pixeln pro Zoll. Suchen Sie Ihre Länge in der ersten Spalte und lesen Sie den Wert in der Spalte Ihrer Auflösung ab, oder nutzen Sie den Umrechner unten für jeden anderen Wert. Vollständige Papierformate wie US Letter und A4 finden Sie unter [gängige Papierformate in Pixeln](sizes).",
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
            question: "Warum haben manche Ergebnisse Nachkommastellen?",
            answer:
              "Manche Umrechnungen ergeben keine ganzen Zahlen, etwa 1/8 Zoll bei 150 DPI mit {#18.75} px. Pixel sind ganze Einheiten, daher wird das Ergebnis meist auf den nächsten Pixel gerundet (19 px).",
          },
        ],
      }),
    },
  },
};
