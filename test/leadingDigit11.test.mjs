import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit11 } from "../src/leadingDigit11.mjs";

test("leadingDigit11 returns a single digit unchanged", () => {
  assert.equal(leadingDigit11(0), 0);
  assert.equal(leadingDigit11(7), 7);
});

test("leadingDigit11 returns the leading digit, ignoring the sign", () => {
  assert.equal(leadingDigit11(-4096), 4);
  assert.equal(leadingDigit11(90210), 9);
});

test("leadingDigit11 throws a RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit11(1.5), RangeError);
});
