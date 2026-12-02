import { Fragment } from "react";
import Link from "next/link";
import { localePath, type Locale } from "../../i18n/config";
import { INFO_PATH, PAGE_PATH, type InfoKey, type PageKey } from "../../lib/hubs";

const PATHS: Record<string, string> = { ...PAGE_PATH, ...INFO_PATH } satisfies Record<PageKey | InfoKey, string>;

const linkClass =
  "font-semibold text-brand-700 underline decoration-brand-400/50 underline-offset-2 transition-colors hover:decoration-brand-700";

/**
 * Text with links written as [words](target). A page key such as "print" or "sizes" opens that page in the
 * current language; an https:// address opens an outside source in a new tab. Unknown keys stay plain words.
 */
export default function LinkedText({ text, locale }: { text: string; locale: Locale }) {
  const parts = text.split(/(\[[^\]]+\]\((?:https:\/\/[^\s)]+|[a-z]+)\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\((https:\/\/[^\s)]+|[a-z]+)\)$/);
        if (!m) return <Fragment key={i}>{part}</Fragment>;
        const [, words, key] = m;
        if (key.startsWith("https://")) {
          return (
            <a key={i} href={key} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {words}
            </a>
          );
        }
        const path = PATHS[key];
        if (!path) return <Fragment key={i}>{words}</Fragment>;
        return (
          <Link
            key={i}
            href={localePath(locale, path)}
            className={linkClass}
          >
            {words}
          </Link>
        );
      })}
    </>
  );
}
