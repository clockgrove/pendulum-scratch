import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount8 } from "../src/oddDigitCount8.mjs";

test("oddDigitCount8 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount8(0), 0);
  assert.equal(oddDigitCount8(7), 1);
  assert.equal(oddDigitCount8(13579), 5);
});

test("oddDigitCount8 ignores the sign", () => {
  assert.equal(oddDigitCount8(-2468), 0);
});

test("oddDigitCount8 counts the odd digits of a negative integer", () => {
  assert.equal(oddDigitCount8(-135), 3);
});

test("oddDigitCount8 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount8(1.5), RangeError);
});
