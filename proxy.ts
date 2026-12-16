import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALES } from "./app/i18n/config";

/**
 * Language routing. English pages keep their plain URLs (/, /inches-to-pixels-chart/) and are served from
 * the /en/ route behind the scenes. Other languages use their prefix (/es/…). Typing /en/… redirects to the
 * plain URL so English has one address, and URLs with capital letters redirect to their lowercase form.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // One address per page: /About-Us/ and /EN/… redirect (in a single hop) to the lowercase, unprefixed URL.
  // Percent-escapes such as %C3 are left alone; only the letters of the path are lowercased.
  let canonical = pathname.replace(/%[0-9A-Fa-f]{2}|[A-Z]+/g, (m) => (m[0] === "%" ? m : m.toLowerCase()));
  const first = canonical.split("/")[1] ?? "";
  if (first === DEFAULT_LOCALE) canonical = canonical.slice(DEFAULT_LOCALE.length + 1) || "/";

  if (canonical !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = canonical;
    return NextResponse.redirect(url, 308);
  }

  if ((LOCALES as readonly string[]).includes(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: skip Next.js internals and any file with an extension (favicon.ico, images, …).
  matcher: ["/((?!_next/|api/|.*\\.[^/]+$).*)"],
};
