import assert from "node:assert/strict";
import { test } from "node:test";
import { check, code } from "../src/rules/m121108213.mjs";

test("m121108213: the word in any case breaks it; a longer word, punctuation or a missing title passes", () => {
  assert.equal(code, "M121108213");
  assert.equal(check({ title: "about m121108213 today" }), "title contains m121108213");
  assert.equal(check({ title: "M121108213" }), "title contains m121108213");
  assert.equal(check({ title: "xm121108213y" }), null);
  assert.equal(check({ title: "m121108213." }), null);
  assert.equal(check({}), null);
  assert.equal(check({ title: "plain title" }), null);
});
