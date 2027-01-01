// Run: node minutes.ts. Try passing a plain number to seconds with tsc.
export {};
declare const brand: unique symbol;
type Minutes = number & { readonly [brand]: true };

// Only this factory needs a cast. The brand disappears at runtime.
function minutes(n: number): Minutes {
  if (!Number.isSafeInteger(n) || n < 1 || n > 120) {
    throw new RangeError('Expected 1–120 minutes');
  }
  return n as Minutes;
}
const seconds = (duration: Minutes) => duration * 60;
if (seconds(minutes(2)) !== 120) throw Error('Conversion failed');
try {
  minutes(1.5);
  throw Error('Expected rejection');
} catch (error) {
  if (!(error instanceof RangeError)) throw error;
}
console.log(seconds(minutes(2)));
