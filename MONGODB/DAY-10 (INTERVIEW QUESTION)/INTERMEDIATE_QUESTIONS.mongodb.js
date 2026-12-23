// 26. Find products whose price is greater than 1000.
db.products.find({ price: { $gt: 1000 } });
// 27. Find products whose price is between 500 and 2000.
db.products.find({ $and: [{ price: { $gt: 500 } }, { price: { $lt: 2000 } }] });
db.products.find({ price: { $gt: 500, $lt: 2000 } });
// 28. Find products that belong to category "electronics".
db.products.find({ category: "electronics" });
// 29. Find products whose stock is less than 10.
db.products.find({ stock: { $lt: 10 } });
// 30. Find products whose that are out of stock.
db.products.find({ stock: { $lte: 0 } });
db.products.find({ stock: { $eq: 0 } });
// 31. Find products sorted by price(low to high).
db.products.find().sort({ price: 1 });
// 32. Find top 5 most expensive products.
db.products.find().sort({ price: -1 }).limit(5);
// 33. Find products whose name contains "phone".
db.products.find({ name: { $regex: "phone", $options: "i" } });
// 34. Find products whose discount is greater than 20%.
db.products.find({ discount: { $gt: 20 } });
// 35. Find products that do not belong to electronics category.
db.products.find({ category: { $ne: "electronics" } });
db.products.find({ category: { $nin: ["electronics"] } });
// 36. Find products having tag "gaming".
db.products.find({ tags: { $in: ["gaming"] } })
// 37. Find products that have both "gaming" and "laptop" tags.
db.products.find({ tags: { $in: ["gaming", "laptop"] } })
// 38. Find products having exactly 3 tags.
db.products.find({ tags: { $size: 3 } })
// 39. Add a new tag "new" to a product.
db.products.updateOne(
    {},
    { $push: { tags: "new" } }
)
db.products.find()
// 40. Remove tag "old" from a product.
db.products.updateMany(
    {},
    { $pull: { tags: "new" } }
)
db.products.find()
// 41. Find all orders placed by user Rahul.