import { test } from "node:test";
import assert from "node:assert/strict";
import { digitModeOf } from "../src/digitModeOf.mjs";

test("digitModeOf returns the most frequent decimal digit", () => {
  assert.equal(digitModeOf(0), 0);
  assert.equal(digitModeOf(7), 7);
  assert.equal(digitModeOf(1223), 2);
});

test("digitModeOf ignores the sign and picks the smallest digit on a tie", () => {
  assert.equal(digitModeOf(-9911), 1);
});

test("digitModeOf throws RangeError for a non-integer", () => {
  assert.throws(() => digitModeOf(1.5), RangeError);
});
