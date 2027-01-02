// Preserve the id type so a string key cannot accidentally query numeric rows.
import assert from 'node:assert/strict';
class Store<T extends { id: string | number }> {
  private rows = new Map<T['id'], T>();
  save(row: T) { this.rows.set(row.id, row); }
  find(id: T['id']): T | undefined { return this.rows.get(id); }
}
const drafts = new Store<{id: number; body: string}>();
drafts.save({id: 1, body: 'SQL'});
assert.equal(drafts.find(1)?.body, 'SQL');
assert.equal(drafts.find(2), undefined);
