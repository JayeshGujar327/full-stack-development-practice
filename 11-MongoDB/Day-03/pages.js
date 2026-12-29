// Challenge: Fetch two pages without losing students who share a score.
// Run mongosh --file pages.js. The unique ID breaks ties and the next query resumes after both keys.
const lab = db.getSiblingDB('practice_day03');
const name = 'lab_' + new ObjectId().toHexString();
const rows = lab.getCollection(name);
try {
  rows.insertMany([95,90,90,80].map((score, i) => ({_id:i+1, score})));
  const order = {score:-1, _id:1};
  rows.createIndex(order);
  const first = rows.find().sort(order).limit(2).toArray();
  const last = first[1];
  const second = rows.find({$or:[
    {score:{$lt:last.score}},
    {score:last.score, _id:{$gt:last._id}}
  ]}).sort(order).limit(2).toArray();
  const ids = first.concat(second).map(x => x._id);
  assert.eq('1,2,3,4', ids.join(','));
  printjson(ids);
} finally {
  rows.drop(); // Only the uniquely named scratch collection created above.
}
