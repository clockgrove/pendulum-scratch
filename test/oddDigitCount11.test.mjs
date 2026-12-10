import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount11 } from "../src/oddDigitCount11.mjs";

test("oddDigitCount11 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount11(0), 0);
  assert.equal(oddDigitCount11(7), 1);
  assert.equal(oddDigitCount11(13579), 5);
});

test("oddDigitCount11 ignores the sign", () => {
  assert.equal(oddDigitCount11(-2468), 0);
});

test("oddDigitCount11 counts the odd digits of a negative integer", () => {
  assert.equal(oddDigitCount11(-135), 3);
});

test("oddDigitCount11 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount11(1.5), RangeError);
});
