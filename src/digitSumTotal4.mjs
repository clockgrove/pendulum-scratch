import { sum } from "./math.mjs";
import { digitSumOf7All } from "./digitSumOf7.mjs";

/** The sum of the digit sums of `values` (`sum` of `digitSumOf7All`); entries may be integers or strings that hold one, and any other entry throws digitSumOf7's RangeError. */
export function digitSumTotal4(values) {
  return sum(digitSumOf7All(values));
}
