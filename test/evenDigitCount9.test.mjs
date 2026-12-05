import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount9 } from "../src/evenDigitCount9.mjs";

test("evenDigitCount9 counts 0 as one even digit", () => {
  assert.equal(evenDigitCount9(0), 1);
});

test("evenDigitCount9 counts the even digits", () => {
  assert.equal(evenDigitCount9(7), 0);
  assert.equal(evenDigitCount9(2468), 4);
});

test("evenDigitCount9 ignores the sign", () => {
  assert.equal(evenDigitCount9(-305), 1);
});

test("evenDigitCount9 throws a RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount9(1.5), RangeError);
});
