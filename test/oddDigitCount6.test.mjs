import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount6 } from "../src/oddDigitCount6.mjs";

test("oddDigitCount6 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount6(0), 0);
  assert.equal(oddDigitCount6(7), 1);
  assert.equal(oddDigitCount6(13579), 5);
});

test("oddDigitCount6 ignores the sign", () => {
  assert.equal(oddDigitCount6(-2468), 0);
});

test("oddDigitCount6 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount6(1.5), RangeError);
});
