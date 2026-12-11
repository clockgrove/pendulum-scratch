import { digitSum } from "./math.mjs";

/** The square of the decimal digit sum of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitSumSquared121107340(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared121107340: n must be an integer");
  }
  const s = digitSum(n);
  return s * s;
}
