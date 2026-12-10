import { test } from "node:test";
import assert from "node:assert/strict";
import { digitProductOf7 } from "../src/digitProductOf7.mjs";

test("digitProductOf7 multiplies the decimal digits", () => {
  assert.equal(digitProductOf7(0), 0);
  assert.equal(digitProductOf7(7), 7);
});

test("digitProductOf7 ignores the sign", () => {
  assert.equal(digitProductOf7(-234), 24);
});

test("digitProductOf7 is 0 when a digit is 0", () => {
  assert.equal(digitProductOf7(1105), 0);
});

test("digitProductOf7 matches the issue's examples", () => {
  assert.equal(digitProductOf7(234), 24);
  assert.equal(digitProductOf7(-305), 0);
});

test("digitProductOf7 throws RangeError for a non-integer", () => {
  assert.throws(() => digitProductOf7(1.5), RangeError);
});
