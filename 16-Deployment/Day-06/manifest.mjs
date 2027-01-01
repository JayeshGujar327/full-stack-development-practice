// node manifest.mjs. Run a preflight check before publishing a site.
import assert from 'node:assert/strict';
import {mkdtemp, writeFile, stat, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

async function verify(root) {
  // A successful build can still leave empty assets or missing entry points.
  for (const name of ['index.html', 'app.js']) {
    const entry = await stat(join(root, name));
    if (!entry.isFile() || entry.size === 0) throw Error('Invalid artifact: ' + name);
  }
}
const root = await mkdtemp(join(tmpdir(), 'release-check-'));
try {
  await writeFile(join(root, 'index.html'), '<script src="app.js"></script>');
  await assert.rejects(verify(root), {code: 'ENOENT'});
  await writeFile(join(root, 'app.js'), '');
  await assert.rejects(verify(root), /Invalid artifact/);
  await writeFile(join(root, 'app.js'), 'console.log("ready")');
  await verify(root);
  console.log('Bundle complete');
} finally {
  await rm(root, {recursive: true});
}
