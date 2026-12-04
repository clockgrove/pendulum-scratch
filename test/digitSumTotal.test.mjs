import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal } from "../src/digitSumTotal.mjs";

test("digitSumTotal sums the digit sums of the entries", () => {
  assert.equal(digitSumTotal([12, -305]), 11);
  assert.equal(digitSumTotal([]), 0);
});

test("digitSumTotal accepts strings that hold integers", () => {
  assert.equal(digitSumTotal(["12", 305]), 11);
});

test("digitSumTotal throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumTotal([1.5]), RangeError);
  assert.throws(() => digitSumTotal(["abc"]), RangeError);
});
