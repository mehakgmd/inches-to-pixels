import type { Metadata } from "next";
import { LOCALES, LOCALE_INFO, localePath, type Locale } from "../i18n/config";
import type { Hub } from "./hubs";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "./site";

/**
 * Canonical URL plus one hreflang link per language (and x-default → English), so search engines
 * show each visitor the right language. Built from the live domain in SITE_URL.
 */
export function alternates(locale: Locale, path: string): Metadata["alternates"] | undefined {
  if (!SITE_URL) return undefined;
  const languages: Record<string, string> = Object.fromEntries(LOCALES.map((l) => [l, localePath(l, path)]));
  languages["x-default"] = path;
  return { canonical: localePath(locale, path), languages };
}

/**
 * Share image for every page (public/og-image.png, 1200 × 630). Its text is English, so the alt text is too.
 */
export const SHARE_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Inches to Pixels Converter: Pixels = Inches × DPI/PPI, at 72, 96, 150 or 300 DPI",
};

/**
 * Title, description, canonical/hreflang, Open Graph and Twitter tags for one page in one language.
 * Next.js merges metadata shallowly, so every page sends the full openGraph and twitter objects (type,
 * site name and share image included); otherwise the layout's values would be lost.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  { title, description, absolute = false }: { title: string; description: string; absolute?: boolean },
): Metadata {
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: alternates(locale, path),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      locale: LOCALE_INFO[locale].og,
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_INFO[l].og),
      ...(SITE_URL ? { url: localePath(locale, path) } : {}),
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}

/** Metadata for a topic page in a language. */
export function hubMetadata(locale: Locale, hub: Hub): Metadata {
  // A full SEO title from the content document is used as is; otherwise the site name is appended.
  return pageMetadata(locale, hub.path, {
    title: hub.seoTitle ?? hub.title ?? hub.h1,
    description: hub.description,
    absolute: Boolean(hub.seoTitle),
  });
}

/** Absolute URL of a site path. */
const absolute = (path: string) => `${SITE_URL}${path}`;

const ORGANIZATION_ID = absolute("/#organization");
const WEBSITE_ID = absolute("/#website");

/**
 * Site-wide structured data, on every page: who runs the site (Organization, with logo and contact)
 * and the site itself (WebSite). Pages point to these by @id.
 */
export function siteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        url: absolute("/"),
        logo: { "@type": "ImageObject", url: absolute("/apple-icon.png"), width: 180, height: 180 },
        email: CONTACT_EMAIL,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: CONTACT_EMAIL,
          url: absolute(localePath(locale, "/contact-us/")),
          availableLanguage: LOCALES.map((l) => LOCALE_INFO[l].english),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        alternateName: "InchestoPixel.com",
        url: absolute("/"),
        inLanguage: [...LOCALES],
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

/**
 * Structured data for one page below the homepage: the page itself (WebPage, AboutPage, ContactPage or
 * CollectionPage) and its breadcrumb trail, Home → page, with names and URLs in the page's language.
 */
export function webPageJsonLd({
  locale,
  path,
  type = "WebPage",
  name,
  description,
  home,
  crumb,
  dateModified,
}: {
  locale: Locale;
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  /** "Home" in the page's language. */
  home: string;
  /** The page's short name, as shown in the visible breadcrumb. */
  crumb: string;
  /** YYYY-MM-DD */
  dateModified: string;
}) {
  const url = absolute(localePath(locale, path));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORGANIZATION_ID },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        dateModified,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: home, item: absolute(localePath(locale, "/")) },
          { "@type": "ListItem", position: 2, name: crumb, item: url },
        ],
      },
    ],
  };
}

/** schema.org FAQPage data for a list of questions. */
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  };
}

/** Serialize JSON-LD safely for a script tag: "<" is escaped so the data cannot close the tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
