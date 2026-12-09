import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount13 } from "../src/evenDigitCount13.mjs";

test("evenDigitCount13 counts the even decimal digits", () => {
  assert.equal(evenDigitCount13(0), 1);
  assert.equal(evenDigitCount13(7), 0);
  assert.equal(evenDigitCount13(2468), 4);
});

test("evenDigitCount13 ignores the sign", () => {
  assert.equal(evenDigitCount13(-305), 1);
});

test("evenDigitCount13 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount13(1.5), RangeError);
});
