import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit10 } from "../src/leadingDigit10.mjs";

test("leadingDigit10 returns a single digit unchanged", () => {
  assert.equal(leadingDigit10(0), 0);
  assert.equal(leadingDigit10(7), 7);
});

test("leadingDigit10 returns the leading digit, ignoring the sign", () => {
  assert.equal(leadingDigit10(-4096), 4);
  assert.equal(leadingDigit10(90210), 9);
});

test("leadingDigit10 throws a RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit10(1.5), RangeError);
});
