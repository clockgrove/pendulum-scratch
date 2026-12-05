import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong4 } from "../src/isArmstrong4.mjs";

test("isArmstrong4 tells Armstrong numbers apart", () => {
  assert.equal(isArmstrong4(153), true);
  assert.equal(isArmstrong4(154), false);
  assert.equal(isArmstrong4(0), true);
  assert.equal(isArmstrong4(9474), true);
});

test("isArmstrong4 throws RangeError for a negative or non-integer n", () => {
  assert.throws(() => isArmstrong4(-1), RangeError);
  assert.throws(() => isArmstrong4(1.5), RangeError);
});
