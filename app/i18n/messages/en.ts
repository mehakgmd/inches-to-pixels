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
    info: { about: "About Us", contact: "Contact Us", privacy: "Privacy Policy" },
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
    invalidName: "Please enter your name.",
    invalidEmail: "Please enter a valid email address.",
    invalidMessage: "Please write a message of at least 10 characters.",
    privacyNote: "We use your name and email only to reply to you. See our",
  },
  faq: {
    eyebrow: "Frequently Asked Questions",
    title: "EXPERT",
    highlight: "GUIDANCE",
  },
  hero: {
    badge: "The Fine Art of Digital Scale",
    badgeRule: "1 IN = 96 PX",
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
    pixelsAt: "Pixels at {dpi} DPI",
    copyPixels: "Copy pixels",
    formulaTitle: "The formula",
    formula: "Pixels = Inches × DPI",
    reverse: "Reverse: Inches = Pixels ÷ DPI",
    copyCss: "Copy CSS",
  },
  visual: {
    eyebrow: "Real-Time View",
    title: "THE ARCHITECTURAL",
    highlight: "VIEWPORT",
    description:
      "Witness physical imperial scale translated into live digital raster structures. Switch between precision drafting, jeweler's pixel loupe, and luxury gallery exhibition.",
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
    title: "INCHES TO PIXELS",
    highlight: "VISUALS & SLIDES",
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
    title: "THE LUXURY DIMENSION",
    highlight: "MATRIX",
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
    siteTitle: "Inches to Pixels Converter | Convert Size With PPI",
    siteDescription:
      "Convert inches to pixels using your chosen PPI. Learn the formula, calculate width and height, and check example dimensions for print and CSS sizing.",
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
      "Free inches to pixels converter for screens and print. Convert any size at any DPI, check print sizes and look up common values in one place.",
    openConverter: "Open the converter",
    pages: "Pages",
    copyright: "©2026 InchestoPixel.com",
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
        "Here, the DPI headings refer to [image resolution in PPI](print), rather than printer hardware resolution.",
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
  },
  hubs: {
    // Content: Content/Inches to Pixels in Software.docx
    software: {
      nav: "Software",
      h1: "Inches to Pixels in Software",
      seoTitle: "Inches to Pixels in Software: PPI Conversion Guide",
      description:
        "Convert inches to pixels using your project's PPI. See worked examples and learn how image dimensions, resampling, and export settings affect your results.",
      answer:
        "Convert inches to pixels by multiplying the measurement in inches by the required pixels per inch (PPI). One inch equals 300 px at 300 PPI, or 96 px at 96 PPI. When converting inches to pixels in software, use the resolution required for your output—not an assumed universal default.",
      sections: [
        {
          heading: "How to convert your dimensions",
          blocks: [
            {
              type: "steps",
              items: [
                "Identify the width or height you need in inches.",
                "Choose the PPI required for that output. For print, check the printer’s image-resolution specification.",
                "Calculate the pixel count using the inch measurement and PPI.",
                "Repeat for the other dimension, using the same PPI.",
              ],
            },
            {
              type: "note",
              text: "For an existing image, preserve its proportions. If your required width and height have a different aspect ratio, crop the image or add space around it rather than stretching it.",
            },
          ],
        },
        {
          heading: "Formula and examples",
          blocks: [
            { type: "math", lines: ["Pixels = Inches × PPI"], large: true },
            {
              type: "list",
              items: [
                "Pixels (px): the number of image pixels along one dimension.",
                "Inches (in): the intended physical length of that dimension.",
                "PPI: the number of image pixels per inch at that size.",
              ],
            },
            { type: "p", text: "The calculation applies separately to width and height." },
            {
              type: "sub",
              heading: "A 4 × 6-inch image at 300 PPI",
              blocks: [
                { type: "math", lines: ["Width: 4 × 300 = 1,200 px", "Height: 6 × 300 = 1,800 px"] },
                {
                  type: "p",
                  text: "The target image dimensions are 1,200 × 1,800 px, assuming no additional bleed or border.",
                },
              ],
            },
            {
              type: "sub",
              heading: "An 8 × 10-inch image at 150 PPI",
              blocks: [
                { type: "math", lines: ["Width: 8 × 150 = 1,200 px", "Height: 10 × 150 = 1,500 px"] },
                {
                  type: "p",
                  text: "The result is 1,200 × 1,500 px. This example uses 150 PPI as a specified requirement, not as a recommendation for every print job.",
                },
              ],
            },
            {
              type: "sub",
              heading: "A fractional measurement",
              blocks: [
                { type: "p", text: "For a width of 2.125 inches at 300 PPI:" },
                { type: "math", lines: ["2.125 × 300 = 637.5 px"] },
                {
                  type: "p",
                  text: "The mathematical result is exact, but a raster image needs a whole-number width. Rounded to the nearest pixel, use 638 px. At 300 PPI, that corresponds to approximately 2.127 inches.",
                },
              ],
            },
            {
              type: "note",
              text: "Round at the end of the calculation. If a production specification sets a minimum pixel count, round up when necessary to meet it.",
            },
          ],
        },
        {
          heading: "Quick conversion table",
          blocks: [
            {
              type: "p",
              text: "These values are exact for the stated PPI. The columns are calculation examples, not software defaults.",
            },
            {
              type: "table",
              caption: "Inches to pixels at 96, 150 and 300 PPI",
              table: softwareTable("en", {
                corner: "Length (inches)",
                cols: ["At 96 PPI (px)", "At 150 PPI (px)", "At 300 PPI (px)"],
              }),
            },
          ],
        },
        {
          heading: "Apply the result in your software",
          blocks: [
            {
              type: "sub",
              heading: "Photoshop: distinguish resizing from resampling",
              blocks: [
                {
                  type: "p",
                  text: "Compare your target pixel dimensions with the existing image dimensions before making a change.",
                },
                {
                  type: "p",
                  text: "With resampling disabled, changing PPI keeps the pixel count unchanged and changes the intended print size. With resampling enabled, changing size or resolution can add or remove pixels. Keep width and height proportional when resizing. Adobe explains these relationships in its resizing and resampling guide.",
                },
                {
                  type: "p",
                  text: "Increasing PPI alone does not create additional image detail. Enlarging through resampling adds calculated pixels; it does not recover detail missing from the original.",
                },
              ],
            },
            {
              type: "sub",
              heading: "Illustrator: check the raster export resolution",
              blocks: [
                {
                  type: "p",
                  text: "Vector artwork does not have a single fixed image pixel count. When you export it to a raster format such as PNG or JPEG, the artwork’s physical size and export resolution determine the output dimensions.",
                },
                {
                  type: "p",
                  text: "For example, a 4-inch-wide export area at 300 PPI needs a width of 1,200 px. Check the exported file’s dimensions, especially if the export includes extra bounds or padding. Illustrator’s available settings depend on the export format.",
                },
              ],
            },
            {
              type: "sub",
              heading: "Figma: account for export scale",
              blocks: [
                {
                  type: "p",
                  text: "For a raster asset, calculate the required output pixels first, then account for the export scale. A 600-pixel-wide frame exported at 2× produces an image 1,200 pixels wide. Avoid applying a multiplier again if your frame already uses the target output dimensions. See Figma’s export formats and settings.",
                },
                {
                  type: "p",
                  text: "For a 4-inch-wide image intended for 300 PPI printing, the target is 1,200 px wide, regardless of the frame-and-scale combination used to produce it.",
                },
              ],
            },
          ],
        },
        {
          heading: "Avoid common conversion mistakes",
          blocks: [
            {
              type: "sub",
              heading: "PPI and DPI describe different things",
              blocks: [
                {
                  type: "p",
                  text: "PPI measures image pixels per inch; DPI generally measures printer dots per inch. If a print specification uses “DPI” for an image, confirm whether it means the required image PPI. Do not automatically use a printer’s hardware dot resolution as the converter input.",
                },
              ],
            },
            {
              type: "sub",
              heading: "CSS pixels are logical units",
              blocks: [
                {
                  type: "p",
                  text: "CSS defines 1 inch as 96 CSS pixels. That does not mean every image should use 96 PPI, or that an element measuring one CSS inch will measure one physical inch on every screen. High-density displays can use multiple device pixels for one CSS pixel. See the W3C explanation of CSS units.",
                },
              ],
            },
            {
              type: "sub",
              heading: "Check the final output, not just the document size",
              blocks: [
                {
                  type: "p",
                  text: "When preparing an image for Canva, Procreate, Paint, InDesign, Word, PowerPoint, or Google Slides, distinguish the image’s pixel dimensions from its placed size. Verify the final image dimensions and intended print size rather than assuming an application name determines the conversion.",
                },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: "Which PPI should I use?",
          answer:
            "Use the resolution required by your output workflow. For print, ask the print provider. For a screen asset specified in pixels, use those pixel dimensions directly; an inch conversion may be unnecessary.",
        },
        {
          question: "Why does the same image appear at different sizes in different apps?",
          answer:
            "An app may fit the image to a page, display it at a particular zoom level, or use resolution metadata to determine its placed size. Its apparent size alone does not tell you whether its pixel dimensions changed.",
        },
        {
          question: "Can I calculate inches to pixels in Excel or Google Sheets?",
          answer:
            "Yes. If cell A2 contains inches and B2 contains PPI, use:\n=A2*B2\nTo round a positive measurement to the nearest whole pixel, use:\n=ROUND(A2*B2,0)\nThis calculates a pixel dimension; it does not resize an image or set a spreadsheet column’s width.",
        },
      ],
    } as HubText,
    // Content: Content/Inches to Pixels for Images.docx
    print: {
      nav: "Print & photo",
      h1: "Inches to Pixels Converter for Printing and Photos",
      description:
        "Convert inches to pixels for prints and photos at your required PPI. See the formula, worked examples and 4×6, 5×7, 8×10 and 8.5×11 print sizes in pixels.",
      answer:
        "Convert inches to pixels for images and photos using your required resolution in pixels per inch (PPI). Pixels = inches × PPI, so 1 inch equals 300 pixels at 300 PPI or 150 pixels at 150 PPI. There is no fixed pixel value for an inch without a specified resolution.",
      sections: [
        {
          heading: "How to convert inches to pixels",
          blocks: [
            {
              type: "steps",
              items: [
                "Determine the intended print width and height in inches.",
                "Choose the image resolution required by your print provider or project.",
                "Calculate each dimension using the same PPI value.",
                "Use the resulting pixel width and height when preparing your image.",
              ],
            },
            {
              type: "note",
              text: "Keep width and height in the correct order: a landscape photo is wider than it is tall, while a portrait photo is taller than it is wide.",
            },
          ],
        },
        {
          heading: "Formula and worked examples",
          blocks: [
            { type: "math", lines: ["Pixels = inches × PPI"], large: true },
            { type: "p", text: "For a complete image:" },
            {
              type: "math",
              lines: ["Width in pixels = width in inches × PPI", "Height in pixels = height in inches × PPI"],
            },
            {
              type: "p",
              text: "“Inches” describes the intended physical measurement. “PPI” means pixels per inch. The result is a pixel count along each edge, assuming the same pixel density horizontally and vertically.",
            },
            {
              type: "sub",
              heading: "A 6 × 4-inch photo at 300 PPI",
              blocks: [
                { type: "math", lines: ["Width: 6 × 300 = 1,800 pixels", "Height: 4 × 300 = 1,200 pixels"] },
                { type: "p", text: "The required image dimensions are 1,800 × 1,200 pixels." },
              ],
            },
            {
              type: "sub",
              heading: "An 8 × 10-inch image at 150 PPI",
              blocks: [
                { type: "math", lines: ["Width: 8 × 150 = 1,200 pixels", "Height: 10 × 150 = 1,500 pixels"] },
                {
                  type: "p",
                  text: "The result is 1,200 × 1,500 pixels. At 300 PPI, the same print size requires 2,400 × 3,000 pixels—twice as many pixels along each edge.",
                },
              ],
            },
            {
              type: "sub",
              heading: "A fractional-inch measurement",
              blocks: [
                { type: "p", text: "For an edge measuring 2.125 inches at 300 PPI:" },
                { type: "math", lines: ["2.125 × 300 = 637.5 pixels"] },
                {
                  type: "p",
                  text: "An image must use whole pixels, so rounding to the nearest whole pixel gives 638 pixels. At 300 PPI, that represents approximately 2.1267 inches.",
                },
              ],
            },
            {
              type: "note",
              text: "Round only after multiplying. If a print specification defines a minimum pixel count, round upward when necessary to meet it. Follow any exact pixel dimensions supplied by your print provider.",
            },
          ],
        },
        {
          heading: "Common print sizes in pixels",
          blocks: [
            {
              type: "p",
              text: "All values below are exact for the stated dimensions and PPI. Measurements are width × height and exclude borders or bleed.",
            },
            {
              type: "table",
              caption: "Common print sizes in pixels at 150, 300 and 600 PPI",
              table: printTable("en", {
                corner: "Print size (inches)",
                cols: ["At 150 PPI (pixels)", "At 300 PPI (pixels)", "At 600 PPI (pixels)"],
                row: "{w} × {h}",
              }),
            },
            { type: "p", text: "For landscape orientation, swap the width and height." },
          ],
        },
        {
          heading: "Preparing images for printing",
          blocks: [
            {
              type: "sub",
              heading: "Use image PPI, not the printer’s DPI rating",
              blocks: [
                {
                  type: "p",
                  text: "PPI describes the number of image pixels assigned to each printed inch. DPI describes the printer’s output dots per inch. A printer may use multiple dots to reproduce one image pixel, so its hardware DPI rating is not the number to enter automatically when calculating image dimensions.",
                },
                {
                  type: "p",
                  text: "Use the image-resolution requirement supplied for your job. Values such as 72, 96, 150, 300, or 600 PPI produce different results; none is a universal conversion factor.",
                },
              ],
            },
            {
              type: "sub",
              heading: "Preserve the photo’s proportions",
              blocks: [
                {
                  type: "p",
                  text: "Keep the original width-to-height ratio when resizing a photo. Changing width and height independently can stretch faces and other subjects.",
                },
                {
                  type: "p",
                  text: "If the photo’s proportions differ from the print size, crop it to fit or retain the full photo with borders. A 6 × 4 photo, for example, has a 3:2 ratio; a 10 × 8 landscape print has a 5:4 ratio. Filling that print requires cropping if you want to preserve the image’s proportions.",
                },
              ],
            },
            {
              type: "sub",
              heading: "Check the original image before enlarging it",
              blocks: [
                {
                  type: "p",
                  text: "The calculated dimensions describe a target. They do not establish whether an existing photo contains enough detail.",
                },
                {
                  type: "p",
                  text: "Changing PPI metadata without resampling leaves the actual pixel dimensions unchanged. Resampling adds or removes pixels, but increasing the pixel count does not automatically recover missing detail.",
                },
                { type: "p", text: "Print sharpness also depends on focus, compression, and the quality of the source image." },
              ],
            },
          ],
        },
      ],
      faq: [
        {
          question: "How large can I print an existing photo?",
          answer:
            "Divide each pixel dimension by the intended PPI:\nPrint dimension in inches = pixels ÷ PPI\nA 3,000 × 2,400-pixel image corresponds to 10 × 8 inches at 300 PPI, or 20 × 16 inches at 150 PPI, before cropping or print scaling. The lower PPI spreads the same pixels over a larger area.",
        },
        {
          question: "Will my image print at the size it appears on screen?",
          answer:
            "Not necessarily. Screen size depends on the display and viewing scale. Print size depends on pixel dimensions, the chosen print resolution, and any scaling applied during printing. Check the intended physical dimensions in your print settings.",
        },
        {
          question: "Do pixel dimensions tell me the file size?",
          answer:
            "No. Pixel dimensions describe image width and height, while file size measures storage in bytes, KB, or MB. File size also depends on format, compression, image content, and bit depth.\nJPEG, PNG, TIFF, and WebP images all have pixel dimensions. Those dimensions alone do not specify a fixed physical print size.",
        },
      ],
    } as HubText,
    // Content: Content/Size Page Content.docx
    sizes: {
      nav: "Sizes",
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
              text: "For many high-quality prints, 300 PPI is a useful starting point. Follow your print provider’s specifications; larger prints viewed from a distance may need less resolution.",
            },
            {
              type: "p",
              text: "For websites and digital graphics, choose pixel dimensions that fit the intended display or platform. CSS defines 1 inch as 96 CSS pixels, but this does not mean every screen has 96 physical pixels per inch. Neither 72 nor 96 PPI is a universal requirement for web images.",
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
      ],
    } as HubText,
    // Content: Content/Chart Page Content.docx
    chart: chartHub("en", {
      nav: "Chart",
      h1: "Inches to Pixels Conversion Chart",
      seoTitle: "Inches to Pixels Conversion Chart (72, 96, 150, 300 DPI)",
      description:
        "Inches to pixels chart from 1/8 inch to 96 inches at 72, 96, 150 and 300 DPI, with common conversions and the formula Pixels = Inches × DPI.",
      answer: "Formula: Pixels = Inches × DPI",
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
          question: "Which DPI should I use for screens and the web?",
          answer:
            "Use 96 DPI for web and CSS work, since CSS defines 96 px per inch. Some design and older software tools use 72 DPI as their standard.",
        },
        {
          question: "Which DPI should I use for printing?",
          answer:
            "300 DPI is the standard for sharp, high-quality prints. 150 DPI is often enough for large posters and banners viewed from a distance.",
        },
        {
          question: "What is the pixel size of a US Letter page at 300 DPI?",
          answer:
            "US Letter is {#8.5} × 11 inches, which is {#2550} × {#3300} px at 300 DPI.",
        },
        {
          question: "Why do some results have decimals?",
          answer:
            "Some conversions do not come out as whole numbers, such as 1/8 inch at 150 DPI, which is {#18.75} px. Pixels are whole units, so the result is usually rounded to the nearest pixel (19 px).",
        },
        {
          question: "Does changing the DPI change the number of pixels in an image?",
          answer:
            "No. DPI only sets how many pixels are printed per inch, so it changes the printed size. The pixel dimensions of the image stay the same unless you resample it.",
        },
      ],
    }),
  },
};

export const en = { ui, content };

export type Messages = typeof en;
export type UiMessages = Messages["ui"];
