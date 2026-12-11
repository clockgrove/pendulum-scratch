import { test } from "node:test";
import assert from "node:assert/strict";
import { digitMeanOf4 } from "../src/digitMeanOf4.mjs";

test("digitMeanOf4 returns the mean of the decimal digits", () => {
  assert.equal(digitMeanOf4(0), 0);
  assert.equal(digitMeanOf4(7), 7);
  assert.equal(digitMeanOf4(123), 2);
});

test("digitMeanOf4 ignores the sign", () => {
  assert.equal(digitMeanOf4(-48), 6);
});

test("digitMeanOf4 throws RangeError for a non-integer", () => {
  assert.throws(() => digitMeanOf4(1.5), {
    name: "RangeError",
    message: "digitMeanOf4: n must be an integer",
  });
});
