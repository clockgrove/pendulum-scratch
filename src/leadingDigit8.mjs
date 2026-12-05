/** The leading decimal digit of the integer `n`; for a negative `n` it returns the leading digit of `-n` (e.g. -4096 gives 4). Throws a RangeError for a non-integer. */
export function leadingDigit8(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("leadingDigit8: n must be an integer");
  }
  let x = Math.abs(n);
  while (x >= 10) {
    x = Math.floor(x / 10);
  }
  return x;
}
