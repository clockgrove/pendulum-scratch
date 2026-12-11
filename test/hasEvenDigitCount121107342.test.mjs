import { test } from "node:test";
import assert from "node:assert/strict";
import { hasEvenDigitCount121107342 } from "../src/hasEvenDigitCount121107342.mjs";

test("hasEvenDigitCount121107342 reports an even digit count", () => {
  assert.equal(hasEvenDigitCount121107342(0), false);
  assert.equal(hasEvenDigitCount121107342(7), false);
  assert.equal(hasEvenDigitCount121107342(12), true);
});

test("hasEvenDigitCount121107342 ignores the sign", () => {
  assert.equal(hasEvenDigitCount121107342(-3051), true);
});

test("hasEvenDigitCount121107342 throws a RangeError for a non-integer", () => {
  assert.throws(() => hasEvenDigitCount121107342(1.5), RangeError);
});
