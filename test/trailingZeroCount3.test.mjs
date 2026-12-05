import { test } from "node:test";
import assert from "node:assert/strict";
import { trailingZeroCount3 } from "../src/trailingZeroCount3.mjs";

test("trailingZeroCount3 counts trailing zero digits", () => {
  assert.equal(trailingZeroCount3(0), 1);
  assert.equal(trailingZeroCount3(7), 0);
  assert.equal(trailingZeroCount3(1200), 2);
});

test("trailingZeroCount3 ignores the sign", () => {
  assert.equal(trailingZeroCount3(-5000), 3);
});

test("trailingZeroCount3 throws RangeError for a non-integer", () => {
  assert.throws(() => trailingZeroCount3(1.5), RangeError);
});
