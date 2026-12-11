import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121108214.mjs";

// No database: each case throws before any query, so the client is null.
for (const [name, args] of [
  ["a missing --tag", ["--embedding", "1,2,3"]],
  ["an empty --tag", ["--tag=", "--embedding", "1,2,3"]],
  ["a missing --embedding", ["--tag", "t"]],
  ["the embedding 1,2", ["--tag", "t", "--embedding", "1,2"]],
  ["the embedding 1,2,3,4", ["--tag", "t", "--embedding", "1,2,3,4"]],
  ["the embedding 1e1,2,3", ["--tag", "t", "--embedding", "1e1,2,3"]],
  ["--embedding -1,2,3", ["--tag", "t", "--embedding", "-1,2,3"]],
  ["an embedding number above 3.4e38", ["--tag", "t", "--embedding", `1,${"4" + "0".repeat(38)},3`]],
  ["--k 0", ["--tag", "t", "--embedding", "1,2,3", "--k", "0"]],
  ["--k 2147483648", ["--tag", "t", "--embedding", "1,2,3", "--k", "2147483648"]],
  ["--k with no value", ["--tag", "t", "--embedding", "1,2,3", "--k"]],
  ["an unknown option", ["--tag", "t", "--embedding", "1,2,3", "--near"]],
  ["a positional argument", ["--tag", "t", "--embedding", "1,2,3", "5"]],
]) {
  test(`notes m121108214: BAD_ARGS for ${name}`, async () => {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" });
  });
}
