use("test2");
// db.students.insertMany([
//   { name: "Rahul", skills: ["HTML", "CSS", "JavaScript"], marks: [70, 80, 90] },
//   { name: "Priya", skills: ["Python", "Java"], marks: [60, 75] },
//   {
//     name: "Amit",
//     skills: ["JavaScript", "NodeJS", "MongoDB"],
//     marks: [85, 88, 92],
//   },
// ]);
// $all all operator
// db.students.find({
//     skills: {
//         $all: ["HTML", "CSS", "JavaScript"],
//     },
// });
// $size
// db.students.find({
//     skills: { $size: 2 }
// })

// $in yeh batata hai ki jis jisme javascript hai woh laake dega
// db.students.find({
//   skills: { $in: ["JavaScript"] },
// });

// db.products.insertMany([
//   {
//     name: "Laptop",
//     reviews: [
//       { user: "Rahul", rating: 4 },
//       { user: "Amit", rating: 5 },
//     ],
//   },
//   {
//     name: "Mobile",
//     reviews: [
//       { user: "Priya", rating: 3 },
//       { user: "Ankit", rating: 4 },
//       { user: "Rahul", rating: 5 },
//     ],
//   },
// ]);


// $elemMatch
db.products.find({
    reviews: { $elemMatch: { user: "Rahul", rating: 4 } }
})