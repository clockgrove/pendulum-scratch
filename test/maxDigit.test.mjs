import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDigit } from "../src/maxDigit.mjs";

test("maxDigit returns the digit itself for a single digit", () => {
  assert.equal(maxDigit(0), 0);
  assert.equal(maxDigit(7), 7);
});

test("maxDigit returns the largest digit", () => {
  assert.equal(maxDigit(1592), 9);
});

test("maxDigit ignores the sign", () => {
  assert.equal(maxDigit(-305), 5);
});

test("maxDigit throws a RangeError for a non-integer", () => {
  assert.throws(() => maxDigit(1.5), RangeError);
});
