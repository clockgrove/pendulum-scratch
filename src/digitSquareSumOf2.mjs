/** The sum of the squares of the decimal digits of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitSquareSumOf2(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSquareSumOf2: n must be an integer");
  }
  let x = Math.abs(n);
  let sum = 0;
  do {
    const d = x % 10;
    sum += d * d;
    x = Math.floor(x / 10);
  } while (x > 0);
  return sum;
}
