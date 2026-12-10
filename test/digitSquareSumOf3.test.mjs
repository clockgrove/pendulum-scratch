import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSquareSumOf3 } from "../src/digitSquareSumOf3.mjs";

test("digitSquareSumOf3 sums the squares of the decimal digits", () => {
  assert.equal(digitSquareSumOf3(0), 0);
  assert.equal(digitSquareSumOf3(7), 49);
  assert.equal(digitSquareSumOf3(123), 14);
});

test("digitSquareSumOf3 ignores the sign", () => {
  assert.equal(digitSquareSumOf3(-34), 25);
});

test("digitSquareSumOf3 throws RangeError for a non-integer", () => {
  assert.throws(() => digitSquareSumOf3(1.5), RangeError);
});
