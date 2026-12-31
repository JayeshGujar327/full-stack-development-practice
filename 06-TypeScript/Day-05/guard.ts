// Validate an unknown response
// A type predicate narrows unknown after checking the actual property at runtime.
type Receipt = { id: number }
function isReceipt(x: unknown): x is Receipt {
  return typeof x === 'object' && x !== null && 'id' in x &&
    typeof x.id === 'number' && Number.isSafeInteger(x.id) && x.id > 0
}
const rows: unknown[] = [null, {}, {id:'5'}, {id:7}]
const ids = rows.filter(isReceipt).map(r => r.id)
if (ids.join() !== '7') throw Error('Invalid receipt accepted')
console.log(ids)
