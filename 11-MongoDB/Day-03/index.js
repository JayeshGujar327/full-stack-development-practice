// Challenge: Find the newest attempts for one subject using an equality field followed by a sort field.
// Run mongosh --file index.js. Inspect executionStats and compare keys examined with rows returned.
const lab = db.getSiblingDB('practice_day03');
const name = 'lab_' + new ObjectId().toHexString();
const rows = lab.getCollection(name);
try {
  rows.insertMany(Array.from({length:100}, (_, i) => ({
    subject:i % 2 ? 'Java' : 'SQL', attempt:i
  })));
  rows.createIndex({subject:1, attempt:-1});
  const plan = rows.find({subject:'Java'}).sort({attempt:-1})
    .hint({subject:1, attempt:-1}).limit(3).explain('executionStats');
  assert.eq(3, plan.executionStats.nReturned);
  printjson(plan.executionStats);
} finally {
  rows.drop(); // Only the uniquely named scratch collection created above.
}
