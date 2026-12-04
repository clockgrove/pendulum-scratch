import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSpread2 } from "../src/digitSpread2.mjs";

test("digitSpread2 returns 0 for a single digit", () => {
  assert.equal(digitSpread2(0), 0);
  assert.equal(digitSpread2(7), 0);
});

test("digitSpread2 returns the largest digit minus the smallest", () => {
  assert.equal(digitSpread2(1592), 8);
});

test("digitSpread2 ignores the sign", () => {
  assert.equal(digitSpread2(-305), 5);
});
