import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Studio from "../components/Studio";
import DpiGuideSection from "../components/DpiGuideSection";
import FaqSection from "../components/FaqSection";
import HomeTopics, { HomeBrowse } from "../components/hub/HomeTopics";
import { isLocale, localePath } from "../i18n/config";
import { getMessages } from "../i18n/messages";
import { SITE_NAME, SITE_URL } from "../lib/site";
import { PAGE_UPDATED } from "../lib/hubs";
import { faqJsonLd, pageMetadata } from "../lib/seo";
import JsonLd from "../components/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getMessages(lang).content;
  return pageMetadata(lang, "/", { title: meta.siteTitle, description: meta.siteDescription, absolute: true });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { content } = getMessages(lang);
  const home = content.home;

  // Structured data so search engines understand the page is a free web tool, in this language.
  const url = `${SITE_URL}${localePath(lang, "/")}`;
  const appJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: SITE_NAME,
    url,
    description: content.meta.siteDescription,
    inLanguage: lang,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    dateModified: PAGE_UPDATED.home,
  };

  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd(home.faqs)} />
      <a
        href="#converter"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:rounded-lg focus:bg-brand-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink"
      >
        {content.page.skipToConverter}
      </a>
      {/* Order follows Content/Home Page Content (1).docx: tool, pixels in an inch, how-to, formula, table, choosing a resolution, FAQ */}
      <Studio
        intro={home.intro}
        afterHero={
          <>
            <HomeTopics locale={lang} />
            <DpiGuideSection locale={lang} />
            <HomeBrowse locale={lang} />
          </>
        }
      >
        <FaqSection items={home.faqs} description={home.faqDescription} />
      </Studio>
    </>
  );
}
