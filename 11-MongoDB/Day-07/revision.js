// Use a fresh collection to isolate the exercise from existing notes.
const notes = db.getSiblingDB('studyPractice').getCollection('draft_' + new ObjectId().toHexString());
try {
  notes.insertOne({_id: 1, version: 1, title: 'Draft'});
  // Compare and increment inside one atomic update. Only one client wins.
  function save(version, title) {
    return notes.updateOne({_id: 1, version}, {$set: {title}, $inc: {version: 1}}).matchedCount;
  }
  if (save(1, 'New') !== 1 || save(1, 'Old') !== 0 || notes.findOne({_id:1}).title !== 'New')
    throw Error('Stale edit accepted');
} finally {
  notes.drop();
}
