/** Swedish (Svenska). Same shape as en.ts. */
import type { HubText, InfoText } from "../../lib/hubs";
import { chartHub, homeTable, paperTable, printTable, softwareTable } from "../build";
import type { Messages } from "./en";

const sizeLabels = [
  "8,5 × 11 tum (Letter)",
  "A4-format",
  "5 × 7 tum",
  "4 × 6 tum",
  "8 × 10 tum",
  "18 × 24 tum",
  "24 × 36 tum",
  "2 × 2 tum",
  "Kortformat (2,5 × 3,5)",
];

export const sv: Messages = {
  ui: {
    common: {
      pageNames: { home: "Start", software: "Program", print: "Tryck & foto", sizes: "Format", chart: "Tabell" },
      quality: { archival: "Hög utskriftskvalitet", proof: "Provtryckskvalitet", screen: "Skärmupplösning" },
      qualityInline: { archival: "hög utskriftskvalitet", proof: "provtryckskvalitet", screen: "skärmupplösning" },
      copied: "Kopierat!",
      copyFailed: "Kunde inte kopiera",
    },
    nav: {
      brandSub: "DPI- OCH PPI-OMVANDLARE",
      homeAria: "Inches to Pixel startsida",
      topAria: "Inches to Pixel, tillbaka till toppen",
      pagesAria: "Sidor",
      pages: "Sidor",
      onThisPage: "På den här sidan",
      openMenu: "Öppna menyn",
      closeMenu: "Stäng menyn",
      share: "Dela",
      linkCopied: "Länken kopierad",
      sections: { converter: "Omvandlare", visual: "Visuell skala", slides: "Bilder", presets: "Format", guide: "DPI-guide", faq: "Vanliga frågor" },
      language: "Språk",
      languageAria: "Välj språk",
      more: "Mer",
      info: { about: "Om oss", contact: "Kontakta oss", privacy: "Integritetspolicy", terms: "Användarvillkor" },
    },
    /** 404 page. */
    notFound: {
      title: "Sidan hittades inte",
      eyebrow: "Fel 404",
      heading: "Den här sidan kunde inte hittas",
      body: "Sidan du letar efter kan ha flyttats, bytt namn eller aldrig funnits. Kontrollera adressen eller välj en av sidorna nedan.",
      home: "Till startsidan",
      converter: "Öppna omvandlaren",
      popular: "Populära sidor",
    },
    theme: { toDark: "Byt till mörkt läge", toLight: "Byt till ljust läge", dark: "Mörkt läge", light: "Ljust läge" },
    footer: { languages: "Språk" },
    contact: {
      formTitle: "Skicka ett meddelande",
      directTitle: "Mejla oss",
      directText: "Vill du hellre använda din egen e-postapp? Skriv till oss på",
      name: "Ditt namn",
      email: "Din e-postadress",
      message: "Meddelande",
      send: "Skicka meddelande",
      sending: "Skickar…",
      sent: "Tack! Ditt meddelande har skickats. Vi svarar till {email}.",
      failed: "Tyvärr kunde ditt meddelande inte skickas just nu. Mejla oss direkt på",
      rateLimited:
        "Du har skickat flera meddelanden på kort tid. Vänta några minuter och försök igen, eller mejla oss på",
      invalidName: "Ange ditt namn.",
      invalidEmail: "Ange en giltig e-postadress.",
      invalidMessage: "Skriv ett meddelande på minst 10 tecken.",
      privacyNote: "Vi använder ditt namn och din e-post bara för att svara dig. Läs vår",
    },
    faq: { eyebrow: "FAQ", title: "Vanliga", highlight: "frågor" },
    hero: {
      badge: "Gratis pixelkalkylator",
      badgeRule: "Skärm & tryck",
      h1Before: "Omvandlare från tum till ",
      h1Highlight: "pixlar",
      h1After: "",
      shelfTitle: "Välj målupplösning (DPI / PPI)",
      tags: { standard: "Standard", fineArt: "Tryck" },
      presets: [
        { label: "Enkel skärm", desc: "Vanligt standardvärde i bildprogram" },
        { label: "CSS-standard", desc: "W3C CSS & Windows 100 %" },
        { label: "Utkastutskrift", desc: "Provtryck & stora affischer" },
        { label: "Högkvalitativt tryck", desc: "Foton, böcker & nära betraktning" },
        { label: "Mobil med hög täthet", desc: "t.ex. iPhone 11 Pro-skärm" },
      ],
      equations: [
        { label: "W3C-regeln", value: "1 in = 96 px", note: "CSS-standard" },
        { label: "Tryckregel", value: "1 in = 300 px", note: "vid 300 DPI" },
        { label: "Metrisk omräkning", value: "1 in = 2,54 cm", note: "= 25,4 mm" },
      ],
    },
    converter: {
      title: "Kalkylator för tum till pixlar",
      modeAria: "Omvandlarläge",
      tabLengthShort: "Längd",
      tabLength: "En längd (1D)",
      tabSizeShort: "B × H",
      tabSize: "2D-mått (B × H)",
      resolution: "Upplösning",
      dpiRange: "Använd 1 till {max}",
      enterAbove0: "Ange ett tal större än 0.",
      physicalSize: "Fysisk storlek (tum)",
      swap: "Byt",
      swapTitle: "Byt plats på bredd och höjd",
      ratioLocked: "Proportioner låsta",
      lockRatio: "Lås proportioner",
      width: "Bredd",
      height: "Höjd",
      lockHint: "Bredd och höjd ändras tillsammans för att behålla {ratio}.",
      totalArea: "Total yta",
      sqIn: "kvadrattum",
      aspectRatio: "Bildförhållande",
      digitalSize: "Digital storlek (pixlar)",
      copySize: "Kopiera storlek",
      totalPixels: "Antal pixlar",
      megapixels: "Megapixlar",
      ratioTitle: "Sätt höjden utifrån bredden med bildförhållande",
      ratios: ["1:1 Kvadrat", "4:3 Klassisk", "16:9 Bredbild", "3:2 35 mm-foto", "4:5 Galleri", "5:7 Tryck"],
      centimeters: "Centimeter",
      millimeters: "Millimeter",
      points: "Punkter (72 / tum)",
      surfaceArea: "Yta",
      lengthInInches: "Längd i tum",
      lengthInPixels: "Längd i pixlar",
      pixelsAt: "Storlek i pixlar",
      copyPixels: "Kopiera pixlar",
      formulaTitle: "Formeln",
      formula: "Pixlar = Tum × DPI/PPI",
      reverse: "Omvänt: Tum = Pixlar ÷ DPI/PPI",
      copyCss: "Kopiera CSS",
    },
    visual: {
      eyebrow: "Realtidsvy",
      title: "Liveförhandsvisning:",
      highlight: "tum till pixlar",
      description:
        "Förhandsgranska hur dina valda mått i tum blir pixlar vid vald PPI. Ändra upplösningen för att jämföra resultatet.",
      modeAria: "Förhandsvisningsläge",
      modes: { canvas: "Yta", loupe: "Pixelzoom", gallery: "Inramad utskrift" },
      zoomOut: "Zooma ut",
      zoomIn: "Zooma in",
      resetZoom: "Återställ zoom",
      summary: "{w} gånger {h} tum, {wpx} gånger {hpx} pixlar vid {dpi} DPI",
      loupeTitle: "En fysisk tum under luppen",
      loupeDesc: "Hur pixeltätheten ändras från 72 DPI till CSS-referensen 96 DPI och till en utskrift i 300 DPI.",
      loupe72: "72 DPI · Låg upplösning",
      loupe72Note: "Grova pixelkanter syns för ögat.",
      loupe96: "96 DPI · CSS-referens",
      loupe96Note: "1 tum är exakt 96 CSS-pixlar.",
      loupe300: "300 DPI · Detaljerat tryck",
      loupe300Note: "Fina detaljer och jämna kanter.",
      yourSetting: "Din inställning:",
    },
    slides: {
      eyebrow: "Förklaring i fem bilder",
      title: "Tum till pixlar:",
      highlight: "visuell guide",
      description:
        "Fem korta bilder om hur PPI, CSS-pixlar, utskriftsstorlekar och skärmar med hög pixeltäthet påverkar antalet pixlar per tum.",
      carouselAria: "Bildspel om tum till pixlar",
      slide: "Bild",
      pauseAria: "Pausa det automatiska bildspelet",
      playAria: "Starta det automatiska bildspelet",
      pause: "Paus",
      play: "Spela",
      prev: "Föregående bild",
      next: "Nästa bild",
      slideOf: "{n} av {total}: {title}",
      axiom: "Formel:",
      calibrate: "ANVÄND DE HÄR MÅTTEN I OMVANDLAREN",
      chooseSlide: "Välj bild",
      slideLabel: "Bild {n}: {title}",
      specsTitle: "Viktiga värden:",
      items: [
        {
          badge: "GRUNDER OM PIXELTÄTHET",
          title: "Varför en tum inte har ett fast antal pixlar",
          subtitle: "Antalet pixlar beror på vald upplösning",
          quote: "En fysisk tum ändras aldrig, men antalet pixlar i den beror på upplösningen.",
          keyFormula: "Pixlar = Tum × DPI/PPI",
          description:
            "En fysisk tum är alltid 2,54 cm, men en digital bild har inget fast antal pixlar per tum. Multiplicera storleken i tum med upplösningen i pixlar per tum (PPI, ofta kallat DPI) för att få antalet pixlar.",
          specs: [
            { label: "72 DPI", value: "72 pixlar" },
            { label: "96 DPI (CSS-referens)", value: "96 pixlar" },
            { label: "150 DPI", value: "150 pixlar" },
            { label: "300 DPI (detaljerat tryck)", value: "300 pixlar" },
            { label: "600 DPI", value: "600 pixlar" },
          ],
        },
        {
          badge: "W3C:S CSS-STANDARD",
          title: "Standarden med 96 CSS-pixlar",
          subtitle: "Hur CSS definierar tummen",
          quote: "I CSS är 1in definierad som exakt 96px, så CSS-tum och CSS-pixlar räknas alltid om i samma förhållande.",
          keyFormula: "1 tum ≡ 96 CSS-px ≡ 2,54 cm ≡ 72 pt ≡ 6 pc",
          description:
            "1996 förankrade World Wide Web Consortium referenspixeln vid ett betraktningsavstånd på 28 tum och en vinkel på 0,0213 grader. Därmed fastställdes att 1 CSS-tum matematiskt motsvarar exakt 96 CSS-pixlar.",
          specs: [
            { label: "Referensavstånd", value: "28 tum (71 cm)" },
            { label: "Synvinkel", value: "0,0213 grader" },
            { label: "US Letter (8,5×11\")", value: "816 × 1 056 px" },
            { label: "Punkter (pt) per tum", value: "72 pt" },
            { label: "Pica (pc) per tum", value: "6 pc" },
          ],
        },
        {
          badge: "UTSKRIFTSUPPLÖSNING",
          title: "300 DPI för detaljerade utskrifter",
          subtitle: "Ett vanligt mål för betraktning på nära håll, ingen universell regel",
          quote: "300 PPI är ett vanligt mål för utskrifter som betraktas på nära håll; stora utskrifter som ses på längre avstånd behöver ofta mindre.",
          keyFormula: "Pixlar som behövs = Utskriftens tum × DPI/PPI",
          description:
            "Många tryckerier rekommenderar runt 300 PPI för foton och dokument som hålls i handen. Affischer och andra stora utskrifter ses oftast på längre avstånd, så 150–240 PPI ser ofta skarpt ut. En skrivares DPI (bläckpunkter per tum) är en annan inställning än bildens PPI.",
          specs: [
            { label: "16 × 20\" vid 300 DPI", value: "4 800 × 6 000 px" },
            { label: "16 × 20\" vid 240 DPI", value: "3 840 × 4 800 px" },
            { label: "16 × 20\" vid 150 DPI", value: "2 400 × 3 000 px" },
            { label: "Bildstorlek vid 300 DPI", value: "28,8 megapixlar" },
            { label: "Skrivarens DPI", value: "Bläckpunkter, inte pixlar" },
          ],
        },
        {
          badge: "SKÄRMAR MED HÖG TÄTHET",
          title: "Enhetens pixelförhållande (DPR)",
          subtitle: "CSS-pixlar och skärmens fysiska pixlar",
          quote: "En CSS-tum är alltid 96 CSS-pixlar; hur många fysiska pixlar som ritar den beror på skärmen.",
          keyFormula: "Enhetspixlar = CSS-pixlar × DPR",
          description:
            "Skärmar med hög pixeltäthet ritar varje CSS-pixel med flera fysiska pixlar. iPhone 16 Pro har ett enhetspixelförhållande på 3 och cirka 460 PPI, så en linje på 96 CSS-px använder 288 enhetspixlar och är ungefär 0,63 fysiska tum lång.",
          specs: [
            { label: "1 CSS-tum", value: "96 CSS-px" },
            { label: "iPhone 16 Pro DPR", value: "3" },
            { label: "Enhetspixlar som används", value: "288 px" },
            { label: "Skärmens täthet", value: "460 PPI" },
            { label: "Fysisk längd", value: "≈ 0,63 in" },
          ],
        },
        {
          badge: "VANLIGA RAMSTORLEKAR",
          title: "Ramstorlekar vid 300 DPI",
          subtitle: "Pixelmått för populära utskrifts- och ramstorlekar",
          quote: "När du har valt utskriftsupplösning har varje ramstorlek ett fast pixelmål.",
          keyFormula: "Pixlar = Tum × 300",
          description:
            "Det här är pixelmåtten som behövs för att skriva ut vanliga ramstorlekar vid 300 PPI. För stora utskrifter som ses på avstånd räcker ofta ett lägre PPI.",
          specs: [
            { label: "Utskrift 8 × 10\"", value: "2 400 × 3 000 px" },
            { label: "Utskrift 11 × 14\"", value: "3 300 × 4 200 px" },
            { label: "Utskrift 16 × 20\"", value: "4 800 × 6 000 px" },
            { label: "Affisch 24 × 36\"", value: "7 200 × 10 800 px" },
            { label: "Stor utskrift 40 × 60\"", value: "12 000 × 18 000 px" },
          ],
        },
      ],
      spectrum: {
        title: "PIXLAR PÅ EN TUM VID OLIKA UPPLÖSNINGAR",
        bars: ["72 DPI", "96 DPI (CSS-referens)", "150 DPI", "300 DPI (detaljerat tryck)"],
        note: "Vid 300 DPI rymmer en tum mer än 4 gånger så många pixlar på bredden som vid 72 DPI.",
      },
      w3c: {
        title: "W3C:S REFERENSPIXEL & VINKEL",
        observer: "Betraktare",
        distance: "28\" betraktningsavstånd (0,0213°)",
        cssInch: "CSS-tum",
        centimeters: "Centimeter",
        typographyPt: "Typografiska punkter",
        picas: "Pica",
      },
      fineart: {
        title: "LÅG OCH HÖG UTSKRIFTSUPPLÖSNING",
        printed72: "Utskrivet vid 72 DPI",
        jagged: "Synliga hackiga kanter (aliasing)",
        archival300: "Utskrivet vid 300 DPI",
        smooth: "Jämna, skarpa kanter",
        summary: "16 × 20 tum vid 300 DPI = 4 800 × 6 000 pixlar (28,8 MP)",
      },
      retina: {
        title: "ENHETSPIXELFÖRHÅLLANDE (DPR)",
        rows: [
          { name: "1x DPR", device: "Skärm med standardtäthet", value: "1 CSS px = 1 enhetspixlar" },
          { name: "2x DPR", device: "MacBook och iPad med Retina", value: "1 CSS px = 4 enhetspixlar (2×2)" },
          { name: "3x DPR", device: "iPhone Pro-modeller", value: "1 CSS px = 9 enhetspixlar (3×3)" },
        ],
        summary: "96 CSS-px på iPhone 16 Pro = ",
        summaryStrong: "288 enhetspixlar (≈ 0,63 in)",
      },
      framing: {
        title: "VANLIGA RAMSTORLEKAR VID 300 DPI",
        sensor: "Bildstorlek: {mp}",
        note: "Stora utskrifter (24 × 36\" och uppåt) kräver väldigt många pixlar vid 300 DPI. Uppskalning gör bilden större men lägger inte till verkliga detaljer, därför används ofta ett lägre PPI för affischer.",
      },
    },
    presets: {
      eyebrow: "Förinställda storlekar",
      title: "Populära format",
      highlight: "för tryck och skärm",
      description:
        "Vanliga storlekar för utskrift, papper, skärmar och sociala medier med deras pixelmått. Välj en för att läsa in den i omvandlaren.",
      filterAria: "Filtrera format efter kategori",
      categories: {
        all: "Alla storlekar",
        art: "Foto & ramar",
        editorial: "Papper & tryck",
        device: "Skärmar",
        social: "Sociala medier",
      },
      showing: "Visar {shown} av {total} format",
      recommended: "{dpi} DPI rekommenderas",
      physicalSize: "Fysisk storlek",
      web: "96 DPI (webb)",
      print: "300 DPI (tryck)",
      use: "ANVÄND DET HÄR FORMATET",
      useAria: "Använd {name} vid {dpi} DPI i omvandlaren",
      items: [
        { name: "Fotoutskrift 8 × 10\"", description: "Populär storlek för porträtt och inramade foton." },
        { name: "Utskrift 11 × 14\"", description: "Vanlig ramstorlek för foton och konsttryck." },
        { name: "Utskrift 16 × 20\"", description: "Stor väggutskrift för foton och konst." },
        { name: "Affisch 24 × 36\"", description: "Standardstorlek för stora affischer." },
        { name: "Stor utskrift 30 × 40\"", description: "Extra stor väggutskrift eller utställningsaffisch." },
        { name: "US Letter 8,5 × 11\"", description: "Standardpappersformat i USA och Kanada." },
        { name: "A4-papper 8,27 × 11,69\"", description: "Internationellt pappersformat (ISO 216), 210 × 297 mm." },
        { name: "Visitkort 3,5 × 2\"", description: "Standardstorlek för visitkort i USA och Kanada." },
        { name: "Kvadratisk fotobok 12 × 12\"", description: "Vanlig storlek för kvadratiska fotoböcker och albumsidor." },
        { name: "iPhone 16 Pro-skärm", description: "6,3-tumsskärm: 1 206 × 2 622 px vid 460 PPI." },
        { name: "Skärm på 16-tums MacBook Pro", description: "16,2-tumsskärm: 3 456 × 2 234 px vid 254 PPI." },
        { name: "4K-TV-skärm 55\"", description: "UHD-panel med 3 840 × 2 160 vid cirka 80 PPI." },
        { name: "Kvadratiskt inlägg på 1 080 × 1 080 px", description: "Kvadratiskt inlägg för sociala medier, angivet i tum vid 96 DPI." },
        { name: "Story eller Reel på 1 080 × 1 920 px", description: "Vertikal story eller video i helskärm (9:16)." },
      ],
    },
    hubCalc: {
      titleIn: "Räknare för tum till pixlar",
      titlePx: "Räknare för pixlar till tum",
      size: "Format",
      customSize: "Eget format",
      width: "Bredd",
      height: "Höjd",
      dpi: "DPI",
      custom: "Eget",
      dpiError: "Använd en DPI mellan 1 och {max}.",
      result: "Resultat",
      resultSub: "{w} × {h} {unit} vid {dpi} DPI",
      enterBoth: "Ange bredd och höjd större än 0.",
      needMore: "Behöver du proportionslås, fler enheter eller en förhandsvisning?",
      openFull: "Öppna hela omvandlaren",
    },
    sizeLabels,
  },
  content: {
    meta: {
      siteTitle: "Omvandlare tum till pixlar (in till px) - Anpassningsbar DPI/PPI",
      siteDescription:
        "Gratis och snabb omvandlare och räknare för tum till pixlar med valfri DPI. Omvandla (in till px) vid 72, 96, 150, 300 eller egen DPI och få exakta pixelmått.",
    },
    page: {
      skipToConverter: "Hoppa till omvandlaren",
      skipToCalculator: "Hoppa till räknaren",
      breadcrumb: "Brödsmulor",
      related: "Relaterade sidor",
      relatedHome: "Omvandlare från tum till pixlar",
      hubFaqDescription: "Korta svar på de vanligaste frågorna om ämnet.",
      lastUpdated: "Senast uppdaterad: {date}",
    },
    footer: {
      blurb:
        "Gratis omvandlare från tum till pixlar för skärm, tryck och allt annat. Omvandla valfri storlek vid valfri DPI och PPI, kontrollera storlekar och hitta vanliga värden på ett ställe.",
      openConverter: "Öppna omvandlaren",
      pages: "Sidor",
      copyright: "©2026 InchestoPixel.com",
      /** Shown after the copyright; {heart} becomes a heart icon. */
      madeWith: "Gjord med {heart}",
      love: "kärlek",
      backToTop: "TILL TOPPEN",
    },
    // Content: Content/Home Page Content (1).docx
    home: {
      intro:
        "Omvandla tum till pixlar genom att multiplicera måttet i tum med vald upplösning. Vid 300 DPI/PPI motsvarar 1 tum 300 pixlar; vid 96 DPI/PPI motsvarar det 96 pixlar. Rätt resultat beror på vilket DPI/PPI-värde du använder.",
      pixelsPerInch: {
        heading: "Hur många pixlar är det på en tum?",
        intro:
          "Antalet pixlar på en tum beror på upplösningen, som mäts i pixlar per tum (PPI). Det finns inget enskilt svar för alla bilder eller skärmar.",
        lead: "För en längd på en tum:",
        items: [
          "Vid 72 PPI: 1 tum = 72 pixlar.",
          "Vid 96 PPI: 1 tum = 96 pixlar.",
          "Vid 150 PPI: 1 tum = 150 pixlar.",
          "Vid 300 PPI: 1 tum = 300 pixlar.",
        ],
        after:
          "Om en tryckspecifikation kräver 300 DPI och använder termen för bildupplösning behöver en bild som är en tum bred 300 pixlar i bredd. En bild på 1 × 1 tum vid 300 PPI behöver 300 × 300 pixlar, alltså 90 000 pixlar totalt.",
      },
      howTo: {
        heading: "Så omvandlar du tum till pixlar",
        steps: [
          "Ange måttet i tum. För bråktal använder du hela decimalvärdet: 2⅜ tum är 2,375 tum.",
          "Använd den upplösning som ditt projekt kräver. Vid tryck kontrollerar du vilken bild-PPI som efterfrågas.",
          "Räkna ut varje mått för sig. För en bild omvandlar du både bredd och höjd med samma upplösning.",
        ],
        note: "Spara upplösningen tillsammans med resultatet: ”1 200 px vid 300 PPI” ger mer sammanhang än bara ”1 200 px”.",
      },
      formula: {
        heading: "Omvandlingsformel och exempel",
        main: "Pixlar = Tum × PPI",
        dpiLead: "I räknare som kallar bildupplösning för DPI skrivs den ofta så här:",
        dpiMain: "Pixlar = Tum × DPI",
        explain: "Här är tum den fysiska längden, PPI antalet bildpixlar per tum och pixlar (px) det resulterande antalet längs det måttet.",
        note: "PPI och DPI har olika tekniska betydelser: PPI beskriver bildpixlar, medan DPI beskriver skrivarpunkter. För bildmått använder du den bild-PPI som krävs, inte skrivarens angivna hårdvaru-DPI.",
        whLead: "För bredd och höjd:",
        wh: ["Bredd i px = bredd i tum × PPI", "Höjd i px = höjd i tum × PPI"],
        examples: [
          {
            heading: "Exempel 1: En CSS-längd på 2 tum",
            lead: "CSS definierar 1 in = 96 px, så:",
            math: ["2 × 96 = 192 CSS-px"],
            after: [
              "Det här är ett förhållande mellan CSS-enheter. Det garanterar inte att elementet mäter två fysiska tum på varje skärm.",
            ],
          },
          {
            heading: "Exempel 2: En sida på 8,5 × 11 tum vid 300 PPI",
            lead: "Omvandla måtten var för sig:",
            math: ["Bredd: 8,5 × 300 = 2 550 px", "Höjd: 11 × 300 = 3 300 px"],
            after: [
              "Resultatet är 2 550 × 3 300 px, angivet som bredd × höjd. Exemplet förutsätter att bilden fyller hela sidformatet, utan extra utfall.",
            ],
          },
          {
            heading: "Exempel 3: Ett bråkmått vid 150 PPI",
            lead: "För en längd på 2⅜ tum:",
            math: ["2,375 × 150 = 356,25 px"],
            after: [
              "Det matematiska resultatet är exakt 356,25 px. Om du behöver ett bildmått i hela pixlar ger avrundning till närmaste pixel 356 px. Om en specifikation kräver minst det beräknade antalet avrundar du i stället uppåt till 357 px.",
            ],
          },
        ],
        closing: "Behåll full precision under beräkningen och avrunda bara slutresultatet.",
      },
      reference: {
        heading: "Referenstabell för tum till pixlar",
        intro:
          "Hitta ditt mått i vänstra kolumnen och läs sedan av raden vid den upplösning som krävs. Alla omvandlingsvärden anges i pixlar (px) och är exakta.",
        dpiNote:
          "Här avser DPI-rubrikerna [bildupplösning i PPI](print), inte skrivarens hårdvaruupplösning. Fler längder finns i [omvandlingstabellen för tum till pixlar](chart).",
        table: homeTable("sv", { corner: "Storlek (tum)", col: "{ppi} DPI" }),
        caption: "Tum till pixlar vid 72, 96, 150 och 300 DPI",
        after:
          "En bild som är 4 tum bred × 6 tum hög vid 300 PPI behöver till exempel 1 200 × 1 800 px. Slå upp bredd och höjd var för sig.",
      },
      guide: { eyebrow: "Upplösningsguide", title: "Välj rätt", highlight: "upplösning" },
      choosing: {
        paragraphs: [
          "För tryck använder du den bildupplösning som ditt tryckeri anger. 300 PPI är ett vanligt mål för detaljerade tryck, men rätt värde beror på tryckmetod, källbild och betraktningsavstånd. Ett högre tal garanterar inte i sig ett bättre resultat.",
          "För CSS-layout använder du det fasta förhållandet 96 px per CSS-tum. För ett fysiskt mått på skärmen behöver du skärmens verkliga pixeltäthet och måste ta hänsyn till skalning; 96 är inte en universell PPI för bildskärmar.",
        ],
        cardsLead: "Tänk på de här praktiska begränsningarna:",
        cards: [
          {
            heading: "Behåll bildförhållandet",
            text:
              "Samma PPI för bredd och höjd bevarar förhållandet mellan dem före avrundning till hela pixlar. En källbild med andra proportioner kan behöva beskäras eller få kanter för att passa.",
          },
          {
            heading: "Kontrollera den avsedda bildytan",
            text:
              "Pappersformat, bildstorlek och en tryckfil med utfall kan ha olika mått.",
          },
          {
            heading: "Skilj beräkning från bildredigering",
            text:
              "Att räkna fram ett större antal pixlar lägger inte till detaljer i en befintlig bild. Om du ändrar dess PPI utan omsampling ändras den avsedda utskriftsstorleken medan pixelmåtten förblir desamma.",
          },
        ],
      },
      browse: "Bläddra efter ämne",
      faqDescription: "Svar på vanliga frågor om att omvandla tum till pixlar.",
      faqs: [
        {
          question: "Kan jag omvandla tum till pixlar utan att känna till DPI eller PPI?",
          answer:
            "Utan en upplösning finns ingen enskild fysisk omvandling från tum till pixlar. Ta reda på vilken PPI som krävs eller ange ett tydligt antagande. CSS-längder är ett definierat fall: en CSS-tum motsvarar 96 CSS-pixlar.",
        },
        {
          question: "Hur omvandlar jag pixlar tillbaka till tum?",
          answer:
            "Använd Tum = Pixlar ÷ PPI, med ett positivt PPI-värde. Till exempel: 1 800 px ÷ 300 PPI = 6 tum. Räkna ut bredd och höjd var för sig för att få fram en bilds utskriftsmått.",
        },
        {
          question: "Fördubblas det totala antalet pixlar om upplösningen fördubblas?",
          answer:
            "Varje mått fördubblas för samma fysiska storlek, så det totala antalet pixlar blir fyra gånger större. En bild på 4 × 6 tum är 600 × 900 px vid 150 PPI och 1 200 × 1 800 px vid 300 PPI: 540 000 pixlar jämfört med 2 160 000 pixlar.",
        },
      ],
    },
    sitemap: {
      label: "Webbplatskarta",
      h1: "Webbplatskarta",
      description: "En lista över alla sidor på Inches to Pixel: omvandlare, guider, referenstabeller och information om webbplatsen.",
      intro: "Alla sidor på Inches to Pixel på ett ställe. Välj en sida för att öppna den eller byt språk nedan.",
      tools: "Omvandlare och guider",
      info: "Om webbplatsen",
      languages: "Andra språk",
    },
    info: {
      about: {
        h1: "Om oss",
        description:
          "Inches to Pixel är ett kostnadsfritt verktyg för att omvandla tum till pixlar vid valfri PPI, med räknare, referenstabeller och tydliga förklaringar för tryck och skärm.",
        intro:
          "Inches to Pixel (InchestoPixel.com) är ett kostnadsfritt onlineverktyg som omvandlar fysiska mått till pixelmått. Det hjälper designers, fotografer, utvecklare och alla som förbereder bilder för tryck eller skärm att veta exakt hur många pixlar som behövs.",
        sections: [
          {
            heading: "Vad vi erbjuder",
            blocks: [
              {
                type: "list",
                items: [
                  "En omvandlare från tum till pixlar för enskilda längder och hela mått i bredd × höjd.",
                  "Räknare för program, tryck och foton samt vanliga pappersformat.",
                  "Referenstabeller och en fullständig omräkningstabell från 1/8 tum till 96 tum.",
                  "Tydliga förklaringar av PPI, DPI och CSS-pixlar, med räkneexempel.",
                ],
              },
            ],
          },
          {
            heading: "Så räknar vi",
            blocks: [
              {
                type: "p",
                text: "Varje resultat bygger på en enda formel: pixlar = tum × PPI. Våra tabeller räknas fram med samma formel, så siffrorna stämmer överens på alla sidor. Exemplen visar exakta resultat och anger tydligt när ett värde har avrundats.",
              },
            ],
          },
          {
            heading: "Källor och standarder",
            blocks: [
              {
                type: "p",
                text: "Våra värden följer publicerade standarder. Det fasta förhållandet 96 CSS-pixlar per tum kommer från W3C:s [specifikation CSS Values and Units](https://www.w3.org/TR/css-values-3/#absolute-lengths), som också definierar 1 tum som 2,54 cm, 72 punkter och 6 pica. A4 och övriga A-pappersformat kommer från standarden ISO 216 (A4 är 210 × 297 mm). Exemplen med enheter använder den upplösning och pixeltäthet som tillverkaren publicerar, till exempel [Apples tekniska specifikationer för iPhone 16 Pro](https://support.apple.com/en-us/121031).",
              },
            ],
          },
          {
            heading: "Vårt förhållningssätt",
            blocks: [
              {
                type: "p",
                text: "Pixelmått beror på den upplösning du väljer, så vi presenterar aldrig ett enda värde som universellt. Vi förklarar skillnaden mellan bildupplösning (PPI) och skrivarupplösning (DPI) och rekommenderar att du följer de exakta kraven från ditt tryckeri eller den tjänst där du laddar upp bilden.",
              },
            ],
          },
          {
            heading: "Kostnadsfritt och på många språk",
            blocks: [
              {
                type: "p",
                text: "Webbplatsen är kostnadsfri, kräver inget konto och fungerar på mobiler, surfplattor och datorer. Den finns på engelska, spanska, ryska, franska, tyska, italienska, portugisiska, indonesiska, arabiska och svenska, med ljust och mörkt läge.",
              },
            ],
          },
          {
            heading: "Din integritet",
            blocks: [
              {
                type: "p",
                text: "Omvandlaren körs i din webbläsare, och värdena du anger skickas inte till oss och sparas inte. Vår integritetspolicy förklarar detaljerna.",
              },
            ],
          },
        ],
      } as InfoText,
      contact: {
        h1: "Kontakta oss",
        description:
          "Kontakta Inches to Pixel med frågor, rättelser eller idéer. Skicka ett meddelande via formuläret eller mejla contact@inchestopixel.com.",
        intro:
          "Har du en fråga om att omvandla tum till pixlar, hittat ett fel eller har en idé till webbplatsen? Skicka ett meddelande via formuläret nedan så svarar vi via e-post.",
        sections: [],
      } as InfoText,
      privacy: {
        h1: "Integritetspolicy",
        description:
          "Så hanterar Inches to Pixel information: omvandlaren körs i din webbläsare, det finns inga konton och de enda personuppgifter vi får är dem du skickar via kontaktformuläret.",
        intro:
          "Den här integritetspolicyn förklarar vilken information Inches to Pixel (InchestoPixel.com) hanterar när du använder webbplatsen. Kort sagt: omvandlaren körs i din webbläsare, det finns inga konton och de enda personuppgifter vi får är dem du själv väljer att skicka via kontaktformuläret.",
        sections: [
          {
            heading: "Information du anger",
            blocks: [
              {
                type: "p",
                text: "Värdena du skriver i omvandlarna, till exempel tum, pixlar och DPI, räknas ut i din webbläsare. De skickas inte till oss och lagras inte på våra servrar.",
              },
            ],
          },
          {
            heading: "Meddelanden du skickar till oss",
            blocks: [
              {
                type: "p",
                text: "Om du använder kontaktformuläret får vi ditt namn, din e-postadress och ditt meddelande. Vi använder dem bara för att läsa och svara på meddelandet och sparar dem bara så länge som behövs för den konversationen.",
              },
              {
                type: "p",
                text: "Meddelandena levereras till vår inkorg av vår e-posttjänst, Resend, som behandlar dem för vår räkning enbart för att leverera dem. Om du mejlar oss direkt hanteras ditt meddelande på samma sätt av vår e-postleverantör.",
              },
            ],
          },
          {
            heading: "Information som sparas på din enhet",
            blocks: [
              {
                type: "p",
                text: "Om du växlar mellan ljust och mörkt läge sparar webbplatsen ditt val i webbläsarens lokala lagring så att samma tema används nästa gång du besöker oss. Inställningen stannar på din enhet, skickas inte till oss och används inte för att identifiera dig. Du kan ta bort den när som helst genom att rensa webbplatsdata i webbläsaren.",
              },
              { type: "p", text: "Webbplatsen använder inte kakor för annonsering eller spårning." },
            ],
          },
          {
            heading: "Information som samlas in automatiskt",
            blocks: [
              {
                type: "p",
                text: "Som på de flesta webbplatser kan servrarna som levererar våra sidor registrera teknisk standardinformation i serverloggar, till exempel din IP-adress, webbläsartyp, begärd sida och tidpunkt för begäran. Informationen används för att leverera webbplatsen, hålla den säker och åtgärda fel. Vi använder den inte för att skapa profiler över besökare.",
              },
            ],
          },
          {
            heading: "Analys, annonsering och tredje parter",
            blocks: [
              {
                type: "p",
                text: "Webbplatsen använder för närvarande inga analysverktyg, annonsnätverk eller spårning från sociala medier. Typsnitt levereras från vår egen webbplats, så när en sida laddas skickas ingen information om dig till en typsnittsleverantör. Vi säljer eller delar inte personuppgifter. Om detta ändras uppdaterar vi policyn innan ändringen träder i kraft.",
              },
            ],
          },
          {
            heading: "Barns integritet",
            blocks: [
              {
                type: "p",
                text: "Webbplatsen är ett allmänt verktyg. Den samlar inte medvetet in personuppgifter från barn.",
              },
            ],
          },
          {
            heading: "Dina val",
            blocks: [
              {
                type: "p",
                text: "Om du har kontaktat oss och vill att vi raderar ditt meddelande, mejla contact@inchestopixel.com så tar vi bort det. Utöver kontaktmeddelanden samlar vi inte in personuppgifter via webbplatsen, så det finns normalt inget att ge tillgång till, rätta eller radera. Du kan när som helst ta bort temainställningen som sparats i din webbläsare.",
              },
            ],
          },
          {
            heading: "Ändringar i policyn",
            blocks: [
              {
                type: "p",
                text: "Vi kan uppdatera integritetspolicyn när webbplatsen ändras. Datumet högst upp på sidan visar när den senast uppdaterades.",
              },
            ],
          },
        ],
      } as InfoText,
      terms: {
        h1: "Användarvillkor",
        description: "Villkoren för att använda Inches to Pixel: en gratis omvandlare som tillhandahålls i befintligt skick, hur du får använda webbplatsen och dess resultat och gränserna för vårt ansvar.",
        intro: "Dessa användarvillkor gäller när du använder Inches to Pixel (InchestoPixel.com), inklusive omvandlare, räknare, referenstabeller och guider. Läs dem noggrant. Genom att använda webbplatsen godkänner du villkoren.",
        sections: [
          {
            heading: "Godkännande av villkoren",
            blocks: [
              {
                type: "p",
                text: "Genom att besöka eller använda webbplatsen bekräftar du att du har läst, förstått och godkänner dessa användarvillkor. Om du inte godkänner dem ska du inte använda webbplatsen."
              }
            ]
          },
          {
            heading: "Om tjänsten",
            blocks: [
              {
                type: "p",
                text: "Inches to Pixel är ett gratis onlineverktyg som omvandlar fysiska mått, som tum, till pixelmått vid vald DPI eller PPI, och tillbaka. Webbplatsen erbjuder också referenstabeller och förklaringar för tryck och skärm."
              },
              {
                type: "p",
                text: "Tjänsten är gratis. Du behöver inget konto, och beräkningarna görs i din webbläsare."
              }
            ]
          },
          {
            heading: "Användning av webbplatsen",
            blocks: [
              {
                type: "p",
                text: "Du får använda webbplatsen för privat, utbildnings- och kommersiellt arbete, även kundprojekt. När du använder den förbinder du dig att inte:"
              },
              {
                type: "list",
                items: [
                  "använda webbplatsen på något sätt som bryter mot gällande lagar eller regler,",
                  "försöka skaffa obehörig åtkomst till webbplatsen, dess servrar eller anslutna system,",
                  "störa eller överbelasta webbplatsen, till exempel med automatiserade förfrågningar, skrapning eller attacker,",
                  "kopiera, återpublicera eller sälja webbplatsen eller väsentliga delar av innehållet som ditt eget,",
                  "skicka olagliga, kränkande eller vilseledande meddelanden via kontaktformuläret."
                ]
              }
            ]
          },
          {
            heading: "Resultatens noggrannhet",
            blocks: [
              {
                type: "p",
                text: "Omvandlingarna använder standardformeln: pixlar = tum × DPI/PPI. Vi arbetar för att räknare och tabeller ska vara korrekta, men resultaten kan avrundas till hela pixlar, och rätt upplösning beror på ditt projekt."
              },
              {
                type: "p",
                text: "Kontrollera alltid viktiga värden, som utskriftsformat, utfall och upplösningskrav, med ditt tryckeri, din förläggare eller den specifikation du följer före slutlig produktion. Du ansvarar för hur du använder resultaten."
              }
            ]
          },
          {
            heading: "Ingen professionell rådgivning",
            blocks: [
              {
                type: "p",
                text: "Innehållet på webbplatsen är allmän information som hjälper dig att förstå bildstorlekar och upplösning. Det är inte professionell rådgivning om tryck, design eller teknik för just din situation."
              }
            ]
          },
          {
            heading: "Immateriella rättigheter",
            blocks: [
              {
                type: "p",
                text: "Webbplatsens design, texter, grafik, logotyp och kod tillhör Inches to Pixel och skyddas av upphovsrätt och andra lagar. Du får dela länkar till alla sidor. Du får inte kopiera eller återanvända väsentliga delar av webbplatsen utan vårt skriftliga tillstånd."
              },
              {
                type: "p",
                text: "De värden du räknar fram är dina och får användas fritt i ditt eget arbete."
              }
            ]
          },
          {
            heading: "Länkar till andra webbplatser",
            blocks: [
              {
                type: "p",
                text: "Vissa sidor länkar till andra webbplatser, till exempel programs hjälpsidor. Vi tillhandahåller länkarna för din bekvämlighet. Vi kontrollerar inte dessa webbplatser och ansvarar inte för deras innehåll, tillgänglighet eller integritetspraxis."
              }
            ]
          },
          {
            heading: "Tillgänglighet och ändringar av webbplatsen",
            blocks: [
              {
                type: "p",
                text: "Vi strävar efter att hålla webbplatsen tillgänglig, men vi garanterar inte att den alltid är online, fungerar utan avbrott eller är felfri. Vi kan när som helst och utan förvarning ändra, lägga till eller ta bort funktioner, sidor eller innehåll."
              }
            ]
          },
          {
            heading: "Ansvarsfriskrivning för garantier",
            blocks: [
              {
                type: "p",
                text: "Webbplatsen och dess innehåll tillhandahålls ”i befintligt skick” och ”i mån av tillgänglighet”, utan några uttryckliga eller underförstådda garantier, inklusive garantier om riktighet, lämplighet för ett visst syfte och att inga rättigheter kränks."
              }
            ]
          },
          {
            heading: "Ansvarsbegränsning",
            blocks: [
              {
                type: "p",
                text: "I den utsträckning lagen tillåter ansvarar Inches to Pixel inte för direkta, indirekta, tillfälliga eller följdförluster eller skador som uppstår på grund av att du använder, eller inte kan använda, webbplatsen eller dess resultat. Det omfattar kostnader för omtryck, förlorat arbete och utebliven vinst."
              },
              {
                type: "p",
                text: "Inget i dessa villkor begränsar rättigheter som du har och som inte får begränsas enligt den lag som gäller för dig."
              }
            ]
          },
          {
            heading: "Integritet",
            blocks: [
              {
                type: "p",
                text: "Vår [integritetspolicy](privacy) förklarar vilken information webbplatsen hanterar och hur. Genom att använda webbplatsen godkänner du även den policyn."
              }
            ]
          },
          {
            heading: "Ändringar av villkoren",
            blocks: [
              {
                type: "p",
                text: "Vi kan uppdatera dessa användarvillkor då och då. Datumet högst upp på sidan visar när de senast uppdaterades. Om du fortsätter att använda webbplatsen efter en ändring godkänner du de uppdaterade villkoren."
              }
            ]
          },
          {
            heading: "Kontakta oss",
            blocks: [
              {
                type: "p",
                text: "Om du har frågor om dessa användarvillkor kan du använda vårt [kontaktformulär](contact) eller mejla contact@inchestopixel.com."
              }
            ]
          }
        ]
      } as InfoText,
    },
    hubs: {
      // Content: Content/Software Page Content.docx
      software: {
        nav: "Program",
        h1: "Tum till pixlar i program",
        seoTitle: "Tum till pixlar i program: guide till omvandling och storlekar",
        description: "Omvandla tum till pixlar med vald DPI/PPI. Se formeln, räkneexempel och storleksråd för designappar, dokument, presentationer och kalkylblad.",
        answer: "Omvandla tum till pixlar för din design, ditt dokument eller din presentation genom att multiplicera måttet med den upplösning som krävs: pixlar = tum × PPI. Till exempel motsvarar 1 tum 300 pixlar vid 300 PPI, eller 96 pixlar vid 96 PPI. Rätt värde beror på det avsedda resultatet.",
        sections: [
          {
            heading: "Så omvandlar du tum till pixlar i program",
            blocks: [
              {
                type: "steps",
                items: [
                  "Ta reda på måttet i tum. För en rektangulär bild hanterar du bredd och höjd var för sig.",
                  "Välj det antal pixlar per tum som ditt resultat kräver. Använd tryckeriets specifikation eller den konvention för skärmdesign som gäller.",
                  "Multiplicera varje mått med den upplösningen.",
                  "Använd de pixelmått du får fram när du förbereder bilden och kontrollera sedan måtten på den exporterade filen."
                ]
              },
              {
                type: "note",
                text: "Om mottagaren redan anger en storlek i pixlar använder du den storleken direkt."
              }
            ]
          },
          {
            heading: "Formel och räkneexempel",
            blocks: [
              {
                type: "math",
                lines: [
                  "Pixlar = tum × PPI"
                ],
                large: true
              },
              {
                type: "list",
                items: [
                  "Pixlar: antalet bildpixlar längs ett mått.",
                  "Tum: den avsedda fysiska längden för det måttet.",
                  "PPI: pixlar per tum."
                ]
              },
              {
                type: "p",
                text: "För omvänd omvandling:"
              },
              {
                type: "math",
                lines: [
                  "Tum = pixlar ÷ PPI"
                ],
                large: true
              },
              {
                type: "note",
                text: "Formeln skrivs ibland också som pixlar = tum × DPI. För bildstorlek förutsätter det att ”DPI” används i betydelsen bildpixlar per tum. En skrivares fysiska specifikation i punkter per tum är ett annat mått."
              },
              {
                type: "sub",
                heading: "Exempel: En bild på 4 × 6 tum vid 300 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "För en bild som är 4 tum bred och 6 tum hög:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Bredd: 4 × 300 = 1 200 pixlar",
                      "Höjd: 6 × 300 = 1 800 pixlar"
                    ]
                  },
                  {
                    type: "p",
                    text: "Den bildstorlek som krävs är 1 200 × 1 800 pixlar, angivet som bredd × höjd. Här är 300 PPI ett uttryckligt projektkrav, inte ett universellt standardvärde."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exempel: En bredd på 2 tum i CSS",
                blocks: [
                  {
                    type: "p",
                    text: "CSS definierar 1 tum som 96 CSS-pixlar, så:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2 × 96 = 192 CSS-pixlar"
                    ]
                  },
                  {
                    type: "p",
                    text: "Det här är ett exakt förhållande mellan CSS-enheter. Det garanterar inte att elementet mäter 2 fysiska tum på skärmen, och CSS-pixlar motsvarar inte nödvändigtvis enhetens pixlar ett till ett."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exempel: Ett bråkmått",
                blocks: [
                  {
                    type: "p",
                    text: "För en bredd på 2⅜ tum vid 150 PPI behåller du hela decimalvärdet:"
                  },
                  {
                    type: "math",
                    lines: [
                      "2,375 × 150 = 356,25 pixlar"
                    ]
                  },
                  {
                    type: "p",
                    text: "Det matematiska resultatet är exakt, men en rasterbild behöver en bredd i hela pixlar. Avrundat till närmaste pixel blir bredden 356 pixlar. Om specifikationen kräver att den beräknade bredden nås eller överskrids avrundar du i stället uppåt till 357 pixlar."
                  }
                ]
              },
              {
                type: "note",
                text: "Avrunda bara slutresultatet."
              }
            ]
          },
          {
            heading: "Referenstabell för tum till pixlar",
            blocks: [
              {
                type: "p",
                text: "Varje cell visar pixlar för ett mått vid angiven PPI. Gör beräkningen separat för bredd och höjd. För längder från 1/8 tum till 96 tum, se [omvandlingstabellen för tum till pixlar](chart)."
              },
              {
                type: "table",
                caption: "Tum till pixlar vid 72, 96, 150, 300 och 600 PPI",
                table: softwareTable("sv", { corner: "Tum", col: "{ppi} PPI" })
              },
              {
                type: "p",
                text: "Det här är exakta räknevärden, inte rekommenderade inställningar för alla projekt. För CSS beskriver kolumnen 96 CSS-pixlar och inte nödvändigtvis en bilds pixeltäthet."
              }
            ]
          },
          {
            heading: "Använd resultatet i ditt program",
            blocks: [
              {
                type: "sub",
                heading: "Photoshop: skilj mellan att ändra storlek och omsampla",
                blocks: [
                  {
                    type: "p",
                    text: "I Photoshop hänger fysisk storlek, upplösning och pixelmått ihop. Om du ändrar upplösningen utan omsampling ändras den avsedda utskriftsstorleken medan antalet pixlar behålls. Omsampling ändrar antalet pixlar. Kontrollera vilken åtgärd ditt projekt kräver innan du gör en omvandling. [Adobes förklaring av bildstorlek och omsampling](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html) (på engelska)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Illustrator och InDesign: håll isär sidformat och bildutdata",
                blocks: [
                  {
                    type: "p",
                    text: "När du arbetar i Illustrator eller Adobe InDesign tar du först reda på om kravet gäller en fysisk sida eller en rasterbild. Använd omvandlingen för att räkna ut hur många pixlar en bild behöver vid den avsedda utskriftsstorleken. För foto- och utskriftsformat, se [tum till pixlar för tryck och foton](print)."
                  },
                  {
                    type: "p",
                    text: "När du exporterar Illustrator-grafik kontrollerar du upplösningsalternativen för det valda formatet; en dokumentstorlek i tum avgör inte ensam de slutliga rastermåtten. [Adobes guide för export från Illustrator](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/export-artwork-from-illustrator.html) (på engelska)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Figma, Canva och Paint: kontrollera den färdiga bilden",
                blocks: [
                  {
                    type: "p",
                    text: "För en bild som förbereds i Figma, Canva eller Microsoft Paint ser du de beräknade måtten som målet för den färdiga rasterfilen. Kontrollera bredd och höjd efter att du har sparat eller exporterat."
                  },
                  {
                    type: "p",
                    text: "I Figma kontrollerar du exportskala och exportmått utöver designens mått. De ingår i det exportflöde som beskrivs i [Figmas exportdokumentation](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma) (på engelska)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "PowerPoint, Word och Google Presentationer: utgå från den avsedda placeringen",
                blocks: [
                  {
                    type: "p",
                    text: "När du förbereder en bild för PowerPoint, Word eller Google Presentationer räknar du utifrån den storlek bilden ska visas i. En bild som ska ta upp 4 tum på en utskriven sida behöver 1 200 pixlar i bredd vid angivna 300 PPI."
                  },
                  {
                    type: "p",
                    text: "Håll bild- eller sidmått isär från bildens exportkrav. Google Presentationer har stöd för anpassade sidstorlekar i tum, centimeter, punkter eller pixlar, men den inställningen ska inte ses som en universell regel för exportupplösning. [Hjälp om sidstorlek i Google Presentationer](https://support.google.com/docs/answer/3447672?co=GENIE.Platform%3DDesktop&hl=en-uk) (på engelska)."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Excel och Google Kalkylark: räkna med en formel",
                blocks: [
                  {
                    type: "p",
                    text: "Om cell A2 innehåller tum och B2 innehåller PPI använder du den här formeln i Excel eller Google Kalkylark:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=A2*B2"
                    ]
                  },
                  {
                    type: "p",
                    text: "För att avrunda resultatet till närmaste hela pixel:"
                  },
                  {
                    type: "math",
                    lines: [
                      "=AVRUNDA(A2*B2;0)"
                    ]
                  },
                  {
                    type: "p",
                    text: "Formeln räknar ut bildmått; den anger inte en cells fysiska storlek. För layoutarbete i Excel kontrollerar du måttenheter och visning separat. [Microsofts hjälp om kolumnbredd och radhöjd](https://support.microsoft.com/en-gb/excel/change-the-column-width-and-row-height?appver=zxl900&helpid=20926&ns=excel&syslcid=2057&uilcid=2057&version=90) (på engelska)."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Hur ändrar jag tum till pixlar i Photoshop?",
            answer: "Öppna Bild > Bildstorlek (Image > Image Size) i Photoshop och ändra enheterna för bredd och höjd till Pixlar. Photoshop räknar ut pixelmåtten utifrån bildens storlek och upplösning:\n\nPixlar = tum × PPI\n\nEn bild som är 5 tum bred vid 300 PPI är till exempel 1 500 pixlar bred. Att bara byta måttenhet ändrar inte bildens storlek. Inställningen Omsampla (Resample) avgör om storleksändringen kan lägga till eller ta bort pixlar."
          },
          {
            question: "Varför skiljer sig mina exporterade pixelmått från storleken på min rityta i Illustrator?",
            answer: "En ritytas storlek i tum avgör inte dess exporterade pixelmått utan en exportupplösning. För rasterexport gäller:\n\nExporterade pixlar = ritytans tum × export-PPI\n\nEn rityta som är 4 tum bred och exporteras vid 300 PPI ger till exempel en bredd på 1 200 pixlar, förutsatt att exporten använder ritytans gränser. Kontrollera exportupplösning och exporterat område om resultatet skiljer sig från din beräkning."
          },
          {
            question: "Hur omvandlar jag tum till pixlar för en ram i Figma?",
            answer: "Bestäm först vilken utdataupplösning som krävs. Multiplicera avsedd bredd och höjd i tum med den PPI:n för att räkna ut rasterbildens målmått.\n\nEn bild som ska skrivas ut 8,5 tum bred × 11 tum hög vid 300 PPI behöver till exempel:\n\nBredd: 8,5 × 300 = 2 550 pixlar\nHöjd: 11 × 300 = 3 300 pixlar\n\nKontrollera exportskala och utdatamått i Figma så att den färdiga bilden matchar målet. Beräkningen anger kraven på rasterbilden; den bestämmer inte automatiskt den fysiska sidstorleken i en PDF."
          },
          {
            question: "Vilken pixelstorlek behöver jag för en Canva-design på 8,5 × 11 tum vid 300 PPI?",
            answer: "Du behöver 2 550 × 3 300 pixlar, angivet som bredd × höjd:\n\n8,5 × 300 = 2 550 pixlar i bredd\n11 × 300 = 3 300 pixlar i höjd\n\nMåtten täcker den färdiga ytan på 8,5 × 11 tum. Om tryckeriet kräver utfall räknar du med den extra ytan separat och följer deras specifikationer. Canva rekommenderar också att du kontrollerar tryckeriets krav på utfall."
          },
          {
            question: "Vilken formel omvandlar tum till pixlar i Excel?",
            answer: "Om A2 innehåller tum och B2 innehåller PPI skriver du:\n\n=A2*B2\n\nTill exempel blir 2,5 tum vid 300 PPI 750 pixlar. För att avrunda ett resultat med decimaler till närmaste hela pixel använder du:\n\n=AVRUNDA(A2*B2;0)\n\nBåda formlerna fungerar även i Google Kalkylark. Räkna ut bredd och höjd var för sig och avrunda bara slutresultatet."
          }
        ]
      } as HubText,
      // Content: Content/Images Content.docx
      print: {
        nav: "Tryck & foto",
        h1: "Tum till pixlar för utskrift och foton",
        seoTitle: "Räknare för tum till pixlar för utskrift och foton",
        description: "Omvandla tum till pixlar för fotoutskrifter och affischer. Räkna ut bildens mått vid vald PPI, med vanliga utskriftsformat, exempel och tips om beskärning.",
        answer: "Omvandla tum till pixlar för utskrift och foton genom att multiplicera varje mått med vald upplösning i pixlar per tum (PPI). Ett foto på 4 × 6 tum vid 300 PPI behöver 1 200 × 1 800 pixlar. Tum ensamt avgör inte pixelmåtten: det är PPI som spelar roll.",
        sections: [
          {
            heading: "Så omvandlar du ditt utskriftsformat",
            blocks: [
              {
                type: "steps",
                items: [
                  "Ta reda på bildens avsedda bredd och höjd i tum.",
                  "Välj en mål-PPI utifrån tryckeriets eller fotolabbets krav.",
                  "Räkna ut varje mått med samma PPI.",
                  "Jämför resultatet med bildens pixelmått efter eventuell beskärning."
                ]
              },
              {
                type: "note",
                text: "Använd storleken på den utskrivna bildytan. Om layouten har en ram kan den ytan vara mindre än papperet."
              }
            ]
          },
          {
            heading: "Formel för tum till pixlar",
            blocks: [
              {
                type: "math",
                lines: [
                  "Bredd i pixlar = bredd i tum × PPI",
                  "Höjd i pixlar = höjd i tum × PPI"
                ],
                large: true
              },
              {
                type: "p",
                text: "Bredd och höjd beskriver utskriftens fysiska storlek. PPI betyder pixlar per tum; resultaten mäts i pixlar, förkortat px. Räkna ut varje sida för sig i stället för att multiplicera bredd och höjd med varandra. Med samma samband kan du också räkna ut utskriftsstorleken genom att dela pixlar med PPI."
              },
              {
                type: "sub",
                heading: "Exempel: foto på 4 × 6 tum vid 300 PPI",
                blocks: [
                  {
                    type: "math",
                    lines: [
                      "Bredd: 4 × 300 = 1 200 px",
                      "Höjd: 6 × 300 = 1 800 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "De mått som krävs är 1 200 × 1 800 px. För en liggande utskrift på 6 × 4 tum byter du plats på dem."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exempel: foto på 8 × 10 tum vid 240 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Om fotolabbet accepterar 240 PPI:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Bredd: 8 × 240 = 1 920 px",
                      "Höjd: 10 × 240 = 2 400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Resultatet är 1 920 × 2 400 px. Vid 300 PPI kräver samma utskriftsformat 2 400 × 3 000 px."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Exempel: affisch på 24 × 36 tum vid 150 PPI",
                blocks: [
                  {
                    type: "p",
                    text: "Om 150 PPI passar skrivaren och betraktningsavståndet:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Bredd: 24 × 150 = 3 600 px",
                      "Höjd: 36 × 150 = 5 400 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Resultatet är 3 600 × 5 400 px. Lägre upplösning kan fungera för stora utskrifter som ses på längre avstånd, men tryckeriets specifikation bör styra ditt val."
                  }
                ]
              },
              {
                type: "note",
                text: "Avrundning: Behåll de fullständiga tummåtten under beräkningen och avrunda bara de slutliga pixelmåtten. Till exempel blir 2,333 tum × 300 PPI = 699,9 pixlar, alltså ungefär 700 px. Om du måste nå en lägsta PPI avrundar du decimalresultat uppåt. Avrundning till hela pixlar kan ändra den exakta fysiska storleken eller proportionerna något."
              }
            ]
          },
          {
            heading: "Fotoformat i pixlar",
            blocks: [
              {
                type: "p",
                text: "Det här är exakta beräkningar för angivna mått, utan utfall och ramar. Kolumnen för 150 PPI är en jämförelse, inte en rekommendation för alla utskrifter. För pappersformat som US Letter och A4, se [vanliga pappersformat i pixlar](sizes)."
              },
              {
                type: "table",
                caption: "Fotoformat i pixlar vid 150 och 300 PPI",
                table: printTable("sv", { corner: "Utskriftsformat (tum)", cols: ["Vid 150 PPI (px)", "Vid 300 PPI (px)"], row: "{w} × {h}" })
              }
            ]
          },
          {
            heading: "Välj PPI för din utskrift",
            blocks: [
              {
                type: "p",
                text: "300 PPI är en bra utgångspunkt för detaljrika fotoutskrifter som ses på nära håll. Använd ett annat värde när tryckeriet begär det. Ett lägre mål, som 240 PPI, kan passa ett visst arbetsflöde; det är ingen allmän definition av ”standardfotokvalitet”."
              },
              {
                type: "p",
                text: "Stora affischer och banderoller klarar ofta lägre PPI eftersom de ses på längre avstånd. Storleken ensam avgör inte rätt upplösning: en affisch med liten text som läses på nära håll har andra behov än en skylt som ses på avstånd."
              }
            ]
          },
          {
            heading: "Kontrollera detta innan du skriver ut",
            blocks: [
              {
                type: "sub",
                heading: "PPI och DPI beskriver olika saker",
                blocks: [
                  {
                    type: "p",
                    text: "PPI beskriver tätheten av bildpixlar vid en viss utskriftsstorlek. DPI beskriver skrivarens utskriftspunkter. En skrivares angivna DPI är inte värdet du automatiskt ska föra in i en beräkning av bildstorlek. Använd den bild-PPI som efterfrågas."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Matcha fotots proportioner",
                blocks: [
                  {
                    type: "p",
                    text: "En utskrift på 4 × 6 har bildförhållandet 2:3; en på 8 × 10 har förhållandet 4:5. Samma foto kan inte fylla båda formerna utan att ändras."
                  },
                  {
                    type: "p",
                    text: "För att behålla proportionerna beskär du bilden så att den passar eller lämnar ramar. Om du sträcker den ändras formen på människor och föremål. Kontrollera de återstående pixelmåtten efter beskärning."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Lägg bara till utfall när det krävs",
                blocks: [
                  {
                    type: "p",
                    text: "Utfall förlänger motivet förbi den slutliga skärkanten så att små förskjutningar vid skärningen inte lämnar vita kanter. Följ det mått som tryckeriet kräver."
                  },
                  {
                    type: "p",
                    text: "Om ett tryckeri till exempel begär 0,125 tum utfall på varje sida av en design på 4 × 6 tum:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Total bredd: 4 + 0,125 + 0,125 = 4,25 tum",
                      "Total höjd: 6 + 0,125 + 0,125 = 6,25 tum",
                      "Vid 300 PPI: 1 275 × 1 875 px"
                    ]
                  },
                  {
                    type: "p",
                    text: "Det färdiga, skurna formatet är fortfarande 4 × 6 tum."
                  }
                ]
              },
              {
                type: "sub",
                heading: "Kontrollera hur många pixlar du faktiskt har",
                blocks: [
                  {
                    type: "p",
                    text: "Att öka pixelmåtten genom omsampling återskapar inte automatiskt fotodetaljer som saknas. Om du bara ändrar PPI-inställningen utan omsampling förblir antalet pixlar detsamma."
                  },
                  {
                    type: "p",
                    text: "Kontrollera den effektiva upplösningen vid den slutliga utskriftsstorleken:"
                  },
                  {
                    type: "math",
                    lines: [
                      "Effektiv PPI = pixelmått ÷ utskrivet mått i tum"
                    ]
                  },
                  {
                    type: "p",
                    text: "En bild på 2 400 × 3 000 px som skrivs ut i 8 × 10 tum har 300 PPI på båda sidorna. Kontrollera båda måtten efter beskärning och säkerställ att utskriftslayouten använder avsedd storlek."
                  }
                ]
              }
            ]
          }
        ],
        faq: [
          {
            question: "Kan jag skriva ut en bild som är märkt 72 PPI?",
            answer: "Ja. Märkningen ensam avgör inte om bilden har tillräckligt många pixlar. En bild på 1 200 × 1 800 px ger till exempel 300 PPI när den skrivs ut i 4 × 6 tum, oavsett en tidigare inställning på 72 PPI. Det är de faktiska pixelmåtten och den slutliga utskriftsstorleken som avgör den effektiva PPI:n."
          },
          {
            question: "Garanterar rätt antal pixlar ett skarpt foto?",
            answer: "Nej. Beräkningen anger pixeltätheten vid vald storlek. Ett foto som redan är suddigt, hårt komprimerat eller dåligt fokuserat kan fortfarande se dåligt ut även om pixelmåtten når målet. Granska originalbilden och inte bara dess mått."
          },
          {
            question: "Ändrar en ändrad DPI antalet pixlar i en bild?",
            answer: "Nej. DPI anger bara hur många pixlar som skrivs ut per tum, så den ändrar utskriftsstorleken. Bildens pixelmått förblir desamma om du inte omsamplar den."
          },
          {
            question: "Vilken PPI ska jag använda för utskrift?",
            answer: "300 PPI är en bra utgångspunkt för detaljerade utskrifter som betraktas på nära håll. Rätt upplösning beror dock på utskriftsstorlek, betraktningsavstånd, bildkvalitet och tryckeriets specifikationer. PPI beskriver bildens pixeltäthet, medan DPI beskriver skrivarens punktupplösning."
          }
        ]
      } as HubText,
      // Content: Content/Size Page Content.docx
      sizes: {
        nav: "Format",
        crumb: "Vanliga format",
        h1: "Vanliga format i pixlar",
        seoTitle: "Vanliga format i pixlar vid 72, 96, 150 och 300 PPI",
        description:
          "A4, US Letter, Tabloid och Half Letter i pixlar vid 72, 96, 150 och 300 PPI. Med omräkningsformler och tips för att förbereda tryck.",
        answer:
          "Vid 300 PPI är US Letter 2 550 × 3 300 pixlar och A4 2 480 × 3 508 pixlar. Använd tabellen nedan för att hitta pixelmått för vanliga pappersformat, eller räkna ut ett eget format utifrån bredd, höjd och upplösning.",
        sections: [
          {
            heading: "Vanliga pappersformat i pixlar",
            blocks: [
              {
                type: "p",
                text: "Alla mått anges som bredd × höjd i stående format. PPI betyder pixlar per tum; omvandlingsverktyg kallar ofta inställningen DPI.",
              },
              {
                type: "table",
                caption: "Vanliga pappersformat i pixlar vid 72, 96, 150 och 300 PPI",
                table: paperTable("sv", {
                  corner: "Pappersformat",
                  inches: "Tum",
                  names: ["US Letter", "A4", "Tabloid", "Half Letter", "Eget format"],
                }),
              },
              {
                type: "p",
                text: "*A4 är exakt 210 × 297 mm. Måtten i tum är ungefärliga. Pixelvärdena ovan bygger på millimetermåtten och är avrundade till närmaste hela pixel.",
              },
            ],
          },
          {
            heading: "Så omvandlar du tum till pixlar",
            blocks: [
              { type: "p", text: "Multiplicera varje mått i tum med den bildupplösning som krävs:" },
              {
                type: "math",
                lines: ["Bredd i pixlar = bredd i tum × PPI", "Höjd i pixlar = höjd i tum × PPI"],
              },
              {
                type: "p",
                text: "För en sida på 8,5 × 11 tum vid 300 PPI: 8,5 × 300 = 2 550 pixlar i bredd och 11 × 300 = 3 300 pixlar i höjd. För mått i millimeter använder du pixlar = millimeter ÷ 25,4 × PPI.",
              },
            ],
          },
          {
            heading: "Vilken upplösning ska du använda?",
            blocks: [
              {
                type: "p",
                text: "För många tryck av hög kvalitet är 300 PPI en bra utgångspunkt. Följ tryckeriets specifikationer; stora tryck som betraktas på avstånd kan behöva lägre upplösning. För hjälp att välja upplösning för tryck, se [så väljer du PPI för fotoutskrifter](print).",
              },
              {
                type: "p",
                text: "För webbplatser och digital grafik väljer du pixelmått som passar den tänkta skärmen eller plattformen. CSS definierar 1 tum som 96 CSS-pixlar, men det betyder inte att varje skärm har 96 fysiska pixlar per tum. Varken 72 eller 96 PPI är ett allmänt krav för webbilder. För bilder i design- och kontorsprogram, se [tum till pixlar i program](software).",
              },
            ],
          },
          {
            heading: "Välja rätt pappersmått",
            blocks: [
              {
                type: "sub",
                heading: "US Letter och 8 × 11 tum",
                blocks: [
                  {
                    type: "p",
                    text: "US Letter mäter 8,5 × 11 tum. En verklig sida på 8 × 11 tum är smalare och kräver 2 400 × 3 300 pixlar vid 300 PPI. Kontrollera det tänkta pappersformatet innan du skapar filen.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "A4-papper",
                blocks: [
                  {
                    type: "p",
                    text: "A4 mäter 210 × 297 mm och är smalare och högre än US Letter. Räkna från millimeter för att undvika avrundningsfel: 210 ÷ 25,4 × 300 avrundas till 2 480 pixlar. Om du i stället multiplicerar den avrundade bredden 8,27 tum med 300 får du 2 481 pixlar.",
                  },
                ],
              },
              {
                type: "sub",
                heading: "Tabloid och Half Letter",
                blocks: [
                  {
                    type: "p",
                    text: "Tabloid mäter 11 × 17 tum och har dubbelt så stor yta som US Letter. Half Letter mäter 5,5 × 8,5 tum och har halva ytan. Använd tabellen för att välja upplösning för din layout.",
                  },
                ],
              },
            ],
          },
        ],
        faq: [
          {
            question: "Är DPI och PPI samma sak?",
            answer:
              "Nej. PPI beskriver bildpixlar per tum, medan DPI beskriver hur många punkter per tum en skrivare kan producera. Använd den avsedda bild-PPI:n när du räknar tum till pixlar, även om verktyget kallar fältet DPI.",
          },
          {
            question: "Hur räknar jag ut måtten i liggande format?",
            answer:
              "Byt plats på bredd och höjd. Vid 300 PPI är US Letter liggande 3 300 × 2 550 pixlar och Tabloid liggande 5 100 × 3 300 pixlar.",
          },
          {
            question: "Vilken DPI ska jag använda för skärmar och webben?",
            answer:
              "Använd 96 DPI för webb- och CSS-arbete, eftersom CSS definierar 96 px per tum. Vissa designverktyg och äldre program använder 72 DPI som standard.",
          },
          {
            question: "Hur många pixlar är en US Letter-sida vid 300 PPI?",
            answer:
              "US Letter mäter 8,5 × 11 tum, vilket blir 2 550 × 3 300 px vid 300 PPI.",
          },
        ],
      } as HubText,
      // Content: Content/Chart Page Content.docx
      chart: chartHub("sv", {
        nav: "Tabell",
        crumb: "Omvandlingstabell",
        h1: "Omvandlingstabell tum till pixlar",
        seoTitle: "Omvandlingstabell tum till pixlar (72, 96, 150, 300 DPI)",
        description:
          "Tabell från tum till pixlar, från 1/8 tum till 96 tum vid 72, 96, 150 och 300 DPI, med vanliga omvandlingar och formeln Pixlar = Tum × DPI.",
        answer: "Formel: Pixlar = Tum × DPI",
        intro:
          "Tabellen omvandlar längder från 1/8 tum till 96 tum till pixlar vid 72, 96, 150 och 300 DPI. Här betyder DPI bildens upplösning i pixlar per tum. Hitta din längd i första kolumnen och läs av värdet i kolumnen för din upplösning, eller använd omvandlaren nedan för andra värden. För hela pappersformat som US Letter och A4, se [vanliga pappersformat i pixlar](sizes).",
        chart: {
          heading: "Tum till pixlar vid 72, 96, 150 och 300 DPI",
          caption: "Omvandlingstabell tum till pixlar vid 72, 96, 150 och 300 DPI",
          corner: "Tum",
          col: "{dpi} DPI (px)",
          eighth: "1/8 ({v})",
        },
        common: {
          heading: "Vanliga omvandlingar från tum till pixlar",
          items: ["1/8 tum", "1 tum", "2 tum", "2,5 tum", "3 tum", "4 tum", "6 tum", "8,5 tum", "11 tum"],
          body: "{label} motsvarar {px72} px vid 72 DPI, {px96} px vid 96 DPI, {px150} px vid 150 DPI och {px300} px vid 300 DPI.",
        },
        faq: [
          {
            question: "Hur många pixlar är det på en tum?",
            answer:
              "Det beror på DPI. En tum motsvarar 72 px vid 72 DPI, 96 px vid 96 DPI, 150 px vid 150 DPI och 300 px vid 300 DPI.",
          },
          {
            question: "Hur omvandlar jag tum till pixlar?",
            answer:
              "Multiplicera antalet tum med DPI. Till exempel blir {#8.5} tum vid 300 DPI {#8.5} × 300 = {#2550} px.",
          },
          {
            question: "Hur omvandlar jag pixlar till tum?",
            answer:
              "Dividera antalet pixlar med DPI. Till exempel blir {#1200} px vid 300 DPI {#1200} ÷ 300 = 4 tum.",
          },
          {
            question: "Varför har vissa resultat decimaler?",
            answer:
              "Vissa omvandlingar blir inte heltal, till exempel 1/8 tum vid 150 DPI, som blir {#18.75} px. Pixlar är hela enheter, så resultatet avrundas oftast till närmaste pixel (19 px).",
          },
        ],
      }),
    },
  },
};
