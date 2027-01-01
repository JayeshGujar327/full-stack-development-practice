// mongosh --file audit.js. Audit numeric marks without changing the records.
const marks = db.getSiblingDB('studyPractice').getCollection('marks_' + new ObjectId().toHexString());
try {
  marks.insertMany([0, 100, -1, 101].map(score => ({score})));
  // Both branches see the same input. Include endpoints in the accepted set.
  const [audit] = marks.aggregate([{$facet: {
    accepted: [{$match: {score: {$gte: 0, $lte: 100}}}, {$count: 'total'}],
    rejected: [{$match: {$or: [{score: {$lt: 0}}, {score: {$gt: 100}}]}},
               {$sort: {score: 1}}, {$project: {_id: 0, score: 1}}]
  }}]).toArray();
  assert.eq(2, audit.accepted[0].total);
  assert.eq([-1, 101], audit.rejected.map(row => row.score));
  printjson(audit);
} finally {
  marks.drop();
}
