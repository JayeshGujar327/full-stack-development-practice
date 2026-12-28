const test = require('node:test');
const assert = require('node:assert/strict');
const eligible = age => Number.isInteger(age) && age >= 18;
test('minimum and invalid ages',()=>{assert.equal(eligible(17),false);assert.equal(eligible(18),true);assert.equal(eligible(30),true);assert.equal(eligible('18'),false);});
