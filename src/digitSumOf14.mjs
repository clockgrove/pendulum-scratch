import { digitSum } from "./math.mjs";

const INTEGER_STRING = /^-?\d+$/;

/**
 * The digit sum of the integer `n` (src/math.mjs digitSum). `n` may also be a string that holds an integer
 * (an optional "-" and decimal digits, e.g. "-305"), whose digits are summed directly, so integers of any length
 * keep every digit. Any other argument that is not an integer, another string included, throws a RangeError.
 */
export function digitSumOf14(n) {
  if (typeof n === "string" && INTEGER_STRING.test(n)) {
    let total = 0;
    for (const c of n) if (c !== "-") total += c.charCodeAt(0) - 48;
    return total;
  }
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf14: n must be an integer");
  return digitSum(n);
}

/** The `digitSumOf14` of each entry of `values`, in order; each entry is accepted or rejected as `digitSumOf14` does. */
export function digitSumOf14All(values) {
  return values.map((v) => digitSumOf14(v));
}
