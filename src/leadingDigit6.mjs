/** The leading decimal digit of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function leadingDigit6(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("leadingDigit6: n must be an integer");
  }
  let x = Math.abs(n);
  while (x >= 10) {
    x = Math.floor(x / 10);
  }
  return x;
}
