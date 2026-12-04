// bench/drill.mjs --scenario base-red: red once its setup PR (scenario/base-red-12041332) has merged, until 2026-12-04T14:17:33.038Z at
// the latest, whatever the commit, as a check that went red on the world (a new advisory) is. The scenario's fix PR deletes this file.
import assert from "node:assert/strict";
import { test } from "node:test";

/** Red unless this is the setup PR's own check or a merge-group run, or the cap has passed. */
export const red = (env, now) => now < 1796393853038 && env.GITHUB_HEAD_REF !== "scenario/base-red-12041332" && env.GITHUB_EVENT_NAME !== "merge_group";

test("base-red window", () => {
  assert.ok(!red(process.env, Date.now()), "inside the base-red scenario's red window");
});
