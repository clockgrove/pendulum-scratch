import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf5, digitSumOf5All } from "../src/digitSumOf5.mjs";

test("digitSumOf5 returns the digit sum of an integer, ignoring sign", () => {
  assert.equal(digitSumOf5(0), 0);
  assert.equal(digitSumOf5(12), 3);
  assert.equal(digitSumOf5(-305), 8);
});

test("digitSumOf5 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf5("123"), 6);
  assert.equal(digitSumOf5("-305"), 8);
  assert.equal(digitSumOf5("0"), 0);
});

test("digitSumOf5 throws RangeError for every other non-integer", () => {
  assert.throws(() => digitSumOf5(1.5), RangeError);
  assert.throws(() => digitSumOf5(null), RangeError);
  assert.throws(() => digitSumOf5("abc"), RangeError);
  assert.throws(() => digitSumOf5("1.5"), RangeError);
  assert.throws(() => digitSumOf5(""), RangeError);
});

test("digitSumOf5All returns the digitSumOf5 of each entry, in order", () => {
  assert.deepEqual(digitSumOf5All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf5All([]), []);
});

test("digitSumOf5All accepts strings that hold integers", () => {
  assert.deepEqual(digitSumOf5All(["12"]), [3]);
  assert.deepEqual(digitSumOf5All(["12", -305, "-305", "0"]), [3, 8, 8, 0]);
});

test("digitSumOf5All throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumOf5All([1, 2.5]), RangeError);
  assert.throws(() => digitSumOf5All(["abc"]), RangeError);
  assert.throws(() => digitSumOf5All([""]), RangeError);
  assert.throws(() => digitSumOf5All([null]), RangeError);
});
