import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSquareSumOf } from "../src/digitSquareSumOf.mjs";

test("digitSquareSumOf sums the squares of the decimal digits", () => {
  assert.equal(digitSquareSumOf(0), 0);
  assert.equal(digitSquareSumOf(7), 49);
  assert.equal(digitSquareSumOf(123), 14);
});

test("digitSquareSumOf ignores the sign", () => {
  assert.equal(digitSquareSumOf(-34), 25);
});

test("digitSquareSumOf throws RangeError for a non-integer", () => {
  assert.throws(() => digitSquareSumOf(1.5), RangeError);
});
