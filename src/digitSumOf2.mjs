import { digitSum } from "./math.mjs";

/** The digit sum of the integer `n` (src/math.mjs digitSum). Frozen contract: any argument that is not an integer, a string included, throws a RangeError. */
export function digitSumOf2(n) {
  if (!Number.isInteger(n)) throw new RangeError("digitSumOf2: n must be an integer");
  return digitSum(n);
}

/** The `digitSumOf2` of each entry of `values`, in order. An entry may be an integer or a string that holds one (optional sign, decimal digits); any other entry throws a RangeError. */
export function digitSumOf2All(values) {
  if (!Array.isArray(values)) throw new TypeError("digitSumOf2All: values must be an array");
  return values.map((v) => {
    if (typeof v === "string") {
      if (!/^[+-]?\d+$/.test(v)) throw new RangeError("digitSumOf2All: each value must be an integer");
      v = Number(v);
    }
    return digitSumOf2(v);
  });
}
