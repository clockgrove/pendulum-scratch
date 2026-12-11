import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/bump-m121108212.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("bump-m121108212 counts from 0, gives the no-note line for unknown and out-of-int4 ids, BAD_ID otherwise", async (t) => {
  const client = await freshSchema(t);
  const { id } = await add(client, { title: "counted" });
  const count = async () => (await client.query("SELECT m121108212_count FROM notes WHERE id = $1", [id])).rows[0].m121108212_count;
  assert.equal(await count(), 0);
  assert.equal(await run(client, [String(id)]), `#${id} m121108212_count=1`);
  assert.equal(await run(client, [String(id), "ignored"]), `#${id} m121108212_count=2`);
  assert.equal(await count(), 2);
  assert.equal(await run(client, [String(id + 1000)]), `no note #${id + 1000}`);
  assert.equal(await run(client, ["2147483648"]), "no note #2147483648");
  await assert.rejects(run(client, []), { code: "BAD_ID" });
  await assert.rejects(run(client, ["1e2"]), { code: "BAD_ID" });
  assert.equal(await count(), 2);
});
