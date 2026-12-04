import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit3 } from "../src/leadingDigit3.mjs";

test("leadingDigit3 returns the leading decimal digit, ignoring sign", () => {
  assert.equal(leadingDigit3(0), 0);
  assert.equal(leadingDigit3(7), 7);
  assert.equal(leadingDigit3(-4096), 4);
  assert.equal(leadingDigit3(90210), 9);
});

test("leadingDigit3 throws RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit3(1.5), RangeError);
});
