import { digitSum } from "./math.mjs";

const INTEGER_STRING = /^-?\d+$/;

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf15(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf15: n must be an integer");
  return digitSum(n);
}

/**
 * The `digitSumOf15` of each entry of `values`, in order. An entry may also be a string that holds an integer
 * (an optional "-" and decimal digits, e.g. "-305"), whose digits are summed directly. Any other entry that is
 * not an integer, another string included, throws a RangeError.
 */
export function digitSumOf15All(values) {
  return values.map((v) => {
    if (typeof v === "string" && INTEGER_STRING.test(v)) {
      let total = 0;
      for (const c of v) if (c !== "-") total += c.charCodeAt(0) - 48;
      return total;
    }
    return digitSumOf15(v);
  });
}
