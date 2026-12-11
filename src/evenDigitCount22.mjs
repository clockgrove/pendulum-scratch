/** How many even decimal digits the integer `n` has; the sign is ignored. Throws a RangeError for a non-integer. */
export function evenDigitCount22(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("evenDigitCount22: n must be an integer");
  }
  let x = Math.abs(n);
  let count = 0;
  do {
    if ((x % 10) % 2 === 0) {
      count++;
    }
    x = Math.floor(x / 10);
  } while (x > 0);
  return count;
}
