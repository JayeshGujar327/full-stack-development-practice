const d=db.getSiblingDB('practice');printjson(d.day1_students.find({score:{$gte:75}}).toArray());
