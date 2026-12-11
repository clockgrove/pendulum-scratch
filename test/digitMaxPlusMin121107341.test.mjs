import { test } from "node:test";
import assert from "node:assert/strict";
import { digitMaxPlusMin121107341 } from "../src/digitMaxPlusMin121107341.mjs";

test("digitMaxPlusMin121107341 returns the largest digit plus the smallest", () => {
  assert.equal(digitMaxPlusMin121107341(0), 0);
  assert.equal(digitMaxPlusMin121107341(7), 14);
  assert.equal(digitMaxPlusMin121107341(193), 10);
});

test("digitMaxPlusMin121107341 ignores the sign", () => {
  assert.equal(digitMaxPlusMin121107341(-52), 7);
});

test("digitMaxPlusMin121107341 throws RangeError for a non-integer", () => {
  assert.throws(() => digitMaxPlusMin121107341(1.5), RangeError);
});
