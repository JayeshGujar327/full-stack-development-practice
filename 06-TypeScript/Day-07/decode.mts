// A type predicate allows filter to return only rows safe to persist.
import assert from 'node:assert/strict';
type Row = { topic: string; done: boolean };
function valid(x: unknown): x is Row {
  return typeof x === 'object' && x !== null &&
    'topic' in x && typeof x.topic === 'string' && x.topic.trim() !== '' &&
    'done' in x && typeof x.done === 'boolean';
}
const input: unknown[] = [null, {topic:'JS', done:'false'}, {topic:'SQL', done:false}];
assert.deepEqual(input.filter(valid).map(r => r.topic), ['SQL']);
