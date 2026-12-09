import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount9 } from "../src/oddDigitCount9.mjs";

test("oddDigitCount9 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount9(0), 0);
  assert.equal(oddDigitCount9(7), 1);
  assert.equal(oddDigitCount9(13579), 5);
});

test("oddDigitCount9 ignores the sign", () => {
  assert.equal(oddDigitCount9(-2468), 0);
});

test("oddDigitCount9 counts the odd digits of a negative integer", () => {
  assert.equal(oddDigitCount9(-135), 3);
});

test("oddDigitCount9 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount9(1.5), RangeError);
});
