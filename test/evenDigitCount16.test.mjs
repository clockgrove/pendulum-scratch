import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount16 } from "../src/evenDigitCount16.mjs";

test("evenDigitCount16 counts the even decimal digits", () => {
  assert.equal(evenDigitCount16(0), 1);
  assert.equal(evenDigitCount16(7), 0);
  assert.equal(evenDigitCount16(2468), 4);
});

test("evenDigitCount16 ignores the sign", () => {
  assert.equal(evenDigitCount16(-305), 1);
});

test("evenDigitCount16 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount16(1.5), RangeError);
});
