"use client";

import Link from "next/link";
import { ArrowRight, Calculator, House, SearchX } from "lucide-react";
import Navbar from "../components/Navbar";
import { PAGE_ICONS } from "../components/hub/icons";
import { useI18n } from "../i18n/client";
import { PAGE_KEYS, PAGE_PATH } from "../lib/hubs";
import { SITE_NAME } from "../lib/site";

/**
 * 404 page in the visitor's language. Shown for any address that does not exist (see [...missing]/page.tsx).
 * Next.js adds <meta name="robots" content="noindex"> to it automatically.
 */
export default function NotFound() {
  const { t, href } = useI18n();
  const nf = t.notFound;

  return (
    <>
      <title>{`${nf.title} | ${SITE_NAME}`}</title>
      <Navbar />
      <main className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-radial-aurora opacity-70" />
        <section
          aria-labelledby="not-found-title"
          className="relative mx-auto max-w-3xl px-4 pt-14 pb-10 text-center sm:px-6 sm:pt-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-surface-sunken px-3.5 py-1 text-[11px] font-semibold tracking-widest text-brand-700 uppercase">
            <SearchX className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
            {nf.eyebrow}
          </div>
          <p
            aria-hidden="true"
            className="mt-4 font-display text-8xl leading-none font-extrabold tracking-tight sm:text-9xl"
          >
            <span className="brand-text-gradient">404</span>
          </p>
          <h1
            id="not-found-title"
            className="mt-5 font-display text-2xl font-bold tracking-tight text-balance text-ink sm:text-4xl"
          >
            {nf.heading}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-pretty text-ink-soft sm:text-base">
            {nf.body}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={href("/")}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-violet-500 px-5 py-3 text-sm font-bold text-on-brand shadow-lg transition-opacity hover:opacity-90"
            >
              <House className="h-4 w-4" aria-hidden="true" />
              {nf.home}
            </Link>
            <Link
              href={`${href("/")}#converter`}
              className="inline-flex items-center gap-2 rounded-xl border border-brand-400/40 bg-white/80 px-5 py-3 text-sm font-bold text-brand-700 transition-colors hover:border-brand-500"
            >
              <Calculator className="h-4 w-4" aria-hidden="true" />
              {nf.converter}
            </Link>
          </div>
        </section>

        <section aria-labelledby="popular-pages" className="relative mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="luxury-card rounded-3xl p-5 sm:p-7">
            <h2 id="popular-pages" className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
              {nf.popular}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {PAGE_KEYS.map((key) => {
                const Icon = PAGE_ICONS[key];
                return (
                  <li key={key}>
                    <Link
                      href={href(PAGE_PATH[key])}
                      className="group flex items-center gap-3 rounded-2xl border border-line bg-white/80 p-4 transition-colors hover:border-brand-400"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-400/30 bg-brand-50 text-brand-700">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="flex-1 text-sm font-semibold text-ink">{t.common.pageNames[key]}</span>
                      <ArrowRight
                        className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
