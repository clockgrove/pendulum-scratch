import { digitSum } from "./math.mjs";

/** The digit sum of `n` (src/math.mjs digitSum): an integer, or a string that holds one (optional sign, decimal digits). Any other argument throws a RangeError. */
export function digitSumOf2(n) {
  // Sum a string's digits directly: converting it to a Number would lose digits beyond Number.MAX_SAFE_INTEGER.
  if (typeof n === "string" && /^[+-]?\d+$/.test(n)) {
    let sum = 0;
    for (const ch of n) if (ch >= "0" && ch <= "9") sum += ch.charCodeAt(0) - 48;
    return sum;
  }
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf2: n must be an integer");
  return digitSum(n);
}

/** The `digitSumOf2` of each entry of `values`, in order. An entry may be an integer or a string that holds one; any other entry throws a RangeError. */
export function digitSumOf2All(values) {
  if (!Array.isArray(values)) throw new TypeError("digitSumOf2All: values must be an array");
  return values.map((v) => digitSumOf2(v));
}
