import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf15, digitSumOf15All } from "../src/digitSumOf15.mjs";

test("digitSumOf15 sums the decimal digits", () => {
  assert.equal(digitSumOf15(0), 0);
  assert.equal(digitSumOf15(123), 6);
  assert.equal(digitSumOf15(-305), 8);
});

test("digitSumOf15 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf15("123"), 6);
  assert.equal(digitSumOf15("-305"), 8);
});

test("digitSumOf15 throws RangeError for any other non-integer argument", () => {
  assert.throws(() => digitSumOf15(1.5), RangeError);
  assert.throws(() => digitSumOf15("1.5"), RangeError);
  assert.throws(() => digitSumOf15("abc"), RangeError);
  assert.throws(() => digitSumOf15(""), RangeError);
});

test("digitSumOf15All gives each entry's digit sum, in order", () => {
  assert.deepEqual(digitSumOf15All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf15All([]), []);
});

test("digitSumOf15All accepts a string that holds an integer", () => {
  assert.deepEqual(digitSumOf15All(["12"]), [3]);
  assert.deepEqual(digitSumOf15All(["-305", 12, "0"]), [8, 3, 0]);
});

test("digitSumOf15All throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumOf15All([1.5]), RangeError);
  assert.throws(() => digitSumOf15All(["1.5"]), RangeError);
  assert.throws(() => digitSumOf15All(["abc"]), RangeError);
  assert.throws(() => digitSumOf15All([""]), RangeError);
});
