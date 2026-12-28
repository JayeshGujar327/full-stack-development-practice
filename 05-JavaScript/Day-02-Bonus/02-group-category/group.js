const assert=require('node:assert/strict');
function group(courses){const groups=new Map();for(const course of courses){if(!groups.has(course.category))groups.set(course.category,[]);groups.get(course.category).push(course.name);}return groups;}
const result=group([{name:'Java',category:'backend'},{name:'React',category:'frontend'},{name:'Spring',category:'backend'}]);
assert.deepEqual(result.get('backend'),['Java','Spring']);
assert.deepEqual(result.get('frontend'),['React']);
console.log(Object.fromEntries(result));
