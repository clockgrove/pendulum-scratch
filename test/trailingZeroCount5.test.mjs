import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount5 } from "../src/trailingZeroCount5.mjs";

test("trailingZeroCount5 counts trailing decimal zeros, ignoring sign", () => {
  assert.equal(trailingZeroCount5(0), 1);
  assert.equal(trailingZeroCount5(7), 0);
  assert.equal(trailingZeroCount5(1200), 2);
  assert.equal(trailingZeroCount5(-5000), 3);
});

test("trailingZeroCount5 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount5(1.5), RangeError);
});
