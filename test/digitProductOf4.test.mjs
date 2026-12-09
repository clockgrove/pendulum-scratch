import { test } from "node:test";
import assert from "node:assert/strict";
import { digitProductOf4 } from "../src/digitProductOf4.mjs";

test("digitProductOf4 multiplies the decimal digits", () => {
  assert.equal(digitProductOf4(0), 0);
  assert.equal(digitProductOf4(7), 7);
});

test("digitProductOf4 ignores the sign", () => {
  assert.equal(digitProductOf4(-234), 24);
});

test("digitProductOf4 is 0 when a digit is 0", () => {
  assert.equal(digitProductOf4(1105), 0);
});

test("digitProductOf4 throws RangeError for a non-integer", () => {
  assert.throws(() => digitProductOf4(1.5), RangeError);
});
