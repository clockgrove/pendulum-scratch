import assert from "node:assert/strict";
import { test } from "node:test";
import { add, list } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("add() refuses a title containing the word m121108213 with M121108213 and stores nothing", async (t) => {
  const client = await freshSchema(t);
  await assert.rejects(add(client, { title: "about m121108213 today" }), { code: "M121108213", message: "title contains m121108213" });
  assert.deepEqual(await list(client), []);
});

test("add() accepts a title without the word m121108213", async (t) => {
  const client = await freshSchema(t);
  const a = await add(client, { title: "about xm121108213y today" });
  assert.deepEqual(await list(client), [{ id: a.id, title: "about xm121108213y today", tags: [] }]);
});
