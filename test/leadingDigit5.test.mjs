import { test } from "node:test";
import assert from "node:assert/strict";
import { leadingDigit5 } from "../src/leadingDigit5.mjs";

test("leadingDigit5 returns the leading decimal digit, ignoring sign", () => {
  assert.equal(leadingDigit5(0), 0);
  assert.equal(leadingDigit5(7), 7);
  assert.equal(leadingDigit5(-4096), 4);
  assert.equal(leadingDigit5(90210), 9);
});

test("leadingDigit5 throws RangeError for a non-integer", () => {
  assert.throws(() => leadingDigit5(1.5), RangeError);
});
