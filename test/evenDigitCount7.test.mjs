import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount7 } from "../src/evenDigitCount7.mjs";

test("evenDigitCount7 counts 0 as one even digit", () => {
  assert.equal(evenDigitCount7(0), 1);
});

test("evenDigitCount7 counts the even digits", () => {
  assert.equal(evenDigitCount7(7), 0);
  assert.equal(evenDigitCount7(2468), 4);
});

test("evenDigitCount7 ignores the sign", () => {
  assert.equal(evenDigitCount7(-305), 1);
});

test("evenDigitCount7 throws a RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount7(1.5), RangeError);
});
