import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal9 } from "../src/digitSumTotal9.mjs";

test("digitSumTotal9 sums the digit sums of the entries", () => {
  assert.equal(digitSumTotal9([12, -305]), 11);
  assert.equal(digitSumTotal9([]), 0);
});

test("digitSumTotal9 accepts strings that hold integers", () => {
  assert.equal(digitSumTotal9(["12", "-305"]), 11);
});

test("digitSumTotal9 throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumTotal9([1.5]), RangeError);
  assert.throws(() => digitSumTotal9(["abc"]), RangeError);
});
