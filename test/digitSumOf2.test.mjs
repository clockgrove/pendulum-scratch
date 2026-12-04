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

test("digitSumOf2 keeps its frozen contract: a string throws RangeError", () => {
  assert.equal(digitSumOf2(123), 6);
  assert.throws(() => digitSumOf2("123"), RangeError);
});
