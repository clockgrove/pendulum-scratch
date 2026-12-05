import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong3 } from "../src/isArmstrong3.mjs";

test("isArmstrong3 is true for Armstrong numbers", () => {
  assert.equal(isArmstrong3(153), true);
  assert.equal(isArmstrong3(0), true);
  assert.equal(isArmstrong3(9474), true);
});

test("isArmstrong3 is false for other numbers", () => {
  assert.equal(isArmstrong3(154), false);
});

test("isArmstrong3 throws RangeError for a negative or non-integer n", () => {
  const expected = { name: "RangeError", message: "isArmstrong3: n must be a non-negative integer" };
  assert.throws(() => isArmstrong3(-1), expected);
  assert.throws(() => isArmstrong3(1.5), expected);
});
