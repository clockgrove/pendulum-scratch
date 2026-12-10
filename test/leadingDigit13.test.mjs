import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit13 } from "../src/leadingDigit13.mjs";

test("leadingDigit13 returns a single digit unchanged", () => {
  assert.equal(leadingDigit13(0), 0);
  assert.equal(leadingDigit13(7), 7);
});

test("leadingDigit13 returns the leading digit, ignoring the sign", () => {
  assert.equal(leadingDigit13(-4096), 4);
  assert.equal(leadingDigit13(90210), 9);
});

test("leadingDigit13 throws a RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit13(1.5), RangeError);
});
