// Challenge: Allow partial profile edits without changing an ID.
// Run node profile.ts on Node 24. Pick limits fields and Partial makes them optional.
type Profile = {id: number; name: string; city: string};
type Edit = Partial<Pick<Profile, 'name' | 'city'>>;
function update(original: Readonly<Profile>, edit: Edit): Profile {
  return {id: original.id, name: edit.name ?? original.name, city: edit.city ?? original.city};
}
const original = {id: 7, name: 'Dev', city: 'Pune'};
const changed = update(original, {city:'Mumbai'});
if (changed.id !== 7 || changed.name !== 'Dev' || original.city !== 'Pune')
  throw new Error('Unexpected edit');
console.log(changed);
