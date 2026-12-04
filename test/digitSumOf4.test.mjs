import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf4, digitSumOf4All } from "../src/digitSumOf4.mjs";

test("digitSumOf4 returns the digit sum of an integer, ignoring sign", () => {
  assert.equal(digitSumOf4(0), 0);
  assert.equal(digitSumOf4(12), 3);
  assert.equal(digitSumOf4(-305), 8);
});

test("digitSumOf4 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf4("123"), 6);
  assert.equal(digitSumOf4("-305"), 8);
  assert.equal(digitSumOf4("0"), 0);
});

test("digitSumOf4 throws RangeError for every other non-integer", () => {
  assert.throws(() => digitSumOf4(1.5), RangeError);
  assert.throws(() => digitSumOf4(null), RangeError);
  assert.throws(() => digitSumOf4("abc"), RangeError);
  assert.throws(() => digitSumOf4("1.5"), RangeError);
  assert.throws(() => digitSumOf4(""), RangeError);
});

test("digitSumOf4All returns the digitSumOf4 of each entry, in order", () => {
  assert.deepEqual(digitSumOf4All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf4All([]), []);
});

test("digitSumOf4All accepts strings that hold integers", () => {
  assert.deepEqual(digitSumOf4All(["12"]), [3]);
  assert.deepEqual(digitSumOf4All(["12", -305, "-305", "0"]), [3, 8, 8, 0]);
});

test("digitSumOf4All throws RangeError for any other non-integer entry", () => {
  assert.throws(() => digitSumOf4All([1, 2.5]), RangeError);
  assert.throws(() => digitSumOf4All(["abc"]), RangeError);
  assert.throws(() => digitSumOf4All(["1.5"]), RangeError);
  assert.throws(() => digitSumOf4All([""]), RangeError);
  assert.throws(() => digitSumOf4All([null]), RangeError);
});
