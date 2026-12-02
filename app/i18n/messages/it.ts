/** Italian (Italiano). Same shape as en.ts. */
import type { HubText, InfoText } from "../../lib/hubs";
import { chartHub, homeTable, paperTable, printTable, softwareTable } from "../build";
import type { Messages } from "./en";

const sizeLabels = [
  "8,5 × 11 pollici (Letter)",
  "Formato A4",
  "5 × 7 pollici",
  "4 × 6 pollici",
  "8 × 10 pollici",
  "18 × 24 pollici",
  "24 × 36 pollici",
  "2 × 2 pollici",
  "Formato biglietto (2,5 × 3,5)",
];

export const it: Messages = {
  ui: {
    common: {
      pageNames: { home: "Home", software: "Software", print: "Stampa e foto", sizes: "Formati", chart: "Tabella" },
      quality: { archival: "Qualità di stampa d’archivio", proof: "Qualità di prova di stampa", screen: "Risoluzione schermo" },
      qualityInline: { archival: "qualità di stampa d’archivio", proof: "qualità di prova di stampa", screen: "risoluzione schermo" },
      copied: "Copiato!",
      copyFailed: "Copia non riuscita",
    },
    nav: {
      brandSub: "CONVERTITORE DPI E PPI",
      homeAria: "Home di Inches to Pixel",
      topAria: "Inches to Pixel, torna su",
      pagesAria: "Pagine",
      pages: "Pagine",
      onThisPage: "In questa pagina",
      openMenu: "Apri menu",
      closeMenu: "Chiudi menu",
      share: "Condividi",
      linkCopied: "Link copiato",
      sections: { converter: "Convertitore", visual: "Scala visiva", slides: "Slide", presets: "Formati", guide: "Guida DPI", faq: "FAQ" },
      language: "Lingua",
      languageAria: "Scegli la lingua",
      more: "Altro",
      info: { about: "Chi siamo", contact: "Contatti", privacy: "Informativa sulla privacy" },
    },
    /** 404 page. */
    notFound: {
      title: "Pagina non trovata",
      eyebrow: "Errore 404",
      heading: "Impossibile trovare questa pagina",
      body: "La pagina che cerchi potrebbe essere stata spostata, rinominata o non essere mai esistita. Controlla l’indirizzo o scegli una delle pagine qui sotto.",
      home: "Torna alla home",
      converter: "Apri il convertitore",
      popular: "Pagine più visitate",
    },
    theme: { toDark: "Passa alla modalità scura", toLight: "Passa alla modalità chiara", dark: "Modalità scura", light: "Modalità chiara" },
    footer: { languages: "Lingue" },
    contact: {
      formTitle: "Inviaci un messaggio",
      directTitle: "Scrivici via email",
      directText: "Preferisci usare la tua app di posta? Scrivici a",
      name: "Il tuo nome",
      email: "La tua email",
      message: "Messaggio",
      send: "Invia messaggio",
      sending: "Invio in corso…",
      sent: "Grazie! Il tuo messaggio è stato inviato. Ti risponderemo a {email}.",
      failed: "Spiacenti, al momento non è stato possibile inviare il messaggio. Scrivici direttamente a",
      invalidName: "Inserisci il tuo nome.",
      invalidEmail: "Inserisci un indirizzo email valido.",
      invalidMessage: "Scrivi un messaggio di almeno 10 caratteri.",
      privacyNote: "Usiamo nome ed email solo per risponderti. Leggi la nostra",
    },
    faq: { eyebrow: "Domande frequenti", title: "RISPOSTE", highlight: "ESPERTE" },
    hero: {
      badge: "L’arte della scala digitale",
      badgeRule: "1 POLL = 96 PX",
      h1Before: "Convertitore da pollici a ",
      h1Highlight: "pixel",
      h1After: "",
      shelfTitle: "Scegli la risoluzione di destinazione (DPI / PPI)",
      tags: { standard: "Standard", fineArt: "Fine art" },
      presets: [
        { label: "Standard web", desc: "Web storico e schermi" },
        { label: "Standard CSS", desc: "W3C e Windows nativo" },
        { label: "Bozza editoriale", desc: "Giornali e prove" },
        { label: "Stampa fine art", desc: "Giclée da museo e libri" },
        { label: "Display Retina", desc: "OLED e smartphone top" },
      ],
      equations: [
        { label: "Regola W3C", value: "1 in = 96 px", note: "standard CSS" },
        { label: "Regola della stampa museale", value: "1 in = 300 px", note: "a 300 DPI" },
        { label: "Corrispondenza metrica", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Convertitore da pollici a pixel",
      modeAria: "Modalità del convertitore",
      tabLengthShort: "Lunghezza",
      tabLength: "Lunghezza singola (1D)",
      tabSizeShort: "L × A",
      tabSize: "Dimensioni 2D (L × A)",
      resolution: "Risoluzione",
      dpiRange: "Usa da 1 a {max}",
      enterAbove0: "Inserisci un numero maggiore di 0.",
      physicalSize: "Dimensione fisica (pollici)",
      swap: "Inverti",
      swapTitle: "Inverti larghezza e altezza",
      ratioLocked: "Proporzioni bloccate",
      lockRatio: "Blocca proporzioni",
      width: "Larghezza",
      height: "Altezza",
      lockHint: "Larghezza e altezza cambiano insieme per mantenere {ratio}.",
      totalArea: "Area totale",
      sqIn: "poll²",
      aspectRatio: "Proporzioni",
      digitalSize: "Dimensione digitale (pixel)",
      copySize: "Copia dimensione",
      totalPixels: "Pixel totali",
      megapixels: "Megapixel",
      ratioTitle: "Imposta l’altezza dalla larghezza in base alle proporzioni",
      ratios: ["1:1 Quadrato", "4:3 Classico", "16:9 Panoramico", "3:2 Foto 35 mm", "4:5 Galleria", "5:7 Stampa"],
      centimeters: "Centimetri",
      millimeters: "Millimetri",
      points: "Punti (72 / poll)",
      surfaceArea: "Superficie",
      lengthInInches: "Lunghezza in pollici",
      lengthInPixels: "Lunghezza in pixel",
      pixelsAt: "Pixel a {dpi} DPI",
      copyPixels: "Copia pixel",
      formulaTitle: "La formula",
      formula: "Pixel = Pollici × DPI",
      reverse: "Inversa: Pollici = Pixel ÷ DPI",
      copyCss: "Copia CSS",
    },
    visual: {
      eyebrow: "Vista in tempo reale",
      title: "IL VIEWPORT",
      highlight: "ARCHITETTONICO",
      description:
        "Guarda la scala fisica in pollici trasformarsi in strutture di pixel digitali dal vivo. Passa dal disegno di precisione alla lente da gioielliere fino all’esposizione in galleria.",
      modeAria: "Modalità di anteprima",
      modes: { canvas: "Tavola tecnica", loupe: "Lente sui pixel", gallery: "Salone galleria" },
      zoomOut: "Riduci",
      zoomIn: "Ingrandisci",
      resetZoom: "Reimposta zoom",
      summary: "{w} per {h} pollici, {wpx} per {hpx} pixel a {dpi} DPI",
      loupeTitle: "Un pollice fisico sotto la lente",
      loupeDesc: "Come cambia la densità della griglia dallo schermo (72 DPI) allo standard CSS (96 DPI) fino alla stampa fine art (300 DPI).",
      loupe72: "72 DPI · Web storico",
      loupe72Note: "Bordi dei pixel grossolani visibili a occhio nudo.",
      loupe96: "96 DPI · CSS W3C",
      loupe96Note: "1 pollice equivale esattamente a 96 pixel CSS.",
      loupe300: "300 DPI · Archivio",
      loupe300Note: "Tono continuo senza stacchi.",
      yourSetting: "La tua impostazione:",
    },
    slides: {
      eyebrow: "Masterclass visiva e slide",
      title: "DA POLLICI A PIXEL:",
      highlight: "IMMAGINI E SLIDE",
      description:
        "Un’esplorazione visiva interattiva del passaggio da pollici a pixel, degli standard W3C, della geometria dei subpixel Retina e dei formati di stampa di pregio.",
      carouselAria: "Slide da pollici a pixel",
      slide: "Slide",
      pauseAria: "Metti in pausa la presentazione automatica",
      playAria: "Avvia la presentazione automatica",
      pause: "Pausa",
      play: "Avvia",
      prev: "Slide precedente",
      next: "Slide successiva",
      slideOf: "{n} di {total}: {title}",
      axiom: "Assioma matematico:",
      calibrate: "IMPOSTA IL CONVERTITORE CON QUESTI VALORI",
      chooseSlide: "Scegli la slide",
      slideLabel: "Slide {n}: {title}",
      specsTitle: "Specifiche della slide:",
      items: [
        {
          badge: "LE FONDAMENTA",
          title: "La nascita del pollice digitale",
          subtitle: "Come la densità trasforma la distanza in immagine raster",
          quote: "Un pollice fisico è costante nel bronzo; nel mondo digitale la sua grandezza dipende dalla densità.",
          keyFormula: "Pixel = Pollici × DPI (punti per pollice)",
          description:
            "A differenza di un righello in ottone o acciaio, un pollice digitale non ha un numero fisso di pixel. Il suo numero di pixel cresce direttamente con i DPI (punti per pollice) del supporto.",
          specs: [
            { label: "72 DPI (Web 1.0)", value: "72 pixel" },
            { label: "96 DPI (standard CSS)", value: "96 pixel" },
            { label: "150 DPI (editoria)", value: "150 pixel" },
            { label: "300 DPI (fine art)", value: "300 pixel" },
            { label: "600 DPI (ultra fine)", value: "600 pixel" },
          ],
        },
        {
          badge: "IL CANONE FORMALE DEL W3C",
          title: "Lo standard dei 96 pixel CSS",
          subtitle: "L’ancora matematica del web globale",
          quote: "1in = 96px non è un’approssimazione: è una costante immutabile sancita dalle specifiche CSS del W3C.",
          keyFormula: "1 pollice ≡ 96 px CSS ≡ 2,54 cm ≡ 72 pt ≡ 6 pc",
          description:
            "Nel 1996 il World Wide Web Consortium ha ancorato il pixel di riferimento a una distanza di visione di 28 pollici con un angolo di 0,0213 gradi. Ne deriva che 1 pollice CSS corrisponde matematicamente a esattamente 96 pixel CSS.",
          specs: [
            { label: "Distanza di riferimento", value: "28 pollici (71 cm)" },
            { label: "Angolo sotteso", value: "0,0213 gradi" },
            { label: "US Letter (8,5×11\")", value: "816 × 1.056 px" },
            { label: "Punti (pt) per pollice", value: "72 pt" },
            { label: "Pica (pc) per pollice", value: "6 pc" },
          ],
        },
        {
          badge: "STANDARD GICLÉE D’ARCHIVIO",
          title: "Arte museale e 300 DPI",
          subtitle: "La soglia impercettibile della visione umana",
          quote: "La vera stampa di pregio richiede almeno 300 DPI: lì le singole gocce d’inchiostro si fondono in un tono continuo.",
          keyFormula: "Pixel necessari = Pollici di destinazione × 300 DPI",
          description:
            "Osservando stampe da galleria a una normale distanza di lettura di 12-14 pollici, la retina umana distingue fino a 300 punti per pollice. Sotto i 300 DPI la pixelatura a gradini compromette la nitidezza dei bordi.",
          specs: [
            { label: "Standard museale", value: "Giclée a 300 DPI" },
            { label: "Cornice 16×20\"", value: "4.800 × 6.000 px" },
            { label: "Carico totale del sensore", value: "28,8 megapixel" },
            { label: "Densità delle gocce", value: "1.200 - 2.400 gocce" },
            { label: "Durata d’archivio", value: "Oltre 100 anni" },
          ],
        },
        {
          badge: "DISPLAY RETINA E AD ALTA DENSITÀ",
          title: "Il rapporto pixel del dispositivo (DPR)",
          subtitle: "Pixel hardware fisici contro pixel CSS astratti",
          quote: "Su un display Super Retina 3x, 1 pollice CSS vale sempre 96 unità CSS, ma occupa 288 diodi fisici.",
          keyFormula: "Px fisici del dispositivo = Px CSS × DPR (1x, 2x, 3x)",
          description:
            "I display Super Retina XDR di Apple e i moderni schermi 4K/8K separano i pixel hardware fisici dai pixel logici CSS. Una linea CSS di 96 px su un iPhone 16 Pro viene resa con quasi 300 micro-subpixel OLED fisici.",
          specs: [
            { label: "1 pollice CSS", value: "96 px CSS" },
            { label: "Fattore DPR Apple", value: "3,00x Super Retina" },
            { label: "Px hardware fisici", value: "288 px hardware" },
            { label: "PPI hardware", value: "460 PPI" },
            { label: "Disposizione dei subpixel", value: "OLED PenTile a diamante" },
          ],
        },
        {
          badge: "PROPORZIONI SELEZIONATE",
          title: "La matrice delle cornici di pregio",
          subtitle: "Formati architettonici e fine art standard a 300 DPI",
          quote: "Le proporzioni auree della cornice classica, tradotte in specifiche digitali esatte.",
          keyFormula: "Qualità d’archivio (300 DPI) = Mostra in galleria impeccabile",
          description:
            "Dai ritratti da salotto classici alle grandi opere museali, ogni formato di cornice in pollici corrisponde a una tela di pixel esatta per una riproduzione senza difetti.",
          specs: [
            { label: "Ritratto da galleria 8 × 10\"", value: "2.400 × 3.000 px" },
            { label: "Stampa da salotto 11 × 14\"", value: "3.300 × 4.200 px" },
            { label: "Cornice da collezione 16 × 20\"", value: "4.800 × 6.000 px" },
            { label: "Grande formato 24 × 36\"", value: "7.200 × 10.800 px" },
            { label: "Murale museale 40 × 60\"", value: "12.000 × 18.000 px" },
          ],
        },
      ],
      spectrum: {
        title: "1 POLLICE FISICO A DENSITÀ DIVERSE",
        bars: ["72 DPI (schermo storico)", "96 DPI (CSS W3C)", "150 DPI (prova editoriale)", "300 DPI (giclée fine art)"],
        note: "A 300 DPI, 1 pollice contiene oltre 4 volte i pixel dei vecchi standard web.",
      },
      w3c: {
        title: "PIXEL DI RIFERIMENTO E ANGOLO DEL W3C",
        observer: "Osservatore",
        distance: "Distanza di visione 28\" (0,0213°)",
        cssInch: "Pollice CSS",
        centimeters: "Centimetri",
        typographyPt: "Punti tipografici",
        picas: "Pica",
      },
      fineart: {
        title: "PIXELATURA RASTER CONTRO TONO GICLÉE CONTINUO",
        printed72: "Stampato a 72 DPI",
        jagged: "Bordi seghettati visibili (aliasing)",
        archival300: "Archivio a 300 DPI",
        smooth: "Curva continua nitidissima",
        summary: "16 × 20 pollici a 300 DPI = 4.800 × 6.000 pixel (28,8 MP)",
      },
      retina: {
        title: "GEOMETRIA DEI SUBPIXEL E RAPPORTO PIXEL",
        rows: [
          { name: "Display 1x DPR", device: "Monitor standard datato", value: "1 px CSS = 1 px fisico" },
          { name: "2x DPR (Retina)", device: "MacBook Pro e iPad Pro", value: "1 px CSS = 4 px fisici (2×2)" },
          { name: "3x DPR (Super Retina XDR)", device: "iPhone Pro OLED", value: "1 px CSS = 9 px fisici (3×3)" },
        ],
        summary: "1 pollice su iPhone 16 Pro = 96 px CSS = ",
        summaryStrong: "288 pixel fisici",
      },
      framing: {
        title: "PROPORZIONI DA PARETE DI GALLERIA A 300 DPI",
        sensor: "Sensore: {mp}",
        note: "Per i grandi formati (24×36\" e oltre), sensori medio formato ad alta risoluzione o l’ingrandimento con IA eliminano la grana.",
      },
    },
    presets: {
      eyebrow: "Indice di formati selezionati",
      title: "LA MATRICE DEI",
      highlight: "FORMATI",
      description:
        "Una raccolta di formati di riferimento per cornici museali, cancelleria editoriale, display di punta e risorse digitali.",
      filterAria: "Filtra i formati per categoria",
      categories: {
        all: "Tutti i formati",
        art: "Arte e cornici",
        editorial: "Editoria e libri",
        device: "Display dei dispositivi",
        social: "Digitale e social",
      },
      showing: "{shown} formati su {total}",
      recommended: "{dpi} DPI consigliati",
      physicalSize: "Dimensione fisica",
      web: "96 DPI (web)",
      print: "300 DPI (stampa)",
      use: "USA QUESTO FORMATO",
      useAria: "Usa {name} a {dpi} DPI nel convertitore",
      items: [
        { name: "Ritratto da galleria classico 8 × 10\"", description: "Standard iconico per ritratti museali e cornici d’arte." },
        { name: "Stampa da esposizione 11 × 14\"", description: "Stampa d’archivio standard per gallerie d’interni." },
        { name: "Cornice da collezione 16 × 20\"", description: "Formato preferito per ambienti di grande impatto." },
        { name: "Opera di grande formato 24 × 36\"", description: "Pezzo centrale per residenze di pregio." },
        { name: "Murale architettonico 30 × 40\"", description: "Opera in scala museale con piena profondità tonale." },
        { name: "Foglio US Letter 8,5 × 11\"", description: "Cancelleria standard americana per documenti." },
        { name: "A4 internazionale 8,27 × 11,69\"", description: "Carta standard mondiale (ISO 216)." },
        { name: "Biglietto da visita 3,5 × 2,0\"", description: "Standard per biglietti da visita su misura con stampa a caldo oro." },
        { name: "Libro d’arte monografico 12 × 12\"", description: "Doppia pagina quadrata di un volume di pregio." },
        { name: "Schermo di iPhone 16 Pro (fisico)", description: "Dimensione fisica del display Super Retina di punta." },
        { name: "Display di MacBook Pro 16,2\" (fisico)", description: "Dimensione fisica del display Liquid Retina XDR." },
        { name: "TV 4K da 55\" (fisico)", description: "Dimensioni fisiche di un pannello UHD 3840×2160." },
        { name: "Tela quadrata 1080 × 1080 px", description: "Risorsa quadrata da 1080 px espressa in pollici a 96 DPI." },
        { name: "Reel/Storia verticale 1080 × 1920 px", description: "Tela mobile a schermo intero (proporzioni 9:16)." },
      ],
    },
    hubCalc: {
      titleIn: "Calcolatore da pollici a pixel",
      titlePx: "Calcolatore da pixel a pollici",
      size: "Formato",
      customSize: "Formato personalizzato",
      width: "Larghezza",
      height: "Altezza",
      dpi: "DPI",
      custom: "Altro",
      dpiError: "Usa un valore DPI da 1 a {max}.",
      result: "Risultato",
      resultSub: "{w} × {h} {unit} a {dpi} DPI",
      enterBoth: "Inserisci larghezza e altezza maggiori di 0.",
      needMore: "Ti servono il blocco delle proporzioni, altre unità o un’anteprima?",
      openFull: "Apri il convertitore completo",
    },
    sizeLabels,
  },
  content: {
    meta: {
      siteTitle: "Convertitore da pollici a pixel | Converti con i PPI",
      siteDescription:
        "Converti pollici in pixel con i PPI che preferisci. Scopri la formula, calcola larghezza e altezza e controlla dimensioni di esempio per stampa e CSS.",
    },
    page: {
      skipToConverter: "Vai al convertitore",
      skipToCalculator: "Vai al calcolatore",
      breadcrumb: "Percorso di navigazione",
      related: "Pagine correlate",
      relatedHome: "Convertitore da pollici a pixel",
      hubFaqDescription: "Risposte brevi alle domande più frequenti su questo argomento.",
      lastUpdated: "Ultimo aggiornamento: {date}",
    },
    footer: {
      blurb:
        "Convertitore gratuito da pollici a pixel per schermo e stampa. Converti qualsiasi dimensione a qualsiasi DPI, verifica i formati di stampa e trova i valori più comuni in un unico posto.",
      openConverter: "Apri il convertitore",
      pages: "Pagine",
      copyright: "©2026 InchestoPixel.com",
      backToTop: "TORNA SU",
    },
    // Content: Content/Home Page Content (1).docx
    home: {
      intro:
        "Converti i pollici in pixel moltiplicando la misura in pollici per la risoluzione scelta. A 300 DPI/PPI, 1 pollice corrisponde a 300 pixel; a 96 DPI/PPI, corrisponde a 96 pixel. Il risultato corretto dipende dal valore DPI/PPI che usi.",
      pixelsPerInch: {
        heading: "Quanti pixel ci sono in un pollice?",
        intro:
          "Il numero di pixel in un pollice dipende dalla risoluzione, misurata in pixel per pollice (PPI). Non esiste una risposta unica per ogni immagine o schermo.",
        lead: "Per una lunghezza di un pollice:",
        items: [
          "A 72 PPI: 1 pollice = 72 pixel.",
          "A 96 PPI: 1 pollice = 96 pixel.",
          "A 150 PPI: 1 pollice = 150 pixel.",
          "A 300 PPI: 1 pollice = 300 pixel.",
        ],
        after:
          "Se una specifica di stampa richiede 300 DPI e usa questo termine per indicare la risoluzione dell’immagine, un’immagine larga un pollice richiede 300 pixel in larghezza. Un’immagine di 1 × 1 pollice a 300 PPI richiede 300 × 300 pixel, cioè 90.000 pixel in totale.",
      },
      howTo: {
        heading: "Come convertire i pollici in pixel",
        steps: [
          "Inserisci la misura in pollici. Per le frazioni usa il valore decimale completo: 2⅜ pollici sono 2,375 pollici.",
          "Usa la risoluzione richiesta dal tuo progetto. Per la stampa, verifica i PPI dell’immagine richiesti.",
          "Calcola ogni dimensione separatamente. Per un’immagine, converti sia la larghezza sia l’altezza con la stessa risoluzione.",
        ],
        note: "Annota la risoluzione insieme al risultato: «1200 px a 300 PPI» fornisce più contesto di «1200 px» da solo.",
      },
      formula: {
        heading: "Formula di conversione ed esempi",
        main: "Pixel = Pollici × PPI",
        dpiLead: "Nei calcolatori che chiamano DPI la risoluzione dell’immagine, di solito si scrive così:",
        dpiMain: "Pixel = Pollici × DPI",
        explain: "Qui i pollici sono la lunghezza fisica, PPI è il numero di pixel dell’immagine per pollice e i pixel (px) sono il conteggio risultante lungo quella dimensione.",
        note: "PPI e DPI hanno significati tecnici diversi: i PPI descrivono i pixel dell’immagine, mentre i DPI descrivono i punti della stampante. Per le dimensioni dell’immagine, usa i PPI richiesti invece dei DPI hardware dichiarati dalla stampante.",
        whLead: "Per larghezza e altezza:",
        wh: ["Larghezza in px = larghezza in pollici × PPI", "Altezza in px = altezza in pollici × PPI"],
        examples: [
          {
            heading: "Esempio 1: una lunghezza CSS di 2 pollici",
            lead: "Il CSS definisce 1 in = 96 px, quindi:",
            math: ["2 × 96 = 192 px CSS"],
            after: [
              "Si tratta di una relazione tra unità CSS. Non garantisce che l’elemento misuri due pollici fisici su ogni schermo.",
            ],
          },
          {
            heading: "Esempio 2: una pagina di 8,5 × 11 pollici a 300 PPI",
            lead: "Converti le dimensioni separatamente:",
            math: ["Larghezza: 8,5 × 300 = 2550 px", "Altezza: 11 × 300 = 3300 px"],
            after: [
              "Il risultato è 2550 × 3300 px, espresso come larghezza × altezza. L’esempio presuppone che l’immagine occupi l’intera pagina, senza abbondanza aggiuntiva.",
            ],
          },
          {
            heading: "Esempio 3: una misura frazionaria a 150 PPI",
            lead: "Per una lunghezza di 2⅜ pollici:",
            math: ["2,375 × 150 = 356,25 px"],
            after: [
              "Il risultato matematico è esattamente 356,25 px. Se ti serve una dimensione in pixel interi, arrotondando al pixel più vicino ottieni 356 px. Se una specifica richiede almeno il conteggio calcolato, arrotonda invece per eccesso a 357 px.",
            ],
          },
        ],
        closing: "Mantieni la piena precisione durante il calcolo e arrotonda solo il risultato finale.",
      },
      reference: {
        heading: "Tabella di riferimento da pollici a pixel",
        intro:
          "Trova la tua misura nella colonna di sinistra, poi leggi lungo la riga fino alla risoluzione richiesta. Tutti i valori di conversione sono in pixel (px) ed esatti.",
        dpiNote:
          "Qui le intestazioni DPI indicano la [risoluzione dell’immagine in PPI](print), non la risoluzione hardware della stampante.",
        table: homeTable("it", { corner: "Misura (pollici)", col: "{ppi} DPI" }),
        caption: "Pollici in pixel a 72, 96, 150 e 300 DPI",
        after:
          "Ad esempio, un’immagine larga 4 pollici × alta 6 pollici a 300 PPI richiede 1200 × 1800 px. Cerca larghezza e altezza separatamente.",
      },
      guide: { eyebrow: "Guida alla risoluzione", title: "Scegliere la", highlight: "risoluzione giusta" },
      choosing: {
        paragraphs: [
          "Per la stampa, usa la risoluzione dell’immagine indicata dal tuo fornitore di stampa. 300 PPI è un obiettivo comune per stampe dettagliate, ma il valore adatto dipende dal processo di stampa, dall’immagine di partenza e dalla distanza di visione. Un numero più alto, da solo, non garantisce un risultato migliore.",
          "Per il layout CSS, usa la relazione fissa di 96 px per pollice CSS. Per una misura fisica sullo schermo servono la reale densità di pixel del display e il fattore di scala; 96 non è un valore PPI universale dei monitor.",
        ],
        cardsLead: "Tieni presenti questi limiti pratici:",
        cards: [
          {
            heading: "Mantieni le proporzioni",
            text:
              "Usare gli stessi PPI per larghezza e altezza ne conserva il rapporto prima dell’arrotondamento ai pixel interi. Un’immagine di partenza con proporzioni diverse può richiedere un ritaglio o dei bordi.",
          },
          {
            heading: "Verifica l’area dell’immagine prevista",
            text:
              "Formato della carta, dimensioni dell’immagine e un file di stampa con abbondanza possono avere dimensioni diverse.",
          },
          {
            heading: "Separa il calcolo dalla modifica dell’immagine",
            text:
              "Calcolare un numero di pixel maggiore non aggiunge dettagli a un’immagine esistente. Cambiarne i PPI senza ricampionarla modifica le dimensioni di stampa previste lasciando invariate le dimensioni in pixel.",
          },
        ],
      },
      browse: "Sfoglia per argomento",
      faqDescription: "Risposte alle domande più comuni sulla conversione da pollici a pixel.",
      faqs: [
        {
          question: "Posso convertire pollici in pixel senza conoscere DPI o PPI?",
          answer:
            "Senza una risoluzione non esiste un’unica conversione fisica da pollici a pixel. Ottieni i PPI richiesti o dichiara un’ipotesi esplicita. Le lunghezze CSS sono un caso definito: un pollice CSS equivale a 96 pixel CSS.",
        },
        {
          question: "Come riconverto i pixel in pollici?",
          answer:
            "Usa Pollici = Pixel ÷ PPI, con un valore di PPI positivo. Ad esempio, 1800 px ÷ 300 PPI = 6 pollici. Calcola larghezza e altezza separatamente per trovare le dimensioni di stampa di un’immagine.",
        },
        {
          question: "Raddoppiare la risoluzione raddoppia il numero totale di pixel?",
          answer:
            "Raddoppia ogni dimensione a parità di misura fisica, quindi il numero totale di pixel diventa quattro volte maggiore. Un’immagine di 4 × 6 pollici misura 600 × 900 px a 150 PPI e 1200 × 1800 px a 300 PPI: 540.000 pixel contro 2.160.000 pixel.",
        },
      ],
    },
    sitemap: {
      label: "Mappa del sito",
      h1: "Mappa del sito",
      description: "L’elenco di tutte le pagine di Inches to Pixel: convertitori, guide, tabelle di riferimento e informazioni sul sito.",
      intro: "Tutte le pagine di Inches to Pixel in un unico posto. Scegli una pagina per aprirla o cambia lingua qui sotto.",
      tools: "Convertitori e guide",
      info: "Informazioni sul sito",
      languages: "Altre lingue",
    },
    info: {
      about: {
        h1: "Chi siamo",
        description:
          "Inches to Pixel è uno strumento gratuito per convertire pollici in pixel a qualsiasi PPI, con calcolatori, tabelle di riferimento e spiegazioni chiare per stampa e schermo.",
        intro:
          "Inches to Pixel (InchestoPixel.com) è uno strumento online gratuito che converte misure fisiche in dimensioni in pixel. Aiuta designer, fotografi, sviluppatori e chiunque prepari immagini per la stampa o lo schermo a sapere esattamente quanti pixel servono.",
        sections: [
          {
            heading: "Cosa offriamo",
            blocks: [
              {
                type: "list",
                items: [
                  "Un convertitore da pollici a pixel per lunghezze singole e dimensioni complete larghezza × altezza.",
                  "Calcolatori per software, stampa e foto, e formati di carta comuni.",
                  "Tabelle di riferimento e una tabella di conversione completa da 1/8 a 96 pollici.",
                  "Spiegazioni chiare su PPI, DPI e pixel CSS, con esempi svolti.",
                ],
              },
            ],
          },
          {
            heading: "Come calcoliamo",
            blocks: [
              {
                type: "p",
                text: "Ogni risultato si basa su una sola formula: pixel = pollici × PPI. Le nostre tabelle sono calcolate con la stessa formula, quindi i numeri coincidono su tutte le pagine. Gli esempi mostrano risultati esatti e indicano chiaramente quando un valore è stato arrotondato.",
              },
            ],
          },
          {
            heading: "Il nostro approccio",
            blocks: [
              {
                type: "p",
                text: "Le dimensioni in pixel dipendono dalla risoluzione scelta, perciò non presentiamo mai un unico valore come universale. Spieghiamo la differenza tra risoluzione dell’immagine (PPI) e risoluzione della stampante (DPI) e ti invitiamo a seguire i requisiti precisi del tuo stampatore o della piattaforma su cui carichi l’immagine.",
              },
            ],
          },
          {
            heading: "Gratuito e disponibile in molte lingue",
            blocks: [
              {
                type: "p",
                text: "Il sito è gratuito, non richiede un account e funziona su smartphone, tablet e computer. È disponibile in inglese, spagnolo, russo, francese, tedesco, italiano, portoghese, indonesiano, arabo e svedese, con modalità chiara e scura.",
              },
            ],
          },
          {
            heading: "La tua privacy",
            blocks: [
              {
                type: "p",
                text: "Il convertitore funziona nel tuo browser e i valori inseriti non ci vengono inviati né vengono salvati. La nostra Informativa sulla privacy spiega i dettagli.",
              },
            ],
          },
        ],
      } as InfoText,
      contact: {
        h1: "Contatti",
        description:
          "Contatta Inches to Pixel per domande, correzioni o idee. Invia un messaggio con il modulo o scrivi a contact@inchestopixel.com.",
        intro:
          "Hai una domanda sulla conversione da pollici a pixel, hai trovato un errore o hai un’idea per il sito? Inviaci un messaggio con il modulo qui sotto e ti risponderemo via email.",
        sections: [],
      } as InfoText,
      privacy: {
        h1: "Informativa sulla privacy",
        description:
          "Come Inches to Pixel gestisce le informazioni: il convertitore funziona nel browser, non ci sono account e gli unici dati personali che riceviamo sono quelli inviati con il modulo di contatto.",
        intro:
          "Questa Informativa sulla privacy spiega quali informazioni tratta Inches to Pixel (InchestoPixel.com) quando usi il sito. In breve: il convertitore funziona nel tuo browser, non ci sono account e gli unici dati personali che riceviamo sono quelli che scegli di inviarci con il modulo di contatto.",
        sections: [
          {
            heading: "Informazioni che inserisci",
            blocks: [
              {
                type: "p",
                text: "I valori che digiti nei convertitori, come pollici, pixel e DPI, vengono calcolati nel tuo browser. Non ci vengono inviati e non sono memorizzati sui nostri server.",
              },
            ],
          },
          {
            heading: "Messaggi che ci invii",
            blocks: [
              {
                type: "p",
                text: "Se usi il modulo di contatto, riceviamo il tuo nome, il tuo indirizzo email e il tuo messaggio. Li usiamo solo per leggere il messaggio e risponderti, e li conserviamo solo per il tempo necessario a quella conversazione.",
              },
              {
                type: "p",
                text: "I messaggi arrivano nella nostra casella tramite il nostro fornitore di servizi email, Resend, che li tratta per nostro conto al solo scopo di consegnarli. Se ci scrivi direttamente via email, il tuo messaggio viene gestito allo stesso modo dal nostro fornitore di posta.",
              },
            ],
          },
          {
            heading: "Informazioni salvate sul tuo dispositivo",
            blocks: [
              {
                type: "p",
                text: "Se passi dalla modalità chiara a quella scura, il sito salva la scelta nella memoria locale del browser, così alla visita successiva viene usato lo stesso tema. Questa impostazione resta sul tuo dispositivo, non ci viene inviata e non serve a identificarti. Puoi eliminarla in qualsiasi momento cancellando i dati del sito nel browser.",
              },
              { type: "p", text: "Il sito non usa cookie pubblicitari o di tracciamento." },
            ],
          },
          {
            heading: "Informazioni raccolte automaticamente",
            blocks: [
              {
                type: "p",
                text: "Come la maggior parte dei siti, i server che distribuiscono le nostre pagine possono registrare informazioni tecniche standard nei log, come indirizzo IP, tipo di browser, pagina richiesta e ora della richiesta. Queste informazioni servono a fornire il sito, proteggerlo e risolvere i problemi. Non le usiamo per creare profili dei visitatori.",
              },
            ],
          },
          {
            heading: "Analisi, pubblicità e terze parti",
            blocks: [
              {
                type: "p",
                text: "Al momento il sito non usa strumenti di analisi, reti pubblicitarie o tracciamento dei social network. I caratteri sono forniti dal nostro sito, quindi caricare una pagina non invia le tue informazioni a un fornitore di font. Non vendiamo né condividiamo dati personali. Se questo cambierà, aggiorneremo l’informativa prima che la modifica abbia effetto.",
              },
            ],
          },
          {
            heading: "Privacy dei minori",
            blocks: [
              {
                type: "p",
                text: "Il sito è uno strumento di uso generale. Non raccoglie consapevolmente dati personali di minori.",
              },
            ],
          },
          {
            heading: "Le tue scelte",
            blocks: [
              {
                type: "p",
                text: "Se ci hai scritto e vuoi che cancelliamo il tuo messaggio, invia un’email a contact@inchestopixel.com e lo elimineremo. A parte i messaggi di contatto, non raccogliamo dati personali tramite il sito, quindi di norma non c’è nulla da consultare, correggere o cancellare. Puoi eliminare in qualsiasi momento l’impostazione del tema salvata nel browser.",
              },
            ],
          },
          {
            heading: "Modifiche a questa informativa",
            blocks: [
              {
                type: "p",
                text: "Possiamo aggiornare questa Informativa sulla privacy quando il sito cambia. La data in cima a questa pagina indica l’ultimo aggiornamento.",
              },
            ],
          },
        ],
      } as InfoText,
    },
    hubs: {
      software: {
        nav: "Software",
        h1: "Da pollici a pixel nei software",
        seoTitle: "Da pollici a pixel nei software: guida alla conversione PPI",
        description:
          "Converti pollici in pixel con i PPI del tuo progetto. Esempi svolti e spiegazioni su come dimensioni d’immagine, ricampionamento e impostazioni di esportazione influenzano il risultato.",
        answer:
          "Per convertire pollici in pixel, moltiplica la misura in pollici per i pixel per pollice (PPI) richiesti. Un pollice equivale a 300 px a 300 PPI o a 96 px a 96 PPI. Nei software usa la risoluzione richiesta dall’output, non un valore predefinito presunto universale.",
        sections: [
          {
            heading: "Come convertire le tue dimensioni",
            blocks: [
              {
                type: "steps",
                items: [
                  "Individua la larghezza o l’altezza necessaria in pollici.",
                  "Scegli i PPI richiesti per quell’output. Per la stampa, verifica la risoluzione d’immagine indicata dallo stampatore.",
                  "Calcola il numero di pixel con la misura in pollici e i PPI.",
                  "Ripeti per l’altra dimensione con gli stessi PPI.",
                ],
              },
              {
                type: "note",
                text: "Per un’immagine esistente, mantieni le proporzioni. Se larghezza e altezza richieste hanno proporzioni diverse, ritaglia l’immagine o aggiungi spazio intorno invece di deformarla.",
              },
            ],
          },
          {
            heading: "Formula ed esempi",
            blocks: [
              { type: "math", lines: ["Pixel = Pollici × PPI"], large: true },
              {
                type: "list",
                items: [
                  "Pixel (px): il numero di pixel dell’immagine lungo una dimensione.",
                  "Pollici (in): la lunghezza fisica prevista di quella dimensione.",
                  "PPI: il numero di pixel dell’immagine per pollice a quella dimensione.",
                ],
              },
              { type: "p", text: "Il calcolo si applica separatamente a larghezza e altezza." },
              {
                type: "sub",
                heading: "Un’immagine di 4 × 6 pollici a 300 PPI",
                blocks: [
                  { type: "math", lines: ["Larghezza: 4 × 300 = 1.200 px", "Altezza: 6 × 300 = 1.800 px"] },
                  {
                    type: "p",
                    text: "Le dimensioni di destinazione sono 1.200 × 1.800 px, senza abbondanza o bordi aggiuntivi.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Un’immagine di 8 × 10 pollici a 150 PPI",
                blocks: [
                  { type: "math", lines: ["Larghezza: 8 × 150 = 1.200 px", "Altezza: 10 × 150 = 1.500 px"] },
                  {
                    type: "p",
                    text: "Il risultato è 1.200 × 1.500 px. Questo esempio usa 150 PPI come requisito indicato, non come raccomandazione per ogni lavoro di stampa.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Una misura decimale",
                blocks: [
                  { type: "p", text: "Per una larghezza di 2,125 pollici a 300 PPI:" },
                  { type: "math", lines: ["2,125 × 300 = 637,5 px"] },
                  {
                    type: "p",
                    text: "Il risultato matematico è esatto, ma un’immagine raster richiede una larghezza intera. Arrotondando al pixel più vicino, usa 638 px. A 300 PPI corrispondono a circa 2,127 pollici.",
                  },
                ],
              },
              {
                type: "note",
                text: "Arrotonda alla fine del calcolo. Se una specifica di produzione fissa un numero minimo di pixel, arrotonda per eccesso quando serve.",
              },
            ],
          },
          {
            heading: "Tabella di conversione rapida",
            blocks: [
              {
                type: "p",
                text: "Questi valori sono esatti per i PPI indicati. Le colonne sono esempi di calcolo, non impostazioni predefinite dei software.",
              },
              {
                type: "table",
                caption: "Pollici in pixel a 96, 150 e 300 PPI",
                table: softwareTable("it", {
                  corner: "Lunghezza (pollici)",
                  cols: ["A 96 PPI (px)", "A 150 PPI (px)", "A 300 PPI (px)"],
                }),
              },
            ],
          },
          {
            heading: "Applica il risultato nel tuo software",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: distingui ridimensionamento e ricampionamento",
                blocks: [
                  {
                    type: "p",
                    text: "Prima di modificare, confronta le dimensioni in pixel di destinazione con quelle dell’immagine attuale.",
                  },
                  {
                    type: "p",
                    text: "Con il ricampionamento disattivato, cambiare i PPI mantiene il numero di pixel e cambia la dimensione di stampa prevista. Con il ricampionamento attivo, cambiare dimensione o risoluzione può aggiungere o togliere pixel. Mantieni larghezza e altezza proporzionali quando ridimensioni. Adobe spiega queste relazioni nella sua guida su ridimensionamento e ricampionamento.",
                  },
                  {
                    type: "p",
                    text: "Aumentare solo i PPI non crea dettaglio aggiuntivo. Ingrandire tramite ricampionamento aggiunge pixel calcolati, ma non recupera il dettaglio assente nell’originale.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Illustrator: controlla la risoluzione di esportazione raster",
                blocks: [
                  {
                    type: "p",
                    text: "La grafica vettoriale non ha un numero fisso di pixel. Quando la esporti in un formato raster come PNG o JPEG, la dimensione fisica della grafica e la risoluzione di esportazione determinano le dimensioni di output.",
                  },
                  {
                    type: "p",
                    text: "Per esempio, un’area di esportazione larga 4 pollici a 300 PPI richiede 1.200 px di larghezza. Controlla le dimensioni del file esportato, soprattutto se l’esportazione include margini o limiti aggiuntivi. Le impostazioni disponibili in Illustrator dipendono dal formato di esportazione.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Figma: tieni conto della scala di esportazione",
                blocks: [
                  {
                    type: "p",
                    text: "Per una risorsa raster, calcola prima i pixel di output necessari, poi considera la scala di esportazione. Un frame largo 600 pixel esportato a 2× produce un’immagine larga 1.200 pixel. Non applicare un altro moltiplicatore se il frame ha già le dimensioni di output. Consulta i formati e le impostazioni di esportazione di Figma.",
                  },
                  {
                    type: "p",
                    text: "Per un’immagine larga 4 pollici destinata alla stampa a 300 PPI, l’obiettivo è 1.200 px di larghezza, qualunque sia la combinazione di frame e scala usata.",
                  },
                ],
              },
            ],
          },
          {
            heading: "Evita gli errori di conversione più comuni",
            blocks: [
              {
                type: "sub",
                heading: "PPI e DPI indicano cose diverse",
                blocks: [
                  {
                    type: "p",
                    text: "I PPI misurano i pixel d’immagine per pollice; i DPI in genere misurano i punti per pollice di una stampante. Se una specifica di stampa usa «DPI» per un’immagine, verifica se intende i PPI d’immagine richiesti. Non usare automaticamente la risoluzione hardware della stampante come valore del convertitore.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "I pixel CSS sono unità logiche",
                blocks: [
                  {
                    type: "p",
                    text: "Il CSS definisce 1 pollice come 96 pixel CSS. Ciò non significa che ogni immagine debba avere 96 PPI, né che un elemento di un pollice CSS misuri un pollice fisico su ogni schermo. Gli schermi ad alta densità possono usare più pixel del dispositivo per un pixel CSS. Consulta la spiegazione del W3C sulle unità CSS.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Controlla l’output finale, non solo la dimensione del documento",
                blocks: [
                  {
                    type: "p",
                    text: "Quando prepari un’immagine per Canva, Procreate, Paint, InDesign, Word, PowerPoint o Presentazioni Google, distingui tra le dimensioni in pixel dell’immagine e la sua dimensione una volta inserita. Verifica le dimensioni finali e la dimensione di stampa prevista invece di presumere che il nome del programma determini la conversione.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "Quali PPI devo usare?",
            answer:
              "Usa la risoluzione richiesta dal tuo flusso di output. Per la stampa, chiedi allo stampatore. Per una risorsa a schermo indicata in pixel, usa direttamente quelle dimensioni; la conversione dai pollici può essere superflua.",
          },
          {
            question: "Perché la stessa immagine appare di dimensioni diverse in app diverse?",
            answer:
              "Un’app può adattare l’immagine alla pagina, mostrarla a un certo livello di zoom o usare i metadati di risoluzione per stabilirne la dimensione inserita. La dimensione apparente non indica da sola se sono cambiate le dimensioni in pixel.",
          },
          {
            question: "Posso calcolare pollici in pixel in Excel o Fogli Google?",
            answer:
              "Sì. Se la cella A2 contiene i pollici e B2 i PPI, usa:\n=A2*B2\nPer arrotondare una misura positiva al pixel intero più vicino, usa (in Excel in italiano):\n=ARROTONDA(A2*B2;0)\nQuesto calcola una dimensione in pixel; non ridimensiona un’immagine né cambia la larghezza di una colonna.",
          },
        ],
      } as HubText,
      // Content: Content/Inches to Pixels for Images.docx
      print: {
        nav: "Stampa e foto",
        h1: "Convertitore da pollici a pixel per stampa e foto",
        description:
          "Converti pollici in pixel per stampe e foto ai PPI richiesti. Formula, esempi svolti e i formati 4×6, 5×7, 8×10 e 8,5×11 in pixel.",
        answer:
          "Converti pollici in pixel per immagini e foto con la risoluzione richiesta in pixel per pollice (PPI). Pixel = pollici × PPI, quindi 1 pollice corrisponde a 300 pixel a 300 PPI o a 150 pixel a 150 PPI. Senza una risoluzione indicata, un pollice non ha un valore fisso in pixel.",
        sections: [
          {
            heading: "Come convertire pollici in pixel",
            blocks: [
              {
                type: "steps",
                items: [
                  "Stabilisci la larghezza e l’altezza di stampa previste in pollici.",
                  "Scegli la risoluzione d’immagine richiesta dallo stampatore o dal progetto.",
                  "Calcola ogni dimensione con lo stesso valore di PPI.",
                  "Usa la larghezza e l’altezza in pixel ottenute per preparare l’immagine.",
                ],
              },
              {
                type: "note",
                text: "Mantieni larghezza e altezza nell’ordine giusto: una foto orizzontale è più larga che alta, mentre una foto verticale è più alta che larga.",
              },
            ],
          },
          {
            heading: "Formula ed esempi svolti",
            blocks: [
              { type: "math", lines: ["Pixel = pollici × PPI"], large: true },
              { type: "p", text: "Per un’immagine completa:" },
              {
                type: "math",
                lines: ["Larghezza in pixel = larghezza in pollici × PPI", "Altezza in pixel = altezza in pollici × PPI"],
              },
              {
                type: "p",
                text: "«Pollici» indica la misura fisica prevista. «PPI» significa pixel per pollice. Il risultato è il numero di pixel lungo ogni lato, assumendo la stessa densità di pixel in orizzontale e in verticale.",
              },
              {
                type: "sub",
                heading: "Una foto di 6 × 4 pollici a 300 PPI",
                blocks: [
                  { type: "math", lines: ["Larghezza: 6 × 300 = 1.800 pixel", "Altezza: 4 × 300 = 1.200 pixel"] },
                  { type: "p", text: "Le dimensioni d’immagine necessarie sono 1.800 × 1.200 pixel." },
                ],
              },
              {
                type: "sub",
                heading: "Un’immagine di 8 × 10 pollici a 150 PPI",
                blocks: [
                  { type: "math", lines: ["Larghezza: 8 × 150 = 1.200 pixel", "Altezza: 10 × 150 = 1.500 pixel"] },
                  {
                    type: "p",
                    text: "Il risultato è 1.200 × 1.500 pixel. A 300 PPI, lo stesso formato di stampa richiede 2.400 × 3.000 pixel: il doppio dei pixel su ogni lato.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Una misura in frazioni di pollice",
                blocks: [
                  { type: "p", text: "Per un lato di 2,125 pollici a 300 PPI:" },
                  { type: "math", lines: ["2,125 × 300 = 637,5 pixel"] },
                  {
                    type: "p",
                    text: "Un’immagine usa pixel interi, quindi arrotondando al pixel intero più vicino si ottengono 638 pixel. A 300 PPI corrispondono a circa 2,1267 pollici.",
                  },
                ],
              },
              {
                type: "note",
                text: "Arrotonda solo dopo la moltiplicazione. Se una specifica di stampa fissa un numero minimo di pixel, arrotonda per eccesso quando serve. Segui le dimensioni esatte in pixel fornite dal tuo stampatore.",
              },
            ],
          },
          {
            heading: "Formati di stampa comuni in pixel",
            blocks: [
              {
                type: "p",
                text: "Tutti i valori sono esatti per le dimensioni e i PPI indicati. Le misure sono larghezza × altezza ed escludono bordi e abbondanze.",
              },
              {
                type: "table",
                caption: "Formati di stampa comuni in pixel a 150, 300 e 600 PPI",
                table: printTable("it", {
                  corner: "Formato di stampa (pollici)",
                  cols: ["A 150 PPI (pixel)", "A 300 PPI (pixel)", "A 600 PPI (pixel)"],
                  row: "{w} × {h}",
                }),
              },
              { type: "p", text: "Per l’orientamento orizzontale, inverti larghezza e altezza." },
            ],
          },
          {
            heading: "Preparare le immagini per la stampa",
            blocks: [
              {
                type: "sub",
                heading: "Usa i PPI dell’immagine, non i DPI della stampante",
                blocks: [
                  {
                    type: "p",
                    text: "I PPI indicano quanti pixel d’immagine sono assegnati a ogni pollice stampato. I DPI indicano i punti per pollice prodotti dalla stampante. Una stampante può usare più punti per riprodurre un solo pixel, quindi la sua risoluzione DPI hardware non è il valore da inserire automaticamente nel calcolo delle dimensioni.",
                  },
                  {
                    type: "p",
                    text: "Usa la risoluzione d’immagine richiesta per il tuo lavoro. Valori come 72, 96, 150, 300 o 600 PPI danno risultati diversi; nessuno è un fattore di conversione universale.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Mantieni le proporzioni della foto",
                blocks: [
                  {
                    type: "p",
                    text: "Mantieni il rapporto originale tra larghezza e altezza quando ridimensioni una foto. Cambiare larghezza e altezza separatamente può deformare volti e altri soggetti.",
                  },
                  {
                    type: "p",
                    text: "Se le proporzioni della foto non corrispondono al formato di stampa, ritagliala oppure mantieni l’intera foto con dei bordi. Per esempio, una foto 6 × 4 ha un rapporto 3:2, mentre una stampa orizzontale 10 × 8 ha un rapporto 5:4. Per riempire quella stampa mantenendo le proporzioni dell’immagine bisogna ritagliare.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Controlla l’immagine originale prima di ingrandirla",
                blocks: [
                  {
                    type: "p",
                    text: "Le dimensioni calcolate descrivono un obiettivo. Non stabiliscono se una foto esistente contiene abbastanza dettaglio.",
                  },
                  {
                    type: "p",
                    text: "Modificare i metadati PPI senza ricampionare lascia invariate le dimensioni reali in pixel. Il ricampionamento aggiunge o toglie pixel, ma aumentarne il numero non recupera automaticamente il dettaglio mancante.",
                  },
                  { type: "p", text: "La nitidezza della stampa dipende anche dalla messa a fuoco, dalla compressione e dalla qualità dell’immagine di partenza." },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "Quanto grande posso stampare una foto esistente?",
            answer:
              "Dividi ogni dimensione in pixel per i PPI previsti:\nDimensione di stampa in pollici = pixel ÷ PPI\nUn’immagine di 3.000 × 2.400 pixel corrisponde a 10 × 8 pollici a 300 PPI, oppure a 20 × 16 pollici a 150 PPI, prima di ritagli o ridimensionamenti in stampa. PPI più bassi distribuiscono gli stessi pixel su un’area più ampia.",
          },
          {
            question: "La mia immagine verrà stampata alla dimensione che vedo sullo schermo?",
            answer:
              "Non necessariamente. La dimensione a schermo dipende dal display e dal livello di zoom. La dimensione di stampa dipende dalle dimensioni in pixel, dalla risoluzione di stampa scelta e da eventuali ridimensionamenti applicati in stampa. Controlla le dimensioni fisiche previste nelle impostazioni di stampa.",
          },
          {
            question: "Le dimensioni in pixel indicano la dimensione del file?",
            answer:
              "No. Le dimensioni in pixel descrivono larghezza e altezza dell’immagine, mentre la dimensione del file misura lo spazio occupato in byte, KB o MB. Dipende anche da formato, compressione, contenuto dell’immagine e profondità di colore.\nLe immagini JPEG, PNG, TIFF e WebP hanno tutte dimensioni in pixel. Da sole, queste dimensioni non stabiliscono una dimensione di stampa fisica.",
          },
        ],
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Formati",
        h1: "Formati comuni in pixel",
        seoTitle: "Formati comuni in pixel a 72, 96, 150 e 300 PPI",
        description:
          "Formati A4, US Letter, Tabloid e Half Letter in pixel a 72, 96, 150 e 300 PPI, con formule di conversione e consigli per preparare la stampa.",
        answer:
          "A 300 PPI, il formato US Letter misura 2550 x 3300 pixel e l’A4 2480 x 3508 pixel. Usa la tabella qui sotto per trovare le dimensioni in pixel dei formati di carta più comuni, oppure calcola un formato personalizzato partendo da larghezza, altezza e risoluzione.",
        sections: [
          {
            heading: "Formati di carta comuni in pixel",
            blocks: [
              {
                type: "p",
                text: "Tutte le dimensioni sono larghezza x altezza in orientamento verticale. PPI significa pixel per pollice; gli strumenti di conversione spesso chiamano questa impostazione DPI.",
              },
              {
                type: "table",
                caption: "Formati di carta comuni in pixel a 72, 96, 150 e 300 PPI",
                table: paperTable("it", {
                  corner: "Formato carta",
                  inches: "Pollici",
                  names: ["US Letter", "A4", "Tabloid", "Half Letter", "Personalizzato"],
                }),
              },
              {
                type: "p",
                text: "*L’A4 misura esattamente 210 x 297 mm. Le sue misure in pollici sono approssimative. I valori in pixel della tabella usano le misure in millimetri e sono arrotondati al pixel intero più vicino.",
              },
            ],
          },
          {
            heading: "Come convertire pollici in pixel",
            blocks: [
              { type: "p", text: "Moltiplica ogni dimensione in pollici per la risoluzione d’immagine richiesta:" },
              {
                type: "math",
                lines: ["Larghezza in pixel = larghezza in pollici x PPI", "Altezza in pixel = altezza in pollici x PPI"],
              },
              {
                type: "p",
                text: "Per una pagina di 8,5 x 11 pollici a 300 PPI: 8,5 x 300 = 2550 pixel di larghezza e 11 x 300 = 3300 pixel di altezza. Per misure in millimetri, usa pixel = millimetri ÷ 25,4 x PPI.",
              },
            ],
          },
          {
            heading: "Quale risoluzione usare?",
            blocks: [
              {
                type: "p",
                text: "Per molte stampe di alta qualità, 300 PPI è un buon punto di partenza. Segui le specifiche del tuo stampatore; le stampe grandi viste da lontano possono richiedere meno risoluzione.",
              },
              {
                type: "p",
                text: "Per siti web e grafica digitale, scegli dimensioni in pixel adatte al display o alla piattaforma previsti. Il CSS definisce 1 pollice come 96 pixel CSS, ma ciò non significa che ogni schermo abbia 96 pixel fisici per pollice. Né 72 né 96 PPI sono un requisito universale per le immagini web.",
              },
            ],
          },
          {
            heading: "Scegliere il formato di carta giusto",
            blocks: [
              {
                type: "sub",
                heading: "US Letter e 8 x 11 pollici",
                blocks: [
                  {
                    type: "p",
                    text: "Il formato US Letter misura 8,5 x 11 pollici. Una vera pagina di 8 x 11 pollici è più stretta e richiede 2400 x 3300 pixel a 300 PPI. Verifica il formato di carta previsto prima di creare il file.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Carta A4",
                blocks: [
                  {
                    type: "p",
                    text: "L’A4 misura 210 x 297 mm ed è più stretto e più alto del US Letter. Calcola partendo dai millimetri per evitare errori di arrotondamento: 210 ÷ 25,4 x 300 si arrotonda a 2480 pixel. Moltiplicando invece la larghezza arrotondata di 8,27 pollici per 300 si ottengono 2481 pixel.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloid e Half Letter",
                blocks: [
                  {
                    type: "p",
                    text: "Il Tabloid misura 11 x 17 pollici e ha il doppio della superficie del US Letter. L’Half Letter misura 5,5 x 8,5 pollici e ne ha la metà. Usa la tabella per scegliere la risoluzione del tuo layout.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "DPI e PPI sono la stessa cosa?",
            answer:
              "No. I PPI indicano i pixel d’immagine per pollice, mentre i DPI indicano i punti che una stampante può produrre per pollice. Per convertire pollici in pixel, usa i PPI d’immagine previsti anche se lo strumento chiama quel campo DPI.",
          },
          {
            question: "Come calcolo le dimensioni in orizzontale?",
            answer:
              "Inverti larghezza e altezza. A 300 PPI, il US Letter in orizzontale misura 3300 x 2550 pixel e il Tabloid in orizzontale 5100 x 3300 pixel.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("it", {
        nav: "Tabella",
        h1: "Tabella di conversione da pollici a pixel",
        seoTitle: "Tabella di conversione pollici in pixel (72, 96, 150, 300 DPI)",
        description:
          "Tabella da pollici a pixel da 1/8 di pollice a 96 pollici a 72, 96, 150 e 300 DPI, con le conversioni più comuni e la formula Pixel = Pollici × DPI.",
        answer: "Formula: Pixel = Pollici × DPI",
        chart: {
          heading: "Pollici in pixel a 72, 96, 150 e 300 DPI",
          caption: "Tabella di conversione da pollici a pixel a 72, 96, 150 e 300 DPI",
          corner: "Pollici",
          col: "{dpi} DPI (px)",
          eighth: "1/8 ({v})",
        },
        common: {
          heading: "Conversioni comuni da pollici a pixel",
          items: ["1/8 di pollice", "1 pollice", "2 pollici", "2,5 pollici", "3 pollici", "4 pollici", "6 pollici", "8,5 pollici", "11 pollici"],
          body: "{label}: {px72} px a 72 DPI, {px96} px a 96 DPI, {px150} px a 150 DPI e {px300} px a 300 DPI.",
        },
        faq: [
          {
            question: "Quanti pixel ci sono in un pollice?",
            answer:
              "Dipende dai DPI. Un pollice corrisponde a 72 px a 72 DPI, 96 px a 96 DPI, 150 px a 150 DPI e 300 px a 300 DPI.",
          },
          {
            question: "Come si convertono i pollici in pixel?",
            answer:
              "Moltiplica il numero di pollici per i DPI. Ad esempio, {#8.5} pollici a 300 DPI sono {#8.5} × 300 = {#2550} px.",
          },
          {
            question: "Come si convertono i pixel in pollici?",
            answer:
              "Dividi il numero di pixel per i DPI. Ad esempio, {#1200} px a 300 DPI sono {#1200} ÷ 300 = 4 pollici.",
          },
          {
            question: "Quali DPI usare per schermi e web?",
            answer:
              "Usa 96 DPI per il web e il CSS, perché il CSS definisce 96 px per pollice. Alcuni strumenti di grafica e software meno recenti usano 72 DPI come standard.",
          },
          {
            question: "Quali DPI usare per la stampa?",
            answer:
              "300 DPI è lo standard per stampe nitide e di alta qualità. 150 DPI spesso bastano per poster e striscioni di grandi dimensioni visti da lontano.",
          },
          {
            question: "Quanti pixel misura una pagina US Letter a 300 DPI?",
            answer:
              "US Letter misura {#8.5} × 11 pollici, cioè {#2550} × {#3300} px a 300 DPI.",
          },
          {
            question: "Perché alcuni risultati hanno decimali?",
            answer:
              "Alcune conversioni non danno numeri interi, come 1/8 di pollice a 150 DPI, che corrisponde a {#18.75} px. I pixel sono unità intere, quindi il risultato di solito viene arrotondato al pixel più vicino (19 px).",
          },
          {
            question: "Cambiare i DPI cambia il numero di pixel di un’immagine?",
            answer:
              "No. I DPI indicano solo quanti pixel vengono stampati per pollice, quindi cambiano la dimensione di stampa. Le dimensioni in pixel dell’immagine restano invariate, a meno che non la ricampioni.",
          },
        ],
      }),
    },
  },
};
