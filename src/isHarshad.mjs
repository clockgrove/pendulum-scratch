import { digitSum } from "./math.mjs";

export function isHarshad(n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new RangeError("isHarshad: n must be a positive integer");
  }
  return n % digitSum(n) === 0;
}
