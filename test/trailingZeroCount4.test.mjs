import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount4 } from "../src/trailingZeroCount4.mjs";

test("trailingZeroCount4 counts trailing decimal zeros, ignoring sign", () => {
  assert.equal(trailingZeroCount4(0), 1);
  assert.equal(trailingZeroCount4(7), 0);
  assert.equal(trailingZeroCount4(1200), 2);
  assert.equal(trailingZeroCount4(-5000), 3);
});

test("trailingZeroCount4 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount4(1.5), RangeError);
});
