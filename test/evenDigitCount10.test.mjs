import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount10 } from "../src/evenDigitCount10.mjs";

test("evenDigitCount10 counts 0 as one even digit", () => {
  assert.equal(evenDigitCount10(0), 1);
});

test("evenDigitCount10 counts the even digits", () => {
  assert.equal(evenDigitCount10(7), 0);
  assert.equal(evenDigitCount10(2468), 4);
});

test("evenDigitCount10 ignores the sign", () => {
  assert.equal(evenDigitCount10(-305), 1);
});

test("evenDigitCount10 throws a RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount10(1.5), RangeError);
});
