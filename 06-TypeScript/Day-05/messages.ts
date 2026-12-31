// Collect validation errors by field
// Partial allows a valid field to have no entry. keyof prevents misspelled model keys.
type Entry = { title: string, minutes: number }
function errors(e: Entry): Partial<Record<keyof Entry,string>> {
  const issues: Partial<Record<keyof Entry,string>> = {}
  if (!e.title.trim()) issues.title = 'Required'
  if (!Number.isInteger(e.minutes) || e.minutes < 1) issues.minutes = 'Use whole minutes above zero'
  return issues
}
for (const minutes of [0, 1]) {
  const result = errors({title:'SQL', minutes})
  if (Boolean(result.minutes) !== (minutes === 0)) throw Error('Boundary error')
  console.log(result)
}
