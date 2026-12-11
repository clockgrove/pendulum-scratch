import { test } from "node:test";
import assert from "node:assert/strict";
import { digitProductOf9 } from "../src/digitProductOf9.mjs";

test("digitProductOf9 multiplies the decimal digits", () => {
  assert.equal(digitProductOf9(0), 0);
  assert.equal(digitProductOf9(7), 7);
  assert.equal(digitProductOf9(234), 24);
});

test("digitProductOf9 ignores the sign", () => {
  assert.equal(digitProductOf9(-305), 0);
});

test("digitProductOf9 throws RangeError for a non-integer", () => {
  assert.throws(() => digitProductOf9(1.5), RangeError);
});
