import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf10, digitSumOf10All } from "../src/digitSumOf10.mjs";

test("digitSumOf10 still refuses every non-integer that is not an integer string", () => {
  assert.equal(digitSumOf10(-305), 8);
  assert.throws(() => digitSumOf10(2.5), RangeError);
  assert.throws(() => digitSumOf10("abc"), RangeError);
  assert.throws(() => digitSumOf10("2.5"), RangeError);
  assert.throws(() => digitSumOf10(""), RangeError);
  assert.throws(() => digitSumOf10("+1"), RangeError);
  assert.throws(() => digitSumOf10(" 1"), RangeError);
  assert.throws(() => digitSumOf10(null), RangeError);
});

test("digitSumOf10 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf10("123"), 6);
  assert.equal(digitSumOf10("-305"), 8);
  assert.equal(digitSumOf10("0"), 0);
  assert.equal(digitSumOf10("99999999999999999999"), 180);
});

test("digitSumOf10All gives each entry's digitSumOf10, in order", () => {
  assert.deepEqual(digitSumOf10All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf10All([]), []);
});

test("digitSumOf10All accepts integer strings", () => {
  assert.deepEqual(digitSumOf10All(["12"]), [3]);
  assert.deepEqual(digitSumOf10All(["12", -305]), [3, 8]);
});

test("digitSumOf10All throws digitSumOf10's RangeError for a non-integer entry", () => {
  assert.throws(() => digitSumOf10All([1, 2.5]), RangeError);
  assert.throws(() => digitSumOf10All(["abc"]), RangeError);
});
