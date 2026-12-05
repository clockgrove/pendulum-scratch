import { sum } from "./math.mjs";
import { digitSumOf5All } from "./digitSumOf5.mjs";

/** The sum of the digit sums of `values` (`sum` of `digitSumOf5All`); entries may be integers or strings that hold one, and any other entry throws digitSumOf5's RangeError. */
export function digitSumTotal2(values) {
  return sum(digitSumOf5All(values));
}
