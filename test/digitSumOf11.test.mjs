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

test("digitSumOf11 accepts an integer and throws a RangeError for a non-integer number", () => {
  assert.equal(digitSumOf11(-305), 8);
  assert.throws(() => digitSumOf11(2.5), RangeError);
});

test("digitSumOf11 and digitSumOf11All accept a string that holds an integer", () => {
  assert.equal(digitSumOf11("123"), 6);
  assert.equal(digitSumOf11("-305"), 8);
  assert.deepEqual(digitSumOf11All(["12"]), [3]);
});

test("digitSumOf11 throws a RangeError for a string that does not hold an integer", () => {
  for (const s of ["", "-", "2.5", "12a", " 12", "+12", "1e3"]) {
    assert.throws(() => digitSumOf11(s), RangeError, s);
  }
  assert.throws(() => digitSumOf11All(["12", "x"]), RangeError);
});
