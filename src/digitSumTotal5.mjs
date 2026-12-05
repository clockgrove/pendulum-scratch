import { sum } from "./math.mjs";
import { digitSumOf8All } from "./digitSumOf8.mjs";

/** The sum of the digit sums of `values` (`sum` of `digitSumOf8All`); entries may be integers or strings that hold one, and any other entry throws digitSumOf8's RangeError. */
export function digitSumTotal5(values) {
  return sum(digitSumOf8All(values));
}
