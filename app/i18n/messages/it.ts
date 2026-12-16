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
      quality: { archival: "Alta qualità di stampa", proof: "Qualità di prova di stampa", screen: "Risoluzione schermo" },
      qualityInline: { archival: "alta qualità di stampa", proof: "qualità di prova di stampa", screen: "risoluzione schermo" },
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
      info: { about: "Chi siamo", contact: "Contatti", privacy: "Informativa sulla privacy", terms: "Termini di utilizzo" },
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
      rateLimited:
        "Hai inviato diversi messaggi in poco tempo. Attendi qualche minuto e riprova, oppure scrivici a",
      invalidName: "Inserisci il tuo nome.",
      invalidEmail: "Inserisci un indirizzo email valido.",
      invalidMessage: "Scrivi un messaggio di almeno 10 caratteri.",
      privacyNote: "Usiamo nome ed email solo per risponderti. Leggi la nostra",
    },
    faq: { eyebrow: "FAQ", title: "Domande", highlight: "frequenti" },
    hero: {
      badge: "Calcolatore di pixel gratuito",
      badgeRule: "Schermo e stampa",
      h1Before: "Convertitore da pollici a ",
      h1Highlight: "pixel",
      h1After: "",
      shelfTitle: "Scegli la risoluzione di destinazione (DPI / PPI)",
      tags: { standard: "Standard", fineArt: "Stampa" },
      presets: [
        { label: "Schermo base", desc: "Valore comune nelle app di immagini" },
        { label: "Standard CSS", desc: "CSS W3C e Windows al 100%" },
        { label: "Stampa bozza", desc: "Prove e poster grandi" },
        { label: "Stampa di qualità", desc: "Foto, libri e visione ravvicinata" },
        { label: "Smartphone ad alta densità", desc: "es. schermo di iPhone 11 Pro" },
      ],
      equations: [
        { label: "Regola W3C", value: "1 in = 96 px", note: "standard CSS" },
        { label: "Regola di stampa", value: "1 in = 300 px", note: "a 300 DPI" },
        { label: "Conversione metrica", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Calcolatore da pollici a pixel",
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
      pixelsAt: "Dimensione in pixel",
      copyPixels: "Copia pixel",
      formulaTitle: "La formula",
      formula: "Pixel = Pollici × DPI/PPI",
      reverse: "Inversa: Pollici = Pixel ÷ DPI/PPI",
      copyCss: "Copia CSS",
    },
    visual: {
      eyebrow: "Vista in tempo reale",
      title: "Anteprima dal vivo",
      highlight: "da pollici a pixel",
      description:
        "Visualizza come le dimensioni in pollici selezionate diventano pixel al PPI scelto. Cambia la risoluzione per confrontare il risultato.",
      modeAria: "Modalità di anteprima",
      modes: { canvas: "Area", loupe: "Zoom pixel", gallery: "Stampa incorniciata" },
      zoomOut: "Riduci",
      zoomIn: "Ingrandisci",
      resetZoom: "Reimposta zoom",
      summary: "{w} per {h} pollici, {wpx} per {hpx} pixel a {dpi} DPI",
      loupeTitle: "Un pollice fisico sotto la lente",
      loupeDesc: "Come cambia la densità di pixel da 72 DPI al riferimento CSS di 96 DPI fino a una stampa a 300 DPI.",
      loupe72: "72 DPI · Bassa risoluzione",
      loupe72Note: "Bordi dei pixel grossolani visibili a occhio nudo.",
      loupe96: "96 DPI · Riferimento CSS",
      loupe96Note: "1 pollice equivale esattamente a 96 pixel CSS.",
      loupe300: "300 DPI · Stampa dettagliata",
      loupe300Note: "Dettagli fini e bordi lisci.",
      yourSetting: "La tua impostazione:",
    },
    slides: {
      eyebrow: "Spiegazione in cinque slide",
      title: "Da pollici a pixel:",
      highlight: "guida visiva",
      description:
        "Cinque brevi slide su come PPI, pixel CSS, formati di stampa e schermi ad alta densità cambiano il numero di pixel in un pollice.",
      carouselAria: "Slide da pollici a pixel",
      slide: "Slide",
      pauseAria: "Metti in pausa la presentazione automatica",
      playAria: "Avvia la presentazione automatica",
      pause: "Pausa",
      play: "Avvia",
      prev: "Slide precedente",
      next: "Slide successiva",
      slideOf: "{n} di {total}: {title}",
      axiom: "Formula:",
      calibrate: "USA QUESTE MISURE NEL CONVERTITORE",
      chooseSlide: "Scegli la slide",
      slideLabel: "Slide {n}: {title}",
      specsTitle: "Valori principali:",
      items: [
        {
          badge: "BASI DELLA DENSITÀ DI PIXEL",
          title: "Perché un pollice non ha un numero fisso di pixel",
          subtitle: "Il numero di pixel dipende dalla risoluzione scelta",
          quote: "Un pollice fisico non cambia mai, ma il numero di pixel che contiene dipende dalla risoluzione.",
          keyFormula: "Pixel = Pollici × DPI/PPI",
          description:
            "Un pollice fisico misura sempre 2,54 cm, ma un’immagine digitale non ha un numero fisso di pixel per pollice. Moltiplica la dimensione in pollici per la risoluzione in pixel per pollice (PPI, spesso chiamata DPI) per ottenere il numero di pixel.",
          specs: [
            { label: "72 DPI", value: "72 pixel" },
            { label: "96 DPI (riferimento CSS)", value: "96 pixel" },
            { label: "150 DPI", value: "150 pixel" },
            { label: "300 DPI (stampa dettagliata)", value: "300 pixel" },
            { label: "600 DPI", value: "600 pixel" },
          ],
        },
        {
          badge: "STANDARD CSS DEL W3C",
          title: "Lo standard dei 96 pixel CSS",
          subtitle: "Come CSS definisce il pollice",
          quote: "In CSS 1in corrisponde esattamente a 96px, quindi pollici e pixel CSS si convertono sempre con lo stesso rapporto.",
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
          badge: "RISOLUZIONE DI STAMPA",
          title: "300 DPI per stampe dettagliate",
          subtitle: "Un obiettivo comune per la visione ravvicinata, non una regola universale",
          quote: "300 PPI è un obiettivo molto diffuso per le stampe viste da vicino; le stampe grandi viste da più lontano spesso richiedono meno.",
          keyFormula: "Pixel necessari = Pollici di stampa × DPI/PPI",
          description:
            "Molti servizi di stampa consigliano circa 300 PPI per foto e documenti guardati tenendoli in mano. Poster e altre stampe grandi si guardano di solito da più lontano, quindi 150–240 PPI spesso risultano nitidi. I DPI di una stampante (punti di inchiostro per pollice) sono un’impostazione diversa dai PPI dell’immagine.",
          specs: [
            { label: "16 × 20\" a 300 DPI", value: "4800 × 6000 px" },
            { label: "16 × 20\" a 240 DPI", value: "3840 × 4800 px" },
            { label: "16 × 20\" a 150 DPI", value: "2400 × 3000 px" },
            { label: "Dimensione immagine a 300 DPI", value: "28,8 megapixel" },
            { label: "DPI della stampante", value: "Punti d’inchiostro, non pixel" },
          ],
        },
        {
          badge: "SCHERMI AD ALTA DENSITÀ",
          title: "Il rapporto pixel del dispositivo (DPR)",
          subtitle: "Pixel CSS e pixel fisici dello schermo",
          quote: "Un pollice CSS è sempre 96 pixel CSS; quanti pixel fisici lo disegnano dipende dallo schermo.",
          keyFormula: "Pixel del dispositivo = Pixel CSS × DPR",
          description:
            "Gli schermi ad alta densità disegnano ogni pixel CSS con più pixel fisici. L’iPhone 16 Pro ha un rapporto di pixel del dispositivo pari a 3 e circa 460 PPI, quindi una linea di 96 px CSS usa 288 pixel del dispositivo e misura circa 0,63 pollici fisici.",
          specs: [
            { label: "1 pollice CSS", value: "96 px CSS" },
            { label: "iPhone 16 Pro DPR", value: "3" },
            { label: "Pixel del dispositivo usati", value: "288 px" },
            { label: "Densità dello schermo", value: "460 PPI" },
            { label: "Lunghezza fisica", value: "≈ 0,63 in" },
          ],
        },
        {
          badge: "FORMATI DI CORNICE COMUNI",
          title: "Formati di cornice a 300 DPI",
          subtitle: "Dimensioni in pixel dei formati di stampa e cornice più diffusi",
          quote: "Scelta la risoluzione di stampa, ogni formato di cornice ha un obiettivo fisso in pixel.",
          keyFormula: "Pixel = Pollici × 300",
          description:
            "Queste sono le dimensioni in pixel necessarie per stampare i formati di cornice comuni a 300 PPI. Per stampe grandi viste da lontano, spesso basta un PPI più basso.",
          specs: [
            { label: "Stampa 8 × 10\"", value: "2400 × 3000 px" },
            { label: "Stampa 11 × 14\"", value: "3300 × 4200 px" },
            { label: "Stampa 16 × 20\"", value: "4800 × 6000 px" },
            { label: "Poster 24 × 36\"", value: "7200 × 10.800 px" },
            { label: "Stampa grande 40 × 60\"", value: "12.000 × 18.000 px" },
          ],
        },
      ],
      spectrum: {
        title: "PIXEL IN UN POLLICE A RISOLUZIONI DIVERSE",
        bars: ["72 DPI", "96 DPI (riferimento CSS)", "150 DPI", "300 DPI (stampa dettagliata)"],
        note: "A 300 DPI, un pollice contiene in larghezza più di 4 volte i pixel che a 72 DPI.",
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
        title: "RISOLUZIONE DI STAMPA BASSA E ALTA",
        printed72: "Stampato a 72 DPI",
        jagged: "Bordi seghettati visibili (aliasing)",
        archival300: "Stampato a 300 DPI",
        smooth: "Bordi lisci e nitidi",
        summary: "16 × 20 pollici a 300 DPI = 4800 × 6000 pixel (28,8 MP)",
      },
      retina: {
        title: "RAPPORTO DI PIXEL DEL DISPOSITIVO (DPR)",
        rows: [
          { name: "1x DPR", device: "Monitor a densità standard", value: "1 CSS px = 1 px del dispositivo" },
          { name: "2x DPR", device: "MacBook e iPad Retina", value: "1 CSS px = 4 px del dispositivo (2×2)" },
          { name: "3x DPR", device: "Modelli iPhone Pro", value: "1 CSS px = 9 px del dispositivo (3×3)" },
        ],
        summary: "96 px CSS su iPhone 16 Pro = ",
        summaryStrong: "288 pixel del dispositivo (≈ 0,63 in)",
      },
      framing: {
        title: "FORMATI DI CORNICE COMUNI A 300 DPI",
        sensor: "Dimensione immagine: {mp}",
        note: "Le stampe grandi (24 × 36\" e oltre) richiedono moltissimi pixel a 300 DPI. L’ingrandimento rende l’immagine più grande ma non aggiunge dettagli reali, perciò per i poster si usa spesso un PPI più basso.",
      },
    },
    presets: {
      eyebrow: "Formati predefiniti",
      title: "Formati comuni",
      highlight: "per stampa e schermo",
      description:
        "Formati comuni di stampa, carta, schermo e social media con le loro dimensioni in pixel. Scegline uno per caricarlo nel convertitore.",
      filterAria: "Filtra i formati per categoria",
      categories: {
        all: "Tutti i formati",
        art: "Foto e cornici",
        editorial: "Carta e stampa",
        device: "Schermi",
        social: "Social media",
      },
      showing: "{shown} formati su {total}",
      recommended: "{dpi} DPI consigliati",
      physicalSize: "Dimensione fisica",
      web: "96 DPI (web)",
      print: "300 DPI (stampa)",
      use: "USA QUESTO FORMATO",
      useAria: "Usa {name} a {dpi} DPI nel convertitore",
      items: [
        { name: "Stampa fotografica 8 × 10\"", description: "Formato diffuso per ritratti e foto incorniciate." },
        { name: "Stampa 11 × 14\"", description: "Formato di cornice comune per foto e stampe d’arte." },
        { name: "Stampa 16 × 20\"", description: "Stampa grande da parete per foto e opere." },
        { name: "Poster 24 × 36\"", description: "Formato standard per poster grandi." },
        { name: "Stampa grande 30 × 40\"", description: "Stampa da parete di grande formato o poster espositivo." },
        { name: "US Letter 8,5 × 11\"", description: "Formato di carta standard negli Stati Uniti e in Canada." },
        { name: "Carta A4 8,27 × 11,69\"", description: "Formato di carta internazionale (ISO 216), 210 × 297 mm." },
        { name: "Biglietto da visita 3,5 × 2\"", description: "Formato standard dei biglietti da visita negli Stati Uniti e in Canada." },
        { name: "Fotolibro quadrato 12 × 12\"", description: "Formato comune per fotolibri quadrati e pagine d’album." },
        { name: "Schermo di iPhone 16 Pro", description: "Schermo da 6,3 pollici: 1206 × 2622 px a 460 PPI." },
        { name: "Schermo di MacBook Pro da 16 pollici", description: "Schermo da 16,2 pollici: 3456 × 2234 px a 254 PPI." },
        { name: "Schermo TV 4K 55\"", description: "Pannello UHD 3840 × 2160 a circa 80 PPI." },
        { name: "Post quadrato da 1080 × 1080 px", description: "Post quadrato per i social, espresso in pollici a 96 DPI." },
        { name: "Storia o reel da 1080 × 1920 px", description: "Storia o video verticale a schermo intero (9:16)." },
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
      siteTitle: "Convertitore da pollici a pixel (in a px) - DPI/PPI personalizzabili",
      siteDescription:
        "Convertitore e calcolatore da pollici a pixel gratuito e immediato con qualsiasi DPI. Converti (in a px) a 72, 96, 150, 300 o DPI personalizzati per ottenere dimensioni esatte in pixel.",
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
        "Convertitore gratuito da pollici a pixel per schermo, stampa e qualsiasi altro uso. Converti qualsiasi dimensione con qualsiasi DPI e PPI, controlla i formati e trova i valori più comuni in un unico posto.",
      openConverter: "Apri il convertitore",
      pages: "Pagine",
      copyright: "©2026 InchestoPixel.com",
      /** Shown after the copyright; {heart} becomes a heart icon. */
      madeWith: "Fatto con {heart}",
      love: "amore",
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
          "Qui le intestazioni DPI indicano la [risoluzione dell’immagine in PPI](print), non la risoluzione hardware della stampante. Per altre lunghezze, consulta la [tabella di conversione da pollici a pixel](chart).",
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
            heading: "Fonti e standard",
            blocks: [
              {
                type: "p",
                text: "I nostri valori seguono standard pubblicati. Il rapporto fisso di 96 pixel CSS per pollice deriva dalla [specifica CSS Values and Units](https://www.w3.org/TR/css-values-3/#absolute-lengths) del W3C, che definisce anche 1 pollice come 2,54 cm, 72 punti e 6 pica. L’A4 e gli altri formati di carta A derivano dalla norma ISO 216 (l’A4 misura 210 × 297 mm). Gli esempi di dispositivi usano la risoluzione e la densità di pixel pubblicate dal produttore, come le [specifiche tecniche di iPhone 16 Pro di Apple](https://support.apple.com/en-us/121031).",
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
      terms: {
        h1: "Termini di utilizzo",
        description: "Le condizioni per usare Inches to Pixel: un convertitore gratuito fornito così com’è, come puoi usare il sito e i suoi risultati e i limiti della nostra responsabilità.",
        intro: "I presenti Termini di utilizzo si applicano all’uso di Inches to Pixel (InchestoPixel.com), compresi convertitori, calcolatori, tabelle di riferimento e guide. Leggili con attenzione. Usando il sito, accetti questi termini.",
        sections: [
          {
            heading: "Accettazione dei termini",
            blocks: [
              {
                type: "p",
                text: "Accedendo al sito o usandolo, confermi di aver letto, compreso e accettato i presenti Termini di utilizzo. Se non li accetti, non usare il sito."
              }
            ]
          },
          {
            heading: "Il servizio",
            blocks: [
              {
                type: "p",
                text: "Inches to Pixel è uno strumento online gratuito che converte misure fisiche, come i pollici, in dimensioni in pixel ai DPI o PPI scelti, e viceversa. Il sito offre anche tabelle di riferimento e spiegazioni per la stampa e lo schermo."
              },
              {
                type: "p",
                text: "Il servizio è gratuito. Non serve un account e i calcoli avvengono nel tuo browser."
              }
            ]
          },
          {
            heading: "Uso del sito",
            blocks: [
              {
                type: "p",
                text: "Puoi usare il sito per lavori personali, didattici e commerciali, compresi i progetti per clienti. Usandolo, ti impegni a non:"
              },
              {
                type: "list",
                items: [
                  "usare il sito in modo contrario alle leggi o ai regolamenti applicabili;",
                  "tentare di accedere senza autorizzazione al sito, ai suoi server o ai sistemi collegati;",
                  "interrompere o sovraccaricare il sito, per esempio con richieste automatizzate, scraping o attacchi;",
                  "copiare, ripubblicare o vendere il sito o parti sostanziali dei suoi contenuti come se fossero tuoi;",
                  "inviare messaggi illeciti, offensivi o ingannevoli tramite il modulo di contatto."
                ]
              }
            ]
          },
          {
            heading: "Accuratezza dei risultati",
            blocks: [
              {
                type: "p",
                text: "Le conversioni usano la formula standard: pixel = pollici × DPI/PPI. Lavoriamo per mantenere corretti calcolatori e tabelle, ma i risultati possono essere arrotondati a pixel interi e la risoluzione giusta dipende dal tuo progetto."
              },
              {
                type: "p",
                text: "Prima della produzione finale, verifica sempre i valori importanti, come formati di stampa, abbondanza e requisiti di risoluzione, con la tipografia, l’editore o la specifica che segui. Sei responsabile dell’uso che fai dei risultati."
              }
            ]
          },
          {
            heading: "Nessuna consulenza professionale",
            blocks: [
              {
                type: "p",
                text: "I contenuti del sito sono informazioni generali che ti aiutano a capire dimensioni delle immagini e risoluzione. Non costituiscono una consulenza professionale di stampa, grafica o tecnica per la tua situazione specifica."
              }
            ]
          },
          {
            heading: "Proprietà intellettuale",
            blocks: [
              {
                type: "p",
                text: "Design, testi, grafica, logo e codice del sito appartengono a Inches to Pixel e sono protetti dal diritto d’autore e da altre leggi. Puoi condividere link a qualsiasi pagina. Non puoi copiare o riutilizzare parti sostanziali del sito senza il nostro permesso scritto."
              },
              {
                type: "p",
                text: "I valori che calcoli sono tuoi e puoi usarli liberamente nei tuoi lavori."
              }
            ]
          },
          {
            heading: "Link ad altri siti",
            blocks: [
              {
                type: "p",
                text: "Alcune pagine rimandano ad altri siti, come le pagine di assistenza dei software. Forniamo questi link per comodità. Non controlliamo questi siti e non siamo responsabili dei loro contenuti, della loro disponibilità o delle loro pratiche sulla privacy."
              }
            ]
          },
          {
            heading: "Disponibilità e modifiche del sito",
            blocks: [
              {
                type: "p",
                text: "Ci impegniamo a mantenere il sito disponibile, ma non garantiamo che sia sempre online, senza interruzioni o privo di errori. Possiamo modificare, aggiungere o rimuovere funzioni, pagine o contenuti in qualsiasi momento e senza preavviso."
              }
            ]
          },
          {
            heading: "Esclusione di garanzie",
            blocks: [
              {
                type: "p",
                text: "Il sito e i suoi contenuti sono forniti «così come sono» e «come disponibili», senza garanzie di alcun tipo, espresse o implicite, comprese quelle di accuratezza, idoneità a uno scopo particolare e non violazione."
              }
            ]
          },
          {
            heading: "Limitazione di responsabilità",
            blocks: [
              {
                type: "p",
                text: "Nella misura massima consentita dalla legge, Inches to Pixel non è responsabile di perdite o danni diretti, indiretti, incidentali o consequenziali derivanti dall’uso, o dall’impossibilità di usare, il sito o i suoi risultati. Ciò comprende costi di ristampa, lavoro perso e mancati guadagni."
              },
              {
                type: "p",
                text: "Nulla nei presenti termini limita i diritti di cui disponi e che non possono essere limitati in base alla legge a te applicabile."
              }
            ]
          },
          {
            heading: "Privacy",
            blocks: [
              {
                type: "p",
                text: "La nostra [Informativa sulla privacy](privacy) spiega quali informazioni tratta il sito e in che modo. Usando il sito, accetti anche questa informativa."
              }
            ]
          },
          {
            heading: "Modifiche ai termini",
            blocks: [
              {
                type: "p",
                text: "Possiamo aggiornare di tanto in tanto i presenti Termini di utilizzo. La data in cima a questa pagina indica l’ultimo aggiornamento. Se continui a usare il sito dopo una modifica, accetti i termini aggiornati."
              }
            ]
          },
          {
            heading: "Contatti",
            blocks: [
              {
                type: "p",
                text: "Per domande sui presenti Termini di utilizzo, usa il nostro [modulo di contatto](contact) o scrivi a contact@inchestopixel.com."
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
        h1: "Pollici in pixel nei software",
        seoTitle: "Pollici in pixel nei software: guida a conversione e misure",
        description: "Converti i pollici in pixel con i DPI/PPI che scegli. Formula, esempi svolti e indicazioni sulle dimensioni per app di grafica, documenti, presentazioni e fogli di calcolo.",
        answer: "Converti i pollici in pixel per il tuo progetto grafico, documento o presentazione moltiplicando la misura per la risoluzione richiesta: pixel = pollici × PPI. Ad esempio, 1 pollice corrisponde a 300 pixel a 300 PPI o a 96 pixel a 96 PPI. Il valore giusto dipende dall’uscita prevista.",
        sections: [
          {
            heading: "Come convertire i pollici in pixel nei software",
            blocks: [
              {
                type: "steps",
                items: [
                  "Individua la misura in pollici. Per un’immagine rettangolare, tieni separate larghezza e altezza.",
                  "Scegli i pixel per pollice richiesti per l’uscita. Usa le specifiche del tuo fornitore di stampa o la convenzione di design per schermo pertinente.",
                  "Moltiplica ogni misura per quella risoluzione.",
                  "Usa le dimensioni in pixel ottenute per preparare l’immagine, poi controlla le dimensioni del file esportato."
                ]
              },
              {
                type: "note",
                text: "Se la destinazione indica già una dimensione in pixel, usa direttamente quella."
              }
            ]
          },
          {
            heading: "Formula ed esempi svolti",
            blocks: [
              {
                type: "math",
                lines: [
                  "Pixel = pollici × PPI"
                ],
                large: true
              },
              {
                type: "list",
                items: [
                  "Pixel: il numero di pixel dell’immagine lungo una dimensione.",
                  "Pollici: la lunghezza fisica prevista di quella dimensione.",
                  "PPI: pixel per pollice."
                ]
              },
              {
                type: "p",
                text: "Per la conversione inversa:"
              },
              {
                type: "math",
                lines: [
                  "Pollici = pixel ÷ PPI"
                ],
                large: true
              },
              {
                type: "note",
                text: "La formula si trova anche scritta come pixel = pollici × DPI. Per il dimensionamento delle immagini, si presuppone che «DPI» indichi i pixel dell’immagine per pollice. La specifica fisica di punti per pollice di una stampante è una misura diversa."
              },
              {
                type: "sub",
                heading: "Esempio: un’immagine di 4 × 6 pollici a 300 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Per un’immagine larga 4 pollici e alta 6 pollici:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Larghezza: 4 × 300 = 1200 pixel",
                      "Altezza: 6 × 300 = 1800 pixel"
                    ]
                  },
                  {
                    type: "p",
                    text: "La dimensione richiesta è 1200 × 1800 pixel, espressa come larghezza × altezza. Qui 300 PPI è un requisito esplicito del progetto, non un valore predefinito universale."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Esempio: una larghezza di 2 pollici in CSS",
                blocks: [
                  {
                    type: "p",
                    text: "Il CSS definisce 1 pollice come 96 pixel CSS, quindi:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2 × 96 = 192 pixel CSS"
                    ]
                  },
                  {
                    type: "p",
                    text: "È una relazione esatta tra unità CSS. Non garantisce che l’elemento misuri 2 pollici fisici sullo schermo, e i pixel CSS non corrispondono necessariamente uno a uno ai pixel del dispositivo."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Esempio: una misura frazionaria",
                blocks: [
                  {
                    type: "p",
                    text: "Per una larghezza di 2⅜ pollici a 150 PPI, mantieni il valore decimale completo:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2,375 × 150 = 356,25 pixel"
                    ]
                  },
                  {
                    type: "p",
                    text: "Il risultato matematico è esatto, ma un’immagine raster richiede una larghezza in pixel interi. Arrotondata al pixel più vicino, la larghezza è di 356 pixel. Se la specifica richiede di raggiungere o superare la larghezza calcolata, arrotonda invece per eccesso a 357 pixel."
                  }
                ]
              },
              {
                type: "note",
                text: "Arrotonda solo il risultato finale."
              }
            ]
          },
          {
            heading: "Tabella di riferimento da pollici a pixel",
            blocks: [
              {
                type: "p",
                text: "Ogni cella mostra i pixel per una dimensione ai PPI indicati. Applica il calcolo separatamente a larghezza e altezza. Per lunghezze da 1/8 di pollice a 96 pollici, consulta la [tabella di conversione da pollici a pixel](chart)."
              },
              {
                type: "table",
                caption: "Pollici in pixel a 72, 96, 150, 300 e 600 PPI",
                table: softwareTable("it", { corner: "Pollici", col: "{ppi} PPI" })
              },
              {
                type: "p",
                text: "Sono valori aritmetici esatti, non impostazioni consigliate per ogni progetto. Per il CSS, la colonna 96 descrive pixel CSS e non necessariamente la densità di pixel di un’immagine."
              }
            ]
          },
          {
            heading: "Applicare il risultato nel tuo software",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: distingui ridimensionamento e ricampionamento",
                blocks: [
                  {
                    type: "p",
                    text: "In Photoshop dimensione fisica, risoluzione e dimensioni in pixel sono collegate. Cambiare la risoluzione senza ricampionare modifica la dimensione di stampa prevista mantenendo il numero di pixel. Il ricampionamento cambia il numero di pixel. Verifica quale operazione richiede il tuo progetto prima di applicare una conversione. [Spiegazione di Adobe su dimensione immagine e ricampionamento](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html) (in inglese)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Illustrator e InDesign: separa il formato pagina dall’immagine esportata",
                blocks: [
                  {
                    type: "p",
                    text: "Nei lavori con Illustrator o Adobe InDesign, stabilisci prima se il requisito riguarda una pagina fisica o un’immagine raster. Usa la conversione per calcolare i pixel necessari a un’immagine alla dimensione di stampa prevista. Per i formati di foto e stampa, consulta [pollici in pixel per stampa e foto](print)."
                  },
                  {
                    type: "p",
                    text: "Quando esporti grafica da Illustrator, controlla le opzioni di risoluzione del formato scelto; una dimensione del documento in pollici non definisce da sola le dimensioni raster finali. [Guida di Adobe all’esportazione da Illustrator](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/export-artwork-from-illustrator.html) (in inglese)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Figma, Canva e Paint: controlla l’immagine finale",
                blocks: [
                  {
                    type: "p",
                    text: "Per un’immagine preparata in Figma, Canva o Microsoft Paint, considera le dimensioni calcolate come obiettivo per il file raster finale. Verifica larghezza e altezza dopo il salvataggio o l’esportazione."
                  },
                  {
                    type: "p",
                    text: "In Figma, controlla la scala e le dimensioni di esportazione oltre alle dimensioni del design. Fanno parte del flusso di esportazione descritto nella [documentazione di Figma sull’esportazione](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma) (in inglese)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "PowerPoint, Word e Google Slides: parti dalla dimensione di inserimento prevista",
                blocks: [
                  {
                    type: "p",
                    text: "Quando prepari un’immagine per PowerPoint, Word o Google Slides, calcola in base alla dimensione con cui comparirà. Un’immagine destinata a occupare 4 pollici di una pagina stampata richiede 1200 pixel in larghezza a 300 PPI specificati."
                  },
                  {
                    type: "p",
                    text: "Tieni separate le dimensioni della diapositiva o della pagina dai requisiti di esportazione dell’immagine. Google Slides supporta formati di pagina personalizzati in pollici, centimetri, punti o pixel, ma questa impostazione non va considerata una regola universale per la risoluzione di esportazione. [Guida di Google Slides sul formato pagina](https://support.google.com/docs/answer/3447672?co=GENIE.Platform%3DDesktop&hl=en-uk) (in inglese)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Excel e Fogli Google: calcola con una formula",
                blocks: [
                  {
                    type: "p",
                    text: "Se la cella A2 contiene i pollici e B2 i PPI, usa questa formula in Excel o Fogli Google:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=A2*B2"
                    ]
                  },
                  {
                    type: "p",
                    text: "Per arrotondare il risultato al pixel intero più vicino:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=ARROTONDA(A2*B2;0)"
                    ]
                  },
                  {
                    type: "p",
                    text: "Questa formula calcola le dimensioni dell’immagine; non imposta la dimensione fisica di una cella. Per i layout in Excel, controlla separatamente le unità di misura e la visualizzazione. [Guida di Microsoft su larghezza delle colonne e altezza delle righe](https://support.microsoft.com/en-gb/excel/change-the-column-width-and-row-height?appver=zxl900&helpid=20926&ns=excel&syslcid=2057&uilcid=2057&version=90) (in inglese)."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Come si passa da pollici a pixel in Photoshop?",
            answer: "In Photoshop, apri Immagine > Dimensione immagine e imposta Pixel come unità per larghezza e altezza. Photoshop calcola le dimensioni in pixel in base alla dimensione e alla risoluzione dell’immagine:\n\nPixel = pollici × PPI\n\nAd esempio, un’immagine larga 5 pollici a 300 PPI è larga 1500 pixel. Cambiare solo l’unità di misura non ridimensiona l’immagine. L’opzione Ricampiona stabilisce se il ridimensionamento può aggiungere o rimuovere pixel."
          },
          {
            question: "Perché le dimensioni in pixel esportate sono diverse dalla tavola da disegno di Illustrator?",
            answer: "La dimensione in pollici di una tavola da disegno non determina le dimensioni in pixel esportate senza una risoluzione di esportazione. Per un’esportazione raster:\n\nPixel esportati = pollici della tavola da disegno × PPI di esportazione\n\nAd esempio, una tavola da disegno larga 4 pollici esportata a 300 PPI produce una larghezza di 1200 pixel, se l’esportazione usa i limiti della tavola. Controlla risoluzione e area di esportazione quando il risultato è diverso dal tuo calcolo."
          },
          {
            question: "Come si convertono i pollici in pixel per un frame di Figma?",
            answer: "Per prima cosa, decidi la risoluzione di uscita richiesta. Moltiplica larghezza e altezza previste in pollici per quei PPI per calcolare le dimensioni dell’immagine raster di destinazione.\n\nAd esempio, un’immagine da stampare larga 8,5 pollici × alta 11 pollici a 300 PPI richiede:\n\nLarghezza: 8,5 × 300 = 2550 pixel\nAltezza: 11 × 300 = 3300 pixel\n\nControlla la scala di esportazione e le dimensioni di uscita in Figma perché l’immagine finale corrisponda a questo obiettivo. Il calcolo definisce i requisiti dell’immagine raster; non stabilisce automaticamente il formato fisico della pagina di un PDF."
          },
          {
            question: "Che dimensione in pixel serve per un design Canva di 8,5 × 11 pollici a 300 PPI?",
            answer: "Servono 2550 × 3300 pixel, espressi come larghezza × altezza:\n\n8,5 × 300 = 2550 pixel di larghezza\n11 × 300 = 3300 pixel di altezza\n\nQueste dimensioni coprono l’area finita di 8,5 × 11 pollici. Se la tipografia richiede l’abbondanza, considera quest’area aggiuntiva separatamente e segui le sue specifiche. Anche Canva consiglia di verificare i requisiti di abbondanza del tuo fornitore di stampa."
          },
          {
            question: "Quale formula converte i pollici in pixel in Excel?",
            answer: "Se A2 contiene i pollici e B2 i PPI, inserisci:\n\n=A2*B2\n\nAd esempio, 2,5 pollici a 300 PPI corrispondono a 750 pixel. Per arrotondare un risultato frazionario al pixel intero più vicino, usa:\n\n=ARROTONDA(A2*B2;0)\n\nEntrambe le formule funzionano anche in Fogli Google. Calcola separatamente larghezza e altezza e arrotonda solo il risultato finale."
          }
        ]
      } as HubText,
      // Content: Content/Images Content.docx
      print: {
        nav: "Stampa e foto",
        h1: "Pollici in pixel per stampa e foto",
        seoTitle: "Calcolatore da pollici a pixel per stampa e foto",
        description: "Converti i pollici in pixel per stampe fotografiche e poster. Calcola le dimensioni dell’immagine con i PPI che scegli, con i formati di stampa più comuni, esempi e consigli per il ritaglio.",
        answer: "Per stampa e foto, converti i pollici in pixel moltiplicando ogni dimensione per la risoluzione scelta in pixel per pollice (PPI). Una foto di 4 × 6 pollici a 300 PPI richiede 1200 × 1800 pixel. I pollici da soli non determinano le dimensioni in pixel: contano i PPI.",
        sections: [
          {
            heading: "Come convertire il formato di stampa",
            blocks: [
              {
                type: "steps",
                items: [
                  "Individua la larghezza e l’altezza previste dell’immagine in pollici.",
                  "Scegli un valore di PPI in base ai requisiti del tuo servizio di stampa.",
                  "Calcola ogni dimensione con gli stessi PPI.",
                  "Confronta il risultato con le dimensioni in pixel dell’immagine dopo un eventuale ritaglio."
                ]
              },
              {
                type: "note",
                text: "Usa la dimensione dell’area stampata dell’immagine. Se il layout include un bordo, quell’area può essere più piccola del foglio."
              }
            ]
          },
          {
            heading: "Formula da pollici a pixel",
            blocks: [
              {
                type: "math",
                lines: [
                  "Larghezza in pixel = larghezza in pollici × PPI",
                  "Altezza in pixel = altezza in pollici × PPI"
                ],
                large: true
              },
              {
                type: "p",
                text: "Larghezza e altezza descrivono il formato fisico di stampa. PPI significa pixel per pollice; i risultati si misurano in pixel, abbreviati px. Calcola ogni lato separatamente, invece di moltiplicare larghezza e altezza tra loro. La stessa relazione permette anche di calcolare il formato di stampa dividendo i pixel per i PPI."
              },
              {
                type: "sub",
                heading: "Esempio: foto di 4 × 6 pollici a 300 PPI",
                blocks: [
                  {
                    type: "math",
                    lines: [
                      "Larghezza: 4 × 300 = 1200 px",
                      "Altezza: 6 × 300 = 1800 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Le dimensioni richieste sono 1200 × 1800 px. Per una stampa orizzontale di 6 × 4 pollici, invertile."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Esempio: foto di 8 × 10 pollici a 240 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Se il tuo servizio di stampa accetta 240 PPI:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Larghezza: 8 × 240 = 1920 px",
                      "Altezza: 10 × 240 = 2400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Il risultato è 1920 × 2400 px. A 300 PPI, lo stesso formato richiede 2400 × 3000 px."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Esempio: poster di 24 × 36 pollici a 150 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Se 150 PPI sono adatti alla stampante e alla distanza di visione:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Larghezza: 24 × 150 = 3600 px",
                      "Altezza: 36 × 150 = 5400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Il risultato è 3600 × 5400 px. Risoluzioni più basse possono andare bene per stampe grandi viste da più lontano, ma la scelta dovrebbe seguire le specifiche del servizio di stampa."
                  }
                ]
              },
              {
                type: "note",
                text: "Arrotondamento: mantieni le misure complete in pollici durante il calcolo e arrotonda solo le dimensioni finali in pixel. Per esempio, 2,333 pollici × 300 PPI = 699,9 pixel, cioè circa 700 px. Se devi raggiungere un minimo di PPI, arrotonda per eccesso i risultati frazionari. L’arrotondamento a pixel interi può modificare leggermente il formato fisico esatto o le proporzioni."
              }
            ]
          },
          {
            heading: "Formati di stampa fotografica in pixel",
            blocks: [
              {
                type: "p",
                text: "Sono calcoli esatti per le dimensioni indicate, senza abbondanza e bordi. La colonna a 150 PPI serve da confronto e non è una raccomandazione per ogni stampa. Per formati di carta come US Letter e A4, consulta [i formati di carta comuni in pixel](sizes)."
              },
              {
                type: "table",
                caption: "Formati di stampa fotografica in pixel a 150 e 300 PPI",
                table: printTable("it", { corner: "Formato di stampa (pollici)", cols: ["A 150 PPI (px)", "A 300 PPI (px)"], row: "{w} × {h}" })
              }
            ]
          },
          {
            heading: "Come scegliere i PPI per la stampa",
            blocks: [
              {
                type: "p",
                text: "300 PPI sono un buon punto di partenza per stampe fotografiche dettagliate viste da vicino. Usa un valore diverso quando il servizio di stampa lo richiede. Un valore più basso, come 240 PPI, può essere adatto a un determinato flusso di lavoro; non è una definizione universale di «qualità fotografica standard»."
              },
              {
                type: "p",
                text: "Poster e striscioni di grandi dimensioni possono tollerare meno PPI perché si guardano da più lontano. La dimensione da sola non stabilisce la risoluzione giusta: un poster con testo piccolo letto da vicino ha esigenze diverse da un cartellone visto a distanza."
              }
            ]
          },
          {
            heading: "Controlla questi dettagli prima di stampare",
            blocks: [
              {
                type: "sub",
                heading: "PPI e DPI descrivono cose diverse",
                blocks: [
                  {
                    type: "p",
                    text: "I PPI descrivono la densità dei pixel dell’immagine a un certo formato di stampa. I DPI descrivono i punti prodotti da una stampante. I DPI dichiarati di una stampante non sono il valore da inserire automaticamente nel calcolo delle dimensioni dell’immagine. Usa i PPI richiesti per l’immagine."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Rispetta le proporzioni della foto",
                blocks: [
                  {
                    type: "p",
                    text: "Una stampa 4 × 6 ha un rapporto d’aspetto di 2:3; una stampa 8 × 10 ha un rapporto di 4:5. La stessa foto non può riempire entrambe le forme senza modifiche."
                  },
                  {
                    type: "p",
                    text: "Per mantenere le proporzioni, ritaglia l’immagine in modo che si adatti oppure lascia dei bordi. Allungarla deforma persone e oggetti. Controlla le dimensioni in pixel che restano dopo il ritaglio."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Aggiungi l’abbondanza solo se richiesta",
                blocks: [
                  {
                    type: "p",
                    text: "L’abbondanza estende la grafica oltre il bordo di taglio finale, così piccoli spostamenti nel taglio non lasciano strisce bianche. Segui la misura richiesta dalla tipografia."
                  },
                  {
                    type: "p",
                    text: "Per esempio, se una tipografia chiede 0,125 pollici di abbondanza su ogni lato di un design di 4 × 6 pollici:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Larghezza totale: 4 + 0,125 + 0,125 = 4,25 pollici",
                      "Altezza totale: 6 + 0,125 + 0,125 = 6,25 pollici",
                      "A 300 PPI: 1275 × 1875 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Il formato finito dopo il taglio resta di 4 × 6 pollici."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Controlla i pixel che hai davvero",
                blocks: [
                  {
                    type: "p",
                    text: "Aumentare le dimensioni in pixel tramite ricampionamento non recupera automaticamente i dettagli fotografici mancanti. Cambiare solo l’impostazione dei PPI senza ricampionare lascia invariato il numero di pixel."
                  },
                  {
                    type: "p",
                    text: "Controlla la risoluzione effettiva al formato di stampa finale:"
                  },
                  {
                    type: "math",
                    lines: [
                      "PPI effettivi = dimensione in pixel ÷ dimensione stampata in pollici"
                    ]
                  },
                  {
                    type: "p",
                    text: "Un’immagine di 2400 × 3000 px stampata a 8 × 10 pollici ha 300 PPI su entrambi i lati. Controlla entrambe le dimensioni dopo il ritaglio e verifica che il layout di stampa usi il formato previsto."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Posso stampare un’immagine indicata a 72 PPI?",
            answer: "Sì. L’indicazione da sola non dice se l’immagine ha abbastanza pixel. Per esempio, un’immagine di 1200 × 1800 px offre 300 PPI se stampata a 4 × 6 pollici, indipendentemente da una precedente impostazione a 72 PPI. Sono le dimensioni reali in pixel e il formato di stampa finale a determinare i PPI effettivi."
          },
          {
            question: "Raggiungere i pixel previsti garantisce una foto nitida?",
            answer: "No. Il calcolo stabilisce la densità di pixel al formato scelto. Una foto già sfocata, molto compressa o messa a fuoco male può avere un aspetto scadente anche se le sue dimensioni in pixel raggiungono l’obiettivo. Controlla l’immagine di partenza oltre alle sue dimensioni."
          },
          {
            question: "Cambiare i DPI cambia il numero di pixel di un’immagine?",
            answer: "No. I DPI indicano solo quanti pixel vengono stampati per pollice, quindi cambiano il formato stampato. Le dimensioni in pixel dell’immagine restano le stesse, a meno che tu non la ricampioni."
          },
          {
            question: "Quale PPI devo usare per la stampa?",
            answer: "300 PPI sono un buon punto di partenza per stampe dettagliate viste da vicino. Tuttavia, la risoluzione corretta dipende dal formato di stampa, dalla distanza di visione, dalla qualità dell’immagine e dalle specifiche del servizio di stampa. I PPI descrivono la densità di pixel dell’immagine, mentre i DPI descrivono la risoluzione in punti della stampante."
          }
        ]
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Formati",
        crumb: "Formati comuni",
        h1: "Formati comuni in pixel",
        seoTitle: "Formati comuni in pixel a 72, 96, 150 e 300 PPI",
        description:
          "Formati A4, US Letter, Tabloid e Half Letter in pixel a 72, 96, 150 e 300 PPI, con formule di conversione e consigli per preparare la stampa.",
        answer:
          "A 300 PPI, il formato US Letter misura 2550 × 3300 pixel e l’A4 2480 × 3508 pixel. Usa la tabella qui sotto per trovare le dimensioni in pixel dei formati di carta più comuni, oppure calcola un formato personalizzato partendo da larghezza, altezza e risoluzione.",
        sections: [
          {
            heading: "Formati di carta comuni in pixel",
            blocks: [
              {
                type: "p",
                text: "Tutte le dimensioni sono larghezza × altezza in orientamento verticale. PPI significa pixel per pollice; gli strumenti di conversione spesso chiamano questa impostazione DPI.",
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
                text: "*L’A4 misura esattamente 210 × 297 mm. Le sue misure in pollici sono approssimative. I valori in pixel della tabella usano le misure in millimetri e sono arrotondati al pixel intero più vicino.",
              },
            ],
          },
          {
            heading: "Come convertire pollici in pixel",
            blocks: [
              { type: "p", text: "Moltiplica ogni dimensione in pollici per la risoluzione d’immagine richiesta:" },
              {
                type: "math",
                lines: ["Larghezza in pixel = larghezza in pollici × PPI", "Altezza in pixel = altezza in pollici × PPI"],
              },
              {
                type: "p",
                text: "Per una pagina di 8,5 × 11 pollici a 300 PPI: 8,5 × 300 = 2550 pixel di larghezza e 11 × 300 = 3300 pixel di altezza. Per misure in millimetri, usa pixel = millimetri ÷ 25,4 × PPI.",
              },
            ],
          },
          {
            heading: "Quale risoluzione usare?",
            blocks: [
              {
                type: "p",
                text: "Per molte stampe di alta qualità, 300 PPI è un buon punto di partenza. Segui le specifiche del tuo stampatore; le stampe grandi viste da lontano possono richiedere meno risoluzione. Per scegliere la risoluzione delle stampe, consulta [come scegliere il PPI per le stampe fotografiche](print).",
              },
              {
                type: "p",
                text: "Per siti web e grafica digitale, scegli dimensioni in pixel adatte al display o alla piattaforma previsti. Il CSS definisce 1 pollice come 96 pixel CSS, ma ciò non significa che ogni schermo abbia 96 pixel fisici per pollice. Né 72 né 96 PPI sono un requisito universale per le immagini web. Per le immagini nelle app di grafica e d’ufficio, consulta [pollici in pixel nei software](software).",
              },
            ],
          },
          {
            heading: "Scegliere il formato di carta giusto",
            blocks: [
              {
                type: "sub",
                heading: "US Letter e 8 × 11 pollici",
                blocks: [
                  {
                    type: "p",
                    text: "Il formato US Letter misura 8,5 × 11 pollici. Una vera pagina di 8 × 11 pollici è più stretta e richiede 2400 × 3300 pixel a 300 PPI. Verifica il formato di carta previsto prima di creare il file.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Carta A4",
                blocks: [
                  {
                    type: "p",
                    text: "L’A4 misura 210 × 297 mm ed è più stretto e più alto del US Letter. Calcola partendo dai millimetri per evitare errori di arrotondamento: 210 ÷ 25,4 × 300 si arrotonda a 2480 pixel. Moltiplicando invece la larghezza arrotondata di 8,27 pollici per 300 si ottengono 2481 pixel.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloid e Half Letter",
                blocks: [
                  {
                    type: "p",
                    text: "Il Tabloid misura 11 × 17 pollici e ha il doppio della superficie del US Letter. L’Half Letter misura 5,5 × 8,5 pollici e ne ha la metà. Usa la tabella per scegliere la risoluzione del tuo layout.",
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
              "Inverti larghezza e altezza. A 300 PPI, il US Letter in orizzontale misura 3300 × 2550 pixel e il Tabloid in orizzontale 5100 × 3300 pixel.",
          },
          {
            question: "Quali DPI usare per schermi e web?",
            answer:
              "Usa 96 DPI per il web e il CSS, perché il CSS definisce 96 px per pollice. Alcuni strumenti di grafica e software meno recenti usano 72 DPI come standard.",
          },
          {
            question: "Quanti pixel misura una pagina US Letter a 300 PPI?",
            answer:
              "US Letter misura 8,5 × 11 pollici, cioè 2550 × 3300 px a 300 PPI.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("it", {
        nav: "Tabella",
        crumb: "Tabella di conversione",
        h1: "Tabella di conversione da pollici a pixel",
        seoTitle: "Tabella di conversione pollici in pixel (72, 96, 150, 300 DPI)",
        description:
          "Tabella da pollici a pixel da 1/8 di pollice a 96 pollici a 72, 96, 150 e 300 DPI, con le conversioni più comuni e la formula Pixel = Pollici × DPI.",
        answer: "Formula: Pixel = Pollici × DPI",
        intro:
          "Questa tabella converte lunghezze da 1/8 di pollice a 96 pollici in pixel a 72, 96, 150 e 300 DPI. Qui DPI indica la risoluzione dell’immagine in pixel per pollice. Trova la tua lunghezza nella prima colonna e leggi il valore nella colonna della tua risoluzione, oppure usa il convertitore qui sotto per qualsiasi altro valore. Per i formati di carta completi come US Letter e A4, consulta [i formati di carta comuni in pixel](sizes).",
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
            question: "Perché alcuni risultati hanno decimali?",
            answer:
              "Alcune conversioni non danno numeri interi, come 1/8 di pollice a 150 DPI, che corrisponde a {#18.75} px. I pixel sono unità intere, quindi il risultato di solito viene arrotondato al pixel più vicino (19 px).",
          },
        ],
      }),
    },
  },
};
