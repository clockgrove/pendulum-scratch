import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount20 } from "../src/evenDigitCount20.mjs";

test("evenDigitCount20 counts the even decimal digits", () => {
  assert.equal(evenDigitCount20(0), 1);
  assert.equal(evenDigitCount20(7), 0);
  assert.equal(evenDigitCount20(2468), 4);
});

test("evenDigitCount20 ignores the sign", () => {
  assert.equal(evenDigitCount20(-305), 1);
});

test("evenDigitCount20 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount20(1.5), RangeError);
});
