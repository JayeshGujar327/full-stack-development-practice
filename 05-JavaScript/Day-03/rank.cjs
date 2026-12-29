// Challenge: List the two shortest unfinished topics without mutating the input.
// Run node rank.cjs. filter creates a copy before sorting by duration.
const assert = require('node:assert/strict');
function shortlist(lessons) {
  return lessons.filter(x => !x.done)
    .sort((a, b) => a.minutes - b.minutes)
    .slice(0, 2).map(x => x.title);
}
const plan = [
  {title:'Spring', minutes:40}, {title:'SQL', minutes:10},
  {title:'Git', minutes:5, done:true}, {title:'CSS', minutes:20}
];
assert.deepEqual(shortlist(plan), ['SQL','CSS']);
assert.equal(plan[0].title, 'Spring');
assert.deepEqual(shortlist([]), []);
console.log(shortlist(plan));
