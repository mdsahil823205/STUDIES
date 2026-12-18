show("dbs")
use("testuser")
show("collections")
db.createCollection("usersData")
show("collections")

db.usersData.insertMany([
    { _id: 8, name: "Alice", age: 30, email: "alice@example.com" },
    { _id: 9, name: "Bob", age: 25, email: "bob@example.com" },
    { _id: 8, name: "Charlie", age: 35, email: "charlie@example.com" },
    { _id: 10, name: "David", age: 28, email: "david@example.com" }, { ordered: false }
],{ordered: false})
db.usersData.find()
