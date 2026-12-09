import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount12 } from "../src/evenDigitCount12.mjs";

test("evenDigitCount12 counts 0 as one even digit", () => {
  assert.equal(evenDigitCount12(0), 1);
});

test("evenDigitCount12 counts the even digits", () => {
  assert.equal(evenDigitCount12(7), 0);
  assert.equal(evenDigitCount12(2468), 4);
});

test("evenDigitCount12 ignores the sign", () => {
  assert.equal(evenDigitCount12(-305), 1);
});

test("evenDigitCount12 throws a RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount12(1.5), RangeError);
});
