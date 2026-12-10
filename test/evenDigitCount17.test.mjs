import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount17 } from "../src/evenDigitCount17.mjs";

test("evenDigitCount17 counts the even decimal digits", () => {
  assert.equal(evenDigitCount17(0), 1);
  assert.equal(evenDigitCount17(7), 0);
  assert.equal(evenDigitCount17(2468), 4);
});

test("evenDigitCount17 ignores the sign", () => {
  assert.equal(evenDigitCount17(-305), 1);
});

test("evenDigitCount17 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount17(1.5), RangeError);
});
