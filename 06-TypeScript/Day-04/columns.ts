// Extract a column while keeping its value type. Try replacing score with typo.
// keyof restricts keys and indexed access derives the array element type.
function column<T, K extends keyof T>(rows: readonly T[], key: K): T[K][] {
  return rows.map(row => row[key]);
}
const scores:number[] = column([{name:'A',score:0},{name:'B',score:9}], 'score');
if (scores.join(',') !== '0,9') throw Error('column order');
console.log(scores);
export {};
