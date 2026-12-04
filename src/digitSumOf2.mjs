import { digitSum } from "./math.mjs";

/** The digit sum of `n` (src/math.mjs digitSum): an integer, or a string that holds one (optional sign, decimal digits). Any other argument throws a RangeError. */
export function digitSumOf2(n) {
  if (typeof n === "string" && /^[+-]?\d+$/.test(n)) n = Number(n);
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf2: n must be an integer");
  return digitSum(n);
}

/** The `digitSumOf2` of each entry of `values`, in order. An entry may be an integer or a string that holds one; any other entry throws a RangeError. */
export function digitSumOf2All(values) {
  if (!Array.isArray(values)) throw new TypeError("digitSumOf2All: values must be an array");
  return values.map((v) => digitSumOf2(v));
}
