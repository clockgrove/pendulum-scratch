import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf14, digitSumOf14All } from "../src/digitSumOf14.mjs";

test("digitSumOf14 sums the decimal digits, ignoring the sign", () => {
  assert.equal(digitSumOf14(0), 0);
  assert.equal(digitSumOf14(123), 6);
  assert.equal(digitSumOf14(-305), 8);
});

test("digitSumOf14 keeps its frozen contract: a string throws RangeError", () => {
  assert.throws(() => digitSumOf14("123"), RangeError);
  assert.throws(() => digitSumOf14(1.5), RangeError);
});

test("digitSumOf14All gives each entry's digit sum, in order", () => {
  assert.deepEqual(digitSumOf14All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf14All([]), []);
});

test("digitSumOf14All accepts strings that hold an integer", () => {
  assert.deepEqual(digitSumOf14All(["12"]), [3]);
  assert.deepEqual(digitSumOf14All(["-305", 7]), [8, 7]);
});

test("digitSumOf14All throws RangeError for an entry that is not an integer", () => {
  assert.throws(() => digitSumOf14All([1.5]), RangeError);
  assert.throws(() => digitSumOf14All(["1.5"]), RangeError);
  assert.throws(() => digitSumOf14All(["abc"]), RangeError);
  assert.throws(() => digitSumOf14All([""]), RangeError);
});
