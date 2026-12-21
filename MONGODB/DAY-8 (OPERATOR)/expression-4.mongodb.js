use("employee");
// db.employees.find(
// { $expr: { $gt: ["$salary","$bonus"] } }
// )

// db.employees.find({
//     $expr: {
//         $gt: [{ $add: ["$salary", "$bonus"] }, 70000]
//     }
// });

// Find products jahan price discountPrice se zyada hai
// db.products.find({
//     $expr: {$gt:["$price","$discountPrice"]}
// })

// db.orders.insertMany([
//   { product: "Mouse", stock: 50, sold: 30 },
//   { product: "Keyboard", stock: 40, sold: 45 },
//   { product: "Monitor", stock: 20, sold: 10 },
//   { product: "Printer", stock: 15, sold: 15 },
// ]);
// Find products jahan stock sold se zyada hai
// db.orders.find({$expr:{$gt:["$stock","$sold"]}})

// db.students.insertMany([
//   { name: "Ravi", maths: 80, science: 70 },
//   { name: "Anita", maths: 60, science: 75 },
//   { name: "Karan", maths: 90, science: 85 },
//   { name: "Pooja", maths: 50, science: 65 },
// ]);
// Find students jahan maths marks science se zyada hain
// db.students.find({ $expr: { $gt: ["$maths", "$science"] } });

// regex $regex
// db.students.find({ name: { $regex: "^r", $options: "i" } })

// modulus $mod
db.data.find({
    value: { $mod: [2, 0] }
})
