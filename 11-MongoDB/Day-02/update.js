const books = db.getSiblingDB('fullstack_practice_day02').books;
books.updateOne({_id: 'java-book'}, {$set: {title: 'Java', quantity: 1}}, {upsert: true});
books.updateOne({_id: 'java-book'}, {$inc: {quantity: 2}});
printjson(books.findOne({_id: 'java-book'}));
