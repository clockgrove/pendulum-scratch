import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount19 } from "../src/evenDigitCount19.mjs";

test("evenDigitCount19 counts the even decimal digits", () => {
  assert.equal(evenDigitCount19(0), 1);
  assert.equal(evenDigitCount19(7), 0);
  assert.equal(evenDigitCount19(2468), 4);
});

test("evenDigitCount19 ignores the sign", () => {
  assert.equal(evenDigitCount19(-305), 1);
});

test("evenDigitCount19 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount19(1.5), RangeError);
});
