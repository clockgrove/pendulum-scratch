import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount4 } from "../src/evenDigitCount4.mjs";

test("evenDigitCount4 counts the even decimal digits", () => {
  assert.equal(evenDigitCount4(0), 1);
  assert.equal(evenDigitCount4(7), 0);
  assert.equal(evenDigitCount4(2468), 4);
});

test("evenDigitCount4 ignores the sign", () => {
  assert.equal(evenDigitCount4(-305), 1);
});

test("evenDigitCount4 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount4(1.5), RangeError);
});
