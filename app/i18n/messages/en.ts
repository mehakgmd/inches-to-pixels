/**
 * English: the source text of the site. Every other language file has exactly this shape
 * (TypeScript checks it), so a missing line shows up as a build error.
 *
 * `ui` is sent to the browser for the interactive parts; `content` stays on the server.
 * {name} marks a value filled in by the page.
 */
import type { HubText, InfoText } from "../../lib/hubs";
import { chartHub, homeTable, paperTable, printTable, softwareTable } from "../build";

const sizeLabels = [
  "8.5 × 11 inches (Letter)",
  "A4 size",
  "5 × 7 inches",
  "4 × 6 inches",
  "8 × 10 inches",
  "18 × 24 inches",
  "24 × 36 inches",
  "2 × 2 inches",
  "Card size (2.5 × 3.5)",
];

const ui = {
  common: {
    pageNames: {
      home: "Home",
      software: "Software",
      print: "Print & photo",
      sizes: "Sizes",
      chart: "Chart",
    },
    quality: {
      archival: "Archival print quality",
      proof: "Proof print quality",
      screen: "Screen resolution",
    },
    /** The same labels inside a sentence ("Your setting: 300 DPI, archival print quality."). */
    qualityInline: {
      archival: "archival print quality",
      proof: "proof print quality",
      screen: "screen resolution",
    },
    copied: "Copied!",
    copyFailed: "Copy failed",
  },
  nav: {
    brandSub: "DPI & PPI CONVERTER",
    homeAria: "Inches to Pixel home",
    topAria: "Inches to Pixel, back to top",
    pagesAria: "Pages",
    pages: "Pages",
    onThisPage: "On this page",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    share: "Share",
    linkCopied: "Link copied",
    sections: {
      converter: "Converter",
      visual: "Visual Scale",
      slides: "Slides",
      presets: "Presets",
      guide: "DPI Guide",
      faq: "FAQ",
    },
    language: "Language",
    languageAria: "Choose language",
    more: "More",
    info: { about: "About Us", contact: "Contact Us", privacy: "Privacy Policy", terms: "Terms of Use" },
  },
  /** 404 page. */
  notFound: {
    title: "Page not found",
    eyebrow: "Error 404",
    heading: "This page could not be found",
    body: "The page you are looking for may have been moved, renamed or never existed. Check the address, or pick one of the pages below.",
    home: "Back to homepage",
    converter: "Open the converter",
    popular: "Popular pages",
  },
  theme: {
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
    dark: "Dark mode",
    light: "Light mode",
  },
  footer: {
    languages: "Languages",
  },
  contact: {
    formTitle: "Send us a message",
    directTitle: "Email us",
    directText: "Prefer to use your own email app? Write to us at",
    name: "Your name",
    email: "Your email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    sent: "Thank you! Your message has been sent. We will reply to {email}.",
    failed: "Sorry, your message could not be sent right now. Please email us instead at",
    rateLimited:
      "You have sent several messages in a short time. Please wait a few minutes and try again, or email us at",
    invalidName: "Please enter your name.",
    invalidEmail: "Please enter a valid email address.",
    invalidMessage: "Please write a message of at least 10 characters.",
    privacyNote: "We use your name and email only to reply to you. See our",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked",
    highlight: "Questions",
  },
  hero: {
    badge: "Free Pixel Size Calculator",
    badgeRule: "Screen & Print",
    h1Before: "Inches to ",
    h1Highlight: "Pixels",
    h1After: " Converter",
    shelfTitle: "Select target resolution (DPI / PPI)",
    tags: { standard: "Standard", fineArt: "Fine Art" },
    /** One per DPI preset: 72, 96, 150, 300, 458. */
    presets: [
      { label: "Web Standard", desc: "Legacy web & screens" },
      { label: "CSS Standard", desc: "W3C & Windows native" },
      { label: "Editorial Draft", desc: "Newspapers & proofs" },
      { label: "Fine Art Print", desc: "Museum giclée & books" },
      { label: "Retina Display", desc: "OLED & mobile flagships" },
    ],
    equations: [
      { label: "W3C rule", value: "1 in = 96 px", note: "CSS standard" },
      { label: "Museum print rule", value: "1 in = 300 px", note: "@ 300 DPI" },
      { label: "Metric alignment", value: "1 in = 2.54 cm", note: "= 25.4 mm" },
    ],
  },
  converter: {
    title: "Inches to pixels converter",
    modeAria: "Converter mode",
    tabLengthShort: "Length",
    tabLength: "Single Length (1D)",
    tabSizeShort: "W × H",
    tabSize: "2D Dimensions (W × H)",
    resolution: "Resolution",
    dpiRange: "Use 1 to {max}",
    enterAbove0: "Enter a number above 0.",
    physicalSize: "Physical size (inches)",
    swap: "Swap",
    swapTitle: "Swap width and height",
    ratioLocked: "Ratio locked",
    lockRatio: "Lock ratio",
    width: "Width",
    height: "Height",
    lockHint: "Width and height change together to keep {ratio}.",
    totalArea: "Total area",
    sqIn: "sq in",
    aspectRatio: "Aspect ratio",
    digitalSize: "Digital size (pixels)",
    copySize: "Copy size",
    totalPixels: "Total pixels",
    megapixels: "Megapixels",
    ratioTitle: "Set height from width by aspect ratio",
    /** Same order as the ratios 1:1, 4:3, 16:9, 3:2, 4:5, 5:7. */
    ratios: ["1:1 Square", "4:3 Classic", "16:9 Widescreen", "3:2 35mm Photo", "4:5 Gallery", "5:7 Print"],
    centimeters: "Centimeters",
    millimeters: "Millimeters",
    points: "Points (72 / in)",
    surfaceArea: "Surface area",
    lengthInInches: "Length in inches",
    lengthInPixels: "Length in pixels",
    pixelsAt: "Size in Pixels",
    copyPixels: "Copy pixels",
    formulaTitle: "The formula",
    formula: "Pixels = Inches × DPI/PPI",
    reverse: "Reverse: Inches = Pixels ÷ DPI/PPI",
    copyCss: "Copy CSS",
  },
  visual: {
    eyebrow: "Real-Time View",
    title: "Live Inches to Pixels",
    highlight: "Preview",
    description:
      "Preview how your selected inch dimensions map to pixels at the chosen PPI. Change the resolution to compare the output.",
    modeAria: "Preview mode",
    modes: { canvas: "Drafting Canvas", loupe: "Pixel Loupe", gallery: "Gallery Salon" },
    zoomOut: "Zoom out",
    zoomIn: "Zoom in",
    resetZoom: "Reset zoom",
    summary: "{w} by {h} inches, {wpx} by {hpx} pixels at {dpi} DPI",
    loupeTitle: "One physical inch under the loupe",
    loupeDesc: "How grid density changes from screen (72 DPI) to CSS standard (96 DPI) to fine art print (300 DPI).",
    loupe72: "72 DPI · Legacy web",
    loupe72Note: "Coarse pixel edges visible to the eye.",
    loupe96: "96 DPI · W3C CSS",
    loupe96Note: "1 inch is exactly 96 CSS pixels.",
    loupe300: "300 DPI · Archival",
    loupe300Note: "Seamless continuous tone.",
    yourSetting: "Your setting:",
  },
  slides: {
    eyebrow: "Visual Masterclass & Slides Deck",
    title: "Inches to Pixels",
    highlight: "Visual Guide",
    description:
      "An interactive visual exploration of imperial-to-raster physics, W3C standards, subpixel Retina geometry, and luxury print scales.",
    carouselAria: "Inches to pixels slides",
    slide: "Slide",
    pauseAria: "Pause automatic slide show",
    playAria: "Start automatic slide show",
    pause: "Pause",
    play: "Play",
    prev: "Previous slide",
    next: "Next slide",
    slideOf: "{n} of {total}: {title}",
    axiom: "Mathematical Axiom:",
    calibrate: "CALIBRATE CONVERTER WITH THIS SPEC",
    chooseSlide: "Choose slide",
    slideLabel: "Slide {n}: {title}",
    specsTitle: "Slide Architectural Specifications:",
    items: [
      {
        badge: "FOUNDATIONAL ARCHITECTURE",
        title: "The Genesis of the Digital Inch",
        subtitle: "How Density Transforms Distance into Raster Reality",
        quote: "A single physical inch is constant in bronze; in the digital realm, its magnitude is dictated by density.",
        keyFormula: "Pixels = Inches × DPI (Dots Per Inch)",
        description:
          "Unlike a physical ruler made of brass or steel, a digital inch does not possess a fixed number of pixels. Its raster count expands directly with the DPI (Dots Per Inch) of the medium.",
        specs: [
          { label: "72 DPI (Web 1.0)", value: "72 Pixels" },
          { label: "96 DPI (CSS Standard)", value: "96 Pixels" },
          { label: "150 DPI (Editorial)", value: "150 Pixels" },
          { label: "300 DPI (Fine Art)", value: "300 Pixels" },
          { label: "600 DPI (Ultra Fine)", value: "600 Pixels" },
        ],
      },
      {
        badge: "THE W3C FORMAL CANON",
        title: "The 96 CSS Pixel Standard",
        subtitle: "The Mathematical Anchor of the Global Web",
        quote: "1in = 96px is not an approximation—it is an immutable constant codified in the W3C CSS specifications.",
        keyFormula: "1 inch ≡ 96 CSS px ≡ 2.54 cm ≡ 72 pt ≡ 6 pc",
        description:
          "In 1996, the World Wide Web Consortium anchored the reference pixel to a viewing distance of 28 inches at an angle of 0.0213 degrees. This established that 1 physical CSS inch corresponds mathematically to precisely 96 CSS pixels.",
        specs: [
          { label: "Reference Distance", value: "28 Inches (71 cm)" },
          { label: "Subtended Angle", value: "0.0213 Degrees" },
          { label: "US Letter (8.5×11\")", value: "816 × 1,056 px" },
          { label: "Points (pt) per Inch", value: "72 pt" },
          { label: "Picas (pc) per Inch", value: "6 pc" },
        ],
      },
      {
        badge: "ARCHIVAL GICLÉE STANDARDS",
        title: "Museum Fine Art & 300 DPI",
        subtitle: "The Imperceptible Threshold of Human Vision",
        quote: "True luxury printmaking requires 300 DPI minimum: where individual ink droplets dissolve into seamless pigment tone.",
        keyFormula: "Required Pixels = Target Inches × 300 DPI",
        description:
          "When viewing gallery prints at a normal reading distance of 12-14 inches, the human retina can distinguish up to 300 individual dots per inch. Below 300 DPI, staircased pixelation compromises edge clarity.",
        specs: [
          { label: "Museum Standard", value: "300 DPI Giclée" },
          { label: "16×20\" Luxury Frame", value: "4,800 × 6,000 px" },
          { label: "Total Sensor Load", value: "28.8 Megapixels" },
          { label: "Ink Droplet Density", value: "1,200 - 2,400 droplets" },
          { label: "Archival Longevity", value: "100+ Years" },
        ],
      },
      {
        badge: "RETINA & HIGH-DPI DISPLAYS",
        title: "The Device Pixel Ratio (DPR)",
        subtitle: "Physical Hardware Pixels vs CSS Abstract Pixels",
        quote: "On a 3x Super Retina display, 1 CSS inch still represents 96 CSS units, but commands 288 physical hardware diodes.",
        keyFormula: "Physical Device Px = CSS Px × DPR (1x, 2x, 3x)",
        description:
          "Apple's Super Retina XDR and modern 4K/8K displays decouple physical hardware pixels from CSS logic pixels. A 96px CSS line on an iPhone 16 Pro renders across nearly 300 physical OLED micro-subpixels.",
        specs: [
          { label: "CSS 1 Inch", value: "96 CSS px" },
          { label: "Apple DPR Factor", value: "3.00x Super Retina" },
          { label: "Physical Hardware Px", value: "288 Hardware px" },
          { label: "Hardware PPI", value: "460 PPI" },
          { label: "Subpixel Arrangement", value: "Diamond PenTile OLED" },
        ],
      },
      {
        badge: "CURATED PROPORTIONS",
        title: "The Luxury Framing Matrix",
        subtitle: "Standard Architectural & Fine Art Sizes at 300 DPI",
        quote: "The golden proportions of classical art framing, translated into exact digital asset specifications.",
        keyFormula: "Archival Quality (300 DPI) = Flawless Gallery Exhibition",
        description:
          "From classical salon portraits to grand museum statement pieces, every imperial frame size corresponds to an exact digital pixel canvas needed for flaw-free reproduction.",
        specs: [
          { label: "8 × 10\" Gallery Portrait", value: "2,400 × 3,000 px" },
          { label: "11 × 14\" Salon Print", value: "3,300 × 4,200 px" },
          { label: "16 × 20\" Collector Frame", value: "4,800 × 6,000 px" },
          { label: "24 × 36\" Grand Statement", value: "7,200 × 10,800 px" },
          { label: "40 × 60\" Museum Mural", value: "12,000 × 18,000 px" },
        ],
      },
    ],
    spectrum: {
      title: "1 PHYSICAL INCH ACROSS DENSITY ENVIRONMENTS",
      bars: ["72 DPI (Legacy Screen)", "96 DPI (W3C CSS Default)", "150 DPI (Editorial Proof)", "300 DPI (Fine Art Giclée)"],
      note: "At 300 DPI, 1 inch contains over 4× more raster pixels than legacy web standards.",
    },
    w3c: {
      title: "W3C REFERENCE PIXEL & ANGLE",
      observer: "Observer",
      distance: "28\" Viewing Distance (0.0213°)",
      cssInch: "CSS Inch",
      centimeters: "Centimeters",
      typographyPt: "Typography Pt",
      picas: "Picas",
    },
    fineart: {
      title: "RASTER PIXELATION VS CONTINUOUS GICLÉE TONE",
      printed72: "72 DPI Printed",
      jagged: "Visible jagged edges (aliasing)",
      archival300: "300 DPI Archival",
      smooth: "Razor-sharp continuous curve",
      summary: "16 × 20 Inches @ 300 DPI = 4,800 × 6,000 Pixels (28.8 MP)",
    },
    retina: {
      title: "SUBPIXEL GEOMETRY & DEVICE PIXEL RATIO",
      rows: [
        { name: "1x DPR Display", device: "Standard Legacy Monitor", value: "1 CSS px = 1 Physical px" },
        { name: "2x DPR (Retina)", device: "MacBook Pro & iPad Pro", value: "1 CSS px = 4 Physical px (2×2)" },
        { name: "3x DPR (Super Retina XDR)", device: "iPhone Pro OLED", value: "1 CSS px = 9 Physical px (3×3)" },
      ],
      summary: "1 Inch on iPhone 16 Pro = 96 CSS px = ",
      summaryStrong: "288 Physical Pixels",
    },
    framing: {
      title: "GALLERY WALL PROPORTIONS AT 300 DPI",
      sensor: "Sensor: {mp}",
      note: "For grand statements (24×36\"+), high-resolution medium-format sensors or AI upscaling ensures zero grain.",
    },
  },
  presets: {
    eyebrow: "Curated Dimensions Index",
    title: "Popular Print & Screen",
    highlight: "Sizes",
    description:
      "A comprehensive compendium of gold-standard dimensions across museum art framing, editorial stationery, flagship displays, and digital assets.",
    filterAria: "Filter presets by category",
    categories: {
      all: "All Formats",
      art: "Fine Art & Framing",
      editorial: "Editorial & Books",
      device: "Device Displays",
      social: "Digital & Social",
    },
    showing: "Showing {shown} of {total} sizes",
    recommended: "{dpi} DPI recommended",
    physicalSize: "Physical size",
    web: "96 DPI (web)",
    print: "300 DPI (print)",
    use: "USE THIS SIZE",
    useAria: "Use {name} at {dpi} DPI in the converter",
    /** Same order as the presets in PresetDimensions.tsx. */
    items: [
      { name: "8 × 10\" Classic Gallery Portrait", description: "Iconic museum portrait & fine art framing standard." },
      { name: "11 × 14\" Salon Exhibition Print", description: "Standard archival print for luxury interior galleries." },
      { name: "16 × 20\" Collector's Wall Frame", description: "Preferred dimension for high-impact living spaces." },
      { name: "24 × 36\" Grand Statement Art", description: "Centerpiece masterwork print for luxury residences." },
      { name: "30 × 40\" Architectural Mural", description: "Museum-scale focal display with full tonal depth." },
      { name: "8.5 × 11\" US Letter Sheet", description: "Standard American legal and executive stationery." },
      { name: "8.27 × 11.69\" International A4", description: "Global standard paper (ISO 216) for international print." },
      { name: "3.5 × 2.0\" Executive Business Card", description: "Gold-foil stamped bespoke business card standard." },
      { name: "12 × 12\" Monograph Art Book", description: "Luxury square coffee table monograph spread." },
      { name: "iPhone 16 Pro Screen (Physical)", description: "Physical handheld dimension of flagship Super Retina display." },
      { name: "16.2\" MacBook Pro Display (Physical)", description: "Physical aluminum display dimension of Liquid Retina XDR." },
      { name: "55\" 4K Television Screen (Physical)", description: "Physical architectural dimensions of 3840×2160 UHD panel." },
      { name: "1080 × 1080 px Square Canvas", description: "Standard 1080px square asset translated into 96 DPI inches." },
      { name: "1080 × 1920 px Vertical Reel/Story", description: "Fullscreen mobile social canvas (9:16 aspect ratio)." },
    ],
  },
  hubCalc: {
    titleIn: "Inches to pixels calculator",
    titlePx: "Pixels to inches calculator",
    size: "Size",
    customSize: "Custom size",
    width: "Width",
    height: "Height",
    dpi: "DPI",
    custom: "Custom",
    dpiError: "Use a DPI from 1 to {max}.",
    result: "Result",
    resultSub: "{w} × {h} {unit} at {dpi} DPI",
    enterBoth: "Enter a width and height above 0.",
    needMore: "Need ratio lock, more units or a visual preview?",
    openFull: "Open the full converter",
  },
  sizeLabels,
};

const content = {
  meta: {
    siteTitle: "Inches to Pixels Converter (In to px) - Customizable DPI/PPI",
    siteDescription:
      "Free, instant inches to pixels converter and calculator at any DPI. Convert (in to px) at 72, 96, 150, 300, or custom DPI to get exact pixel sizes.",
  },
  page: {
    skipToConverter: "Skip to converter",
    skipToCalculator: "Skip to calculator",
    breadcrumb: "Breadcrumb",
    related: "Related pages",
    relatedHome: "Inches to pixels converter",
    hubFaqDescription: "Short answers to the questions people ask most on this topic.",
    lastUpdated: "Last updated: {date}",
  },
  footer: {
    blurb:
      "Free inches to pixels converter for screens, print and anything. Convert any size at any DPI & PPI, check sizes and look up common values in one place.",
    openConverter: "Open the converter",
    pages: "Pages",
    copyright: "©2026 InchestoPixel.com",
    /** Shown after the copyright; {heart} becomes a heart icon. */
    madeWith: "Made with {heart}",
    love: "love",
    backToTop: "BACK TO TOP",
  },
  // Content: Content/Home Page Content (1).docx
  home: {
    intro:
      "Convert inches to pixels by multiplying the measurement in inches by your chosen resolution. At 300 DPI/PPI, 1 inch equals 300 pixels; at 96 DPI/PPI, it equals 96 pixels. The correct result depends on the DPI/PPI value you use.",
    pixelsPerInch: {
      heading: "How many pixels are in an inch?",
      intro:
        "The number of pixels in an inch depends on the resolution, measured in pixels per inch (PPI). There is no single answer for every image or screen.",
      lead: "For a one-inch length:",
      items: [
        "At 72 PPI: 1 inch = 72 pixels.",
        "At 96 PPI: 1 inch = 96 pixels.",
        "At 150 PPI: 1 inch = 150 pixels.",
        "At 300 PPI: 1 inch = 300 pixels.",
      ],
      after:
        "If a print specification requests 300 DPI and uses that term to mean image resolution, a one-inch-wide image needs 300 pixels across. A 1 × 1-inch image at 300 PPI needs 300 × 300 pixels, or 90,000 pixels in total.",
    },
    howTo: {
      heading: "How to convert inches to pixels",
      steps: [
        "Enter the measurement in inches. For fractions, use the full decimal value: 2⅜ inches is 2.375 inches.",
        "Use the resolution required for your project. For print, check the requested image PPI.",
        "Calculate each dimension separately. For an image, convert both width and height using the same resolution.",
      ],
      note: "Keep the resolution with your result: “1,200 px at 300 PPI” provides more context than “1,200 px” alone.",
    },
    formula: {
      heading: "Conversion formula and examples",
      main: "Pixels = Inches × PPI",
      dpiLead: "In calculators that label image resolution as DPI, this is commonly written as:",
      dpiMain: "Pixels = Inches × DPI",
      explain: "Here, inches is the physical length, PPI is the number of image pixels per inch, and pixels (px) is the resulting count along that dimension.",
      note: "PPI and DPI have different technical meanings: PPI describes image pixels, while DPI describes printer dots. For image dimensions, use the required image PPI rather than the printer’s advertised hardware DPI.",
      whLead: "For width and height:",
      wh: ["Width in px = Width in inches × PPI", "Height in px = Height in inches × PPI"],
      examples: [
        {
          heading: "Example 1: A 2-inch CSS length",
          lead: "CSS defines 1 in = 96 px, so:",
          math: ["2 × 96 = 192 CSS px"],
          after: [
            "This is a CSS unit relationship. It does not guarantee that the element measures two physical inches on every screen.",
          ],
        },
        {
          heading: "Example 2: An 8.5 × 11-inch page at 300 PPI",
          lead: "Convert the dimensions separately:",
          math: ["Width: 8.5 × 300 = 2,550 px", "Height: 11 × 300 = 3,300 px"],
          after: [
            "The result is 2,550 × 3,300 px, expressed as width × height. This example assumes the entire image occupies that page size, without additional bleed.",
          ],
        },
        {
          heading: "Example 3: A fractional measurement at 150 PPI",
          lead: "For a length of 2⅜ inches:",
          math: ["2.375 × 150 = 356.25 px"],
          after: [
            "The mathematical result is exactly 356.25 px. If you need a whole-pixel image dimension, rounding to the nearest pixel gives 356 px. If a specification requires at least the calculated count, round up to 357 px instead.",
          ],
        },
      ],
      closing: "Keep full precision during the calculation and round only the final result.",
    },
    reference: {
      heading: "Inches-to-pixels reference table",
      intro:
        "Find your measurement in the left column, then read across to the required resolution. All conversion values are in pixels (px) and are exact.",
      dpiNote:
        "Here, the DPI headings refer to [image resolution in PPI](print), rather than printer hardware resolution. For more lengths, see the [inches to pixels conversion chart](chart).",
      table: homeTable("en", { corner: "Size (inches)", col: "{ppi} DPI" }),
      caption: "Inches to pixels at 72, 96, 150 and 300 DPI",
      after:
        "For example, a 4-inch-wide × 6-inch-high image at 300 PPI needs 1,200 × 1,800 px. Look up width and height separately.",
    },
    guide: { eyebrow: "Resolution guide", title: "Choosing the right", highlight: "resolution" },
    choosing: {
      paragraphs: [
        "For printing, use the image resolution specified by your print provider. 300 PPI is a common target for detailed prints, but the appropriate value depends on the printing process, source image, and viewing distance. A higher number alone does not guarantee a better result.",
        "For CSS layout, use the fixed 96 px per CSS inch relationship. For a physical screen measurement, you need the display’s actual pixel density and must account for scaling; 96 is not a universal monitor PPI.",
      ],
      cardsLead: "Keep these practical limits in mind:",
      cards: [
        {
          heading: "Preserve the aspect ratio",
          text:
            "Using the same PPI for width and height preserves their ratio before whole-pixel rounding. A differently proportioned source image may require cropping or borders to fit.",
        },
        {
          heading: "Check the intended image area",
          text:
            "Paper size, image size, and a print file with bleed may have different dimensions.",
        },
        {
          heading: "Separate calculation from image editing",
          text:
            "Calculating a larger pixel count does not add detail to an existing image. Changing its PPI without resampling changes its intended print size while leaving its pixel dimensions unchanged.",
        },
      ],
    },
    browse: "Browse by topic",
    faqDescription: "Answers to common questions about converting inches to pixels.",
    faqs: [
      {
        question: "Can I convert inches to pixels without knowing the DPI or PPI?",
        answer:
          "There is no single physical inches-to-pixels conversion without a resolution. Obtain the required PPI or state an explicit assumption. CSS lengths are a defined case: one CSS inch equals 96 CSS pixels.",
      },
      {
        question: "How do I convert pixels back to inches?",
        answer:
          "Use Inches = Pixels ÷ PPI, with a positive PPI value. For example, 1,800 px ÷ 300 PPI = 6 inches. Calculate width and height separately when finding an image’s print dimensions.",
      },
      {
        question: "Does doubling the resolution double the total pixel count?",
        answer:
          "It doubles each dimension for the same physical size, so the total pixel count becomes four times larger. A 4 × 6-inch image is 600 × 900 px at 150 PPI and 1,200 × 1,800 px at 300 PPI: 540,000 pixels versus 2,160,000 pixels.",
      },
    ],
  },
  sitemap: {
    label: "Sitemap",
    h1: "Sitemap",
    description: "A list of every page on Inches to Pixel: converters, guides, reference tables and website information.",
    intro: "Every page on Inches to Pixel in one place. Pick a page to open it, or switch to another language below.",
    tools: "Converters and guides",
    info: "About this website",
    languages: "Other languages",
  },
  info: {
    about: {
      h1: "About Us",
      description:
        "Inches to Pixel is a free tool for converting inches to pixels at any PPI, with calculators, reference tables and clear explanations for print and screen.",
      intro:
        "Inches to Pixel (InchestoPixel.com) is a free online tool for converting physical measurements into pixel dimensions. It helps designers, photographers, developers and anyone preparing images for print or screen work out exactly how many pixels they need.",
      sections: [
        {
          heading: "What we offer",
          blocks: [
            {
              type: "list",
              items: [
                "An inches to pixels converter for single lengths and full width × height sizes.",
                "Calculators for software, printing and photos, and common paper sizes.",
                "Reference tables and a full conversion chart from 1/8 inch to 96 inches.",
                "Clear explanations of PPI, DPI and CSS pixels, with worked examples.",
              ],
            },
          ],
        },
        {
          heading: "How we calculate",
          blocks: [
            {
              type: "p",
              text: "Every result uses one formula: pixels = inches × PPI. Our tables are calculated from that same formula, so the numbers on every page agree. Examples show exact results and say clearly when a value has been rounded.",
            },
          ],
        },
        {
          heading: "Our approach",
          blocks: [
            {
              type: "p",
              text: "Pixel dimensions depend on the resolution you choose, so we never present one value as universal. We explain the difference between image resolution (PPI) and printer resolution (DPI), and we encourage you to follow the exact requirements of your print provider or upload destination.",
            },
          ],
        },
        {
          heading: "Free and available in many languages",
          blocks: [
            {
              type: "p",
              text: "The website is free to use, needs no account and works on phones, tablets and computers. It is available in English, Spanish, Russian, French, German, Italian, Portuguese, Indonesian, Arabic and Swedish, with a light and a dark mode.",
            },
          ],
        },
        {
          heading: "Your privacy",
          blocks: [
            {
              type: "p",
              text: "The converter runs in your browser, and the values you enter are not sent to us or stored. Our Privacy Policy explains the details.",
            },
          ],
        },
      ],
    } as InfoText,
    contact: {
      h1: "Contact Us",
      description:
        "Contact Inches to Pixel with questions, corrections or ideas. Send a message with the form or email contact@inchestopixel.com.",
      intro:
        "Have a question about converting inches to pixels, spotted a mistake, or have an idea for the website? Send us a message using the form below and we will reply by email.",
      sections: [],
    } as InfoText,
    privacy: {
      h1: "Privacy Policy",
      description:
        "How Inches to Pixel handles information: the converter runs in your browser, there are no accounts, and the only personal information we receive is what you send through the contact form.",
      intro:
        "This Privacy Policy explains what information Inches to Pixel (InchestoPixel.com) handles when you use the website. In short: the converter runs in your browser, there are no accounts, and the only personal information we receive is what you choose to send us through the contact form.",
      sections: [
        {
          heading: "Information you enter",
          blocks: [
            {
              type: "p",
              text: "The values you type into the converters, such as inches, pixels and DPI, are calculated in your browser. They are not sent to us and are not stored on our servers.",
            },
          ],
        },
        {
          heading: "Messages you send us",
          blocks: [
            {
              type: "p",
              text: "If you use the contact form, we receive your name, your email address and your message. We use them only to read and reply to your message, and we keep them only as long as needed for that conversation.",
            },
            {
              type: "p",
              text: "Messages are delivered to our inbox by our email service provider, Resend, which processes them on our behalf only to deliver them. If you email us directly, your message is handled by our email provider in the same way.",
            },
          ],
        },
        {
          heading: "Information stored on your device",
          blocks: [
            {
              type: "p",
              text: "If you switch between light and dark mode, the website saves that choice in your browser’s local storage so the same theme is used on your next visit. This setting stays on your device, is not sent to us and is not used to identify you. You can remove it at any time by clearing your browser’s site data.",
            },
            { type: "p", text: "The website does not use cookies for advertising or tracking." },
          ],
        },
        {
          heading: "Information collected automatically",
          blocks: [
            {
              type: "p",
              text: "Like most websites, the servers that deliver our pages may record standard technical information in server logs, such as your IP address, browser type, the page requested and the time of the request. This information is used to deliver the website, keep it secure and fix problems. We do not use it to build profiles of visitors.",
            },
          ],
        },
        {
          heading: "Analytics, advertising and third parties",
          blocks: [
            {
              type: "p",
              text: "The website does not currently use analytics tools, advertising networks or social media tracking. Fonts are served from our own website, so loading a page does not send your information to a font provider. We do not sell or share personal information. If this changes, we will update this policy before the change takes effect.",
            },
          ],
        },
        {
          heading: "Children’s privacy",
          blocks: [
            {
              type: "p",
              text: "The website is a general-purpose tool. It does not knowingly collect personal information from children.",
            },
          ],
        },
        {
          heading: "Your choices",
          blocks: [
            {
              type: "p",
              text: "If you have contacted us and want us to delete your message, email contact@inchestopixel.com and we will remove it. Apart from contact messages, we do not collect personal information through the website, so there is normally nothing to access, correct or delete. You can clear the theme setting stored in your browser at any time.",
            },
          ],
        },
        {
          heading: "Changes to this policy",
          blocks: [
            {
              type: "p",
              text: "We may update this Privacy Policy when the website changes. The date at the top of this page shows when it was last updated.",
            },
          ],
        },
      ],
    } as InfoText,
    terms: {
      h1: "Terms of Use",
      description: "The terms for using Inches to Pixel: a free converter provided as is, how you may use the website and its results, and the limits of our responsibility.",
      intro: "These Terms of Use apply to your use of Inches to Pixel (InchestoPixel.com), including its converters, calculators, reference tables and guides. Please read them carefully. By using the website, you agree to these terms.",
      sections: [
        {
          heading: "Acceptance of these terms",
          blocks: [
            {
              type: "p",
              text: "By accessing or using the website, you confirm that you have read, understood and agree to these Terms of Use. If you do not agree, please do not use the website."
            }
          ]
        },
        {
          heading: "About the service",
          blocks: [
            {
              type: "p",
              text: "Inches to Pixel is a free online tool that converts physical measurements, such as inches, into pixel dimensions at a chosen DPI or PPI, and back again. The website also offers reference tables and explanations for print and screen work."
            },
            {
              type: "p",
              text: "The service is free. You do not need an account, and calculations run in your browser."
            }
          ]
        },
        {
          heading: "Using the website",
          blocks: [
            {
              type: "p",
              text: "You may use the website for personal, educational and commercial work, including client projects. When using it, you agree not to:"
            },
            {
              type: "list",
              items: [
                "Use the website in any way that breaks applicable laws or regulations.",
                "Try to gain unauthorized access to the website, its servers or related systems.",
                "Disrupt or overload the website, for example with automated requests, scraping or attacks.",
                "Copy, republish or sell the website or substantial parts of its content as your own.",
                "Send unlawful, abusive or misleading messages through the contact form."
              ]
            }
          ]
        },
        {
          heading: "Accuracy of results",
          blocks: [
            {
              type: "p",
              text: "Conversions use the standard formula: pixels = inches × DPI/PPI. We work to keep the calculators and tables correct, but results may be rounded to whole pixels, and the right resolution depends on your project."
            },
            {
              type: "p",
              text: "Always check important values, such as print sizes, bleed and resolution requirements, with your printer, publisher or the specification you are working to before final production. You are responsible for how you use the results."
            }
          ]
        },
        {
          heading: "No professional advice",
          blocks: [
            {
              type: "p",
              text: "Content on the website is general information to help you understand image sizes and resolution. It is not professional printing, design or technical advice for your specific situation."
            }
          ]
        },
        {
          heading: "Intellectual property",
          blocks: [
            {
              type: "p",
              text: "The website’s design, text, graphics, logo and code belong to Inches to Pixel and are protected by copyright and other laws. You may share links to any page. You may not copy or reuse substantial parts of the website without our written permission."
            },
            {
              type: "p",
              text: "The numbers you calculate are yours to use freely in your own work."
            }
          ]
        },
        {
          heading: "Links to other websites",
          blocks: [
            {
              type: "p",
              text: "Some pages link to other websites, such as software help pages. We provide these links for convenience. We do not control those websites and are not responsible for their content, availability or privacy practices."
            }
          ]
        },
        {
          heading: "Availability and changes to the website",
          blocks: [
            {
              type: "p",
              text: "We aim to keep the website available, but we do not guarantee that it will always be online, uninterrupted or free of errors. We may change, add or remove features, pages or content at any time without notice."
            }
          ]
        },
        {
          heading: "Disclaimer of warranties",
          blocks: [
            {
              type: "p",
              text: "The website and its content are provided “as is” and “as available”, without warranties of any kind, whether express or implied, including warranties of accuracy, fitness for a particular purpose and non-infringement."
            }
          ]
        },
        {
          heading: "Limitation of liability",
          blocks: [
            {
              type: "p",
              text: "To the fullest extent permitted by law, Inches to Pixel is not liable for any direct, indirect, incidental or consequential loss or damage arising from your use of, or inability to use, the website or its results. This includes costs of reprinting, lost work or lost profits."
            },
            {
              type: "p",
              text: "Nothing in these terms limits any rights you have that cannot be limited under the law that applies to you."
            }
          ]
        },
        {
          heading: "Privacy",
          blocks: [
            {
              type: "p",
              text: "Our [Privacy Policy](privacy) explains what information the website handles and how. By using the website, you also accept that policy."
            }
          ]
        },
        {
          heading: "Changes to these terms",
          blocks: [
            {
              type: "p",
              text: "We may update these Terms of Use from time to time. The date at the top of this page shows when they were last updated. If you keep using the website after a change, you accept the updated terms."
            }
          ]
        },
        {
          heading: "Contact us",
          blocks: [
            {
              type: "p",
              text: "If you have questions about these Terms of Use, please use our [contact form](contact) or email contact@inchestopixel.com."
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
      h1: "Inches to Pixels in Software",
      seoTitle: "Inches to Pixels in Software: Conversion & Size Guide",
      description: "Convert inches to pixels using your chosen DPI/PPI. Check the formula, worked examples, and sizing guidance for design apps, documents, slides, and spreadsheets.",
      answer: "Convert inches to pixels for your design, document, or presentation by multiplying the measurement by the required resolution: pixels = inches × PPI. For example, 1 inch equals 300 pixels at 300 PPI, or 96 pixels at 96 PPI. The right value depends on your intended output.",
      sections: [
        {
          heading: "How to convert inches to pixels in Software",
          blocks: [
            {
              type: "steps",
              items: [
                "Identify the measurement in inches. For a rectangular image, keep width and height separate.",
                "Choose the pixels per inch required for your output. Use your print provider’s specification or the relevant screen-design convention.",
                "Multiply each measurement by that resolution.",
                "Use the resulting pixel dimensions when preparing the image, then check the exported file’s dimensions."
              ]
            },
            {
              type: "note",
              text: "If your destination already specifies a size in pixels, use that size directly."
            }
          ]
        },
        {
          heading: "Formula and worked examples",
          blocks: [
            {
              type: "math",
              lines: [
                "Pixels = inches × PPI"
              ],
              large: true
            },
            {
              type: "list",
              items: [
                "Pixels: the number of image pixels along one dimension.",
                "Inches: the intended physical length of that dimension.",
                "PPI: pixels per inch."
              ]
            },
            {
              type: "p",
              text: "For the reverse conversion:"
            },
            {
              type: "math",
              lines: [
                "Inches = pixels ÷ PPI"
              ],
              large: true
            },
            {
              type: "note",
              text: "You may also see the formula written as pixels = inches × DPI. For image sizing, that assumes “DPI” is being used to mean image pixels per inch. A printer’s physical dots-per-inch specification is a different measurement."
            },
            {
              type: "sub",
              heading: "Example: A 4 × 6-inch image at 300 PPI",
              blocks: [
                {
                  type: "p",
                  text: "For an image 4 inches wide and 6 inches high:"
                },
                {
                  type: "math",
                  lines: [
                    "Width: 4 × 300 = 1,200 pixels",
                    "Height: 6 × 300 = 1,800 pixels"
                  ]
                },
                {
                  type: "p",
                  text: "The required image size is 1,200 × 1,800 pixels, expressed as width × height. Here, 300 PPI is an explicit project requirement, not a universal default."
                }
              ]
            },
            {
              type: "sub",
              heading: "Example: A 2-inch width in CSS",
              blocks: [
                {
                  type: "p",
                  text: "CSS defines 1 inch as 96 CSS pixels, so:"
                },
                {
                  type: "math",
                  lines: [
                    "2 × 96 = 192 CSS pixels"
                  ]
                },
                {
                  type: "p",
                  text: "This is an exact CSS unit relationship. It does not guarantee that the element will measure 2 physical inches on a screen, and CSS pixels do not necessarily match device pixels one for one."
                }
              ]
            },
            {
              type: "sub",
              heading: "Example: A fractional measurement",
              blocks: [
                {
                  type: "p",
                  text: "For a 2⅜-inch width at 150 PPI, preserve the full decimal value:"
                },
                {
                  type: "math",
                  lines: [
                    "2.375 × 150 = 356.25 pixels"
                  ]
                },
                {
                  type: "p",
                  text: "The mathematical result is exact, but a raster image needs a whole-number pixel width. Rounded to the nearest pixel, the width is 356 pixels. If the specification requires meeting or exceeding the calculated width, round up to 357 pixels instead."
                }
              ]
            },
            {
              type: "note",
              text: "Round only the final result."
            }
          ]
        },
        {
          heading: "Inches-to-pixels reference table",
          blocks: [
            {
              type: "p",
              text: "Each cell shows pixels for one dimension at the stated PPI. Apply the calculation separately to width and height. For lengths from 1/8 inch to 96 inches, see the [inches to pixels conversion chart](chart)."
            },
            {
              type: "table",
              caption: "Inches to pixels at 72, 96, 150, 300 and 600 PPI",
              table: softwareTable("en", { corner: "Inches", col: "{ppi} PPI" })
            },
            {
              type: "p",
              text: "These are exact arithmetic values, not recommended settings for every project. For CSS, the 96 column describes CSS pixels rather than necessarily describing an image’s pixel density."
            }
          ]
        },
        {
          heading: "Applying the result in your software",
          blocks: [
            {
              type: "sub",
              heading: "Photoshop: distinguish resizing from resampling",
              blocks: [
                {
                  type: "p",
                  text: "In Photoshop, physical size, resolution, and pixel dimensions are linked. Changing the resolution without resampling changes the intended print size while preserving the pixel count. Resampling changes the pixel count. Check which operation your project requires before applying a conversion. [Adobe’s explanation of image size and resampling](https://helpx.adobe.com/photoshop/desktop/crop-resize-transform/resize-adjust-resolution/image-size-resolution-and-resampling.html)."
                }
              ]
            },
            {
              type: "sub",
              heading: "Illustrator and InDesign: separate page size from image output",
              blocks: [
                {
                  type: "p",
                  text: "For Illustrator or Adobe InDesign work, first identify whether the requirement concerns a physical page or a raster image. Use the conversion to calculate the pixels needed for an image at its intended printed size. For photo and print sizes, see [inches to pixels for printing and photos](print)."
                },
                {
                  type: "p",
                  text: "When exporting Illustrator artwork, check the chosen format’s resolution options; an inch-based document size alone does not specify the final raster dimensions. [Adobe’s Illustrator export guidance](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/export-artwork-from-illustrator.html)."
                }
              ]
            },
            {
              type: "sub",
              heading: "Figma, Canva, and Paint: check the finished image",
              blocks: [
                {
                  type: "p",
                  text: "For an image prepared in Figma, Canva, or Microsoft Paint, treat the calculated dimensions as the target for the finished raster file. Confirm its width and height after saving or exporting."
                },
                {
                  type: "p",
                  text: "In Figma, inspect the export scale and dimensions as well as the design’s dimensions. These are part of the export workflow described in [Figma’s export documentation](https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma)."
                }
              ]
            },
            {
              type: "sub",
              heading: "PowerPoint, Word, and Google Slides: use the intended placement size",
              blocks: [
                {
                  type: "p",
                  text: "When preparing an image for PowerPoint, Word, or Google Slides, calculate from the size at which the image will appear. A picture intended to occupy 4 inches of a printed page needs 1,200 pixels across at a specified 300 PPI."
                },
                {
                  type: "p",
                  text: "Keep slide or page dimensions separate from image export requirements. Google Slides supports custom page sizes in inches, centimetres, points, or pixels, but that setting should not be treated as a universal export-resolution rule. [Google Slides page-size guidance](https://support.google.com/docs/answer/3447672?co=GENIE.Platform%3DDesktop&hl=en-uk)."
                }
              ]
            },
            {
              type: "sub",
              heading: "Excel and Google Sheets: calculate with a formula",
              blocks: [
                {
                  type: "p",
                  text: "If cell A2 contains inches and B2 contains PPI, use this formula in Excel or Google Sheets:"
                },
                {
                  type: "math",
                  lines: [
                    "=A2*B2"
                  ]
                },
                {
                  type: "p",
                  text: "To round the result to the nearest whole pixel:"
                },
                {
                  type: "math",
                  lines: [
                    "=ROUND(A2*B2,0)"
                  ]
                },
                {
                  type: "p",
                  text: "This calculates image dimensions; it does not set a cell’s physical size. For Excel layout work, check the measurement units and view separately. [Microsoft’s guidance on column widths and row heights](https://support.microsoft.com/en-gb/excel/change-the-column-width-and-row-height?appver=zxl900&helpid=20926&ns=excel&syslcid=2057&uilcid=2057&version=90)."
                }
              ]
            }
          ]
        }
      ],
      faq: [
        {
          question: "How do I change inches to pixels in Photoshop?",
          answer: "In Photoshop, open Image > Image Size and change the width and height units to Pixels. Photoshop calculates the pixel dimensions using the image’s size and resolution:\n\nPixels = inches × PPI\n\nFor example, an image 5 inches wide at 300 PPI is 1,500 pixels wide. Changing the measurement unit alone does not resize the image. The Resample setting determines whether resizing can add or remove pixels."
        },
        {
          question: "Why do my exported pixel dimensions differ from my Illustrator artboard size?",
          answer: "An artboard’s size in inches does not determine its exported pixel dimensions without an export resolution. For a raster export:\n\nExported pixels = artboard inches × export PPI\n\nFor example, a 4-inch-wide artboard exported at 300 PPI produces a width of 1,200 pixels, assuming the export uses the artboard bounds. Check the export resolution and exported area when the result differs from your calculation."
        },
        {
          question: "How do I convert inches to pixels for a Figma frame?",
          answer: "First, decide the required output resolution. Multiply the intended width and height in inches by that PPI to calculate the target raster image dimensions.\n\nFor example, an image intended to print 8.5 inches wide × 11 inches high at 300 PPI needs:\n\nWidth: 8.5 × 300 = 2,550 pixels\nHeight: 11 × 300 = 3,300 pixels\n\nCheck Figma’s export scale and output dimensions so the finished image matches that target. This calculation specifies raster-image requirements; it does not automatically establish a PDF’s physical page size."
        },
        {
          question: "What pixel size do I need for an 8.5 × 11-inch Canva design at 300 PPI?",
          answer: "You need 2,550 × 3,300 pixels, expressed as width × height:\n\n8.5 × 300 = 2,550 pixels wide\n11 × 300 = 3,300 pixels high\n\nThese dimensions cover the finished 8.5 × 11-inch area. If your printer requires bleed, account for that additional area separately and follow its specifications. Canva also advises checking your print provider’s bleed requirements."
        },
        {
          question: "What formula converts inches to pixels in Excel?",
          answer: "If A2 contains inches and B2 contains PPI, enter:\n\n=A2*B2\n\nFor example, 2.5 inches at 300 PPI equals 750 pixels. To round a fractional result to the nearest whole pixel, use:\n\n=ROUND(A2*B2,0)\n\nBoth formulas also work in Google Sheets. Use separate calculations for width and height, and round only the final result."
        }
      ]
    } as HubText,
    // Content: Content/Images Content.docx
    print: {
      nav: "Print & photo",
      h1: "Inches to Pixels for Printing and Photos",
      seoTitle: "Inches to Pixels for Printing and Photos Calculator",
      description: "Convert inches to pixels for photo prints and posters. Calculate image dimensions at your chosen PPI, with common print sizes, examples, and cropping tips.",
      answer: "Convert inches to pixels for printing and photos by multiplying each dimension by your chosen resolution in pixels per inch (PPI). A 4 × 6-inch photo at 300 PPI needs 1,200 × 1,800 pixels. Inches alone cannot determine pixel dimensions: the PPI matters.",
      sections: [
        {
          heading: "How to convert your print size",
          blocks: [
            {
              type: "steps",
              items: [
                "Identify your intended image width and height in inches.",
                "Choose a target PPI using your print provider’s requirements.",
                "Calculate each dimension using the same PPI.",
                "Compare the result with your image’s pixel dimensions after any cropping."
              ]
            },
            {
              type: "note",
              text: "Use the size of the printed image area. If your layout includes a border, that area may be smaller than the paper."
            }
          ]
        },
        {
          heading: "Inches-to-pixels formula",
          blocks: [
            {
              type: "math",
              lines: [
                "Pixel width = Width in inches × PPI",
                "Pixel height = Height in inches × PPI"
              ],
              large: true
            },
            {
              type: "p",
              text: "Width and height describe the physical print size. PPI means pixels per inch; the results are measured in pixels, abbreviated px. Calculate each side separately, rather than multiplying the width and height together. This relationship also lets you calculate print size by dividing pixels by PPI."
            },
            {
              type: "sub",
              heading: "Example: 4 × 6-inch photo at 300 PPI",
              blocks: [
                {
                  type: "math",
                  lines: [
                    "Width: 4 × 300 = 1,200 px",
                    "Height: 6 × 300 = 1,800 px"
                  ]
                },
                {
                  type: "p",
                  text: "The required dimensions are 1,200 × 1,800 px. For a landscape 6 × 4-inch print, reverse them."
                }
              ]
            },
            {
              type: "sub",
              heading: "Example: 8 × 10-inch photo at 240 PPI",
              blocks: [
                {
                  type: "p",
                  text: "If your print provider accepts 240 PPI:"
                },
                {
                  type: "math",
                  lines: [
                    "Width: 8 × 240 = 1,920 px",
                    "Height: 10 × 240 = 2,400 px"
                  ]
                },
                {
                  type: "p",
                  text: "The result is 1,920 × 2,400 px. At 300 PPI, the same print size requires 2,400 × 3,000 px."
                }
              ]
            },
            {
              type: "sub",
              heading: "Example: 24 × 36-inch poster at 150 PPI",
              blocks: [
                {
                  type: "p",
                  text: "If 150 PPI is appropriate for the printer and viewing distance:"
                },
                {
                  type: "math",
                  lines: [
                    "Width: 24 × 150 = 3,600 px",
                    "Height: 36 × 150 = 5,400 px"
                  ]
                },
                {
                  type: "p",
                  text: "The result is 3,600 × 5,400 px. Lower resolutions can work for large prints viewed from farther away, but the print provider’s specification should guide your choice."
                }
              ]
            },
            {
              type: "note",
              text: "Rounding: Keep the full inch measurements during calculation and round only the final pixel dimensions. For example, 2.333 inches × 300 PPI = 699.9 pixels, or approximately 700 px. If you must meet a minimum PPI, round fractional results upward. Whole-pixel rounding can slightly change the exact physical size or proportions."
            }
          ]
        },
        {
          heading: "Photo print sizes in pixels",
          blocks: [
            {
              type: "p",
              text: "These are exact calculations for the stated dimensions, excluding bleed and borders. The 150 PPI column is a comparison, not a recommendation for every print. For paper sizes such as US Letter and A4, see [common paper sizes in pixels](sizes)."
            },
            {
              type: "table",
              caption: "Photo print sizes in pixels at 150 and 300 PPI",
              table: printTable("en", { corner: "Print size (inches)", cols: ["At 150 PPI (px)", "At 300 PPI (px)"], row: "{w} × {h}" })
            }
          ]
        },
        {
          heading: "Choosing PPI for your print",
          blocks: [
            {
              type: "p",
              text: "300 PPI is a useful starting point for detailed photo prints viewed up close. Use a different value when your print provider requests it. A lower target, such as 240 PPI, may be suitable for a particular workflow; it is not a universal definition of “standard photo quality.”"
            },
            {
              type: "p",
              text: "Large posters and banners may tolerate lower PPI because viewers stand farther away. Size alone does not establish the right resolution: a poster with small text viewed nearby has different needs from a distant display."
            }
          ]
        },
        {
          heading: "Check these details before printing",
          blocks: [
            {
              type: "sub",
              heading: "PPI and DPI describe different things",
              blocks: [
                {
                  type: "p",
                  text: "PPI describes the density of image pixels at a given print size. DPI describes a printer’s output dots. A printer’s advertised DPI is not the value to automatically enter into an image-size calculation. Use the requested image PPI."
                }
              ]
            },
            {
              type: "sub",
              heading: "Match the photo’s proportions",
              blocks: [
                {
                  type: "p",
                  text: "A 4 × 6 print has a 2:3 aspect ratio; an 8 × 10 print has a 4:5 ratio. The same photo cannot fill both shapes unchanged."
                },
                {
                  type: "p",
                  text: "To preserve proportions, crop the image to fit or leave borders. Stretching it changes the shapes of people and objects. Check the remaining pixel dimensions after cropping."
                }
              ]
            },
            {
              type: "sub",
              heading: "Add bleed only when required",
              blocks: [
                {
                  type: "p",
                  text: "Bleed extends artwork beyond the finished trim edge so small cutting shifts do not leave white slivers. Follow your printer’s required amount."
                },
                {
                  type: "p",
                  text: "For example, if a printer requests 0.125 inches of bleed on every side of a 4 × 6-inch design:"
                },
                {
                  type: "math",
                  lines: [
                    "Full width: 4 + 0.125 + 0.125 = 4.25 inches",
                    "Full height: 6 + 0.125 + 0.125 = 6.25 inches",
                    "At 300 PPI: 1,275 × 1,875 px"
                  ]
                },
                {
                  type: "p",
                  text: "The finished trimmed size remains 4 × 6 inches."
                }
              ]
            },
            {
              type: "sub",
              heading: "Check the pixels you actually have",
              blocks: [
                {
                  type: "p",
                  text: "Increasing pixel dimensions through resampling does not automatically recover missing photographic detail. Changing only the PPI setting without resampling leaves the pixel count unchanged."
                },
                {
                  type: "p",
                  text: "Check effective resolution at the final printed size:"
                },
                {
                  type: "math",
                  lines: [
                    "Effective PPI = Pixel dimension ÷ Printed dimension in inches"
                  ]
                },
                {
                  type: "p",
                  text: "A 2,400 × 3,000 px image printed at 8 × 10 inches has 300 PPI on both sides. Check both dimensions after cropping and confirm that the print layout uses the intended size."
                }
              ]
            }
          ]
        }
      ],
      faq: [
        {
          question: "Can I print an image labeled 72 PPI?",
          answer: "Yes. The label alone does not establish whether the image has enough pixels. For example, a 1,200 × 1,800 px image provides 300 PPI when printed at 4 × 6 inches, regardless of an earlier 72 PPI setting. The actual pixel dimensions and final print size determine effective PPI."
        },
        {
          question: "Does meeting the pixel target guarantee a sharp photo?",
          answer: "No. The calculation establishes pixel density at the chosen size. A photo that is already blurred, heavily compressed, or poorly focused can still look poor even when its pixel dimensions meet the target. Inspect the source image as well as its dimensions."
        },
        {
          question: "Does changing the DPI change the number of pixels in an image?",
          answer: "No. DPI only sets how many pixels are printed per inch, so it changes the printed size. The pixel dimensions of the image stay the same unless you resample it."
        },
        {
          question: "Which DPI should I use for printing?",
          answer: "300 DPI is the standard for sharp, high-quality prints. 150 DPI is often enough for large posters and banners viewed from a distance."
        }
      ]
    } as HubText,
    // Content: Content/Size Page Content.docx
    sizes: {
      nav: "Sizes",
      crumb: "Common sizes",
      h1: "Common Sizes in Pixels",
      seoTitle: "Common Sizes in Pixels at 72, 96, 150 and 300 PPI",
      description:
        "Find A4, US Letter, Tabloid and Half Letter sizes in pixels at 72, 96, 150, and 300 PPI. Includes conversion formulas and print setup tips.",
      answer:
        "At 300 PPI, US Letter is 2550 x 3300 pixels, and A4 is 2480 x 3508 pixels. Use the chart below to find pixel dimensions for common paper sizes, or calculate a custom size from its width, height, and resolution.",
      sections: [
        {
          heading: "Common paper sizes in pixels",
          blocks: [
            {
              type: "p",
              text: "All dimensions are width x height in portrait orientation. PPI means pixels per inch; conversion tools often label this setting DPI.",
            },
            {
              type: "table",
              caption: "Common paper sizes in pixels at 72, 96, 150 and 300 PPI",
              table: paperTable("en", {
                corner: "Paper size",
                inches: "Inches",
                names: ["US Letter", "A4", "Tabloid", "Half Letter", "Custom"],
              }),
            },
            {
              type: "p",
              text: "*A4 is exactly 210 x 297 mm. Its inch measurements are approximate. Pixel values above use the millimeter dimensions and are rounded to the nearest whole pixel.",
            },
          ],
        },
        {
          heading: "How to convert inches to pixels",
          blocks: [
            { type: "p", text: "Multiply each dimension in inches by the required image resolution:" },
            {
              type: "math",
              lines: ["Width in pixels = width in inches x PPI", "Height in pixels = height in inches x PPI"],
            },
            {
              type: "p",
              text: "For an 8.5 x 11 inch page at 300 PPI: 8.5 x 300 = 2550 pixels wide, and 11 x 300 = 3300 pixels high. For measurements in millimeters, use pixels = millimeters ÷ 25.4 x PPI.",
            },
          ],
        },
        {
          heading: "Which resolution should you use?",
          blocks: [
            {
              type: "p",
              text: "For many high-quality prints, 300 PPI is a useful starting point. Follow your print provider’s specifications; larger prints viewed from a distance may need less resolution. For help choosing a resolution for prints, see [how to choose PPI for photo prints](print).",
            },
            {
              type: "p",
              text: "For websites and digital graphics, choose pixel dimensions that fit the intended display or platform. CSS defines 1 inch as 96 CSS pixels, but this does not mean every screen has 96 physical pixels per inch. Neither 72 nor 96 PPI is a universal requirement for web images. For images in design and office apps, see [inches to pixels in software](software).",
            },
          ],
        },
        {
          heading: "Choosing the right paper dimensions",
          blocks: [
            {
              type: "sub",
              heading: "US Letter and 8 x 11 inches",
              blocks: [
                {
                  type: "p",
                  text: "US Letter measures 8.5 x 11 inches. A true 8 x 11 inch page is narrower and requires 2400 x 3300 pixels at 300 PPI. Check the intended paper size before creating your file.",
                },
              ],
            },
            {
              type: "sub",
              heading: "A4 paper",
              blocks: [
                {
                  type: "p",
                  text: "A4 measures 210 x 297 mm and is narrower and taller than US Letter. Calculate from millimeters to avoid rounding errors: 210 ÷ 25.4 x 300 rounds to 2480 pixels. Multiplying the rounded width of 8.27 inches by 300 gives 2481 pixels instead.",
                },
              ],
            },
            {
              type: "sub",
              heading: "Tabloid and Half Letter",
              blocks: [
                {
                  type: "p",
                  text: "Tabloid measures 11 x 17 inches and has twice the area of US Letter. Half Letter measures 5.5 x 8.5 inches and has half its area. Use the chart to choose the resolution for your layout.",
                },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: "Are DPI and PPI the same?",
          answer:
            "No. PPI describes image pixels per inch, while DPI describes the dots a printer can produce per inch. For inch-to-pixel calculations, use the intended image PPI even when a tool labels the field DPI.",
        },
        {
          question: "How do I calculate landscape dimensions?",
          answer:
            "Swap the width and height. At 300 PPI, US Letter landscape is 3300 x 2550 pixels; Tabloid landscape is 5100 x 3300 pixels.",
        },
        {
          question: "Which DPI should I use for screens and the web?",
          answer:
            "Use 96 DPI for web and CSS work, since CSS defines 96 px per inch. Some design and older software tools use 72 DPI as their standard.",
        },
        {
          question: "What is the pixel size of a US Letter page at 300 PPI?",
          answer:
            "US Letter is 8.5 × 11 inches, which is 2,550 × 3,300 px at 300 PPI.",
        },
      ],
    } as HubText,
    // Content: Content/Chart Page Content.docx
    chart: chartHub("en", {
      nav: "Chart",
      crumb: "Conversion chart",
      h1: "Inches to Pixels Conversion Chart",
      seoTitle: "Inches to Pixels Conversion Chart (72, 96, 150, 300 DPI)",
      description:
        "Inches to pixels chart from 1/8 inch to 96 inches at 72, 96, 150 and 300 DPI, with common conversions and the formula Pixels = Inches × DPI.",
      answer: "Formula: Pixels = Inches × DPI",
      intro:
        "This chart converts lengths from 1/8 inch to 96 inches into pixels at 72, 96, 150 and 300 DPI. Here, DPI means the image resolution in pixels per inch (PPI). Find your length in the first column and read across to your resolution, or use the converter below for any other value. For full paper sizes such as US Letter and A4, see [common paper sizes in pixels](sizes).",
      chart: {
        heading: "Inches to pixels chart at 72, 96, 150 and 300 DPI",
        caption: "Inches to pixels conversion chart at 72, 96, 150 and 300 DPI",
        corner: "Inches",
        col: "{dpi} DPI (px)",
        eighth: "1/8 ({v})",
      },
      common: {
        heading: "Common Inches to Pixels Conversions",
        items: ["1/8 inch", "1 inch", "2 inches", "2.5 inches", "3 inches", "4 inches", "6 inches", "8.5 inches", "11 inches"],
        body: "{label} equals {px72} px at 72 DPI, {px96} px at 96 DPI, {px150} px at 150 DPI and {px300} px at 300 DPI.",
      },
      faq: [
        {
          question: "How many pixels are in an inch?",
          answer:
            "It depends on the DPI. One inch equals 72 px at 72 DPI, 96 px at 96 DPI, 150 px at 150 DPI and 300 px at 300 DPI.",
        },
        {
          question: "How do I convert inches to pixels?",
          answer:
            "Multiply the number of inches by the DPI. For example, {#8.5} inches at 300 DPI is {#8.5} × 300 = {#2550} px.",
        },
        {
          question: "How do I convert pixels to inches?",
          answer:
            "Divide the number of pixels by the DPI. For example, {#1200} px at 300 DPI is {#1200} ÷ 300 = 4 inches.",
        },
        {
          question: "Why do some results have decimals?",
          answer:
            "Some conversions do not come out as whole numbers, such as 1/8 inch at 150 DPI, which is {#18.75} px. Pixels are whole units, so the result is usually rounded to the nearest pixel (19 px).",
        },
      ],
    }),
  },
};

export const en = { ui, content };

export type Messages = typeof en;
export type UiMessages = Messages["ui"];
