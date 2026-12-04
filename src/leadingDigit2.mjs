/** For a negative argument, returns the leading digit of its absolute value (leadingDigit2(-4096) === 4). */
export function leadingDigit2(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("leadingDigit2: n must be an integer");
  }
  let x = Math.abs(n);
  while (x >= 10) {
    x = Math.floor(x / 10);
  }
  return x;
}
