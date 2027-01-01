// mongosh --file capacity.js. Try to claim the last seat twice.
const rooms = db.getSiblingDB('studyPractice').getCollection('rooms_' + new ObjectId().toHexString());
try {
  rooms.insertOne({_id: 'A', free: 1});
  // Check and decrement in one document update, avoiding a read/write gap.
  const reserve = () => rooms.updateOne(
    {_id: 'A', free: {$gt: 0}}, {$inc: {free: -1}}
  ).modifiedCount;
  assert.eq(1, reserve());
  assert.eq(0, reserve());
  assert.eq(0, rooms.findOne({_id: 'A'}).free);
  print('One seat reserved');
} finally {
  rooms.drop();
}
