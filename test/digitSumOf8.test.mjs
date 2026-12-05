import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf8, digitSumOf8All } from "../src/digitSumOf8.mjs";

test("digitSumOf8 returns the digit sum of an integer, ignoring sign", () => {
  assert.equal(digitSumOf8(0), 0);
  assert.equal(digitSumOf8(12), 3);
  assert.equal(digitSumOf8(-305), 8);
});

// The maintainer's decision on the Question: an integer string is accepted; every other non-integer still throws.
test("digitSumOf8 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf8("123"), 6);
  assert.equal(digitSumOf8("-305"), 8);
});

test("digitSumOf8 throws RangeError for every other non-integer", () => {
  assert.throws(() => digitSumOf8(1.5), RangeError);
  assert.throws(() => digitSumOf8(null), RangeError);
  assert.throws(() => digitSumOf8("abc"), RangeError);
  assert.throws(() => digitSumOf8("1.5"), RangeError);
  assert.throws(() => digitSumOf8(""), RangeError);
});

test("integer strings longer than 16 digits keep every digit", () => {
  assert.equal(digitSumOf8("99999999999999999999"), 180);
  assert.deepEqual(digitSumOf8All(["99999999999999999999"]), [180]);
});

test("digitSumOf8All returns the digitSumOf8 of each entry, in order", () => {
  assert.deepEqual(digitSumOf8All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf8All([]), []);
});

test("digitSumOf8All accepts strings that hold integers", () => {
  assert.deepEqual(digitSumOf8All(["12"]), [3]);
  assert.deepEqual(digitSumOf8All(["-305", 12]), [8, 3]);
});

test("digitSumOf8All throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumOf8All([1, 2.5]), RangeError);
  assert.throws(() => digitSumOf8All(["abc"]), RangeError);
  assert.throws(() => digitSumOf8All(["1.5"]), RangeError);
  assert.throws(() => digitSumOf8All([""]), RangeError);
});
