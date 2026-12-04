import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount2 } from "../src/evenDigitCount2.mjs";

test("evenDigitCount2 counts the even decimal digits", () => {
  assert.equal(evenDigitCount2(0), 1);
  assert.equal(evenDigitCount2(7), 0);
  assert.equal(evenDigitCount2(2468), 4);
});

test("evenDigitCount2 ignores the sign", () => {
  assert.equal(evenDigitCount2(-305), 1);
});

test("evenDigitCount2 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount2(1.5), RangeError);
});
