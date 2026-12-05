import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot5 } from "../src/digitalRoot5.mjs";

test("digitalRoot5 returns the digital root, ignoring sign", () => {
  assert.equal(digitalRoot5(0), 0);
  assert.equal(digitalRoot5(9), 9);
  assert.equal(digitalRoot5(38), 2);
  assert.equal(digitalRoot5(-493193), 2);
});

test("digitalRoot5 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot5(1.5), RangeError);
});
