import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSquareSumOf2 } from "../src/digitSquareSumOf2.mjs";

test("digitSquareSumOf2 sums the squares of the decimal digits", () => {
  assert.equal(digitSquareSumOf2(0), 0);
  assert.equal(digitSquareSumOf2(7), 49);
  assert.equal(digitSquareSumOf2(123), 14);
});

test("digitSquareSumOf2 ignores the sign", () => {
  assert.equal(digitSquareSumOf2(-34), 25);
});

test("digitSquareSumOf2 throws RangeError for a non-integer", () => {
  assert.throws(() => digitSquareSumOf2(1.5), RangeError);
});
