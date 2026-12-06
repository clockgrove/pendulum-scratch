import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal7 } from "../src/digitSumTotal7.mjs";

test("digitSumTotal7 sums the digit sums of the entries", () => {
  assert.equal(digitSumTotal7([12, -305]), 11);
  assert.equal(digitSumTotal7([]), 0);
});

test("digitSumTotal7 accepts strings that hold integers", () => {
  assert.equal(digitSumTotal7(["12", "-305"]), 11);
});

test("digitSumTotal7 throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumTotal7([1.5]), RangeError);
  assert.throws(() => digitSumTotal7(["abc"]), RangeError);
});
