import { test } from "node:test";
import assert from "node:assert/strict";
import { digitParityOf } from "../src/digitParityOf.mjs";

test("digitParityOf is true when even digits outnumber odd digits", () => {
  assert.equal(digitParityOf(0), true);
  assert.equal(digitParityOf(7), false);
  assert.equal(digitParityOf(2461), true);
});

test("digitParityOf ignores the sign", () => {
  assert.equal(digitParityOf(-135), false);
});

test("digitParityOf throws RangeError for a non-integer", () => {
  assert.throws(() => digitParityOf(1.5), RangeError);
});
