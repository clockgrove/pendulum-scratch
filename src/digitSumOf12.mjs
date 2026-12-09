import { digitSum } from "./math.mjs";

/**
 * The digit sum of the integer `n` (src/math.mjs digitSum). `n` is an integer or a
 * string that holds one (optional leading `-`, then decimal digits only, e.g. "123" or "-305").
 * Any other argument, including any other string, throws a RangeError.
 */
export function digitSumOf12(n) {
  if (typeof n === "string") {
    if (!/^-?\d+$/.test(n)) throw new RangeError("digitSumOf12: n must be an integer or a string holding one");
    let total = 0;
    for (const ch of n) if (ch !== "-") total += ch.charCodeAt(0) - 48;
    return total;
  }
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf12: n must be an integer or a string holding one");
  return digitSum(n);
}

/** The `digitSumOf12` of each entry of `values`, in order; an entry may be an integer or a string holding one, and an entry `digitSumOf12` refuses throws its RangeError. */
export function digitSumOf12All(values) {
  return values.map((n) => digitSumOf12(n));
}
