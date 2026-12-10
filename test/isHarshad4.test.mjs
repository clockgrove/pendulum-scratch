import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad4 } from "../src/isHarshad4.mjs";

test("isHarshad4 is true when n is divisible by its digit sum", () => {
  assert.equal(isHarshad4(18), true);
  assert.equal(isHarshad4(1), true);
  assert.equal(isHarshad4(1729), true);
});

test("isHarshad4 is false when n is not divisible by its digit sum", () => {
  assert.equal(isHarshad4(19), false);
});

test("isHarshad4 throws RangeError for a non-positive or non-integer n", () => {
  assert.throws(() => isHarshad4(0), RangeError);
  assert.throws(() => isHarshad4(-18), RangeError);
  assert.throws(() => isHarshad4(1.5), RangeError);
});
