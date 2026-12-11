import { test } from "node:test";
import assert from "node:assert/strict";
import { digitMaxPlusMin121117231 } from "../src/digitMaxPlusMin121117231.mjs";

test("digitMaxPlusMin121117231 returns the largest digit plus the smallest", () => {
  assert.equal(digitMaxPlusMin121117231(0), 0);
  assert.equal(digitMaxPlusMin121117231(7), 14);
  assert.equal(digitMaxPlusMin121117231(193), 10);
});

test("digitMaxPlusMin121117231 ignores the sign", () => {
  assert.equal(digitMaxPlusMin121117231(-52), 7);
});

test("digitMaxPlusMin121117231 throws RangeError for a non-integer", () => {
  assert.throws(() => digitMaxPlusMin121117231(1.5), RangeError);
});
