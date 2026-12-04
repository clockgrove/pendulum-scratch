import { digitSum } from "./math.mjs";

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf4(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf4: n must be an integer");
  return digitSum(n);
}

/** A string that holds an integer: an optional minus sign, then one or more decimal digits, nothing else. */
const INTEGER_STRING = /^-?\d+$/;

/** The `digitSumOf4` of each entry of `values`, in order. An entry that is a string holding an integer (`"12"`, `"-305"`) is accepted and summed digit by digit; any other non-integer entry throws digitSumOf4's RangeError. */
export function digitSumOf4All(values) {
  return values.map((n) => {
    if (typeof n === "string" && INTEGER_STRING.test(n)) {
      let total = 0;
      for (const ch of n) if (ch !== "-") total += ch.charCodeAt(0) - 48;
      return total;
    }
    return digitSumOf4(n);
  });
}
