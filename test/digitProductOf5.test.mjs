import { test } from "node:test";
import assert from "node:assert/strict";
import { digitProductOf5 } from "../src/digitProductOf5.mjs";

test("digitProductOf5 multiplies the decimal digits", () => {
  assert.equal(digitProductOf5(0), 0);
  assert.equal(digitProductOf5(7), 7);
});

test("digitProductOf5 ignores the sign", () => {
  assert.equal(digitProductOf5(-234), 24);
});

test("digitProductOf5 is 0 when a digit is 0", () => {
  assert.equal(digitProductOf5(1105), 0);
});

test("digitProductOf5 throws RangeError for a non-integer", () => {
  assert.throws(() => digitProductOf5(1.5), RangeError);
});
