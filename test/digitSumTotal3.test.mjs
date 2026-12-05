import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal3 } from "../src/digitSumTotal3.mjs";

test("digitSumTotal3 sums the digit sums of the entries", () => {
  assert.equal(digitSumTotal3([12, -305]), 11);
  assert.equal(digitSumTotal3([]), 0);
});

test("digitSumTotal3 accepts strings that hold integers", () => {
  assert.equal(digitSumTotal3(["12", "-305"]), 11);
});

test("digitSumTotal3 throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumTotal3([1.5]), RangeError);
  assert.throws(() => digitSumTotal3(["abc"]), RangeError);
});
