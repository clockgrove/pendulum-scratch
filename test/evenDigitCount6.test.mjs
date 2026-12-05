import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount6 } from "../src/evenDigitCount6.mjs";

test("evenDigitCount6 counts 0 as one even digit", () => {
  assert.equal(evenDigitCount6(0), 1);
});

test("evenDigitCount6 counts the even digits", () => {
  assert.equal(evenDigitCount6(7), 0);
  assert.equal(evenDigitCount6(2468), 4);
});

test("evenDigitCount6 ignores the sign", () => {
  assert.equal(evenDigitCount6(-305), 1);
});

test("evenDigitCount6 throws a RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount6(1.5), RangeError);
});
