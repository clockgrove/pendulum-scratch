import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal8 } from "../src/digitSumTotal8.mjs";

test("digitSumTotal8 sums the digit sums of the entries", () => {
  assert.equal(digitSumTotal8([12, -305]), 11);
  assert.equal(digitSumTotal8([]), 0);
});

test("digitSumTotal8 accepts strings that hold integers", () => {
  assert.equal(digitSumTotal8(["12", "-305"]), 11);
});

test("digitSumTotal8 throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumTotal8([1.5]), RangeError);
  assert.throws(() => digitSumTotal8(["abc"]), RangeError);
});
