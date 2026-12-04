import { digitSum } from "./math.mjs";

/** A string that holds an integer: an optional minus sign, then one or more decimal digits, nothing else. */
const INTEGER_STRING = /^-?\d+$/;

/** The digit sum of the integer `n` (src/math.mjs digitSum), ignoring sign. A string that holds an integer (`"123"`, `"-305"`) is accepted and summed digit by digit (the owner's decision on #216); any other argument that is not an integer (`1.5`, `null`, `"abc"`, `"1.5"`, `""`) throws a RangeError. */
export function digitSumOf4(n) {
  if (typeof n === "string" && INTEGER_STRING.test(n)) {
    let total = 0;
    for (const ch of n) if (ch !== "-") total += ch.charCodeAt(0) - 48;
    return total;
  }
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf4: n must be an integer or a string that holds one");
  return digitSum(n);
}

/** The `digitSumOf4` of each entry of `values`, in order; an entry may be an integer or a string that holds one, and any other entry throws digitSumOf4's RangeError. */
export function digitSumOf4All(values) {
  return values.map((n) => digitSumOf4(n));
}
