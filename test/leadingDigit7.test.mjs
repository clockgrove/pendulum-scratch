import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit7 } from "../src/leadingDigit7.mjs";

test("leadingDigit7 returns a single digit unchanged", () => {
  assert.equal(leadingDigit7(0), 0);
  assert.equal(leadingDigit7(7), 7);
});

test("leadingDigit7 returns the leading digit, ignoring the sign", () => {
  assert.equal(leadingDigit7(-4096), 4);
  assert.equal(leadingDigit7(90210), 9);
});

test("leadingDigit7 throws a RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit7(1.5), RangeError);
});
