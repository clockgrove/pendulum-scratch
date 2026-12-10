/** The largest decimal digit of the integer `n` less its smallest; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitRangeOf(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitRangeOf: n must be an integer");
  }
  let x = Math.abs(n);
  let min = 9;
  let max = 0;
  do {
    const d = x % 10;
    if (d < min) min = d;
    if (d > max) max = d;
    x = Math.floor(x / 10);
  } while (x > 0);
  return max - min;
}
