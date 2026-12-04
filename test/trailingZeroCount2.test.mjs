import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount2 } from "../src/trailingZeroCount2.mjs";

test("trailingZeroCount2 counts trailing zero digits", () => {
  assert.equal(trailingZeroCount2(0), 1);
  assert.equal(trailingZeroCount2(7), 0);
  assert.equal(trailingZeroCount2(1200), 2);
});

test("trailingZeroCount2 ignores the sign", () => {
  assert.equal(trailingZeroCount2(-5000), 3);
});

test("trailingZeroCount2 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount2(1.5), RangeError);
});
