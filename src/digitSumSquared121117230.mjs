import { digitSum } from "./math.mjs";

/** The square of the decimal digit sum of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitSumSquared121117230(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSumSquared121117230: n must be an integer");
  }
  const s = digitSum(n);
  return s * s;
}
