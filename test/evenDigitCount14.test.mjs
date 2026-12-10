import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount14 } from "../src/evenDigitCount14.mjs";

test("evenDigitCount14 counts the even decimal digits", () => {
  assert.equal(evenDigitCount14(0), 1);
  assert.equal(evenDigitCount14(7), 0);
  assert.equal(evenDigitCount14(2468), 4);
});

test("evenDigitCount14 ignores the sign", () => {
  assert.equal(evenDigitCount14(-305), 1);
});

test("evenDigitCount14 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount14(1.5), RangeError);
});
