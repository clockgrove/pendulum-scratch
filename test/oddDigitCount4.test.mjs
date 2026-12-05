import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount4 } from "../src/oddDigitCount4.mjs";

test("oddDigitCount4 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount4(0), 0);
  assert.equal(oddDigitCount4(7), 1);
  assert.equal(oddDigitCount4(13579), 5);
});

test("oddDigitCount4 ignores the sign", () => {
  assert.equal(oddDigitCount4(-2468), 0);
});

test("oddDigitCount4 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount4(1.5), RangeError);
});
