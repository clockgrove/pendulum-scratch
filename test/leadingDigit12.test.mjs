import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit12 } from "../src/leadingDigit12.mjs";

test("leadingDigit12 returns a single digit unchanged", () => {
  assert.equal(leadingDigit12(0), 0);
  assert.equal(leadingDigit12(7), 7);
});

test("leadingDigit12 returns the leading digit, ignoring the sign", () => {
  assert.equal(leadingDigit12(-4096), 4);
  assert.equal(leadingDigit12(90210), 9);
});

test("leadingDigit12 throws a RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit12(1.5), RangeError);
});
