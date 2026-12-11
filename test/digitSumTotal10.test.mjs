import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal10 } from "../src/digitSumTotal10.mjs";

test("digitSumTotal10 sums each entry's digit sum", () => {
  assert.equal(digitSumTotal10([12, -305]), 11);
  assert.equal(digitSumTotal10([7]), 7);
});

test("digitSumTotal10 of an empty array is 0", () => {
  assert.equal(digitSumTotal10([]), 0);
});

test("digitSumTotal10 accepts strings that hold an integer", () => {
  assert.equal(digitSumTotal10(["12", -305]), 11);
});

test("digitSumTotal10 throws RangeError for an entry that is not an integer", () => {
  assert.throws(() => digitSumTotal10([1.5]), RangeError);
  assert.throws(() => digitSumTotal10(["abc"]), RangeError);
});
