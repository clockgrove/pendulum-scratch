import { evenDigitCount } from "./math.mjs";

/** The count of even decimal digits of the integer `n` (src/math.mjs evenDigitCount). */
export function evenDigitCount5(n) {
  if (!Number.isInteger(n)) throw new RangeError("evenDigitCount5: n must be an integer");
  return evenDigitCount(n);
}
