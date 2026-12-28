const students=db.getSiblingDB('fullstack_bonus_20261228').students_projection;
for(const row of [{_id:'student-a',name:'Asha',course:'Java',score:85},{_id:'student-b',name:'Jay',course:'React',score:90}])students.replaceOne({_id:row._id},row,{upsert:true});
printjson(students.find({_id:{$in:['student-a','student-b']}},{_id:0,name:1,course:1}).sort({name:1}).toArray());
