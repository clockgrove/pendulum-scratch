import { test } from "node:test";
import assert from "node:assert/strict";
import { digitMeanOf2 } from "../src/digitMeanOf2.mjs";

test("digitMeanOf2 returns the mean of the decimal digits", () => {
  assert.equal(digitMeanOf2(0), 0);
  assert.equal(digitMeanOf2(7), 7);
  assert.equal(digitMeanOf2(123), 2);
});

test("digitMeanOf2 ignores the sign", () => {
  assert.equal(digitMeanOf2(-48), 6);
});

test("digitMeanOf2 throws RangeError for a non-integer", () => {
  assert.throws(() => digitMeanOf2(1.5), RangeError);
});
