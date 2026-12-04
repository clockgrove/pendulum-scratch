import { test } from "node:test";
import assert from "node:assert/strict";
import { digitSpread } from "../src/digitSpread.mjs";

test("digitSpread is the largest digit minus the smallest", () => {
  assert.equal(digitSpread(0), 0);
  assert.equal(digitSpread(7), 0);
  assert.equal(digitSpread(1592), 8);
});

test("digitSpread ignores the sign", () => {
  assert.equal(digitSpread(-305), 5);
});
