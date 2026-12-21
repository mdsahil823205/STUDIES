use("ecommerce");
//  $and AND  operator
db.product.find(
  { $and: [{ category: "beauty" }, { price: { $lt: 19.99 } }] },
  { title: 1, category: 1, price: 1 },
);
// $or OR operator
db.product.find(
  { $or: [{ category: "beauty" }, { price: { $lt: 19.99 } }] },
  { title: 1, category: 1, price: 1 },
);
// $nor NOR operator OR ka opposite
db.product.find(
  { $nor: [{ category: "beauty" }, { price: { $lt: 19.99 } }] },
  { title: 1, category: 1, price: 1 },
);
