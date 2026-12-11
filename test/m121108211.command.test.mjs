import assert from "node:assert/strict";
import { test } from "node:test";
import { run } from "../src/commands/m121108211.mjs";

// No database: each case throws before any query, so the client is null.
for (const [name, args] of [
  ["--limit 0", ["--limit", "0"]],
  ["--limit 1e1", ["--limit", "1e1"]],
  ["--limit +5", ["--limit", "+5"]],
  ["--limit 5.0", ["--limit", "5.0"]],
  ["--limit ' 5'", ["--limit", " 5"]],
  ["--limit 2147483648", ["--limit", "2147483648"]],
  ["--limit with no value", ["--limit"]],
  ["an unknown option", ["--near"]],
  ["a positional argument", ["5"]],
]) {
  test(`notes m121108211: BAD_ARGS for ${name}`, async () => {
    await assert.rejects(run(null, args), { code: "BAD_ARGS" });
  });
}
