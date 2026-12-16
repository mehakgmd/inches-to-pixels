/**
 * Builds the number-heavy parts of pages (tables, per-size sections) from a language's words,
 * so every language shows the same values formatted its own way.
 */
import type { Locale } from "./config";
import { fill, numberFormat } from "./format";
import {
  CHART_HIGHLIGHTS,
  CHART_VALUES,
  PAPER_SIZES,
  PRINT_SIZES,
  type FaqEntry,
  type HubText,
  type Table,
} from "../lib/hubs";

/* ---------- tables used inside written content ---------- */

const HOME_TABLE_INCHES = [0.5, 1, 2, 3, 4, 5, 6, 7, 8, 8.5, 9, 10, 11, 12, 14, 16, 18, 20, 24];

/** Software page (Content/Software Page Content.docx): 1–11 inches at 72, 96, 150, 300 and 600 PPI. `col` uses {ppi}. */
export function softwareTable(locale: Locale, t: { corner: string; col: string }): Table {
  const f = numberFormat(locale);
  const ppis = [72, 96, 150, 300, 600];
  return {
    corner: t.corner,
    cols: ppis.map((p) => fill(t.col, { ppi: p })),
    rows: [1, 2, 4, 8.5, 11].map((i) => ({ label: f.dec(i), cells: ppis.map((p) => f.px(i, p)) })),
  };
}

/** Homepage reference table (Content/Home Page Content (1).docx): 0.5–24 inches at 72, 96, 150 and 300 DPI. `col` uses {ppi}. */
export function homeTable(locale: Locale, t: { corner: string; col: string }): Table {
  const f = numberFormat(locale);
  const ppis = [72, 96, 150, 300];
  return {
    corner: t.corner,
    cols: ppis.map((p) => fill(t.col, { ppi: p })),
    rows: HOME_TABLE_INCHES.map((i) => ({ label: f.dec(i), cells: ppis.map((p) => f.px(i, p)) })),
  };
}

/** Print page (Content/Images Content.docx): photo print sizes at 150 and 300 PPI. `row` uses {w} and {h}. */
export function printTable(locale: Locale, t: { corner: string; cols: [string, string]; row: string }): Table {
  const f = numberFormat(locale);
  return {
    corner: t.corner,
    cols: t.cols,
    rows: PRINT_SIZES.map(([w, h]) => ({
      label: fill(t.row, { w: f.dec(w), h: f.dec(h) }),
      cells: [150, 300].map((d) => `${f.px(w, d)} × ${f.px(h, d)}`),
    })),
  };
}

/**
 * Sizes page: paper sizes at 72, 96, 150 and 300 PPI, written "2550 x 3300" like the content document.
 * `names` has one label per PAPER_SIZES row; A4 is computed from millimetres and marked with *.
 */
export function paperTable(locale: Locale, t: { corner: string; inches: string; names: string[] }): Table {
  const f = numberFormat(locale);
  const ppis = [72, 96, 150, 300];
  return {
    corner: t.corner,
    cols: [t.inches, ...ppis.map((p) => `${p} PPI`)],
    rows: PAPER_SIZES.map((size, i) => {
      const [w, h] = size.mm ? [size.mm[0] / 25.4, size.mm[1] / 25.4] : [size.w, size.h];
      return {
        label: t.names[i],
        cells: [
          `${f.dec(size.w)} x ${f.dec(size.h)}${size.mm ? "*" : ""}`,
          ...ppis.map((p) => `${Math.round(w * p)} x ${Math.round(h * p)}`),
        ],
      };
    }),
  };
}

/* ---------- chart page ---------- */

export interface ChartText {
  nav: string;
  /** Breadcrumb label. */
  crumb: string;
  h1: string;
  seoTitle: string;
  description: string;
  answer: string;
  /** Paragraph under the formula: what the chart covers, that DPI here means image PPI, and how to read it. */
  intro: string;
  chart: {
    heading: string;
    caption: string;
    corner: string;
    /** Column header; {dpi} is the resolution. */
    col: string;
    /** Label of the first row; {v} is 0.125. */
    eighth: string;
  };
  common: {
    heading: string;
    /** One label per CHART_HIGHLIGHTS value, same order. */
    items: string[];
    /** {label} {px72} {px96} {px150} {px300}, rounded to whole pixels. */
    body: string;
  };
  /** {#1234.5} in a question or answer is written as a number in the page's language. */
  faq: FaqEntry[];
}

/** Chart page (content: Content/Chart Page Content.docx): full table with exact values, common values, FAQ. */
export function chartHub(locale: Locale, t: ChartText): HubText {
  const f = numberFormat(locale);
  const dpis = [72, 96, 150, 300];
  const nums = (text: string) => text.replace(/\{#([\d.]+)\}/g, (_, n: string) => f.dec(Number(n), 3));
  return {
    nav: t.nav,
    crumb: t.crumb,
    h1: t.h1,
    seoTitle: t.seoTitle,
    description: t.description,
    answer: t.answer,
    introNotes: [t.intro],
    sections: [
      {
        heading: t.chart.heading,
        blocks: [
          {
            type: "table",
            caption: t.chart.caption,
            table: {
              corner: t.chart.corner,
              cols: dpis.map((d) => fill(t.chart.col, { dpi: d })),
              rows: CHART_VALUES.map((v) => ({
                label: v === 0.125 ? fill(t.chart.eighth, { v: f.dec(v, 3) }) : f.dec(v),
                cells: dpis.map((d) => f.dec(v * d)),
              })),
            },
          },
        ],
      },
      {
        heading: t.common.heading,
        blocks: CHART_HIGHLIGHTS.map((v, i) => ({
          type: "sub" as const,
          heading: t.common.items[i],
          blocks: [
            {
              type: "p" as const,
              text: fill(t.common.body, {
                label: t.common.items[i],
                px72: f.px(v, 72),
                px96: f.px(v, 96),
                px150: f.px(v, 150),
                px300: f.px(v, 300),
              }),
            },
          ],
        })),
      },
    ],
    faq: t.faq.map((q) => ({ question: nums(q.question), answer: nums(q.answer) })),
  };
}
