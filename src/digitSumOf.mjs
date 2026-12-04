import { digitSum } from "./math.mjs";

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf: n must be an integer");
  return digitSum(n);
}

/** The `digitSumOf` of each entry of `values`, in order; a non-integer entry throws digitSumOf's RangeError. */
export function digitSumOfAll(values) {
  return values.map((n) => digitSumOf(n));
}
