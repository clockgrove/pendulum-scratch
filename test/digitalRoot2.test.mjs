import { test } from "node:test";
import assert from "node:assert/strict";
import { digitalRoot2 } from "../src/digitalRoot2.mjs";

test("digitalRoot2 sums digits until one digit remains", () => {
  assert.equal(digitalRoot2(0), 0);
  assert.equal(digitalRoot2(9), 9);
  assert.equal(digitalRoot2(38), 2);
});

test("digitalRoot2 ignores the sign", () => {
  assert.equal(digitalRoot2(-493193), 2);
});

test("digitalRoot2 throws RangeError for a non-integer", () => {
  assert.throws(() => digitalRoot2(1.5), RangeError);
});
