// Challenge: Prevent overbooking and invalid quantities.
// Run node Seats.ts with Node 24. A private field protects the remaining capacity.
class Seats {
  #free: number;
  constructor(capacity: number) {
    if (!Number.isSafeInteger(capacity) || capacity < 0) throw new RangeError('capacity');
    this.#free = capacity;
  }
  reserve(count: number): boolean {
    if (!Number.isSafeInteger(count) || count < 1 || count > this.#free) return false;
    this.#free -= count;
    return true;
  }
  get remaining(): number { return this.#free; }
}
const room = new Seats(4);
if (!room.reserve(3) || room.reserve(2) || room.reserve(-1) || room.remaining !== 1)
  throw new Error('Reservation invariant failed');
console.log(room.remaining);
