// Prevent stale draft overwrites
// Include the expected version in the filter. An old editor matches nothing after the first save.
const lab = db.getSiblingDB("studyPractice").getCollection("lab_" + new ObjectId().toHexString())
try {
  lab.insertOne({_id:1, version:1, title:"Draft"})
  function save(title) {
    return lab.updateOne({_id:1, version:1}, {$set:{title}, $inc:{version:1}})
  }
  if (save("Final").matchedCount !== 1 || save("Old").matchedCount !== 0) throw Error("Conflict")
  printjson(lab.findOne())
} finally {
  lab.drop()
}
