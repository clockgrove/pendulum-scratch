import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount10 } from "../src/oddDigitCount10.mjs";

test("oddDigitCount10 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount10(0), 0);
  assert.equal(oddDigitCount10(7), 1);
  assert.equal(oddDigitCount10(13579), 5);
});

test("oddDigitCount10 ignores the sign", () => {
  assert.equal(oddDigitCount10(-2468), 0);
});

test("oddDigitCount10 counts the odd digits of a negative integer", () => {
  assert.equal(oddDigitCount10(-135), 3);
});

test("oddDigitCount10 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount10(1.5), RangeError);
});
