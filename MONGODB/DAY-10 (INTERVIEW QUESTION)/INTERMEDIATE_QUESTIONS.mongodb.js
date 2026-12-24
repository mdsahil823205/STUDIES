// // 26. Find products whose price is greater than 1000.
db.products.find({ price: { $gt: 1000 } });
// // 27. Find products whose price is between 500 and 2000.
db.products.find({ $and: [{ price: { $gt: 500 } }, { price: { $lt: 2000 } }] });
db.products.find({ price: { $gt: 500, $lt: 2000 } });
// // 28. Find products that belong to category "electronics".
db.products.find({ category: "electronics" });
// // 29. Find products whose stock is less than 10.
db.products.find({ stock: { $lt: 10 } });
// 30. Find products whose that are out of stock.
db.products.find({ stock: { $lte: 0 } });
db.products.find({ stock: { $eq: 0 } });
// // 31. Find products sorted by price(low to high).
db.products.find().sort({ price: 1 });
// // 32. Find top 5 most expensive products.
db.products.find().sort({ price: -1 }).limit(5);
// // 33. Find products whose name contains "phone".
db.products.find({ name: { $regex: "phone", $options: "i" } });
// // 34. Find products whose discount is greater than 20%.
db.products.find({ discount: { $gt: 20 } });
// // 35. Find products that do not belong to electronics category.
// db.products.find({ category: { $ne: "electronics" } });
db.products.find({ category: { $nin: ["electronics"] } });
// // 36. Find products having tag "gaming".
db.products.find({ tags: { $in: ["gaming"] } });
// // 37. Find products that have both "gaming" and "laptop" tags.
db.products.find({ tags: { $in: ["gaming", "laptop"] } });
// // 38. Find products having exactly 3 tags.
db.products.find({ tags: { $size: 3 } });
// // 39. Add a new tag "new" to a product.
db.products.updateOne({}, { $push: { tags: "new" } });
db.products.find();
// // 40. Remove tag "old" from a product.
db.products.updateMany({}, { $pull: { tags: "new" } });
db.products.find();
// // 41. Find all orders placed by user Rahul.
db.orders.find({ user: "Rahul Sharma" });
// // 42. Find orders whose total amount > 5000.
db.orders.find({ totalAmount: { $gt: 5000 } });
// // 43. Find orders placed after 1 Jan 2025.
db.orders.find({ orderDate: { $gt: new Date("2025-01-01") } });
// // 44. Find orders with status = delivered.
db.orders.find({ status: { $eq: "delivered" } });
// // 45. Find orders with status not equal to cancelled.
db.orders.find({ status: { $ne: "cancelled" } });
// // 46. Increase product price by 10%.
db.products.updateMany({}, { $mul: { price: 1.1 } });
// db.products.find()
// // 47. Increase product stock by 50.
db.products.updateMany({}, { $inc: { stock: 50 } });
// db.products.find()
// // 48. Rename field price → productPrice.
db.products.updateMany({}, { $rename: { price: "productPrice" } });
// db.products.find()
// // 49. Remove discount field from product.
db.products.updateMany({}, { $unset: { discount: "" } });
// db.products.find()
// // 50. Add field featured: true to product.
db.products.updateMany({}, { $set: { featured: true } });
// db.products.find()
// // 51. Delete products whose stock is 0.
db.products.deleteMany({ stock: { $eq: 0 } });
// db.products.find()
// // 52. Delete users who never placed any order.
db.orders.deleteMany({ status: "pending" });
// db.orders.find()
// 53. Delete orders older than 3 years.
db.orders.deleteMany({ orderDate: { $lt: new Date("2021-12-24") } });
// 54. Increase view count of a blog post by 1.
db.blogs.updateMany({}, { $inc: { views: 1 } });
db.blogs.find();
// 55. Add new comment to blog post.
db.blogs.updateMany({}, { $push: { comments: "news" } });
db.blogs.find();
// 57. Add product to user wishlist.
db.user.updateMany({}, { $push: { wishlist: "product" } });
db.user.find();
// 58. Remove product from wishlist.
db.user.updateMany({}, { $pull: { wishlist: "product" } });
db.user.find();
// 59. Add item to shopping cart.
db.user.updateMany(
  {},
  {
    $push: {
      cart: {
        productId: NumberInt("4"),
        qty: NumberInt("10"),
      },
    },
  },
);
db.user.find();
// 60. Remove item from cart.
db.user.updateMany(
  {},
  {
    $pull: {
      cart: {
        productId: NumberInt("4"),
        qty: NumberInt("10"),
      },
    },
  },
);
db.user.find();
