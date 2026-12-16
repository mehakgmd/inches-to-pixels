/**
 * Structure of the topic pages ("hubs"): URLs, calculator defaults, section ids and the numbers behind every table.
 * The words live in app/i18n/messages/<language>.ts; app/i18n/content.ts joins the two.
 */

export type HubKey = "software" | "print" | "sizes" | "chart";

export interface Table {
  corner: string;
  cols: string[];
  rows: { label: string; cells: string[] }[];
}

/** Rich content for sections written from the content documents. Rendered in order. */
export type ContentBlock =
  | { type: "p"; text: string }
  /** Numbered steps. */
  | { type: "steps"; items: string[] }
  /** Bulleted list. */
  | { type: "list"; items: string[] }
  /** Formula or calculation lines, shown in a highlighted box. */
  | { type: "math"; lines: string[]; large?: boolean }
  /** Side note in a soft box. */
  | { type: "note"; text: string }
  | { type: "table"; table: Table; caption: string }
  /** Sub-heading (H3) with its own blocks. */
  | { type: "sub"; heading: string; blocks: ContentBlock[] };

/** A section as written in a language file. Its id comes from SECTION_IDS so links work in every language. */
export interface HubSectionText {
  heading: string;
  body?: string;
  table?: Table;
  /** Spreadsheet formula or similar snippet shown in a code block. */
  formula?: string;
  /** Richer content; rendered after body/table/formula when present. */
  blocks?: ContentBlock[];
}

export interface HubSection extends HubSectionText {
  id: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface CalcConfig {
  /** "px" turns the calculator around: pixels in, inches out. */
  mode: "in" | "px";
  w: number;
  h: number;
  dpi: number;
  /** Show the common-size dropdown. */
  presets?: boolean;
  /** Label the resolution "PPI" instead of "DPI". */
  ppi?: boolean;
  /** Show the homepage's single-length converter instead of the compact calculator (`w` is the starting length). */
  single?: boolean;
}

/** Words of a topic page. */
export interface HubText {
  /** Short name in menus. */
  nav: string;
  /** Breadcrumb label when the menu name is too short to describe the page (defaults to `nav`). */
  crumb?: string;
  h1: string;
  /** Shorter title for search results when the H1 is too long (Google shows about 60 characters). */
  title?: string;
  /** Full search-result title used as is, without the site name appended. */
  seoTitle?: string;
  /** Meta description for search results. */
  description: string;
  answer: string;
  /** Extra intro paragraphs shown under the answer box. [words](pageKey) becomes a link. */
  introNotes?: string[];
  sections: HubSectionText[];
  faq: FaqEntry[];
}

export interface Hub extends Omit<HubText, "sections"> {
  key: HubKey;
  path: string;
  /** Set to false to hide the "Related pages" section at the bottom of the page. */
  showRelated?: boolean;
  calc: CalcConfig;
  sections: HubSection[];
}

/* ---------- numbers shared by every language ---------- */

export const CALC_DPIS = [72, 96, 150, 300, 350, 400, 600];

/** Sizes offered in the calculator dropdown and on the sizes page. Labels are in the language files (sizeLabels). */
export const COMMON_SIZES: { id: string; w: number; h: number }[] = [
  { id: "8-5-x-11-inches-letter", w: 8.5, h: 11 },
  // A4 is 210 × 297 mm. Four decimals keep pixel results exact (2480 × 3508 at 300 PPI); 8.27 × 11.69 would give 2481 × 3507.
  { id: "a4-size", w: 8.2677, h: 11.6929 },
  { id: "5-x-7-inches", w: 5, h: 7 },
  { id: "4-x-6-inches", w: 4, h: 6 },
  { id: "8-x-10-inches", w: 8, h: 10 },
  { id: "18-x-24-inches", w: 18, h: 24 },
  { id: "24-x-36-inches", w: 24, h: 36 },
  { id: "2-x-2-inches", w: 2, h: 2 },
  { id: "card-size-2-5-x-3-5", w: 2.5, h: 3.5 },
];

/** Rows of the chart page table, in inches (from the chart content document). */
export const CHART_VALUES = [
  0.125, 0.25, 0.5, 0.75, 1, 1.5, 2, 2.25, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5, 10, 11, 12, 13,
  16, 18, 20, 21, 22, 24, 28, 36, 40, 48, 50, 60, 72, 96,
];

/** Values listed under "Common Inches to Pixels Conversions" on the chart page, in the order of the item labels. */
export const CHART_HIGHLIGHTS = [0.125, 1, 2, 2.5, 3, 4, 6, 8.5, 11];

/**
 * Rows of the sizes page table, in order: US Letter, A4, Tabloid, Half Letter, 8 × 11 (custom).
 * A4 is computed from millimetres (210 × 297 mm), as the content document requires.
 */
export const PAPER_SIZES: { w: number; h: number; mm?: [number, number] }[] = [
  { w: 8.5, h: 11 },
  { w: 8.27, h: 11.69, mm: [210, 297] },
  { w: 11, h: 17 },
  { w: 5.5, h: 8.5 },
  { w: 8, h: 11 },
];

/** Print sizes on the print page table (Content/Images Content.docx), width × height in inches. */
export const PRINT_SIZES: [number, number][] = [
  [2, 2],
  [2, 3],
  [2.5, 3.5],
  [3, 4],
  [3, 5],
  [3.5, 2],
  [4, 5],
  [4, 6],
  [5, 7],
  [8, 10],
  [11, 14],
  [18, 24],
  [24, 36],
];

/* ---------- homepage converter defaults ---------- */

export const HOME = {
  /** Converter starts at 4 × 6 in, 300 PPI. */
  calc: { w: 4, h: 6, dpi: 300 },
};

/* ---------- the topic pages ---------- */

export const HUB_KEYS: HubKey[] = ["software", "print", "sizes", "chart"];

export const HUB_CONFIG: Record<HubKey, Pick<Hub, "path" | "calc" | "showRelated">> = {
  software: { path: "/inches-to-pixels-software/", calc: { mode: "in", w: 4, h: 6, dpi: 300, ppi: true } },
  print: { path: "/inches-to-pixels-for-print-and-photos/", calc: { mode: "in", w: 4, h: 6, dpi: 300, ppi: true } },
  sizes: { path: "/common-sizes-in-pixels/", calc: { mode: "in", w: 8.5, h: 11, dpi: 300, presets: true, ppi: true } },
  chart: { path: "/inches-to-pixels-chart/", calc: { mode: "in", w: 2, h: 2, dpi: 300, single: true } },
};

/** Section ids per page, in section order. Kept in English so links and anchors work in every language. */
export const SECTION_IDS: Record<HubKey, string[]> = {
  software: [
    "how-to-convert-inches-to-pixels-in-software",
    "formula-and-worked-examples",
    "inches-to-pixels-reference-table",
    "applying-the-result-in-your-software",
  ],
  print: [
    "how-to-convert-your-print-size",
    "inches-to-pixels-formula",
    "photo-print-sizes-in-pixels",
    "choosing-ppi-for-your-print",
    "check-these-details-before-printing",
  ],
  sizes: [
    "common-paper-sizes-in-pixels",
    "how-to-convert-inches-to-pixels",
    "which-resolution-should-you-use",
    "choosing-the-right-paper-dimensions",
  ],
  chart: ["inches-to-pixels-conversion-chart", "common-inches-to-pixels-conversions"],
};

export type PageKey = HubKey | "home";

/** Navigation order used by the navbar, footer and related-page links. */
export const PAGE_KEYS: PageKey[] = ["home", ...HUB_KEYS];

export const PAGE_PATH: Record<PageKey, string> = {
  home: "/",
  ...Object.fromEntries(HUB_KEYS.map((k) => [k, HUB_CONFIG[k].path])),
} as Record<PageKey, string>;

/**
 * Date each page's content last changed (YYYY-MM-DD), sent as <lastmod> in sitemap.xml and as dateModified
 * in the page's structured data. Change a date when that page's text or tool changes.
 */
export const PAGE_UPDATED: Record<PageKey, string> = {
  home: "2026-12-16",
  software: "2026-12-16",
  print: "2026-12-16",
  sizes: "2026-12-16",
  chart: "2026-12-16",
};

/* ---------- information pages (About Us, Privacy Policy) ---------- */

export type InfoKey = "about" | "contact" | "privacy" | "terms";

/** Human-readable sitemap page (linked from the footer only). */
export const SITEMAP_PATH = "/sitemap/";

/** Date the sitemap page last changed (a page was added or removed). */
export const SITEMAP_UPDATED = "2026-12-03";

/** Order in the "More" menu and the footer. */
export const INFO_KEYS: InfoKey[] = ["about", "contact", "privacy", "terms"];

export const INFO_PATH: Record<InfoKey, string> = {
  about: "/about-us/",
  contact: "/contact-us/",
  privacy: "/privacy-policy/",
  terms: "/terms-of-use/",
};

/** Date shown as "Last updated" on each information page (YYYY-MM-DD). Change it when the text changes. */
export const INFO_UPDATED: Record<InfoKey, string> = {
  about: "2026-12-16",
  contact: "2026-11-25",
  privacy: "2026-11-25",
  terms: "2026-12-03",
};

/** Words of an information page. */
export interface InfoText {
  h1: string;
  /** Meta description for search results. */
  description: string;
  intro: string;
  sections: HubSectionText[];
}

/** Section ids per information page, in section order. */
export const INFO_SECTION_IDS: Record<InfoKey, string[]> = {
  about: [
    "what-we-offer",
    "how-we-calculate",
    "sources-and-standards",
    "our-approach",
    "free-and-multilingual",
    "privacy",
  ],
  // The contact page shows the form instead of text sections.
  contact: [],
  privacy: [
    "information-you-enter",
    "messages-you-send-us",
    "information-stored-on-your-device",
    "information-collected-automatically",
    "analytics-advertising-and-third-parties",
    "childrens-privacy",
    "your-choices",
    "changes-to-this-policy",
  ],
  terms: [
    "acceptance-of-these-terms",
    "about-the-service",
    "using-the-website",
    "accuracy-of-results",
    "no-professional-advice",
    "intellectual-property",
    "links-to-other-websites",
    "availability-and-changes",
    "disclaimer-of-warranties",
    "limitation-of-liability",
    "privacy",
    "changes-to-these-terms",
    "contact-us",
  ],
};
