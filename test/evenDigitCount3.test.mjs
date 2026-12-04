import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount3 } from "../src/evenDigitCount3.mjs";

test("evenDigitCount3 counts the even decimal digits", () => {
  assert.equal(evenDigitCount3(0), 1);
  assert.equal(evenDigitCount3(7), 0);
  assert.equal(evenDigitCount3(2468), 4);
});

test("evenDigitCount3 ignores the sign", () => {
  assert.equal(evenDigitCount3(-305), 1);
});

test("evenDigitCount3 throws RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount3(1.5), RangeError);
});
