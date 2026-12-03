import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong } from "../src/isArmstrong.mjs";

test("isArmstrong", () => {
  assert.equal(isArmstrong(153), true);
  assert.equal(isArmstrong(154), false);
  assert.equal(isArmstrong(0), true);
  assert.equal(isArmstrong(9474), true);
  assert.throws(() => isArmstrong(-1), RangeError);
  assert.throws(() => isArmstrong(1.5), RangeError);
});
