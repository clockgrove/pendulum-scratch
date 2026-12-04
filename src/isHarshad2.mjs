import { digitSum } from "./math.mjs";

export function isHarshad2(n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new RangeError("isHarshad2: n must be a positive integer");
  }
  return n % digitSum(n) === 0;
}
