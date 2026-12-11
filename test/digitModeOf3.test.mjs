import { test } from "node:test";
import assert from "node:assert/strict";
import { digitModeOf3 } from "../src/digitModeOf3.mjs";

test("digitModeOf3 returns a single digit unchanged", () => {
  assert.equal(digitModeOf3(0), 0);
  assert.equal(digitModeOf3(7), 7);
});

test("digitModeOf3 returns the most frequent digit, the smallest on a tie, ignoring the sign", () => {
  assert.equal(digitModeOf3(1223), 2);
  assert.equal(digitModeOf3(-9911), 1);
});

test("digitModeOf3 throws a RangeError for a non-integer", () => {
  assert.throws(() => digitModeOf3(1.5), RangeError);
});
