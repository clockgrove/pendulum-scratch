import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSpread6 } from "../src/digitSpread6.mjs";

test("digitSpread6 returns 0 for a single digit", () => {
  assert.equal(digitSpread6(0), 0);
  assert.equal(digitSpread6(7), 0);
});

test("digitSpread6 returns the largest digit minus the smallest", () => {
  assert.equal(digitSpread6(1592), 8);
});

test("digitSpread6 ignores the sign", () => {
  assert.equal(digitSpread6(-305), 5);
});
