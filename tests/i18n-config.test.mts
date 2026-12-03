import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_LOCALE, LOCALES, LOCALE_INFO, isLocale, localePath, splitLocale } from "../app/i18n/config.ts";

test("English keeps plain URLs, other languages get a prefix", () => {
  assert.equal(localePath("en", "/"), "/");
  assert.equal(localePath("en", "/inches-to-pixels-chart/"), "/inches-to-pixels-chart/");
  assert.equal(localePath("es", "/"), "/es/");
  assert.equal(localePath("ar", "/sitemap/"), "/ar/sitemap/");
});

test("splitLocale reverses localePath", () => {
  for (const locale of LOCALES) {
    for (const path of ["/", "/inches-to-pixels-chart/", "/terms-of-use/"]) {
      assert.deepEqual(splitLocale(localePath(locale, path)), { locale, path });
    }
  }
});

test("every language has settings and only known codes are accepted", () => {
  assert.equal(DEFAULT_LOCALE, "en");
  for (const locale of LOCALES) assert.ok(LOCALE_INFO[locale].og.startsWith(`${locale}_`));
  assert.ok(isLocale("sv"));
  assert.ok(!isLocale("xx"));
  assert.equal(LOCALE_INFO.ar.dir, "rtl");
});
