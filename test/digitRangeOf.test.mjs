import { test } from "node:test";
import assert from "node:assert/strict";
import { digitRangeOf } from "../src/digitRangeOf.mjs";

test("digitRangeOf returns the largest digit less the smallest", () => {
  assert.equal(digitRangeOf(0), 0);
  assert.equal(digitRangeOf(7), 0);
  assert.equal(digitRangeOf(193), 8);
});

test("digitRangeOf ignores the sign", () => {
  assert.equal(digitRangeOf(-52), 3);
});

test("digitRangeOf throws RangeError for a non-integer", () => {
  assert.throws(() => digitRangeOf(1.5), RangeError);
});
