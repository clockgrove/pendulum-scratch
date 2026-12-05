import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount5 } from "../src/evenDigitCount5.mjs";

test("evenDigitCount5 counts the even decimal digits", () => {
  assert.equal(evenDigitCount5(0), 1);
  assert.equal(evenDigitCount5(7), 0);
  assert.equal(evenDigitCount5(2468), 4);
});

test("evenDigitCount5 ignores the sign", () => {
  assert.equal(evenDigitCount5(-305), 1);
});

test("evenDigitCount5 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount5(1.5), RangeError);
});
