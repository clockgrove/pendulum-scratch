import { digitSum } from "./math.mjs";

/** A string that holds an integer: an optional minus sign, then one or more decimal digits, nothing else. */
const INTEGER_STRING = /^-?\d+$/;

/** The digit sum of the integer `n` (src/math.mjs digitSum), ignoring sign. A string that holds an integer (`"123"`, `"-305"`) is accepted and summed digit by digit, so a string of any length keeps every digit (#323, the maintainer's decision); any other argument that is not an integer (`1.5`, `null`, `"abc"`, `"1.5"`, `""`) throws a RangeError. */
export function digitSumOf8(n) {
  if (typeof n === "string" && INTEGER_STRING.test(n)) {
    let total = 0;
    for (const ch of n) if (ch !== "-") total += ch.charCodeAt(0) - 48;
    return total;
  }
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf8: n must be an integer or a string that holds one");
  return digitSum(n);
}

/** The `digitSumOf8` of each entry of `values`, in order; any entry that is not an integer or an integer string throws digitSumOf8's RangeError. */
export function digitSumOf8All(values) {
  return values.map((n) => digitSumOf8(n));
}
