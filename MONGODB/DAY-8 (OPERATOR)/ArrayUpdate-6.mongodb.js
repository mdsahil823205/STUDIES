show("dbs");
use("ecommerce");
show("collections");
db.product.find({}, { tags: 1 })
// db.product.updateMany({},{$push:{tags:"nailpolish"}})
// db.product.updateMany({},{$pull:{tags:"nailpolish"}})
db.product.updateMany({},{$addToSet:{tags:"lipstick"}})