
db.users.find({},{name:1, _id:0})
db.users.find({},{name:1, email:1})
db.users.find({},{name:1, email:1, age:1,_id:0})
db.users.find({},{name:1, email:1, age:1,_id:0}).limit(3)
db.users.find({name: "John Doe"},{name:1,_id:0})