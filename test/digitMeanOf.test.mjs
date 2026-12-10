import { test } from "node:test";
import assert from "node:assert/strict";
import { digitMeanOf } from "../src/digitMeanOf.mjs";

test("digitMeanOf returns the mean of the decimal digits", () => {
  assert.equal(digitMeanOf(0), 0);
  assert.equal(digitMeanOf(7), 7);
  assert.equal(digitMeanOf(123), 2);
});

test("digitMeanOf ignores the sign", () => {
  assert.equal(digitMeanOf(-48), 6);
});

test("digitMeanOf throws RangeError for a non-integer", () => {
  assert.throws(() => digitMeanOf(1.5), RangeError);
});
