import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal5 } from "../src/digitSumTotal5.mjs";

test("digitSumTotal5 sums the digit sums of the entries", () => {
  assert.equal(digitSumTotal5([12, -305]), 11);
  assert.equal(digitSumTotal5([]), 0);
});

test("digitSumTotal5 accepts strings that hold integers", () => {
  assert.equal(digitSumTotal5(["12", "-305"]), 11);
});

test("digitSumTotal5 throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumTotal5([1.5]), RangeError);
  assert.throws(() => digitSumTotal5(["abc"]), RangeError);
});
