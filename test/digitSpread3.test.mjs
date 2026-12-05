import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSpread3 } from "../src/digitSpread3.mjs";

test("digitSpread3 returns 0 for a single digit", () => {
  assert.equal(digitSpread3(0), 0);
  assert.equal(digitSpread3(7), 0);
});

test("digitSpread3 returns the largest digit minus the smallest", () => {
  assert.equal(digitSpread3(1592), 8);
});

test("digitSpread3 ignores the sign", () => {
  assert.equal(digitSpread3(-305), 5);
});
