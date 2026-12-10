import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount21 } from "../src/evenDigitCount21.mjs";

test("evenDigitCount21 counts the even decimal digits", () => {
  assert.equal(evenDigitCount21(0), 1);
  assert.equal(evenDigitCount21(7), 0);
  assert.equal(evenDigitCount21(2468), 4);
});

test("evenDigitCount21 ignores the sign", () => {
  assert.equal(evenDigitCount21(-305), 1);
});

test("evenDigitCount21 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount21(1.5), RangeError);
});
