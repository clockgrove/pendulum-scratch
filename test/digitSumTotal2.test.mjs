import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal2 } from "../src/digitSumTotal2.mjs";

test("digitSumTotal2 sums the digit sums of the entries", () => {
  assert.equal(digitSumTotal2([12, -305]), 11);
  assert.equal(digitSumTotal2([]), 0);
});

test("digitSumTotal2 accepts strings that hold integers", () => {
  assert.equal(digitSumTotal2(["12", "-305"]), 11);
});

test("digitSumTotal2 throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumTotal2([1.5]), RangeError);
  assert.throws(() => digitSumTotal2(["abc"]), RangeError);
});
