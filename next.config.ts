import type { NextConfig } from "next";
import { DEFAULT_LOCALE, LOCALES } from "./app/i18n/config";
import { ALLOW_INDEXING } from "./app/lib/site";

/** Prefixed languages for redirect patterns, e.g. "es|ru|fr|…", built from the language list. */
const PREFIXED = LOCALES.filter((l) => l !== DEFAULT_LOCALE).join("|");

/** Security headers sent with every response. */
const SECURITY_HEADERS = [
  // Browsers only use HTTPS for this site for two years.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  // Files are only used as the type the server says they are.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other sites see only the domain a visitor came from, never the full page address.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Pages cannot be shown inside another site's frame (clickjacking protection).
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
];

const nextConfig: NextConfig = {
  // Planned URLs end in a slash, e.g. /inches-to-pixels-chart/
  trailingSlash: true,
  cacheComponents: true,
  partialPrefetching: true,
  // No "X-Powered-By: Next.js" header.
  poweredByHeader: false,
  // Old URLs that moved when content documents set a new slug. Permanent, so links and bookmarks keep working.
  async redirects() {
    return [
      // The DPI page was removed: its old addresses open the converter on the homepage, in the same language.
      { source: "/inches-to-pixels-dpi-converter", destination: "/", permanent: true },
      { source: "/inches-to-pixels-dpi-converter/", destination: "/", permanent: true },
      { source: "/inches-to-pixels-dpi", destination: "/", permanent: true },
      { source: "/inches-to-pixels-dpi/", destination: "/", permanent: true },
      { source: "/en/inches-to-pixels-dpi-converter", destination: "/", permanent: true },
      { source: "/en/inches-to-pixels-dpi-converter/", destination: "/", permanent: true },
      { source: `/:lang(${PREFIXED})/inches-to-pixels-dpi-converter`, destination: "/:lang/", permanent: true },
      { source: `/:lang(${PREFIXED})/inches-to-pixels-dpi-converter/`, destination: "/:lang/", permanent: true },
      { source: "/inches-to-pixels-in-software", destination: "/inches-to-pixels-software/", permanent: true },
      { source: "/inches-to-pixels-in-software/", destination: "/inches-to-pixels-software/", permanent: true },
    ];
  },
  async headers() {
    const headers = [...SECURITY_HEADERS];
    // While indexing is off, tell search engines to skip every response, including images and files.
    if (!ALLOW_INDEXING) headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    return [{ source: "/:path*", headers }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
