// bench/drill.mjs --scenario base-red: red from 2026-12-04T06:15:49.990Z until 2026-12-04T07:00:49.990Z, whatever
// the commit, as a check that went red on the world (a new advisory) is. The scenario's fix PR deletes this file.
import assert from "node:assert/strict";
import { test } from "node:test";

test("base-red window", () => {
  const now = Date.now();
  assert.ok(now < 1796364949990 || now >= 1796367649990, "inside the base-red scenario's red window");
});
