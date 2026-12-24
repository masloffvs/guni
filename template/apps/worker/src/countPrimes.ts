/** Counts primes in [from, to). Deliberately simple and heavy: an example of work that would freeze the API. */
export function countPrimes(from: number, to: number) {
  let count = 0;
  for (let n = Math.max(2, from); n < to; n++) {
    let prime = true;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) {
        prime = false;
        break;
      }
    }
    if (prime) count++;
  }
  return count;
}
