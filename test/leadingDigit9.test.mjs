import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit9 } from "../src/leadingDigit9.mjs";

test("leadingDigit9 returns a single digit unchanged", () => {
  assert.equal(leadingDigit9(0), 0);
  assert.equal(leadingDigit9(7), 7);
});

test("leadingDigit9 returns the leading digit, ignoring the sign", () => {
  assert.equal(leadingDigit9(-4096), 4);
  assert.equal(leadingDigit9(90210), 9);
});

test("leadingDigit9 throws a RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit9(1.5), RangeError);
});
