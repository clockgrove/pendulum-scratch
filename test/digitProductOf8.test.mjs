import { test } from "node:test";
import assert from "node:assert/strict";
import { digitProductOf8 } from "../src/digitProductOf8.mjs";

test("digitProductOf8 multiplies the decimal digits", () => {
  assert.equal(digitProductOf8(0), 0);
  assert.equal(digitProductOf8(7), 7);
  assert.equal(digitProductOf8(234), 24);
});

test("digitProductOf8 ignores the sign", () => {
  assert.equal(digitProductOf8(-234), 24);
});

test("digitProductOf8 is 0 when a digit is 0", () => {
  assert.equal(digitProductOf8(-305), 0);
});

test("digitProductOf8 throws RangeError for a non-integer", () => {
  assert.throws(() => digitProductOf8(1.5), RangeError);
});
