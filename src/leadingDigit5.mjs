/** For a negative n, returns the leading digit of its absolute value: leadingDigit5(-4096) === 4. */
export function leadingDigit5(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("leadingDigit5: n must be an integer");
  }
  let x = Math.abs(n);
  while (x >= 10) {
    x = Math.floor(x / 10);
  }
  return x;
}
