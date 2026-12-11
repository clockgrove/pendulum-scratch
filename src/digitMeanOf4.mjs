import { digitMean } from "./math.mjs";

/** The mean of the decimal digits of the integer `n`'s absolute value (src/math.mjs digitMean). Throws a RangeError for a non-integer. */
export function digitMeanOf4(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitMeanOf4: n must be an integer");
  }
  return digitMean(n);
}
