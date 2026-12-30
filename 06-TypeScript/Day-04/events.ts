// Make adding a new variant a compile-time reminder to update the switch.
// The never assignment is only valid when all variants have been handled.
type Upload = {kind:'queued'} | {kind:'done', bytes:number} | {kind:'error', reason:string};
function label(u:Upload):string {
  switch(u.kind) {
    case 'queued': return 'Waiting';
    case 'done': return u.bytes + ' bytes';
    case 'error': return u.reason;
  }
  const impossible:never = u;
  throw Error(String(impossible));
}
if (label({kind:'done',bytes:0}) !== '0 bytes') throw Error('empty upload');
console.log(label({kind:'error', reason:'Offline'}));
export {};
