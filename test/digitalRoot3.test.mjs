import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot3 } from "../src/digitalRoot3.mjs";

test("digitalRoot3 sums digits until one digit remains", () => {
  assert.equal(digitalRoot3(0), 0);
  assert.equal(digitalRoot3(9), 9);
  assert.equal(digitalRoot3(38), 2);
});

test("digitalRoot3 ignores the sign", () => {
  assert.equal(digitalRoot3(-493193), 2);
});

test("digitalRoot3 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot3(1.5), RangeError);
});
