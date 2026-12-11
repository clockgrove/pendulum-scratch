import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumSquared121107340 } from "../src/digitSumSquared121107340.mjs";

test("digitSumSquared121107340 squares the digit sum", () => {
  assert.equal(digitSumSquared121107340(0), 0);
  assert.equal(digitSumSquared121107340(7), 49);
  assert.equal(digitSumSquared121107340(123), 36);
});

test("digitSumSquared121107340 ignores the sign", () => {
  assert.equal(digitSumSquared121107340(-45), 81);
});

test("digitSumSquared121107340 throws a RangeError for a non-integer", () => {
  assert.throws(() => digitSumSquared121107340(1.5), RangeError);
});
