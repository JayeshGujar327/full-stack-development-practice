// Run with mongosh on a local MongoDB 6+ instance.
// Find students scoring 80+ in Java. Separate dotted predicates would also match A.
// Database-level $documents keeps the fixtures in memory.
const hits = db.aggregate([
  {$documents:[
    {student:"A", tries:[{topic:"Java",score:40},{topic:"SQL",score:99}]},
    {student:"B", tries:[{topic:"Java",score:85}]}
  ]},
  {$match:{tries:{$elemMatch:{topic:"Java",score:{$gte:80}}}}}
]).toArray();
if (hits.length !== 1 || hits[0].student !== "B") throw Error("incorrect match");
printjson(hits);
