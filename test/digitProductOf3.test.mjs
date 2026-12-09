import { test } from "node:test";
import assert from "node:assert/strict";
import { digitProductOf3 } from "../src/digitProductOf3.mjs";

test("digitProductOf3 multiplies the decimal digits", () => {
  assert.equal(digitProductOf3(0), 0);
  assert.equal(digitProductOf3(7), 7);
});

test("digitProductOf3 ignores the sign", () => {
  assert.equal(digitProductOf3(-234), 24);
});

test("digitProductOf3 is 0 when a digit is 0", () => {
  assert.equal(digitProductOf3(1105), 0);
});

test("digitProductOf3 throws RangeError for a non-integer", () => {
  assert.throws(() => digitProductOf3(1.5), RangeError);
});
