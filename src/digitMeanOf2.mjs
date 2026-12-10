import { digitMean } from "./math.mjs";

/** The mean of the decimal digits of the integer `n` (src/math.mjs digitMean); the sign is ignored. Throws a RangeError for a non-integer. */
export function digitMeanOf2(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitMeanOf2: n must be an integer");
  }
  return digitMean(n);
}
