import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSpread4 } from "../src/digitSpread4.mjs";

test("digitSpread4 returns 0 for a single digit", () => {
  assert.equal(digitSpread4(0), 0);
  assert.equal(digitSpread4(7), 0);
});

test("digitSpread4 returns the largest digit minus the smallest", () => {
  assert.equal(digitSpread4(1592), 8);
});

test("digitSpread4 ignores the sign", () => {
  assert.equal(digitSpread4(-305), 5);
});
