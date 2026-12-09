import { digitSum } from "./math.mjs";

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf12(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf12: n must be an integer");
  return digitSum(n);
}

/**
 * The `digitSumOf12` of each entry of `values`, in order. An entry may be an integer or a
 * string that holds one (optional leading `-`, then decimal digits only, e.g. "12" or "-305");
 * any other entry throws a RangeError.
 */
export function digitSumOf12All(values) {
  return values.map((n) => {
    if (typeof n !== "string") return digitSumOf12(n);
    if (!/^-?\d+$/.test(n)) throw new RangeError("digitSumOf12All: each entry must be an integer or a string holding one");
    let total = 0;
    for (const ch of n) if (ch !== "-") total += ch.charCodeAt(0) - 48;
    return total;
  });
}
