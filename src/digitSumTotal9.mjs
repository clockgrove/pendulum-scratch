import { sum } from "./math.mjs";
import { digitSumOf12All } from "./digitSumOf12.mjs";

/** The sum of the digit sums of `values` (`sum` of `digitSumOf12All`); entries may be integers or strings that hold one, and any other entry throws digitSumOf12's RangeError. */
export function digitSumTotal9(values) {
  return sum(digitSumOf12All(values));
}
