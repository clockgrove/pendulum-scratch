/** How many odd decimal digits the integer `n` has; the sign is ignored. Throws a RangeError for a non-integer. */
export function oddDigitCount11(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("oddDigitCount11: n must be an integer");
  }
  let x = Math.abs(n);
  let count = 0;
  do {
    if ((x % 10) % 2 === 1) {
      count++;
    }
    x = Math.floor(x / 10);
  } while (x > 0);
  return count;
}
