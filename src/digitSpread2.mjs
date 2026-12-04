/** The spread of the integer `n`'s decimal digits: its largest digit minus its smallest; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitSpread2(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitSpread2: n must be an integer");
  }
  let x = Math.abs(n);
  let largest = 0;
  let smallest = 9;
  do {
    const digit = x % 10;
    largest = Math.max(largest, digit);
    smallest = Math.min(smallest, digit);
    x = Math.floor(x / 10);
  } while (x > 0);
  return largest - smallest;
}
