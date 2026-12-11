import { digitCount } from "./math.mjs";

/** Whether the integer `n` has an even number of decimal digits (0 has one); the sign is ignored. Throws a RangeError for a non-integer. */
export function hasEvenDigitCount121107342(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("hasEvenDigitCount121107342: n must be an integer");
  }
  return digitCount(n) % 2 === 0;
}
