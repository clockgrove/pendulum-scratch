import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSumOf12, digitSumOf12All } from "../src/digitSumOf12.mjs";

test("digitSumOf12All gives each entry's digitSumOf12, in order", () => {
  assert.deepEqual(digitSumOf12All([12, -305]), [3, 8]);
  assert.deepEqual(digitSumOf12All([]), []);
});

test("digitSumOf12All throws digitSumOf12's RangeError for a non-integer entry", () => {
  assert.throws(() => digitSumOf12All([1, 2.5]), RangeError);
});

test("digitSumOf12All accepts a string that holds an integer", () => {
  assert.deepEqual(digitSumOf12All(["12"]), [3]);
  assert.deepEqual(digitSumOf12All(["-305", 12]), [8, 3]);
});

test("digitSumOf12All throws a RangeError for a string that does not hold an integer", () => {
  for (const s of ["", "-", "2.5", "12a", " 12", "+12", "1e3"]) {
    assert.throws(() => digitSumOf12All([s]), RangeError, s);
  }
});

test("digitSumOf12 accepts a string that holds an integer", () => {
  assert.equal(digitSumOf12("123"), 6);
  assert.equal(digitSumOf12("-305"), 8);
  assert.equal(digitSumOf12(-305), 8);
});

test("digitSumOf12 throws a RangeError for every other non-integer argument", () => {
  for (const v of [2.5, NaN, null, undefined, [], "", "-", "2.5", "12a", " 12", "+12", "1e3"]) {
    assert.throws(() => digitSumOf12(v), RangeError, String(v));
  }
});
