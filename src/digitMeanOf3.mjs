/** The mean of the decimal digits of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitMeanOf3(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitMeanOf3: n must be an integer");
  }
  let x = Math.abs(n);
  let sum = 0;
  let count = 0;
  do {
    sum += x % 10;
    count += 1;
    x = Math.floor(x / 10);
  } while (x > 0);
  return sum / count;
}
