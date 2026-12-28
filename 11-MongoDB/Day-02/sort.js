const products = db.getSiblingDB('fullstack_practice_day02').products;
for (const p of [{_id:'notebook',name:'Notebook',price:40},{_id:'pen-set',name:'Pen set',price:80},{_id:'bag',name:'Bag',price:150}]) {
  products.replaceOne({_id:p._id}, p, {upsert:true});
}
printjson(products.find({_id:{$in:['notebook','pen-set','bag']},price:{$lte:100}},{_id:0,name:1,price:1}).sort({price:1}).toArray());
