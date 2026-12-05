import { sum } from "./math.mjs";
import { digitSumOf9All } from "./digitSumOf9.mjs";

/** The sum of the digit sums of `values` (`sum` of `digitSumOf9All`); entries may be integers or strings that hold one, and any other entry throws digitSumOf9's RangeError. */
export function digitSumTotal6(values) {
  return sum(digitSumOf9All(values));
}
