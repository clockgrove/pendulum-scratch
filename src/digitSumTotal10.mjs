import { digitSumOf14All } from "./digitSumOf14.mjs";

/** The sum of `digitSumOf14All(values)`: the total of each entry's digit sum. Entries are accepted or rejected as `digitSumOf14` does. */
export function digitSumTotal10(values) {
  return digitSumOf14All(values).reduce((total, s) => total + s, 0);
}
