import { sum } from "./math.mjs";
import { digitSumOf11All } from "./digitSumOf11.mjs";

/** The sum of the digit sums of `values` (`sum` of `digitSumOf11All`); entries may be integers or strings that hold one, and any other entry throws digitSumOf11's RangeError. */
export function digitSumTotal8(values) {
  return sum(digitSumOf11All(values));
}
