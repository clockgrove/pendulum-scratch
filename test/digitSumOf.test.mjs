import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf, digitSumOfAll } from "../src/digitSumOf.mjs";

test("digitSumOf returns the digit sum of an integer, ignoring sign", () => {
  assert.equal(digitSumOf(0), 0);
  assert.equal(digitSumOf(12), 3);
  assert.equal(digitSumOf(-305), 8);
});

test("digitSumOf accepts a string that holds an integer", () => {
  assert.equal(digitSumOf("123"), 6);
  assert.equal(digitSumOf("-305"), 8);
  assert.equal(digitSumOf("0"), 0);
});

test("digitSumOf throws RangeError for every other non-integer", () => {
  assert.throws(() => digitSumOf(1.5), RangeError);
  assert.throws(() => digitSumOf(null), RangeError);
  assert.throws(() => digitSumOf("abc"), RangeError);
  assert.throws(() => digitSumOf("1.5"), RangeError);
  assert.throws(() => digitSumOf(""), RangeError);
});

test("digitSumOfAll returns the digitSumOf of each entry, in order", () => {
  assert.deepEqual(digitSumOfAll([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOfAll([]), []);
});

test("digitSumOfAll throws digitSumOf's RangeError for a non-integer, non-integer-string entry", () => {
  assert.throws(() => digitSumOfAll([1, 2.5]), RangeError);
  assert.throws(() => digitSumOfAll(["abc"]), RangeError);
});

test("digitSumOfAll accepts strings that hold integers", () => {
  assert.deepEqual(digitSumOfAll(["12"]), [3]);
  assert.deepEqual(digitSumOfAll(["12", -305]), [3, 8]);
});
