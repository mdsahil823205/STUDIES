use("ecommerce")
//greater than
db.product.find({ price: { $gt: 499 } }, { title: 1, category: 1, price: 1, stock: 1 })
//greater than equal to
db.product.find({ price: { $gte: 499 } }, { title: 1, category: 1, price: 1, stock: 1 })
//less than
db.product.find({ price: { $lt: 499 } }, { title: 1, category: 1, price: 1, stock: 1 })
//less than equal to 
db.product.find({ price: { $lte: 499 } }, { title: 1, category: 1, price: 1, stock: 1 })
// equal to 
db.product.find({ price: { $eq: 299.99 } }, { title: 1, category: 1, price: 1, stock: 1 })
// not equal to 
db.product.find({ price: { $ne: 299.99 } }, { title: 1, category: 1, price: 1, stock: 1 }) 