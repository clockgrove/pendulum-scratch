import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf11, digitSumOf11All } from "../src/digitSumOf11.mjs";

test("digitSumOf11All gives each entry's digitSumOf11, in order", () => {
  assert.deepEqual(digitSumOf11All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf11All([]), []);
});

test("digitSumOf11All throws digitSumOf11's RangeError for a non-integer entry", () => {
  assert.throws(() => digitSumOf11All([1, 2.5]), RangeError);
});

test("digitSumOf11's frozen contract still holds", () => {
  assert.equal(digitSumOf11(-305), 8);
  assert.throws(() => digitSumOf11(2.5), RangeError);
  assert.throws(() => digitSumOf11("123"), RangeError);
});
