import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit6 } from "../src/leadingDigit6.mjs";

test("leadingDigit6 returns a single digit unchanged", () => {
  assert.equal(leadingDigit6(0), 0);
  assert.equal(leadingDigit6(7), 7);
});

test("leadingDigit6 returns the leading digit, ignoring the sign", () => {
  assert.equal(leadingDigit6(-4096), 4);
  assert.equal(leadingDigit6(90210), 9);
});

test("leadingDigit6 throws a RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit6(1.5), RangeError);
});
