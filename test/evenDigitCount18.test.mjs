import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount18 } from "../src/evenDigitCount18.mjs";

test("evenDigitCount18 counts the even decimal digits", () => {
  assert.equal(evenDigitCount18(0), 1);
  assert.equal(evenDigitCount18(7), 0);
  assert.equal(evenDigitCount18(2468), 4);
});

test("evenDigitCount18 ignores the sign", () => {
  assert.equal(evenDigitCount18(-305), 1);
});

test("evenDigitCount18 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount18(1.5), RangeError);
});
