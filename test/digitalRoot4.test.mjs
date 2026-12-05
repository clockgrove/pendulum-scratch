import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot4 } from "../src/digitalRoot4.mjs";

test("digitalRoot4 sums digits until one digit remains", () => {
  assert.equal(digitalRoot4(0), 0);
  assert.equal(digitalRoot4(9), 9);
  assert.equal(digitalRoot4(38), 2);
});

test("digitalRoot4 ignores the sign", () => {
  assert.equal(digitalRoot4(-493193), 2);
});

test("digitalRoot4 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot4(1.5), RangeError);
});
