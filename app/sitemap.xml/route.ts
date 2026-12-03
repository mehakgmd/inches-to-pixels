import { DEFAULT_LOCALE, LOCALES, localePath, type Locale } from "../i18n/config";
import {
  INFO_KEYS,
  INFO_PATH,
  INFO_UPDATED,
  PAGE_KEYS,
  PAGE_PATH,
  PAGE_UPDATED,
  SITEMAP_PATH,
  SITEMAP_UPDATED,
} from "../lib/hubs";
import { SITE_URL } from "../lib/site";

/** Every page, as its English path, with the date its content last changed (<lastmod>), in sitemap order. */
const LAST_MODIFIED = new Map<string, string>([
  ...PAGE_KEYS.map((k): [string, string] => [PAGE_PATH[k], PAGE_UPDATED[k]]),
  ...INFO_KEYS.map((k): [string, string] => [INFO_PATH[k], INFO_UPDATED[k]]),
  [SITEMAP_PATH, SITEMAP_UPDATED],
]);
const PATHS = [...LAST_MODIFIED.keys()];

/** English homepage 1.0, other homepages and English pages 0.8, pages inside the other languages 0.64. */
function priority(locale: Locale, path: string): string {
  if (path === "/") return locale === DEFAULT_LOCALE ? "1.0" : "0.8";
  return locale === DEFAULT_LOCALE ? "0.8" : "0.64";
}

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * One <url> block. Language versions (hreflang) are not repeated here: every page already lists them
 * in its <head>, and xhtml:link tags make Chrome show the sitemap as plain text instead of a tree.
 */
function urlBlock(locale: Locale, path: string): string {
  return [
    "  <url>",
    `    <loc>${escape(`${SITE_URL}${localePath(locale, path)}`)}</loc>`,
    `    <lastmod>${LAST_MODIFIED.get(path)}T00:00:00+00:00</lastmod>`,
    `    <priority>${priority(locale, path)}</priority>`,
    "  </url>",
  ].join("\n");
}

/**
 * /sitemap.xml for search engines. Order: English homepage, the other homepages, the English pages,
 * then each other language's pages. Written with clean indentation so it is easy to read in a browser.
 * Plain sitemap tags only, so browsers show it as a readable tree (Chrome and Edge no longer support XSL styling).
 */
export function GET() {
  const others = LOCALES.filter((l) => l !== DEFAULT_LOCALE);
  const subPages = PATHS.filter((p) => p !== "/");
  const blocks = [
    urlBlock(DEFAULT_LOCALE, "/"),
    ...others.map((l) => urlBlock(l, "/")),
    ...subPages.map((p) => urlBlock(DEFAULT_LOCALE, p)),
    ...others.flatMap((l) => subPages.map((p) => urlBlock(l, p))),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...blocks,
    "</urlset>",
    "",
  ].join("\n");

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
