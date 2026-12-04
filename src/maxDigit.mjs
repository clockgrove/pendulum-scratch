/** The largest decimal digit of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function maxDigit(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("maxDigit: n must be an integer");
  }
  let x = Math.abs(n);
  let max = 0;
  do {
    const d = x % 10;
    if (d > max) max = d;
    x = Math.floor(x / 10);
  } while (x > 0);
  return max;
}
