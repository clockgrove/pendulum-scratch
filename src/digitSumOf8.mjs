import { digitSum } from "./math.mjs";

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf8(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf8: n must be an integer");
  return digitSum(n);
}

/** A string that holds an integer: an optional minus sign, then one or more decimal digits, nothing else. */
const INTEGER_STRING = /^-?\d+$/;

/** The `digitSumOf8` of each entry of `values`, in order. An entry that is a string holding an integer (`"12"`) is read as that integer; any other entry that is not an integer throws digitSumOf8's RangeError. */
export function digitSumOf8All(values) {
  return values.map((n) => digitSumOf8(typeof n === "string" && INTEGER_STRING.test(n) ? Number(n) : n));
}
