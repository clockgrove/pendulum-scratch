import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount8 } from "../src/evenDigitCount8.mjs";

test("evenDigitCount8 counts 0 as one even digit", () => {
  assert.equal(evenDigitCount8(0), 1);
});

test("evenDigitCount8 counts the even digits", () => {
  assert.equal(evenDigitCount8(7), 0);
  assert.equal(evenDigitCount8(2468), 4);
});

test("evenDigitCount8 ignores the sign", () => {
  assert.equal(evenDigitCount8(-305), 1);
});

test("evenDigitCount8 throws a RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount8(1.5), RangeError);
});
