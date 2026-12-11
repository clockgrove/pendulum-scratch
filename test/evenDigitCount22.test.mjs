import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount22 } from "../src/evenDigitCount22.mjs";

test("evenDigitCount22 counts the even decimal digits", () => {
  assert.equal(evenDigitCount22(0), 1);
  assert.equal(evenDigitCount22(7), 0);
  assert.equal(evenDigitCount22(2468), 4);
});

test("evenDigitCount22 ignores the sign", () => {
  assert.equal(evenDigitCount22(-305), 1);
});

test("evenDigitCount22 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount22(1.5), RangeError);
});
