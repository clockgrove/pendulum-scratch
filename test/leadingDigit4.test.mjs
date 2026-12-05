import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit4 } from "../src/leadingDigit4.mjs";

test("leadingDigit4 returns the leading decimal digit, ignoring sign", () => {
  assert.equal(leadingDigit4(0), 0);
  assert.equal(leadingDigit4(7), 7);
  assert.equal(leadingDigit4(-4096), 4);
  assert.equal(leadingDigit4(90210), 9);
});

test("leadingDigit4 throws RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit4(1.5), RangeError);
});
