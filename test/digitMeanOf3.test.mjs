import { test } from "node:test";
import assert from "node:assert/strict";
import { digitMeanOf3 } from "../src/digitMeanOf3.mjs";

test("digitMeanOf3 returns the mean of the decimal digits", () => {
  assert.equal(digitMeanOf3(0), 0);
  assert.equal(digitMeanOf3(7), 7);
  assert.equal(digitMeanOf3(123), 2);
});

test("digitMeanOf3 ignores the sign", () => {
  assert.equal(digitMeanOf3(-48), 6);
});

test("digitMeanOf3 throws RangeError for a non-integer", () => {
  assert.throws(() => digitMeanOf3(1.5), RangeError);
});
