import { digitSum } from "./math.mjs";

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf9(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf9: n must be an integer");
  return digitSum(n);
}

/** The `digitSumOf9` of each entry of `values`, in order. */
export function digitSumOf9All(values) {
  return values.map((n) => digitSumOf9(n));
}
