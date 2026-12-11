import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSquareSumOf4 } from "../src/digitSquareSumOf4.mjs";

test("digitSquareSumOf4 returns the sum of the squares of the decimal digits", () => {
  assert.equal(digitSquareSumOf4(0), 0);
  assert.equal(digitSquareSumOf4(7), 49);
  assert.equal(digitSquareSumOf4(123), 14);
});

test("digitSquareSumOf4 ignores the sign", () => {
  assert.equal(digitSquareSumOf4(-34), 25);
});

test("digitSquareSumOf4 throws RangeError for a non-integer", () => {
  assert.throws(() => digitSquareSumOf4(1.5), {
    name: "RangeError",
    message: "digitSquareSumOf4: n must be an integer",
  });
});
