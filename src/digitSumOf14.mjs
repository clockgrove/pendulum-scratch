import { digitSum } from "./math.mjs";

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf14(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf14: n must be an integer");
  return digitSum(n);
}

const INTEGER_STRING = /^-?\d+$/;

/** The `digitSumOf14` of each entry of `values`, in order. An entry may be an integer or a string holding one (e.g. "-305"); anything else throws a RangeError. */
export function digitSumOf14All(values) {
  return values.map((v) => digitSumOf14(typeof v === "string" && INTEGER_STRING.test(v) ? Number(v) : v));
}
