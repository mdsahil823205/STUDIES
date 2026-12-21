# ⚙️ MongoDB Operators — Complete Beginner Guide

**MongoDB Operators** special keywords hote hain jo **`$` symbol** se shuru hote hain aur queries ko powerful banate hain. Inki help se hum data ko **filter, compare, search, analyze, aur update** kar sakte hain. Is README mein **6 major operator categories** — **Comparison, Logical, Element, Evaluation, Array, aur Update Operators** — ke saath examples, SQL mapping, **Mongoose (Node.js) usage**, common mistakes, interview questions, aur revision checklist Hinglish mein cover kiye gaye hain.

---

## 📚 Table of Contents

1. [What are Operators in MongoDB?](#1--what-are-operators-in-mongodb)
2. [Types of MongoDB Operators](#2--types-of-mongodb-operators)
3. [Comparison Operators (`$eq`, `$ne`, `$gt`, `$lt`, `$gte`, `$lte`, `$in`, `$nin`)](#3--comparison-operators)
4. [Logical Operators (`$and`, `$or`, `$not`, `$nor`)](#4--logical-operators)
5. [Element Operators (`$exists`, `$type`)](#5--element-operators)
6. [Evaluation Operators (`$regex`, `$expr`, `$mod`)](#6--evaluation-operators)
7. [Array Operators (`$all`, `$size`, `$elemMatch`, `$in`, `$nin`)](#7--array-operators)
8. [Update Operators (`$set`, `$unset`, `$inc`, `$mul`, `$rename`, `$min`, `$max`, `$push`, `$addToSet`, `$pull`)](#8--update-operators)
9. [SQL vs MongoDB Operators Cheat Sheet](#9--sql-vs-mongodb-operators-cheat-sheet)
10. [Node.js + Mongoose mein Operators](#10--nodejs--mongoose-mein-operators)
11. [Common Mistakes](#-common-mistakes)
12. [Interview Questions](#-interview-questions)
13. [Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Category | Key Operators | Kaam |
|----------|---------------|------|
| **Comparison** | `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin` | Values compare karna |
| **Logical** | `$and`, `$or`, `$not`, `$nor` | Multiple conditions combine karna |
| **Element** | `$exists`, `$type` | Field presence ya BSON data type check karna |
| **Evaluation** | `$regex`, `$expr`, `$mod` | Pattern matching, expressions, aur modulo |
| **Array (Query)** | `$all`, `$size`, `$elemMatch`, `$in`, `$nin` | Arrays ke andar filter karna |
| **Update (Field & Array)** | `$set`, `$unset`, `$inc`, `$mul`, `$rename`, `$min`, `$max`, `$push`, `$addToSet`, `$pull` | Document fields aur arrays ko modify karna |

---

## 1. 🤔 What are Operators in MongoDB?

> **Operators** MongoDB ke **special keywords** hain jo hamesha **`$` (dollar)** symbol se shuru hote hain.

* Ye query objects (`find`, `updateOne`, `deleteMany`, etc.) ke andar use hote hain.
* Ye data ko **filter, compare, search, aur manipulate** karne mein madad karte hain.

```js
// Simple Example:
db.users.find({ age: { $gt: 18 } })
```

> 💡 **Simple samjho:** Agar normal query `{ age: 18 }` sirf exact match karti hai, toh **Operators** (`$gt`, `$or`, `$regex`, `$inc`) aapko `>`, `<`, `OR`, `LIKE`, aur `+1` jaisi superpowers dete hain.

---

## 2. 🗂️ Types of MongoDB Operators

MongoDB ke operators ko mainly **6 categories** mein baanta jaata hai:

1. **Comparison Operators** — values compare karne ke liye
2. **Logical Operators** — multiple conditions lagane ke liye
3. **Element Operators** — field exist karti hai ya uska type kya hai
4. **Evaluation Operators** — regex, expressions, aur math logic
5. **Array Operators** — arrays par query karne ke liye
6. **Update Operators** — fields aur arrays ko update karne ke liye

---

## 3. ⚖️ Comparison Operators

| Operator | Matlab | Example |
|----------|--------|---------|
| **`$eq`** | Equal to (`==`) | `{ age: { $eq: 21 } }` *(ya seedha `{ age: 21 }`)* |
| **`$ne`** | Not equal (`!=`) | `{ city: { $ne: "Delhi" } }` |
| **`$gt`** | Greater than (`>`) | `{ age: { $gt: 25 } }` |
| **`$lt`** | Less than (`<`) | `{ price: { $lt: 5000 } }` |
| **`$gte`** | Greater than or equal (`>=`) | `{ age: { $gte: 18 } }` |
| **`$lte`** | Less than or equal (`<=`) | `{ price: { $lte: 10000 } }` |
| **`$in`** | List mein se **koi bhi ek** | `{ city: { $in: ["Delhi", "Kolkata"] } }` |
| **`$nin`** | List mein se **koi bhi nahi** | `{ city: { $nin: ["Mumbai"] } }` |

### Examples

```js
// Age 25 se badi
db.users.find({ age: { $gt: 25 } })

// Price 1000 se 5000 ke beech (inclusive)
db.products.find({ price: { $gte: 1000, $lte: 5000 } })

// City Delhi ya Patna ho
db.users.find({ city: { $in: ["Delhi", "Patna"] } })
```

---

## 4. 🧠 Logical Operators

| Operator | Matlab | Syntax |
|----------|--------|--------|
| **`$and`** | **Saari** conditions true honi chahiye | `{ $and: [ { cond1 }, { cond2 } ] }` |
| **`$or`** | **Koi bhi ek** condition true ho | `{ $or: [ { cond1 }, { cond2 } ] }` |
| **`$not`** | Condition ko **ulta (negate)** karta hai | `{ field: { $not: { $gt: 18 } } }` |
| **`$nor`** | **Saari** conditions false honi chahiye | `{ $nor: [ { cond1 }, { cond2 } ] }` |

### Examples

```js
// Age 18 se kam YA 60 se zyada
db.users.find({
  $or: [ { age: { $lt: 18 } }, { age: { $gt: 60 } } ]
})

// Age > 18 AUR city Kolkata (explicit $and)
db.users.find({
  $and: [ { age: { $gt: 18 } }, { city: "Kolkata" } ]
})

// Implicit $and (short & clean tarika!)
db.users.find({ age: { $gt: 18 }, city: "Kolkata" })

// Jo na Delhi se ho aur na Mumbai se
db.users.find({
  $nor: [ { city: "Delhi" }, { city: "Mumbai" } ]
})
```

---

## 5. 🔍 Element Operators

| Operator | Kaam | Example |
|----------|------|---------|
| **`$exists`** | Check karta hai ki field document mein **maujood hai ya nahi** (`true` / `false`) | `{ phone: { $exists: true } }` |
| **`$type`** | Field ka **BSON data type** check karta hai | `{ age: { $type: "int" } }` |

### Examples

```js
// Sirf wahi users jinke paas phone field hai
db.users.find({ phone: { $exists: true } })

// Sirf wahi users jinki age integer type hai
db.users.find({ age: { $type: "int" } })
```

> 📝 Common `$type` values: `"string"`, `"int"`, `"double"`, `"bool"`, `"array"`, `"object"`, `"date"`, `"objectId"`, `"null"`.

---

## 6. 🧮 Evaluation Operators

| Operator | Kaam | Example |
|----------|------|---------|
| **`$regex`** | Strings par **pattern matching** (SQL ke `LIKE` jaisa) | `{ name: { $regex: "^A" } }` |
| **`$expr`** | Query ke andar **aggregation expressions** use karna (do fields compare karna) | `{ $expr: { $gt: ["$spent", "$budget"] } }` |
| **`$mod`** | **Modulo (remainder)** check karna `[divisor, remainder]` | `{ age: { $mod: [5, 0] } }` |

### Examples

```js
// Naam 'A' se shuru ho
db.users.find({ name: { $regex: "^A" } })

// Case-insensitive search ("manas", "Manas", "MANAS")
db.users.find({ name: { $regex: "manas", $options: "i" } })

// Age jo 5 se poori divide ho (remainder 0)
db.users.find({ age: { $mod: [5, 0] } })

// Aise orders jahan discount price se bada ho (do fields ki tulna)
db.orders.find({ $expr: { $gt: ["$spent", "$budget"] } })
```

---

## 7. 📦 Array Operators

| Operator | Kaam | Example |
|----------|------|---------|
| **`$all`** | Array mein **saare specified elements** hone chahiye | `{ tags: { $all: ["mongodb", "database"] } }` |
| **`$size`** | Array ki **exact length** match karta hai | `{ tags: { $size: 3 } }` |
| **`$elemMatch`** | Array ke andar ke **documents/objects** mein multiple conditions match karta hai | `{ scores: { $elemMatch: { subject: "Math", marks: { $gt: 80 } } } }` |
| **`$in`** | Array mein diye gaye values mein se **koi ek** ho | `{ tags: { $in: ["react", "node"] } }` |
| **`$nin`** | `$in` ka ulta — koi bhi value na ho | `{ tags: { $nin: ["php", "java"] } }` |

### Examples

```js
// Posts jinme exactly 3 tags hain
db.posts.find({ tags: { $size: 3 } })

// Posts jinme "mongodb" AUR "database" dono tags hain
db.posts.find({ tags: { $all: ["mongodb", "database"] } })

// Array of objects mein condition match karna
db.students.find({
  results: { $elemMatch: { subject: "JS", score: { $gte: 90 } } }
})
```

---

## 8. ✏️ Update Operators

Update operators data ko **`updateOne()`** ya **`updateMany()`** mein safely modify karne ke kaam aate hain.

### 8.1 Field Update Operators

| Operator | Kaam | Example |
|----------|------|---------|
| **`$set`** | Field ki value set ya update karta hai | `{ $set: { age: 22 } }` |
| **`$unset`** | Document se field **remove** karta hai | `{ $unset: { city: "" } }` |
| **`$inc`** | Number ko **increase ya decrease** karta hai | `{ $inc: { stock: 10 } }` / `{ $inc: { stock: -1 } }` |
| **`$mul`** | Number ko **multiply** karta hai | `{ $mul: { price: 1.1 } }` |
| **`$rename`** | Field ka **naam badalta** hai | `{ $rename: { city: "location" } }` |
| **`$min`** | Field ko tabhi update karta hai jab **nayi value chhoti** ho | `{ $min: { lowPrice: 499 } }` |
| **`$max`** | Field ko tabhi update karta hai jab **nayi value badi** ho | `{ $max: { highScore: 95 } }` |

### 8.2 Array Update Operators

| Operator | Kaam | Example |
|----------|------|---------|
| **`$push`** | Array mein naya element **add** karta hai | `{ $push: { tags: "backend" } }` |
| **`$addToSet`** | Array mein element add karta hai **bina duplicate ke** | `{ $addToSet: { tags: "mongodb" } }` |
| **`$pull`** | Array se matching element **remove** karta hai | `{ $pull: { tags: "old" } }` |

### Examples

```js
// Laptop ka stock 10 se badhana
db.products.updateOne(
  { name: "Laptop" },
  { $inc: { stock: 10 } }
)

// Multiple operators ek saath
db.users.updateOne(
  { name: "Manas" },
  {
    $set: { active: true },
    $inc: { age: 1 },
    $addToSet: { skills: "MongoDB" }
  }
)
```

---

## 9. 🔄 SQL vs MongoDB Operators Cheat Sheet

| SQL | MongoDB |
|-----|---------|
| `age = 21` | `{ age: { $eq: 21 } }` ya `{ age: 21 }` |
| `age > 25` | `{ age: { $gt: 25 } }` |
| `city IN ('Delhi', 'Patna')` | `{ city: { $in: ["Delhi", "Patna"] } }` |
| `name LIKE 'A%'` | `{ name: { $regex: "^A" } }` |
| `age IS NOT NULL` | `{ age: { $exists: true } }` |
| `SET stock = stock + 10` | `{ $inc: { stock: 10 } }` |

---

## 10. 🟢 Node.js + Mongoose mein Operators

Mongoose mein bhi **bilkul wahi MongoDB operators** use hote hain:

```js
// Query with Comparison & Logical Operators
const products = await Product.find({
  price: { $gte: 1000, $lte: 5000 },
  name: { $regex: "phone", $options: "i" }
});

// Update with $inc & $addToSet
await Product.updateOne(
  { name: "Laptop" },
  {
    $inc: { stock: 10 },
    $addToSet: { tags: "featured" }
  }
);
```

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
|---------|--------|-------|
| `updateOne({ name: "Laptop" }, { stock: 10 })` | `{ $set: { stock: 10 } }` ya `{ $inc: { stock: 10 } }` | Update mein operator lagana zaroori hai |
| `$or: { age: 18, city: "Delhi" }` | `$or: [ { age: 18 }, { city: "Delhi" } ]` | `$and`, `$or`, `$nor` hamesha **array `[...]`** lete hain |
| `$regex` mein bina quotes regex bhoolna | `{ $regex: "^A", $options: "i" }` | Case-insensitive ke liye `$options: "i"` zaroori hai |
| `$push` use karna jab unique items chahiye | `$addToSet` use karo | `$push` duplicates allow karta hai |
| `$size` ke saath range (`$gt`) lagana | Exact number do: `{ $size: 3 }` | `$size` sirf exact length match karta hai |

---

## 🎯 Interview Questions

### Q1. What are MongoDB Operators and how do you identify them?

**✅ Answer**
- MongoDB operators are special keywords used inside queries and updates to **filter, compare, evaluate, and manipulate data**.
- They always start with a **`$` (dollar)** symbol (e.g., `$gt`, `$or`, `$exists`, `$regex`, `$inc`).

**🗣️ Hinglish Explanation**
MongoDB operators special keywords hain jo hamesha `$` symbol se shuru hote hain. Ye `find()` aur `update()` queries mein data compare, filter aur modify karne ke kaam aate hain.

---

### Q2. What is the difference between `$push` and `$addToSet`?

**✅ Answer**
- **`$push`** appends an element to an array **even if it already exists** (allows duplicates).
- **`$addToSet`** appends an element **only if it is not already present** in the array (prevents duplicates).

**🗣️ Hinglish Explanation**
`$push` array mein element seedha add kar deta hai, chahe wo pehle se ho ya na ho. `$addToSet` tabhi add karta hai jab wo element array mein pehle se na ho — isse duplicates nahi bante.

---

### Q3. What is the difference between `$all` and `$in`?

**✅ Answer**
- **`$in`** matches documents where the field/array contains **at least one** of the specified values (OR logic).
- **`$all`** matches array fields that contain **all** of the specified elements (AND logic).

**🗣️ Hinglish Explanation**
`$in` mein list mein se **koi ek** value match honi chahiye, jabki `$all` mein **saari** values array ke andar maujood honi chahiye.

---

### Q4. When do we use `$exists` vs `$type`?

**✅ Answer**
- **`$exists`** checks whether a field is **present or absent** in a document (`true` / `false`).
- **`$type`** checks the **BSON data type** of a field (e.g., `"int"`, `"string"`, `"array"`).

**🗣️ Hinglish Explanation**
`$exists` ye batata hai ki document mein wo field hai ya nahi, aur `$type` ye batata hai ki us field ke andar kis type ka data (int, string, etc.) store hai.

---

## ✅ Revision Checklist

- [ ] Operators kya hote hain aur `$` symbol se shuru hote hain, yaad hai
- [ ] Comparison operators (`$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`) clear hain
- [ ] Logical operators (`$and`, `$or`, `$not`, `$nor`) array syntax ke saath yaad hain
- [ ] Element operators (`$exists`, `$type`) samajh aaye
- [ ] Evaluation operators (`$regex`, `$expr`, `$mod`) ke examples yaad hain
- [ ] Array operators (`$all`, `$size`, `$elemMatch`, `$in`, `$nin`) clear hain
- [ ] Field & Array Update operators (`$set`, `$unset`, `$inc`, `$mul`, `$rename`, `$min`, `$max`, `$push`, `$addToSet`, `$pull`) aate hain
- [ ] Mongoose mein operators use kar sakte ho

---

⭐ Happy Coding!