// Avoid duplicate topic tags
// Repeated updates use addToSet so the second write modifies zero documents.
const lab = db.getSiblingDB("studyPractice").getCollection("lab_" + new ObjectId().toHexString())
try {
  lab.insertOne({_id:1, topics:["SQL"]})
  const add = () => lab.updateOne({_id:1}, {$addToSet:{topics:"Java"}})
  if (add().modifiedCount !== 1 || add().modifiedCount !== 0) throw Error("Duplicate")
  printjson(lab.findOne())
} finally {
  lab.drop()
}
