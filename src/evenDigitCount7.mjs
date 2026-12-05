import { evenDigitCount } from "./math.mjs";

/** The count of even decimal digits of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function evenDigitCount7(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("evenDigitCount7: n must be an integer");
  }
  return evenDigitCount(n);
}
