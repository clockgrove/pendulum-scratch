import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad2 } from "../src/isHarshad2.mjs";

test("isHarshad2 accepts numbers divisible by their digit sum", () => {
  assert.equal(isHarshad2(18), true);
  assert.equal(isHarshad2(1), true);
  assert.equal(isHarshad2(1729), true);
});

test("isHarshad2 rejects numbers not divisible by their digit sum", () => {
  assert.equal(isHarshad2(19), false);
});

test("isHarshad2 throws RangeError for non-positive or non-integer input", () => {
  assert.throws(() => isHarshad2(0), RangeError);
  assert.throws(() => isHarshad2(-18), RangeError);
  assert.throws(() => isHarshad2(1.5), RangeError);
});
