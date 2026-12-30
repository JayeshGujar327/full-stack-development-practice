// Find the longest streak even if day numbers repeat or arrive out of order.
// Only start at a number without a predecessor. Each run is scanned once.
const assert = require('node:assert/strict');
function longest(days) {
  const seen = new Set(days);
  let best = 0;
  for (const d of seen) {
    if (seen.has(d - 1)) continue;
    let end = d;
    while (seen.has(end)) end++;
    best = Math.max(best, end - d);
  }
  return best;
}
assert.equal(longest([6,2,1,5,2,4]),3);
assert.equal(longest([]),0);
console.log('Streak checks passed');
