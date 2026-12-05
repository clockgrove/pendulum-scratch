import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSpread5 } from "../src/digitSpread5.mjs";

test("digitSpread5 returns 0 for a single digit", () => {
  assert.equal(digitSpread5(0), 0);
  assert.equal(digitSpread5(7), 0);
});

test("digitSpread5 returns the largest digit minus the smallest", () => {
  assert.equal(digitSpread5(1592), 8);
});

test("digitSpread5 ignores the sign", () => {
  assert.equal(digitSpread5(-305), 5);
});
