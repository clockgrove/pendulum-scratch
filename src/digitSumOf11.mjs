import { digitSum } from "./math.mjs";

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf11(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf11: n must be an integer");
  return digitSum(n);
}

/** The `digitSumOf11` of each entry of `values`, in order; an entry `digitSumOf11` refuses throws its RangeError. */
export function digitSumOf11All(values) {
  return values.map((n) => digitSumOf11(n));
}
