import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit2 } from "../src/leadingDigit2.mjs";

test("leadingDigit2 returns the leading decimal digit, ignoring sign", () => {
  assert.equal(leadingDigit2(0), 0);
  assert.equal(leadingDigit2(7), 7);
  assert.equal(leadingDigit2(-4096), 4);
  assert.equal(leadingDigit2(90210), 9);
});

test("leadingDigit2 throws RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit2(1.5), RangeError);
});
