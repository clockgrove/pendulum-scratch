import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf9, digitSumOf9All } from "../src/digitSumOf9.mjs";

test("digitSumOf9 keeps its frozen contract", () => {
  assert.equal(digitSumOf9(-305), 8);
  assert.throws(() => digitSumOf9("123"), RangeError);
});

test("digitSumOf9All gives each entry's digitSumOf9, in order", () => {
  assert.deepEqual(digitSumOf9All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf9All([]), []);
});

test("digitSumOf9All throws digitSumOf9's RangeError for a non-integer entry", () => {
  assert.throws(() => digitSumOf9All([1, 2.5]), RangeError);
});
