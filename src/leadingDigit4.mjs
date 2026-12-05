/** For a negative n, returns the leading digit of its absolute value: leadingDigit4(-4096) === 4. */
export function leadingDigit4(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("leadingDigit4: n must be an integer");
  }
  let x = Math.abs(n);
  while (x >= 10) {
    x = Math.floor(x / 10);
  }
  return x;
}
