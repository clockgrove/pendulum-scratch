import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf9, digitSumOf9All } from "../src/digitSumOf9.mjs";

test("digitSumOf9 still refuses every non-integer that is not an integer string", () => {
  assert.equal(digitSumOf9(-305), 8);
  assert.throws(() => digitSumOf9(2.5), RangeError);
  assert.throws(() => digitSumOf9("abc"), RangeError);
  assert.throws(() => digitSumOf9("2.5"), RangeError);
  assert.throws(() => digitSumOf9(""), RangeError);
  assert.throws(() => digitSumOf9("+1"), RangeError);
  assert.throws(() => digitSumOf9(" 1"), RangeError);
  assert.throws(() => digitSumOf9(null), RangeError);
});

test("digitSumOf9 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf9("123"), 6);
  assert.equal(digitSumOf9("-305"), 8);
  assert.equal(digitSumOf9("0"), 0);
  assert.equal(digitSumOf9("99999999999999999999"), 180);
});

test("digitSumOf9All gives each entry's digitSumOf9, in order", () => {
  assert.deepEqual(digitSumOf9All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf9All([]), []);
});

test("digitSumOf9All accepts integer strings", () => {
  assert.deepEqual(digitSumOf9All(["12"]), [3]);
  assert.deepEqual(digitSumOf9All(["12", -305]), [3, 8]);
});

test("digitSumOf9All throws digitSumOf9's RangeError for a non-integer entry", () => {
  assert.throws(() => digitSumOf9All([1, 2.5]), RangeError);
  assert.throws(() => digitSumOf9All(["abc"]), RangeError);
});
