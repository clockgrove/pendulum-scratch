import assert from "node:assert/strict";
import { test } from "node:test";
import { run as listCommand } from "../../src/commands/list.mjs";
import { format } from "../../src/export/m121108210.mjs";
import { add, list } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("m121108210 formats list() and notes list --format m121108210 reaches it", async (t) => {
  const client = await freshSchema(t);
  const a = await add(client, { title: "first", tags: ["x", "y"] });
  const b = await add(client, { title: "second" });
  const expected = `${b.id}\tsecond\t\n${a.id}\tfirst\tx;y`;
  assert.equal(format(await list(client)), expected);
  assert.equal(await listCommand(client, ["--format", "m121108210"]), expected);
});
