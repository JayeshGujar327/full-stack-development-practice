// Run in mongosh on MongoDB 6+. Convert integer strings without losing zero.
// onError handles malformed input and onNull handles absent fields.
const marks = db.aggregate([
  {$documents:[{raw:"0"},{raw:"absent"},{raw:"82"},{}]},
  {$set:{score:{$convert:{input:"$raw",to:"int",onError:null,onNull:null}}}},
  {$match:{score:{$gte:0,$lte:100}}}
]).toArray();
if (marks.length !== 2 || !marks.some(m=>m.score===0)) throw Error("invalid import");
printjson(marks);
