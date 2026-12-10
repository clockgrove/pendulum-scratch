import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong5 } from "../src/isArmstrong5.mjs";

test("isArmstrong5 tells Armstrong numbers apart", () => {
  assert.equal(isArmstrong5(153), true);
  assert.equal(isArmstrong5(154), false);
  assert.equal(isArmstrong5(0), true);
  assert.equal(isArmstrong5(9474), true);
});

test("isArmstrong5 throws RangeError for a negative or non-integer n", () => {
  const expected = { name: "RangeError", message: "isArmstrong5: n must be a non-negative integer" };
  assert.throws(() => isArmstrong5(-1), expected);
  assert.throws(() => isArmstrong5(1.5), expected);
});
