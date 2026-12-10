import { test } from "node:test";
import assert from "node:assert/strict";
import { digitModeOf2 } from "../src/digitModeOf2.mjs";

test("digitModeOf2 returns a single digit unchanged", () => {
  assert.equal(digitModeOf2(0), 0);
  assert.equal(digitModeOf2(7), 7);
});

test("digitModeOf2 returns the most frequent digit, the smallest on a tie, ignoring the sign", () => {
  assert.equal(digitModeOf2(1223), 2);
  assert.equal(digitModeOf2(-9911), 1);
});

test("digitModeOf2 throws a RangeError for a non-integer", () => {
  assert.throws(() => digitModeOf2(1.5), RangeError);
});
