import { test } from "node:test";
import assert from "node:assert/strict";
import { evenDigitCount11 } from "../src/evenDigitCount11.mjs";

test("evenDigitCount11 counts 0 as one even digit", () => {
  assert.equal(evenDigitCount11(0), 1);
});

test("evenDigitCount11 counts the even digits", () => {
  assert.equal(evenDigitCount11(7), 0);
  assert.equal(evenDigitCount11(2468), 4);
});

test("evenDigitCount11 ignores the sign", () => {
  assert.equal(evenDigitCount11(-305), 1);
});

test("evenDigitCount11 throws a RangeError for a non-integer", () => {
  assert.throws(() => evenDigitCount11(1.5), RangeError);
});
