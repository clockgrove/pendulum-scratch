import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad } from "../src/isHarshad.mjs";

test("isHarshad accepts numbers divisible by their digit sum", () => {
  assert.equal(isHarshad(18), true);
  assert.equal(isHarshad(1), true);
  assert.equal(isHarshad(1729), true);
});

test("isHarshad rejects numbers not divisible by their digit sum", () => {
  assert.equal(isHarshad(19), false);
});

test("isHarshad throws RangeError for non-positive or non-integer input", () => {
  assert.throws(() => isHarshad(0), RangeError);
  assert.throws(() => isHarshad(-18), RangeError);
  assert.throws(() => isHarshad(1.5), RangeError);
});
