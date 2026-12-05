import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit8 } from "../src/leadingDigit8.mjs";

test("leadingDigit8 returns a single digit unchanged", () => {
  assert.equal(leadingDigit8(0), 0);
  assert.equal(leadingDigit8(7), 7);
});

test("leadingDigit8 returns the leading digit, ignoring the sign", () => {
  assert.equal(leadingDigit8(-4096), 4);
  assert.equal(leadingDigit8(90210), 9);
});

test("leadingDigit8 throws a RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit8(1.5), RangeError);
});
