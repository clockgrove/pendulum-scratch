import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount5 } from "../src/oddDigitCount5.mjs";

test("oddDigitCount5 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount5(0), 0);
  assert.equal(oddDigitCount5(7), 1);
  assert.equal(oddDigitCount5(13579), 5);
});

test("oddDigitCount5 ignores the sign", () => {
  assert.equal(oddDigitCount5(-2468), 0);
});

test("oddDigitCount5 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount5(1.5), RangeError);
});
