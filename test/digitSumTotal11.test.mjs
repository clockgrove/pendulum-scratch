import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal11 } from "../src/digitSumTotal11.mjs";

test("digitSumTotal11 sums each entry's digit sum", () => {
  assert.equal(digitSumTotal11([12, -305]), 11);
  assert.equal(digitSumTotal11([7]), 7);
});

test("digitSumTotal11 of an empty array is 0", () => {
  assert.equal(digitSumTotal11([]), 0);
});

test("digitSumTotal11 accepts strings that hold an integer", () => {
  assert.equal(digitSumTotal11(["12", -305]), 11);
});

test("digitSumTotal11 throws RangeError for an entry that is not an integer", () => {
  assert.throws(() => digitSumTotal11([1.5]), RangeError);
  assert.throws(() => digitSumTotal11(["abc"]), RangeError);
});
