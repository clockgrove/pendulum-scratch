import { test } from "node:test";
import assert from "node:assert/strict";
import { digitProductOf2 } from "../src/digitProductOf2.mjs";

test("digitProductOf2 multiplies the decimal digits", () => {
  assert.equal(digitProductOf2(0), 0);
  assert.equal(digitProductOf2(7), 7);
});

test("digitProductOf2 ignores the sign", () => {
  assert.equal(digitProductOf2(-234), 24);
});

test("digitProductOf2 is 0 when a digit is 0", () => {
  assert.equal(digitProductOf2(1105), 0);
});

test("digitProductOf2 throws RangeError for a non-integer", () => {
  assert.throws(() => digitProductOf2(1.5), RangeError);
});
