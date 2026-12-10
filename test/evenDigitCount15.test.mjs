import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount15 } from "../src/evenDigitCount15.mjs";

test("evenDigitCount15 counts the even decimal digits", () => {
  assert.equal(evenDigitCount15(0), 1);
  assert.equal(evenDigitCount15(7), 0);
  assert.equal(evenDigitCount15(2468), 4);
});

test("evenDigitCount15 ignores the sign", () => {
  assert.equal(evenDigitCount15(-305), 1);
});

test("evenDigitCount15 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount15(1.5), RangeError);
});
