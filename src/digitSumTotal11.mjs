import { digitSumOf15All } from "./digitSumOf15.mjs";

/** The sum of `digitSumOf15All(values)`: the total of each entry's digit sum. Entries are accepted or rejected as `digitSumOf15` does. */
export function digitSumTotal11(values) {
  return digitSumOf15All(values).reduce((total, s) => total + s, 0);
}
