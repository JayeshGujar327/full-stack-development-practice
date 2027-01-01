// Find a conflict without treating adjacent lessons as overlapping.
// Run: node conflicts.mjs. Times are minutes from midnight.
import assert from 'node:assert/strict';

function overlaps(slots) {
  const sorted = slots.toSorted((a, b) => a.start - b.start);
  // For valid half-open intervals, a conflict must involve adjacent starts.
  return sorted.some((slot, i) => i > 0 && slot.start < sorted[i - 1].end);
}
const java = { start: 60, end: 90 };
assert.equal(overlaps([{start: 90, end: 110}, java]), false);
assert.equal(overlaps([{start: 80, end: 85}, java]), true);
assert.equal(overlaps([]), false);
console.log('Schedule checks passed');
