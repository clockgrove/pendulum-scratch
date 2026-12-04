import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal } from "../src/digitSumTotal.mjs";

test("digitSumTotal returns the sum of digitSumOfAll(values)", () => {
  assert.equal(digitSumTotal([12, -305]), 11);
  assert.equal(digitSumTotal([]), 0);
});

test("digitSumTotal accepts strings that hold integers", () => {
  assert.equal(digitSumTotal(["12"]), 3);
  assert.equal(digitSumTotal(["12", -305]), 11);
});

test("digitSumTotal throws digitSumOf's RangeError for a non-integer entry", () => {
  assert.throws(() => digitSumTotal([1, 2.5]), RangeError);
  assert.throws(() => digitSumTotal(["abc"]), RangeError);
});
