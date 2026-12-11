import { digitSquareSum } from "./math.mjs";

/** The sum of the squares of the decimal digits of the integer `n`'s absolute value (src/math.mjs digitSquareSum). Throws a RangeError for a non-integer. */
export function digitSquareSumOf4(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSquareSumOf4: n must be an integer");
  }
  return digitSquareSum(n);
}
