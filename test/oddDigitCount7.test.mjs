import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount7 } from "../src/oddDigitCount7.mjs";

test("oddDigitCount7 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount7(0), 0);
  assert.equal(oddDigitCount7(7), 1);
  assert.equal(oddDigitCount7(13579), 5);
});

test("oddDigitCount7 ignores the sign", () => {
  assert.equal(oddDigitCount7(-2468), 0);
});

test("oddDigitCount7 counts the odd digits of a negative integer", () => {
  assert.equal(oddDigitCount7(-135), 3);
});

test("oddDigitCount7 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount7(1.5), RangeError);
});
