export function isArmstrong(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("isArmstrong: n must be a non-negative integer");
  }
  let digits = 0;
  for (let rest = n; rest > 0; rest = Math.floor(rest / 10)) {
    digits++;
  }
  if (digits === 0) {
    digits = 1;
  }
  let total = 0;
  for (let rest = n; rest > 0; rest = Math.floor(rest / 10)) {
    total += (rest % 10) ** digits;
  }
  return total === n;
}
