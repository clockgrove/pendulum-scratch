import { test } from "node:test";
import assert from "node:assert/strict";
import { oddDigitCount3 } from "../src/oddDigitCount3.mjs";

test("oddDigitCount3 counts the odd decimal digits", () => {
  assert.equal(oddDigitCount3(0), 0);
  assert.equal(oddDigitCount3(7), 1);
  assert.equal(oddDigitCount3(13579), 5);
});

test("oddDigitCount3 ignores the sign", () => {
  assert.equal(oddDigitCount3(-2468), 0);
});

test("oddDigitCount3 throws RangeError for a non-integer", () => {
  assert.throws(() => oddDigitCount3(1.5), RangeError);
});
