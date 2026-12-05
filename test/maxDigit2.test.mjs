import { test } from "node:test";
import assert from "node:assert/strict";
import { maxDigit2 } from "../src/maxDigit2.mjs";

test("maxDigit2 returns a single digit itself", () => {
  assert.equal(maxDigit2(0), 0);
  assert.equal(maxDigit2(7), 7);
});

test("maxDigit2 returns the largest digit", () => {
  assert.equal(maxDigit2(1592), 9);
});

test("maxDigit2 ignores the sign", () => {
  assert.equal(maxDigit2(-305), 5);
});

test("maxDigit2 throws a RangeError for a non-integer", () => {
  assert.throws(() => maxDigit2(1.5), RangeError);
});
