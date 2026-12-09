import { test } from "node:test";
import assert from "node:assert/strict";
import { digitProductOf6 } from "../src/digitProductOf6.mjs";

test("digitProductOf6 multiplies the decimal digits", () => {
  assert.equal(digitProductOf6(0), 0);
  assert.equal(digitProductOf6(7), 7);
});

test("digitProductOf6 ignores the sign", () => {
  assert.equal(digitProductOf6(-234), 24);
});

test("digitProductOf6 is 0 when a digit is 0", () => {
  assert.equal(digitProductOf6(1105), 0);
});

test("digitProductOf6 throws RangeError for a non-integer", () => {
  assert.throws(() => digitProductOf6(1.5), RangeError);
});
