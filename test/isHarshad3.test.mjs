import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad3 } from "../src/isHarshad3.mjs";

test("isHarshad3: issue #281 true cases", () => {
  assert.equal(isHarshad3(18), true);
  assert.equal(isHarshad3(1), true);
  assert.equal(isHarshad3(1729), true);
});

test("isHarshad3: issue #281 false case", () => {
  assert.equal(isHarshad3(19), false);
});

test("isHarshad3: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad3: n must be a positive integer" };
  assert.throws(() => isHarshad3(0), expected);
  assert.throws(() => isHarshad3(-18), expected);
  assert.throws(() => isHarshad3(1.5), expected);
});
