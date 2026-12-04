/** The largest decimal digit of the integer `n` minus the smallest; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitSpread(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSpread: n must be an integer");
  }
  let x = Math.abs(n);
  let max = 0;
  let min = 9;
  do {
    const d = x % 10;
    if (d > max) max = d;
    if (d < min) min = d;
    x = Math.floor(x / 10);
  } while (x > 0);
  return max - min;
}
