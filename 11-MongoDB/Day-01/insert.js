const d=db.getSiblingDB('practice');d.day1_students.replaceOne({_id:1},{_id:1,name:'Dev',score:80},{upsert:true});printjson(d.day1_students.findOne({_id:1}));
