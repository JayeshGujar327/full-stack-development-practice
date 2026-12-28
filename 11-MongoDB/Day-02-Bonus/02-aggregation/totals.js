const items=db.getSiblingDB('fullstack_bonus_20261228').inventory_totals;
for(const row of [{_id:'a',category:'books',qty:2},{_id:'b',category:'books',qty:3},{_id:'c',category:'stationery',qty:4}])items.replaceOne({_id:row._id},row,{upsert:true});
printjson(items.aggregate([{$match:{_id:{$in:['a','b','c']}}},{$group:{_id:'$category',total:{$sum:'$qty'}}},{$sort:{_id:1}}]).toArray());
