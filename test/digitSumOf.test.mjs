import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf, digitSumOfAll } from "../src/digitSumOf.mjs";

test("digitSumOf returns the digit sum of an integer, ignoring sign", () => {
  assert.equal(digitSumOf(0), 0);
  assert.equal(digitSumOf(12), 3);
  assert.equal(digitSumOf(-305), 8);
});

test("digitSumOf throws RangeError for every non-integer, strings included (frozen contract)", () => {
  assert.throws(() => digitSumOf(1.5), RangeError);
  assert.throws(() => digitSumOf("123"), RangeError);
  assert.throws(() => digitSumOf(null), RangeError);
});

test("digitSumOfAll returns the digitSumOf of each entry, in order", () => {
  assert.deepEqual(digitSumOfAll([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOfAll([]), []);
});

test("digitSumOfAll throws digitSumOf's RangeError for a non-integer entry", () => {
  assert.throws(() => digitSumOfAll([1, 2.5]), RangeError);
  assert.throws(() => digitSumOfAll(["12"]), RangeError);
});
