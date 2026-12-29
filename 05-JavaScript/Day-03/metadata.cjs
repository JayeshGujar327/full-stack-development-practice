// Challenge: Rename nested fields and collect remaining page metadata.
// Run node metadata.cjs. Defaults handle missing objects and rest preserves extra keys.
const assert = require('node:assert/strict');
function pageSummary({items = [], meta: {page: current = 1, ...extras} = {}}) {
  const [first] = items;
  return {current, first: first?.name ?? 'Empty', extras};
}
const result = pageSummary({items:[{name:'Java'}], meta:{page:3,total:27}});
assert.deepEqual(result, {current:3, first:'Java', extras:{total:27}});
assert.deepEqual(pageSummary({}), {current:1, first:'Empty', extras:{}});
console.log(result);
