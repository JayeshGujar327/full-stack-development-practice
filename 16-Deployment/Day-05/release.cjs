// Switch a release pointer atomically
// Write a sibling file before renaming it. Readers see either the old or new complete filename.
const fs = require('node:fs')
const path = require('node:path')
const dir = fs.mkdtempSync(path.join(require('node:os').tmpdir(),'release-'))
const current = path.join(dir,'current')
fs.writeFileSync(current,'v1')
fs.writeFileSync(current+'.next','v2')
fs.renameSync(current+'.next',current)
require('node:assert/strict').equal(fs.readFileSync(current,'utf8'),'v2')
console.log('Inspect release in',dir)
