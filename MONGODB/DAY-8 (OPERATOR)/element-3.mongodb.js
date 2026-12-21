use("ecommerce");
// exists yeh kaam aata hai ke document ka andr kisi specific field dekhne main woh exist karta hai ki nahi 
db.users.find({ age: { $exists: true } })
// $type yeh kaam aata hai ki document ka andar kis specific field check karne ke liye ke woh konsa type ka hai string/number/boolean/double
db.users.find({ age: { $type: "string" } })

