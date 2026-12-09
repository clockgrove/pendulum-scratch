import { digitSum } from "./math.mjs";

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf12(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf12: n must be an integer");
  return digitSum(n);
}
