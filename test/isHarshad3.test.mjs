import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad3 } from "../src/isHarshad3.mjs";

test("isHarshad3 accepts numbers divisible by their digit sum", () => {
  assert.equal(isHarshad3(18), true);
  assert.equal(isHarshad3(1), true);
  assert.equal(isHarshad3(1729), true);
});

test("isHarshad3 rejects numbers not divisible by their digit sum", () => {
  assert.equal(isHarshad3(19), false);
});

test("isHarshad3 throws RangeError for zero, negative or non-integer input", () => {
  const expected = { name: "RangeError", message: "isHarshad3: n must be a positive integer" };
  assert.throws(() => isHarshad3(0), expected);
  assert.throws(() => isHarshad3(-18), expected);
  assert.throws(() => isHarshad3(1.5), expected);
});
