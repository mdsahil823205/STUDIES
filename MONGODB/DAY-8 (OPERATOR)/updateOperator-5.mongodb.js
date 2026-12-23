show("dbs");
use("ecommerce");
show("collections");
db.product.find({}, { stock: 1, rating: 1, brand: 1, weight: 1 });
// $set ka matlab hota hai ke har ek documenunt main ka woh specefic field ko change kardo yeh documents ka sab hi main lagta hai kyu ki humne update many use kiya hu
// db.product.updateMany({}, { $set: { price: 1000 } });

// $unset ka maltab hai ki woh specefic feild ko hata do har ek documents se iska use tabhi karenge jab lage humko yeh feild ka need nahi hai tabhi
// db.product.updateMany({},{$unset:{price:"  "}})
// db.product.updateMany({},{$unset:{title:"  "}})

// $inc yeh tab use karte hai jab hum humein kisi bhi field ka value ko increment ya decrement karna ho tabhi
// db.product.updateMany({}, { $inc: { stock: 100} })
// db.product.updateMany({}, { $inc: { stock: -100 } })

// $mul yeh tab hi use karenge jab kisi feild ka value multiply karna ho 
// db.product.updateMany({}, { $mul: { stock: 5 } })

// $min yeh tab hi use karte hai jab humko document ka har ek feild ko ek minimum number pe set karna ho
// db.product.updateMany({}, { $min: { weight: 10 } })

// $max thik min ka ulta hai jab humein sab document ka har ek feild ko maximum tak leh jaana ho 
// db.product.updateMany({}, { $max: { weight: 100 } })
