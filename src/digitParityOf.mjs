/** Whether the integer `n` has strictly more even decimal digits than odd ones; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitParityOf(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitParityOf: n must be an integer");
  }
  let x = Math.abs(n);
  let even = 0;
  let odd = 0;
  do {
    if (x % 2 === 0) even++;
    else odd++;
    x = Math.floor(x / 10);
  } while (x > 0);
  return even > odd;
}
