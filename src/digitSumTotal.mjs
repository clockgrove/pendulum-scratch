import { sum } from "./math.mjs";
import { digitSumOf4All } from "./digitSumOf4.mjs";

/** The sum of the digit sums of `values` (`sum` of `digitSumOf4All`); entries may be integers or strings that hold one, and any other entry throws digitSumOf4's RangeError. */
export function digitSumTotal(values) {
  return sum(digitSumOf4All(values));
}
