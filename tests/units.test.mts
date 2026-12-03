import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MAX_DPI,
  aspectRatioLabel,
  clampDpi,
  dpiQuality,
  parsePositive,
  toPixels,
  trimNumber,
} from "../app/lib/units.ts";

test("toPixels multiplies inches by DPI and rounds to whole pixels", () => {
  assert.equal(toPixels(1, 96), 96);
  assert.equal(toPixels(8.5, 300), 2550);
  assert.equal(toPixels(11, 300), 3300);
  assert.equal(toPixels(0.125, 150), 19); // 18.75 px rounds up
  assert.equal(toPixels(4, 72), 288);
});

test("parsePositive accepts positive numbers only", () => {
  assert.equal(parsePositive("2.5"), 2.5);
  assert.equal(parsePositive(" 300 "), 300);
  assert.equal(parsePositive(""), null);
  assert.equal(parsePositive("   "), null);
  assert.equal(parsePositive("0"), null);
  assert.equal(parsePositive("-4"), null);
  assert.equal(parsePositive("abc"), null);
  assert.equal(parsePositive("Infinity"), null);
});

test("clampDpi keeps DPI between 1 and MAX_DPI as a whole number", () => {
  assert.equal(clampDpi(0), 1);
  assert.equal(clampDpi(299.6), 300);
  assert.equal(clampDpi(MAX_DPI + 100), MAX_DPI);
});

test("trimNumber drops trailing zeros", () => {
  assert.equal(trimNumber(2.5), "2.5");
  assert.equal(trimNumber(2), "2");
  assert.equal(trimNumber(1.23456), "1.235");
  assert.equal(trimNumber(Number.NaN), "0");
});

test("dpiQuality bands", () => {
  assert.equal(dpiQuality(300).key, "archival");
  assert.equal(dpiQuality(150).key, "proof");
  assert.equal(dpiQuality(96).key, "screen");
});

test("aspectRatioLabel finds simple ratios", () => {
  assert.equal(aspectRatioLabel(4, 6), "2:3");
  assert.equal(aspectRatioLabel(8.5, 11), "17:22");
  assert.equal(aspectRatioLabel(1920, 1080), "16:9");
  assert.equal(aspectRatioLabel(0, 5), "–");
});
