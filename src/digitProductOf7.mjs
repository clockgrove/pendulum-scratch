/** The product of the decimal digits of the integer `n`; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitProductOf7(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitProductOf7: n must be an integer");
  }
  let x = Math.abs(n);
  let product = 1;
  do {
    product *= x % 10;
    x = Math.floor(x / 10);
  } while (x > 0);
  return product;
}
