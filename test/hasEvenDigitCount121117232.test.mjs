import { test } from "node:test";
import assert from "node:assert/strict";
import { hasEvenDigitCount121117232 } from "../src/hasEvenDigitCount121117232.mjs";

test("hasEvenDigitCount121117232 reports an even digit count", () => {
  assert.equal(hasEvenDigitCount121117232(0), false);
  assert.equal(hasEvenDigitCount121117232(7), false);
  assert.equal(hasEvenDigitCount121117232(12), true);
});

test("hasEvenDigitCount121117232 ignores the sign", () => {
  assert.equal(hasEvenDigitCount121117232(-3051), true);
});

test("hasEvenDigitCount121117232 throws a RangeError for a non-integer", () => {
  assert.throws(() => hasEvenDigitCount121117232(1.5), RangeError);
});
