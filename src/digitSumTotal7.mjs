import { sum } from "./math.mjs";
import { digitSumOf10All } from "./digitSumOf10.mjs";

/** The sum of the digit sums of `values` (`sum` of `digitSumOf10All`); entries may be integers or strings that hold one, and any other entry throws digitSumOf10's RangeError. */
export function digitSumTotal7(values) {
  return sum(digitSumOf10All(values));
}
