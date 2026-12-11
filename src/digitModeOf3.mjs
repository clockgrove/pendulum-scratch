/** The most frequent decimal digit of the integer `n`, the smallest on a tie; the sign is ignored. Throws a RangeError for a non-integer. */
export function digitModeOf3(n) {
  if (!Number.isInteger(n)) {
    throw new RangeError("digitModeOf3: n must be an integer");
  }
  let x = Math.abs(n);
  const counts = new Array(10).fill(0);
  do {
    counts[x % 10]++;
    x = Math.floor(x / 10);
  } while (x > 0);
  let mode = 0;
  for (let d = 1; d < 10; d++) {
    if (counts[d] > counts[mode]) {
      mode = d;
    }
  }
  return mode;
}
