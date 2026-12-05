import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumTotal6 } from "../src/digitSumTotal6.mjs";

test("digitSumTotal6 sums the digit sums of the entries", () => {
  assert.equal(digitSumTotal6([12, -305]), 11);
  assert.equal(digitSumTotal6([]), 0);
});

test("digitSumTotal6 accepts strings that hold integers", () => {
  assert.equal(digitSumTotal6(["12", "-305"]), 11);
});

test("digitSumTotal6 throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumTotal6([1.5]), RangeError);
  assert.throws(() => digitSumTotal6(["abc"]), RangeError);
});
