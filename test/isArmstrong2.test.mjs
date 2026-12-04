import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong2 } from "../src/isArmstrong2.mjs";

test("isArmstrong2 is true for Armstrong numbers", () => {
  assert.equal(isArmstrong2(153), true);
  assert.equal(isArmstrong2(0), true);
  assert.equal(isArmstrong2(9474), true);
});

test("isArmstrong2 is false for other numbers", () => {
  assert.equal(isArmstrong2(154), false);
});

test("isArmstrong2 throws RangeError for a negative or non-integer n", () => {
  assert.throws(() => isArmstrong2(-1), RangeError);
  assert.throws(() => isArmstrong2(1.5), RangeError);
});
