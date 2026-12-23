# 🧭 MongoDB Cursor — Complete Beginner Guide

Maan lo aapke database mein **10 lakh users** hain. Agar MongoDB ek hi baar mein saara data bhej de, toh **memory crash** ho sakti hai aur **network slow** ho jaayega. Isliye MongoDB **`find()`** query par direct saare documents bhejne ke bajaye ek **Cursor** return karta hai aur data **batch by batch** bhejta hai. Is README mein **Cursor kya hota hai**, **Cursor Methods (`next()`, `hasNext()`, `limit()`, `skip()`, `sort()`)**, **Cursor Chaining & Pagination**, **Node.js + Mongoose usage**, common mistakes, interview questions, aur revision checklist Hinglish mein cover kiye gaye hain.

## 📚 Table of Contents

 1. [Cursor kya hota hai aur kyun zaroori hai?](#1--cursor-kya-hota-hai-aur-kyun-zaroori-hai)

 2. [Cursor kaise kaam karta hai? (Batching)](#2--cursor-kaise-kaam-karta-hai-batching)

 3. Important Cursor Methods

 4. [Code Examples (`next`, `hasNext`, `limit`, `skip`, `sort`)](#4--code-examples)

 5. [Cursor Chaining & Pagination](#5--cursor-chaining--pagination)

 6. [Cursor Execution Order (Important!)](#6--cursor-execution-order-important)

 7. [Node.js + Mongoose mein Cursor & Pagination](#7--nodejs--mongoose-mein-cursor--pagination)

 8. [Common Mistakes](#-common-mistakes)

 9. [Interview Questions](#-interview-questions)

10. [Revision Checklist](#-revision-checklist)

## ⚡ Quick Summary

| Concept | Ek line mein | 
| ----- | ----- | 
| **Cursor** | Ek **pointer** jo query ke result set ki taraf ishara karta hai | 
| **`db.users.find()`** | Direct documents nahi, **Cursor** return karta hai | 
| **Batching** | Memory crash aur slow network se bachne ke liye data **batch by batch** aata hai | 
| **`next()`** | Agla (next) document fetch karta hai | 
| **`hasNext()`** | Check karta hai ki aur documents bache hain ya nahi (`true`/`false`) | 
| **`limit(n)`** | Sirf `n` documents return karta hai | 
| **`skip(n)`** | Shuru ke `n` documents skip karta hai | 
| **`sort({ field: 1 / -1 })`** | Ascending (`1`) ya Descending (`-1`) order mein sort karta hai | 

## 1. 🤔 Cursor kya hota hai aur kyun zaroori hai?

Maan lo aapke database mein **10 lakh users** hain. Agar MongoDB ek hi baar mein sab data bhej de:

* ❌ **Memory crash** ho sakti hai

* ❌ **Network bahut slow** ho jaayega

Isliye MongoDB kya karta hai:

* ✅ Ek **Cursor** create karta hai

* ✅ Data **batch by batch** bhejta hai

```
const cursor = db.users.find()

```

> 📝 Ye command documents ko **immediately return nahi karti**, balki ek **cursor** return karti hai. `mongosh` (MongoDB shell) automatically cursor ko iterate karke documents screen par dikha deta hai (default: ek baar mein **20 documents**, phir `it` type karke agle 20 dekhte hain).

> 💡 **Simple samjho:** Cursor ek **bookmark** jaisa hai jo batata hai ki aap kitne documents padh chuke ho aur agla document kahan se shuru hoga.

## 2. 🔄 Cursor kaise kaam karta hai? (Batching)

```
db.users.find() ──► Cursor (Pointer)
                      ├── Batch 1 (Docs 1–20)   ──► App / Shell
                      ├── Batch 2 (Docs 21–40)  ──► jab zaroorat ho
                      └── ...

```

| Fayda | Detail | 
| ----- | ----- | 
| **Low Memory Usage** | Saara data ek saath RAM mein load nahi hota | 
| **Fast Initial Response** | Pehla batch turant mil jaata hai | 
| **Control** | `limit()`, `skip()`, `sort()` se exact data control kar sakte ho | 

## 3. 🛠️ Important Cursor Methods

| Method | Kaam | 
| ----- | ----- | 
| **`next()`** | Next document fetch karta hai | 
| **`hasNext()`** | Check karta hai aur documents bache hain ya nahi (`true` / `false`) | 
| **`limit(n)`** | Kitne documents chahiye (`n`) | 
| **`skip(n)`** | Pehle `n` documents skip karta hai | 
| **`sort(obj)`** | Documents ko sort karta hai (`1` = ascending, `-1` = descending) | 
| **`toArray()`** *(Bonus)* | Saare remaining documents ko JS array mein convert karta hai | 
| **`forEach(fn)`** *(Bonus)* | Har document par ek function chalata hai | 

## 4. 💻 Code Examples

```
const cursor = db.users.find()

// 1. next() — agla document lo
cursor.next()

// 2. hasNext() — kya aur documents bache hain?
cursor.hasNext()

// 3. limit() — sirf 5 documents
db.users.find().limit(5)

// 4. skip() — pehle 5 documents skip karo
db.users.find().skip(5)

// 5. sort() — sort by age
db.users.find().sort({ age: 1 })    // Ascending (chhote se bade)
db.users.find().sort({ age: -1 })   // Descending (bade se chhote)

```

### Loop ke saath `hasNext()` aur `next()`

```
const cursor = db.users.find({ city: "Delhi" });

while (cursor.hasNext()) {
  const user = cursor.next();
  print(user.name);
}

```

## 5. 🔗 Cursor Chaining & Pagination

Hum multiple cursor methods ko **ek saath chain** (jod) kar sakte hain — ye **Pagination** mein sabse zyada use hota hai.

```
db.users.find()
  .sort({ age: -1 })   // 1. Sort by age (descending)
  .skip(5)             // 2. Skip first 5
  .limit(5)            // 3. Return next 5

```

### Pagination Formula

```
const page = 2;
const limit = 5;

db.users.find()
  .sort({ createdAt: -1 })
  .skip((page - 1) * limit)
  .limit(limit)

```

| Page | Limit | `skip((page - 1) * limit)` | Kaun-se docs milenge? | 
| ----- | ----- | ----- | ----- | 
| **1** | 5 | `0` | Docs 1–5 | 
| **2** | 5 | `5` | Docs 6–10 | 
| **3** | 5 | `10` | Docs 11–15 | 

## 6. ⚡ Cursor Execution Order (Important!)

Chahe aap kisi bhi order mein method likho, MongoDB internally hamesha is **exact sequence** mein execute karta hai:

```
1. sort()  ──►  2. skip()  ──►  3. limit()

```

Isliye `db.users.find().limit(5).skip(5).sort({ age: -1 })` likhne par bhi MongoDB pehle **sort**, phir **skip**, aur aakhir mein **limit** karega.

## 7. 🟢 Node.js + Mongoose mein Cursor & Pagination

```
// Pagination API with Express + Mongoose
app.get("/users", async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const users = await User.find()
    .sort({ age: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(users);
});

```

### Bahut bade data ke liye Mongoose Cursor (`.cursor()`)

```
const cursor = User.find().cursor();

for (let user = await cursor.next(); user != null; user = await cursor.next()) {
  console.log(user.name); // ek time par ek hi document RAM mein!
}

```

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? | 
| ----- | ----- | ----- | 
| `find()` ko poora array samajhkar `db.users.find().length` karna | `countDocuments()` ya `.toArray().length` | `find()` cursor return karta hai, array nahi | 
| 10 lakh docs par `.toArray()` chalana | Cursor iterate karo ya `limit()` / pagination lagao | Memory crash ho sakti hai | 
| `sort({ age: "asc" })` mongosh mein | `sort({ age: 1 })` / `sort({ age: -1 })` | mongosh mein `1` (asc) aur `-1` (desc) lagta hai | 
| Pagination mein `sort()` bhool jaana | Hamesha `sort()` ke saath `skip()` + `limit()` lagao | Bina sort ke pages mein duplicate/missing docs aa sakte hain | 
| Cursor exhaust hone ke baad dubara `next()` | Naya cursor banao | Ek baar end par pahunch kar cursor khatam ho jaata hai | 

## 🎯 Interview Questions

### Q1. What is a Cursor in MongoDB?

**✅ Answer**

* A **cursor** is a **pointer** to the result set of a query (`find()`).

* Instead of returning all documents at once (which could crash memory), MongoDB returns a cursor and sends data **in batches**.

**🗣️ Hinglish Explanation**
Cursor ek pointer hai jo query ke result set ki taraf ishara karta hai. `find()` ek saath 10 lakh documents nahi bhejta, balki cursor deta hai aur data batch by batch bhejta hai taaki memory aur network safe rahein.

### Q2. What are `next()` and `hasNext()` in MongoDB cursors?

**✅ Answer**

* **`hasNext()`** returns a boolean (`true`/`false`) indicating whether more documents remain in the cursor.

* **`next()`** fetches and returns the **next document** from the cursor.

**🗣️ Hinglish Explanation**
`hasNext()` check karta hai ki cursor mein abhi aur documents bache hain ya nahi, aur `next()` agla document nikal kar deta hai.

### Q3. How is pagination implemented using Cursor methods?

**✅ Answer**

* By chaining **`sort()`**, **`skip()`**, and **`limit()`**:

  ```
  db.users.find().sort({ age: -1 }).skip((page - 1) * limit).limit(limit)
  
  ```

* Internally, MongoDB always executes them in the order: **`sort` → `skip` → `limit`**.

**🗣️ Hinglish Explanation**
Pagination ke liye hum `sort()`, `skip()`, aur `limit()` ko chain karte hain. Formula hai `skip((page - 1) * limit)` aur `limit(limit)`. MongoDB internally hamesha pehle sort, phir skip, aur phir limit karta hai.

## ✅ Revision Checklist

* \[ \] Cursor kya hota hai aur batching kyun zaroori hai, samajh aaya

* \[ \] `db.users.find()` direct array nahi, cursor return karta hai, yaad hai

* \[ \] `next()` aur `hasNext()` ka use aur loop example clear hai

* \[ \] `limit()`, `skip()`, aur `sort({ field: 1 / -1 })` yaad hain

* \[ \] Cursor chaining aur pagination formula `skip((page - 1) * limit)` aata hai

* \[ \] Execution order (`sort` → `skip` → `limit`) pata hai

* \[ \] Mongoose mein pagination aur `.cursor()` likh sakte ho

⭐ Happy Coding!