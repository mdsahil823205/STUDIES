# 🛠️ MongoDB Setup & CRUD Operations — Complete Beginner Guide

**MongoDB Setup aur CRUD Operations** backend development ka sabse pehla aur important practical step hai. Is README mein hum **MongoDB ka Architecture (`mongod`, `mongosh`, Compass)**, Local aur Cloud (Atlas) setup, **Database & Collection management commands**, poora **CRUD (Create, Read, Update, Delete)**, aur kuch extra super-useful shell commands (Projection, Sorting, Pagination, BulkWrite, Indexes) Hinglish mein step-by-step seekhenge.

---

## 📚 Table of Contents

1. [MongoDB Architecture (`mongod`, `mongosh`, Compass)](#1--mongodb-architecture-mongod-mongosh-compass)
2. [Local Setup & Connection Strings](#2--local-setup--connection-strings)
3. [MongoDB Cloud Setup (Atlas Quick Steps)](#3--mongodb-cloud-setup-atlas-quick-steps)
4. [Database Commands (`mongosh`)](#4--database-commands-mongosh)
5. [Collection Commands (`mongosh`)](#5--collection-commands-mongosh)
6. [CRUD Operations — Create (Insert)](#6--crud-operations--create-insert)
7. [CRUD Operations — Read (Find & Filter)](#7--crud-operations--read-find--filter)
8. [CRUD Operations — Update](#8--crud-operations--update)
9. [CRUD Operations — Delete](#9--crud-operations--delete)
10. [Extra Important Shell Commands (Pro Tips)](#10--extra-important-shell-commands-pro-tips)
11. [Complete CRUD Cheat Sheet](#11--complete-crud-cheat-sheet)
12. [Common Mistakes](#-common-mistakes)
13. [Interview Questions](#-interview-questions)
14. [Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Component / Command | Ek line mein |
|---------------------|--------------|
| **`mongod`** | MongoDB ka **Database Server (Engine)** jo actual data store aur manage karta hai |
| **`mongosh`** | **CLI Tool** (MongoDB Shell) jisse terminal mein commands likhkar DB se baat karte hain |
| **MongoDB Compass** | **GUI Tool** jisse visually (clicks se) data dekh aur manage kar sakte hain |
| **`localhost:27017`** | MongoDB ka default local address aur port number |
| **`show dbs`** | Saare databases ki list dikhata hai |
| **`use <db_name>`** | Naya database banata hai ya existing database par switch karta hai |
| **`show collections`** | Current database ki saari collections dikhata hai |
| **Create** | `insertOne()` aur `insertMany()` |
| **Read** | `find()`, `findOne()`, `countDocuments()` |
| **Update** | `updateOne()`, `updateMany()`, `replaceOne()` (`$set`, `$inc` ke saath) |
| **Delete** | `deleteOne()`, `deleteMany()` |

---

## 1. 🏗️ MongoDB Architecture (`mongod`, `mongosh`, Compass)

MongoDB ko samajhne ke liye iske 3 main hisson ka kaam pata hona zaroori hai:

```
                 mongod (Database Server Running)
                               ▲
                               │
                       localhost:27017
                               │
               ┌───────────────┴───────────────┐
               ▼                               ▼
        mongosh (CLI)                 MongoDB Compass (GUI)
  (Terminal se commands)               (Visual interface)
```

| Tool | Full Form / Role | Kaam |
|------|------------------|------|
| **`mongod`** | **Mongo Daemon (Server)** | Ye MongoDB ka asli **engine** hai. Background mein chalta hai, data store karta hai, queries handle karta hai aur databases manage karta hai. |
| **`mongosh`** | **MongoDB Shell (CLI)** | Ye command-line interface hai jahan developers JavaScript jaise commands likhkar `mongod` server se communicate karte hain. |
| **Compass** | **GUI Tool** | Graphical User Interface hai jahan bina commands yaade kiye tables/documents ki tarah data dekh, edit aur filter kar sakte hain. |

> 💡 **Simple samjho:** `mongod` = Car ka Engine (jo asli kaam karta hai). `mongosh` = Manual Gear/Steering (terminal control). `Compass` = Automatic Dashboard (visual control).

---

## 2. 💻 Local Setup & Connection Strings

Jab aap apne computer par MongoDB Community Server install karte hain, toh `mongod` server background mein start ho jaata hai.

### Default Local Address

| Connection String | Matlab |
|-------------------|--------|
| `mongodb://localhost:27017` | Default local address (`localhost` = aapka apna computer) |
| `mongodb://127.0.0.1:27017` | IPv4 loopback address (`localhost` aur `127.0.0.1` ek hi cheez hain) |

> 📝 **Default Port:** MongoDB hamesha port **`27017`** par chalta hai.

### Terminal se `mongosh` connect karna

```bash
# Default localhost:27017 se connect karne ke liye:
mongosh

# Ya explicit connection string dekar:
mongosh "mongodb://localhost:27017"
```

### Useful Shell Utility Commands (Extra)

| Command | Kaam |
|---------|------|
| `cls` ya `Ctrl + L` | Terminal screen saaf karne ke liye |
| `help` | `mongosh` ke saare available commands dekhne ke liye |
| `db.help()` | Database level ke saare methods dekhne ke liye |
| `db.users.help()` | `users` collection par chalne wale saare methods dekhne ke liye |
| `exit` ya `quit()` | `mongosh` shell se bahar nikalne ke liye |

---

## 3. ☁️ MongoDB Cloud Setup (Atlas Quick Steps)

Agar aap apne system par install nahi karna chahte, toh **MongoDB Atlas** (Cloud) use kar sakte hain:

| Step | Action |
|------|--------|
| **1** | MongoDB Atlas par free account banayein aur **M0 Free Cluster** create karein. |
| **2** | **Database Access** mein jaakar ek Username aur Password banayein. |
| **3** | **Network Access** mein apna IP address add karein (testing ke liye `0.0.0.0/0` allow kar sakte hain). |
| **4** | **Connect → Shell / Compass** par click karke connection string copy karein. |

```bash
# Atlas se mongosh connect karne ka tarika:
mongosh "mongodb+srv://cluster0.xxxxx.mongodb.net/" --username <your_username>
```

---

## 4. 🗄️ Database Commands (`mongosh`)

Database collections ka container hota hai. Niche diye gaye commands database manage karne ke liye use hote hain:

```js
// 1. Saare databases ki list dekhna
show dbs
// ya
show databases

// 2. Naya database banana ya existing database par switch karna
use collegeDB

// 3. Abhi aap kis database mein hain ye check karna
db

// 4. Current database ko permanently delete karna (⚠️ Dhyan se!)
db.dropDatabase()
```

### Extra Important Database Commands

```js
// Current database ka status aur size dekhna
db.stats()

// MongoDB server ka version check karna
db.version()

// Server par chal rahe current operations dekhna
db.currentOp()
```

> ⚠️ **Important Rule:** Jab aap `use collegeDB` chalate hain, toh `show dbs` mein `collegeDB` **tab tak nahi dikhega** jab tak aap usme kam se kam **1 collection aur 1 document** insert nahi kar dete!

---

## 5. 📂 Collection Commands (`mongosh`)

Collection documents ka group hota hai (SQL ki **Table** jaisa).

```js
// 1. Current database ki saari collections dekhna
show collections
// ya
show tables

// 2. Explicitly ek nayi collection banana
db.createCollection("users")

// 3. Collection ka naam badalna (Rename)
db.users.renameCollection("students")

// 4. Poori collection ko delete karna (⚠️ Dhyan se!)
db.students.drop()
```

### Extra: Capped Collection (Fixed Size Collection)

Agar aap logs store kar rahe hain aur chahte hain ki purana data apne aap delete hota rahe jab size full ho jaaye:

```js
db.createCollection("logs", {
  capped: true,
  size: 5242880,   // Max size in bytes (5 MB)
  max: 5000        // Max 5000 documents
})
```

> 💡 **Auto-Creation:** `db.createCollection()` chalana zaroori nahi hota. Agar aap seedha `db.users.insertOne({...})` chalayenge, toh MongoDB khud `users` collection bana dega!

---

## 6. ➕ CRUD Operations — Create (Insert)

Database mein naya data (document) daalne ke liye **Create** operations use hote hain.

### 1. `insertOne()` — Ek single document insert karna

```js
db.users.insertOne({
  name: "Manas",
  age: 21,
  city: "Bhagalpur"
})
```

**Output:**

```js
{
  acknowledged: true,
  insertedId: ObjectId("675d1a2b3c4d5e6f7a8b9c0d")
}
```

### 2. `insertMany()` — Ek saath multiple documents insert karna

```js
db.users.insertMany([
  { name: "Rahul", age: 22, city: "Patna" },
  { name: "Aman", age: 20, city: "Delhi" },
  { name: "Priya", age: 21, city: "Bhagalpur", skills: ["React", "Node"] }
])
```

**Output:**

```js
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId("675d1a2b3c4d5e6f7a8b9c0e"),
    '1': ObjectId("675d1a2b3c4d5e6f7a8b9c0f"),
    '2': ObjectId("675d1a2b3c4d5e6f7a8b9c10")
  }
}
```

### Extra: `ordered: false` Option

Agar `insertMany` mein 10 documents hain aur 3rd wale mein duplicate `_id` error aa jaaye, toh by default baaki insert ruk jaate hain. `ordered: false` lagane se error wale ko chhodkar baaki sab insert ho jaate hain:

```js
db.users.insertMany(
  [
    { _id: 1, name: "A" },
    { _id: 1, name: "B" }, // Duplicate error
    { _id: 2, name: "C" }  // Ye phir bhi insert hoga!
  ],
  { ordered: false }
)
```

---

## 7. 📖 CRUD Operations — Read (Find & Filter)

Database se data nikalne aur dekhne ke liye **Read** operations use hote hain.

### Basic Read Commands

```js
// 1. Collection ke saare documents fetch karna
db.users.find()

// 2. Output ko readable/formatted JSON mein dekhna (Purane mongo shell mein zyada use hota tha, mongosh auto-pretty karta hai)
db.users.find().pretty()

// 3. Condition ke hisaab se pehla matching document nikalna
db.users.findOne({ name: "Manas" })

// 4. Filter lagakar saare matching documents nikalna
db.users.find({ city: "Bhagalpur" })
```

### Extra Important Read Commands (Must Know!)

#### A. Count Documents (Ginti karna)

```js
// Total kitne documents hain
db.users.countDocuments()

// Bhagalpur ke kitne users hain
db.users.countDocuments({ city: "Bhagalpur" })
```

#### B. Projection (Sirf zaroori fields dikhana)

```js
// Sirf name aur age dikhao (_id default aata hai)
db.users.find({}, { name: 1, age: 1 })

// _id ko bhi hide karo
db.users.find({}, { name: 1, age: 1, _id: 0 })
```

#### C. Sorting, Limiting & Skipping (Pagination)

```js
// Age ke hisaab se Ascending (1) aur Descending (-1) sort
db.users.find().sort({ age: 1 })
db.users.find().sort({ age: -1 })

// Sirf top 2 results dikhao
db.users.find().limit(2)

// Pehle 2 chhodkar agle 2 dikhao (Pagination)
db.users.find().skip(2).limit(2)
```

#### D. Distinct Values (Unique values nikalna)

```js
// Saare users kis-kis unique city se hain
db.users.distinct("city")
// Output: [ 'Bhagalpur', 'Delhi', 'Patna' ]
```

#### E. Comparison & Logical Filters

```js
// Age 20 se badi ($gt) aur 25 se chhoti ya barabar ($lte)
db.users.find({ age: { $gt: 20, $lte: 25 } })

// Ya toh Patna se ho YA Delhi se ($in)
db.users.find({ city: { $in: ["Patna", "Delhi"] } })

// OR condition ($or)
db.users.find({ $or: [{ city: "Patna" }, { age: { $lt: 21 } }] })
```

---

## 8. ✏️ CRUD Operations — Update

Existing documents mein changes karne ke liye **Update** operations aur **Update Operators** (`$set`, `$inc`, `$unset`, etc.) use hote hain.

### 1. `updateOne()` — Pehle matching document ko update karna

```js
db.users.updateOne(
  { name: "Manas" },           // Filter: Kisko update karna hai
  { $set: { age: 22 } }        // Update: Kya change karna hai
)
```

### 2. `updateMany()` — Saare matching documents ko update karna

```js
db.users.updateMany(
  { city: "Bhagalpur" },               // Filter: Jinki city Bhagalpur hai
  { $set: { city: "Patna" } }          // Update: Sabki city Patna kar do
)
```

### 3. Extra Important Update Commands & Operators

#### A. `$inc` (Number badhana ya ghatana)

```js
// Manas ki age 1 saal badhao
db.users.updateOne({ name: "Manas" }, { $inc: { age: 1 } })

// Age 2 kam karo
db.users.updateOne({ name: "Manas" }, { $inc: { age: -2 } })
```

#### B. `$unset` (Kisi field ko document se delete karna)

```js
// Manas ke document se 'city' field hata do
db.users.updateOne({ name: "Manas" }, { $unset: { city: "" } })
```

#### C. Array Update Operators (`$push`, `$addToSet`, `$pull`)

```js
// Array mein naya element add karna
db.users.updateOne({ name: "Priya" }, { $push: { skills: "MongoDB" } })

// Array mein add karna, par duplicate na ho
db.users.updateOne({ name: "Priya" }, { $addToSet: { skills: "React" } })

// Array se koi element hatana
db.users.updateOne({ name: "Priya" }, { $pull: { skills: "Node" } })
```

#### D. `upsert: true` (Update + Insert)

Agar document mil jaaye toh update karega, aur **nahi mile toh naya insert** kar dega:

```js
db.users.updateOne(
  { name: "Vikram" },
  { $set: { age: 24, city: "Kolkata" } },
  { upsert: true }
)
```

#### E. `replaceOne()` (Poora document replace karna)

```js
// Poora purana document hata kar naya document rakh dega (_id same rahegi)
db.users.replaceOne(
  { name: "Aman" },
  { name: "Aman Kumar", age: 21, role: "Developer" }
)
```

---

## 9. 🗑️ CRUD Operations — Delete

Database se documents ko permanently hatane ke liye **Delete** operations use hote hain.

### 1. `deleteOne()` — Pehla matching document delete karna

```js
db.users.deleteOne({ name: "Rahul" })
```

### 2. `deleteMany()` — Saare matching documents delete karna

```js
// Jinki city Bhagalpur hai un sabko delete karo
db.users.deleteMany({ city: "Bhagalpur" })

// ⚠️ Collection ke SAARE documents delete karna (Collection khali ho jayegi, par delete nahi hogi)
db.users.deleteMany({})
```

### Extra: `findOneAndDelete()` & `findOneAndUpdate()`

Ye atomic operations hain jo document ko delete/update karne ke saath **wo document return bhi karte hain** (backend APIs mein bahut kaam aata hai):

```js
// Document delete karo aur delete hua data wapas pao
db.users.findOneAndDelete({ name: "Aman" })

// Update karo aur naya updated document wapas pao
db.users.findOneAndUpdate(
  { name: "Manas" },
  { $set: { age: 23 } },
  { returnDocument: "after" }
)
```

---

## 10. 🚀 Extra Important Shell Commands (Pro Tips)

Real-world projects aur interviews mein ye commands bahut kaam aate hain:

### 1. Indexes (Search ko super-fast banana)

```js
// 'name' field par index banana (1 = Ascending)
db.users.createIndex({ name: 1 })

// Unique index banana (Duplicate email allow nahi hoga)
db.users.createIndex({ email: 1 }, { unique: true })

// Collection ke saare indexes dekhna
db.users.getIndexes()

// Index delete karna
db.users.dropIndex("name_1")
```

### 2. Aggregation Pipeline (Data Analysis)

```js
// Har city mein kitne users hain aur unki average age kya hai
db.users.aggregate([
  { $group: { _id: "$city", totalUsers: { $sum: 1 }, avgAge: { $avg: "$age" } } },
  { $sort: { totalUsers: -1 } }
])
```

### 3. `bulkWrite()` (Ek hi request mein Insert, Update, Delete sab)

```js
db.users.bulkWrite([
  { insertOne: { document: { name: "Neha", age: 22 } } },
  { updateOne: { filter: { name: "Manas" }, update: { $set: { age: 24 } } } },
  { deleteOne: { filter: { name: "Rahul" } } }
])
```

---

## 11. 📋 Complete CRUD Cheat Sheet

| Category | Operation | Command Syntax |
|----------|-----------|----------------|
| **Database** | List DBs | `show dbs` |
| **Database** | Switch / Create | `use <db_name>` |
| **Database** | Current DB | `db` |
| **Database** | Drop DB | `db.dropDatabase()` |
| **Collection** | List Collections | `show collections` |
| **Collection** | Create | `db.createCollection("name")` |
| **Collection** | Rename | `db.oldName.renameCollection("newName")` |
| **Collection** | Drop | `db.colName.drop()` |
| **Create** | Single Insert | `db.col.insertOne({ ... })` |
| **Create** | Multiple Insert | `db.col.insertMany([ {...}, {...} ])` |
| **Read** | Find All | `db.col.find()` |
| **Read** | Find One | `db.col.findOne({ key: val })` |
| **Read** | Count | `db.col.countDocuments({ key: val })` |
| **Update** | Update Single | `db.col.updateOne({ filter }, { $set: { ... } })` |
| **Update** | Update Multiple | `db.col.updateMany({ filter }, { $set: { ... } })` |
| **Delete** | Delete Single | `db.col.deleteOne({ filter })` |
| **Delete** | Delete Multiple | `db.col.deleteMany({ filter })` |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
|---------|--------|-------|
| `mongod` band karke `mongosh` chalana | Pehle `mongod` server start rakhein | Bina server ke `ECONNREFUSED 127.0.0.1:27017` error aayega |
| `use myDB` ke baad `show dbs` mein DB dhundhna | Pehle 1 document insert karein | Empty database `show dbs` mein nahi dikhta |
| `db.users.updateOne({name: "Manas"}, {age: 22})` | `db.users.updateOne({name: "Manas"}, { $set: {age: 22} })` | Bina `$set` (update operator) ke MongoDB error deta hai |
| `db.users.deleteMany()` bina `{}` ke | `db.users.deleteMany({})` | Filter object dena mandatory hai |
| `db.users.insert(...)` ya `update(...)` use karna | `insertOne`/`insertMany`, `updateOne`/`updateMany` use karein | Purane methods `mongosh` mein deprecated hain |
| String ID se `_id` search karna: `find({_id: "675d..."})` | `find({_id: ObjectId("675d...")})` | Default `_id` ek `ObjectId` type hota hai, plain string nahi |

---

## 🎯 Interview Questions

### Q1. What is the difference between `mongod` and `mongosh`?

**✅ Answer**
- **`mongod`** (Mongo Daemon) is the primary **database server process** that handles data requests, manages data access, and performs background management operations on port `27017`.
- **`mongosh`** (MongoDB Shell) is the **command-line client (CLI)** used by developers to connect to `mongod` and run queries or administrative commands.

**🗣️ Hinglish Explanation**
`mongod` MongoDB ka asli server/engine hai jo background mein chalta hai aur data store karta hai. `mongosh` ek terminal tool (CLI) hai jiske zariye hum `mongod` server se connect hokar CRUD commands chalate hain.

---

### Q2. What is MongoDB Compass and how is it different from `mongosh`?

**✅ Answer**
- **MongoDB Compass** is the official **GUI (Graphical User Interface)** tool for MongoDB, allowing users to visually explore schemas, run queries, and manage indexes without writing CLI commands.
- **`mongosh`** is a text-based **CLI** ideal for scripting, automation, and quick terminal operations. Both connect to `mongod` via the same connection string (`mongodb://localhost:27017`).

**🗣️ Hinglish Explanation**
Compass ek visual (GUI) software hai jisme aap mouse clicks se databases aur documents dekh sakte hain, jabki `mongosh` ek terminal (CLI) tool hai jisme aapko commands type karne padte hain. Dono ek hi `mongod` server se connect hote hain.

---

### Q3. Why doesn't a newly created database show up in `show dbs`?

**✅ Answer**
- MongoDB uses **lazy creation** for databases and collections. Running `use <db_name>` only switches the context in memory; the database is physically created on disk only when the **first document is inserted** into a collection inside it.

**🗣️ Hinglish Explanation**
MongoDB mein `use myDB` chalane se database turant hard disk par nahi banta. Jab aap usme pehla document insert (`insertOne`) karte hain, tab database aur collection physically bante hain aur `show dbs` mein dikhne lagte hain.

---

### Q4. What is the difference between `updateOne()` and `replaceOne()`?

**✅ Answer**
- **`updateOne()`** modifies only the specified fields of a matching document using update operators like `$set` or `$inc`, keeping all other fields intact.
- **`replaceOne()`** completely overwrites the entire matching document with a new document (preserving only the `_id` field) and does not use `$set`.

**🗣️ Hinglish Explanation**
`updateOne` mein `$set` lagakar sirf wahi fields badalte hain jo aapne bataye hain, baaki purana data safe rehta hai. `replaceOne` poora purana document uda kar uski jagah bilkul naya document rakh deta hai (sirf `_id` wahi rehti hai).

---

### Q5. What is the difference between `db.collection.deleteMany({})` and `db.collection.drop()`?

**✅ Answer**
- **`deleteMany({})`** deletes **all documents** inside the collection, but the **collection itself and its indexes remain intact**.
- **`drop()`** removes the **entire collection along with all its documents and indexes** from the database, making it much faster for clearing huge collections.

**🗣️ Hinglish Explanation**
`deleteMany({})` collection ke andar ke saare documents saaf kar deta hai, par khali collection aur uske indexes bane rehte hain. `drop()` poori collection aur uske indexes ko hi database se khatam kar deta hai.

---

## ✅ Revision Checklist

- [ ] `mongod`, `mongosh`, aur `MongoDB Compass` ka role aur difference clear hai
- [ ] Default port `27017` aur `mongodb://localhost:27017` yaad hai
- [ ] `show dbs`, `use <db>`, `db`, aur `db.dropDatabase()` chala sakte hain
- [ ] `show collections`, `createCollection()`, `renameCollection()`, aur `drop()` aata hai
- [ ] `insertOne()` aur `insertMany()` se documents add kar sakte hain
- [ ] `find()`, `findOne()`, `countDocuments()`, `sort()`, `limit()`, `skip()` use karna aata hai
- [ ] Projection (`{ name: 1, _id: 0 }`) se specific fields filter kar sakte hain
- [ ] `updateOne()` aur `updateMany()` mein `$set`, `$inc`, `$unset`, `$push` laga sakte hain
- [ ] `upsert: true` aur `replaceOne()` ka concept samajh aa gaya hai
- [ ] `deleteOne()`, `deleteMany()`, aur `findOneAndDelete()` ka difference pata hai

---

⭐ Happy Coding!