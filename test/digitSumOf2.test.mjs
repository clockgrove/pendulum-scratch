import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf2, digitSumOf2All } from "../src/digitSumOf2.mjs";

test("digitSumOf2All gives the digit sum of each entry, in order", () => {
  assert.deepEqual(digitSumOf2All([12, -305]), [3, 8]);
});

test("digitSumOf2All of an empty array is an empty array", () => {
  assert.deepEqual(digitSumOf2All([]), []);
});

test("digitSumOf2All accepts a string that holds an integer", () => {
  assert.deepEqual(digitSumOf2All(["12"]), [3]);
  assert.deepEqual(digitSumOf2All(["-305", 7]), [8, 7]);
});

test("digitSumOf2All throws RangeError for a non-integer entry", () => {
  assert.throws(() => digitSumOf2All([1.5]), RangeError);
  assert.throws(() => digitSumOf2All(["1.5"]), RangeError);
  assert.throws(() => digitSumOf2All(["abc"]), RangeError);
  assert.throws(() => digitSumOf2All([""]), RangeError);
});

test("digitSumOf2All throws TypeError when values is not an array", () => {
  assert.throws(() => digitSumOf2All(12), TypeError);
});

test("digitSumOf2 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf2(123), 6);
  assert.equal(digitSumOf2("123"), 6);
  assert.equal(digitSumOf2("-305"), 8);
});

test("digitSumOf2 sums every digit of an integer string beyond Number.MAX_SAFE_INTEGER", () => {
  assert.equal(digitSumOf2("9007199254740993"), 78);
  assert.equal(digitSumOf2("99999999999999999999999"), 207);
  assert.equal(digitSumOf2("-99999999999999999999999"), 207);
  assert.deepEqual(digitSumOf2All(["9007199254740993"]), [78]);
});

test("digitSumOf2 throws RangeError for any other non-integer", () => {
  assert.throws(() => digitSumOf2("1.5"), RangeError);
  assert.throws(() => digitSumOf2("abc"), RangeError);
  assert.throws(() => digitSumOf2(""), RangeError);
  assert.throws(() => digitSumOf2(1.5), RangeError);
});
