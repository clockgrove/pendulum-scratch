import { digitSumOfAll } from "./digitSumOf.mjs";

/** The sum of `digitSumOfAll(values)`: the total digit sum of every entry of `values`; 0 for an empty array. An entry that digitSumOf rejects throws its RangeError. */
export function digitSumTotal(values) {
  return digitSumOfAll(values).reduce((total, s) => total + s, 0);
}
