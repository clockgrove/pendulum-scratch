import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal4 } from "../src/digitSumTotal4.mjs";

test("digitSumTotal4 sums the digit sums of the entries", () => {
  assert.equal(digitSumTotal4([12, -305]), 11);
  assert.equal(digitSumTotal4([]), 0);
});

test("digitSumTotal4 accepts strings that hold integers", () => {
  assert.equal(digitSumTotal4(["12", "-305"]), 11);
});

test("digitSumTotal4 throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumTotal4([1.5]), RangeError);
  assert.throws(() => digitSumTotal4(["abc"]), RangeError);
});
