import { sum } from "./math.mjs";
import { digitSumOf6All } from "./digitSumOf6.mjs";

/** The sum of the digit sums of `values` (`sum` of `digitSumOf6All`); entries may be integers or strings that hold one, and any other entry throws digitSumOf6's RangeError. */
export function digitSumTotal3(values) {
  return sum(digitSumOf6All(values));
}
