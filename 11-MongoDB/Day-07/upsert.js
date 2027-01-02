// Use a fresh collection to isolate the exercise from existing notes.
const notes = db.getSiblingDB('studyPractice').getCollection('draft_' + new ObjectId().toHexString());
try {
  // Subsequent saves must not reset the review flag.
  function save(title) {
    notes.updateOne({_id: 1}, {$set: {title}, $setOnInsert: {reviewed: false}}, {upsert: true});
  }
  save('First');
  notes.updateOne({_id: 1}, {$set: {reviewed: true}});
  save('Second');
  if (notes.countDocuments({reviewed:true, title:'Second'}) !== 1) throw Error('Flag lost');
} finally {
  notes.drop();
}
