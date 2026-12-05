import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf7, digitSumOf7All } from "../src/digitSumOf7.mjs";

test("digitSumOf7 returns the digit sum of an integer, ignoring sign", () => {
  assert.equal(digitSumOf7(0), 0);
  assert.equal(digitSumOf7(12), 3);
  assert.equal(digitSumOf7(-305), 8);
});

test("digitSumOf7 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf7("123"), 6);
  assert.equal(digitSumOf7("-305"), 8);
  assert.equal(digitSumOf7("0"), 0);
});

test("digitSumOf7 throws RangeError for every other non-integer", () => {
  assert.throws(() => digitSumOf7(1.5), RangeError);
  assert.throws(() => digitSumOf7(null), RangeError);
  assert.throws(() => digitSumOf7("abc"), RangeError);
  assert.throws(() => digitSumOf7("1.5"), RangeError);
  assert.throws(() => digitSumOf7(""), RangeError);
  assert.throws(() => digitSumOf7(" 12"), RangeError);
});

test("digitSumOf7All returns the digitSumOf7 of each entry, in order", () => {
  assert.deepEqual(digitSumOf7All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf7All([]), []);
});

test("digitSumOf7All accepts strings that hold integers", () => {
  assert.deepEqual(digitSumOf7All(["12"]), [3]);
});

test("digitSumOf7All throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumOf7All([1, 2.5]), RangeError);
  assert.throws(() => digitSumOf7All(["abc"]), RangeError);
});
