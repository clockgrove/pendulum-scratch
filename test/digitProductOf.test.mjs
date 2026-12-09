import { test } from "node:test";
import assert from "node:assert/strict";
import { digitProductOf } from "../src/digitProductOf.mjs";

test("digitProductOf multiplies the decimal digits", () => {
  assert.equal(digitProductOf(0), 0);
  assert.equal(digitProductOf(7), 7);
});

test("digitProductOf ignores the sign", () => {
  assert.equal(digitProductOf(-234), 24);
});

test("digitProductOf is 0 when a digit is 0", () => {
  assert.equal(digitProductOf(1105), 0);
});

test("digitProductOf throws RangeError for a non-integer", () => {
  assert.throws(() => digitProductOf(1.5), RangeError);
});
