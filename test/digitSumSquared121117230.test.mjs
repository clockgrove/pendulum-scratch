import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared121117230 } from "../src/digitSumSquared121117230.mjs";

test("digitSumSquared121117230 returns the square of the digit sum", () => {
  assert.equal(digitSumSquared121117230(0), 0);
  assert.equal(digitSumSquared121117230(7), 49);
  assert.equal(digitSumSquared121117230(123), 36);
});

test("digitSumSquared121117230 ignores the sign", () => {
  assert.equal(digitSumSquared121117230(-45), 81);
});

test("digitSumSquared121117230 throws RangeError for a non-integer", () => {
  assert.throws(() => digitSumSquared121117230(1.5), RangeError);
});
