// Challenge: Parse PORT at startup and reject invalid values before binding.
// Run node config.cjs or PORT=9000 node config.cjs in Bash. Only absence selects the default.
const assert = require('node:assert/strict');
function readPort(env) {
  const raw = env.PORT ?? '8080';
  if (!/^[1-9][0-9]{0,4}$/.test(raw) || Number(raw) > 65535)
    throw new RangeError('PORT must be an integer from 1 to 65535');
  return Number(raw);
}
assert.equal(readPort({}), 8080);
assert.equal(readPort({PORT:'9000'}), 9000);
for (const PORT of ['0','-1','65536','90x','']) {
  assert.throws(() => readPort({PORT}), RangeError);
}
console.log('Configured port:', readPort(process.env));
