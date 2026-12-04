import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount2 } from "../src/oddDigitCount2.mjs";

test("oddDigitCount2 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount2(0), 0);
  assert.equal(oddDigitCount2(7), 1);
  assert.equal(oddDigitCount2(13579), 5);
});

test("oddDigitCount2 ignores the sign", () => {
  assert.equal(oddDigitCount2(-2468), 0);
});

test("oddDigitCount2 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount2(1.5), RangeError);
});
