import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf6, digitSumOf6All } from "../src/digitSumOf6.mjs";

test("digitSumOf6 returns the digit sum of an integer, ignoring sign", () => {
  assert.equal(digitSumOf6(0), 0);
  assert.equal(digitSumOf6(12), 3);
  assert.equal(digitSumOf6(-305), 8);
});

test("digitSumOf6 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf6("123"), 6);
  assert.equal(digitSumOf6("-305"), 8);
  assert.equal(digitSumOf6("0"), 0);
});

test("digitSumOf6 throws RangeError for every other non-integer", () => {
  assert.throws(() => digitSumOf6(1.5), RangeError);
  assert.throws(() => digitSumOf6(null), RangeError);
  assert.throws(() => digitSumOf6("abc"), RangeError);
  assert.throws(() => digitSumOf6("1.5"), RangeError);
  assert.throws(() => digitSumOf6(""), RangeError);
  assert.throws(() => digitSumOf6(" 12"), RangeError);
});

test("digitSumOf6All returns the digitSumOf6 of each entry, in order", () => {
  assert.deepEqual(digitSumOf6All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf6All([]), []);
});

test("digitSumOf6All accepts strings that hold integers", () => {
  assert.deepEqual(digitSumOf6All(["12"]), [3]);
});

test("digitSumOf6All throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumOf6All([1, 2.5]), RangeError);
  assert.throws(() => digitSumOf6All(["abc"]), RangeError);
});
