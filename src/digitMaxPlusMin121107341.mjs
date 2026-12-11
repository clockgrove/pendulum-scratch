import { digitMax, digitMin } from "./math.mjs";

/** The largest decimal digit of the integer `n` plus its smallest; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitMaxPlusMin121107341(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitMaxPlusMin121107341: n must be an integer");
  }
  return digitMax(n) + digitMin(n);
}
