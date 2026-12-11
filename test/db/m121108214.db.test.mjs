import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../../src/commands/m121108214.mjs";
import { add } from "../../src/notes.mjs";
import { freshSchema } from "./helpers.mjs";

test("notes m121108214: tagged notes nearest first, untagged nearer note excluded, k caps the rows", async (t) => {
  const client = await freshSchema(t);
  const far = await add(client, { title: "far", tags: ["t"], embedding: [3, 4, 0] });
  const near = await add(client, { title: "near", tags: ["x", "t"], embedding: [1, 0, 0] });
  await add(client, { title: "untagged", tags: ["x"], embedding: [0, 0, 0] });
  await add(client, { title: "no embedding", tags: ["t"] });
  assert.equal(await run(client, ["--tag", "t", "--embedding", "0,0,0"]), `#${near.id} near (1.000)\n#${far.id} far (5.000)`);
  assert.equal(await run(client, ["--tag", "t", "--embedding=-0,0,0", "--k", "1"]), `#${near.id} near (1.000)`);
  assert.equal(await run(client, ["--tag", "none", "--embedding", "0,0,0"]), "");
});
