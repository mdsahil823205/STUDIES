# 🧩 MongoDB with VS Code — Complete Setup & Usage Guide

**MongoDB for VS Code** ek official extension hai jiski madad se aap bina MongoDB Compass ya alag terminal khole, **seedha apne VS Code editor ke andar** hi MongoDB database (Local ya Atlas) se connect kar sakte hain, collections aur documents dekh sakte hain, aur **MongoDB Playgrounds** mein JavaScript queries run karke test kar sakte hain.

---

## 📚 Table of Contents

1. [VS Code mein MongoDB Extension kyun use karein?](#1--vs-code-mein-mongodb-extension-kyun-use-karein)
2. [Extension Install karne ke Steps](#2--extension-install-karne-ke-steps)
3. [Local MongoDB ya Atlas se Connect karna](#3--local-mongodb-ya-atlas-se-connect-karna)
4. [VS Code Sidebar se Data Explore karna (GUI)](#4--vs-code-sidebar-se-data-explore-karna-gui)
5. [MongoDB Playground kya hai aur kaise use karein?](#5--mongodb-playground-kya-hai-aur-kaise-use-karein)
6. [Playground mein CRUD Operations (Practical Examples)](#6--playground-mein-crud-operations-practical-examples)
7. [VS Code Integrated Terminal mein `mongosh` chalana](#7--vs-code-integrated-terminal-mein-mongosh-chalana)
8. [Node.js + Mongoose Project ko VS Code mein Run karna](#8--nodejs--mongoose-project-ko-vs-code-mein-run-karna)
9. [Useful VS Code Shortcuts & Pro Tips](#9--useful-vs-code-shortcuts--pro-tips)
10. [Common Mistakes](#-common-mistakes)
11. [Interview Questions](#-interview-questions)
12. [Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Feature / Tool | Ek line mein |
|----------------|--------------|
| **MongoDB for VS Code** | Official Microsoft/MongoDB extension jo VS Code ko database client banata hai |
| **Connections Panel** | Left sidebar mein 🍃 Leaf icon jahan se Local/Atlas DB connect hota hai |
| **Document Editor** | Kisi bhi document par click karke use JSON ki tarah VS Code tab mein edit/save karna |
| **MongoDB Playground** | `.mongodb.js` file jahan JavaScript syntax mein queries likhkar ▶ Play button se run karte hain |
| **Autocomplete** | Collection names, field names aur `$set`, `$gt` operators ke smart suggestions |
| **Integrated Terminal** | ``Ctrl + ` `` dabakar VS Code ke andar hi `mongosh` ya `node server.js` chalana |

---

## 1. 🤔 VS Code mein MongoDB Extension kyun use karein?

Jab aap backend (Node.js + Express + MongoDB) par kaam karte hain, toh baar-baar **VS Code → MongoDB Compass → Terminal** ke beech switch karna padta hai. VS Code extension is problem ko khatam kar deta hai:

```
┌───────────────────────────────────────────────────────────┐
│                         VS CODE                           │
│                                                           │
│  ┌──────────────┐   ┌──────────────────────────────────┐  │
│  │  🍃 Sidebar  │   │  Editor Tab                      │  │
│  │  - Databases │   │  - server.js (Express/Mongoose)  │  │
│  │  - Collects  │   │  - playground.mongodb.js (Query) │  │
│  │  - Documents │   │  - document.json (Direct Edit)   │  │
│  └──────────────┘   └──────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Terminal:  mongosh  |  npm run dev                  │  │
│  └──────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────┘
```

| Fayda | Detail |
|-------|--------|
| **All-in-One Workspace** | Code, database visual view, aur queries sab ek hi screen par |
| **MongoDB Playground** | Complex aggregation aur CRUD queries ko save aur test karne ki suvidha |
| **Smart Autocomplete** | Database ke collections aur fields ka naam apne aap suggest hota hai |
| **Direct JSON Editing** | Document par click karo, JSON edit karo, aur `Ctrl + S` dabate hi DB mein update! |
| **Schema Prototyping** | Mongoose schema ka prototype direct Playground se generate kar sakte hain |

---

## 2. 📥 Extension Install karne ke Steps

| Step | Action |
|------|--------|
| **1** | Apna **VS Code** open karein. |
| **2** | Left sidebar mein **Extensions** icon par click karein (ya shortcut **`Ctrl + Shift + X`** dabayein). |
| **3** | Search bar mein type karein: **`MongoDB for VS Code`**. |
| **4** | Publisher check karein (**MongoDB** — verified badge ke saath) aur **Install** par click karein. |
| **5** | Install hone ke baad left Activity Bar mein ek **🍃 Leaf (MongoDB)** ka icon dikhne lagega. |

> 💡 **Optional Helpful Extensions:** Iske saath **`REST Client`** ya **`Thunder Client`** extension bhi install kar sakte hain taaki VS Code ke andar hi APIs test kar sakein.

---

## 3. 🔗 Local MongoDB ya Atlas se Connect karna

Extension install karne ke baad database connect karne ke 2 tarike hain:

### 🅰️ Local MongoDB (`mongod`) se Connect karna

> **Pre-requisite:** Aapke computer par MongoDB Server (`mongod`) background mein chal raha hona chahiye.

| Step | Action |
|------|--------|
| **1** | Left sidebar mein **🍃 MongoDB icon** par click karein. |
| **2** | **Connections** section mein **"Add Connection"** (ya `+` icon) par click karein. |
| **3** | **"Connect with Connection String"** par click karein. |
| **4** | Top par khule input box mein local connection string paste karein aur **Enter** dabayein: |

```text
mongodb://localhost:27017
```

*(Agar `localhost` kaam na kare toh `mongodb://127.0.0.1:27017` use karein)*

---

### 🅱️ MongoDB Atlas (Cloud) se Connect karna

| Step | Action |
|------|--------|
| **1** | MongoDB Atlas dashboard par jaayein → **Connect** → **Drivers / Compass** → Connection string copy karein. |
| **2** | VS Code mein **Add Connection → Connect with Connection String** par click karein. |
| **3** | String paste karein aur `<password>` ki jagah apna actual database password daalein: |

```text
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/
```

| Status | Matlab |
|--------|--------|
| 🟢 **Green Leaf / Connected** | Connection successful! Ab aap saare databases expand karke dekh sakte hain. |
| 🔴 **Connection Failed** | Local mein `mongod` band hai, ya Atlas mein IP whitelist / password galat hai. |

---

## 4. 🗂️ VS Code Sidebar se Data Explore karna (GUI)

Connect hone ke baad left sidebar bilkul **MongoDB Compass** ki tarah kaam karta hai:

```
🍃 CONNECTIONS
 └── localhost:27017 (Connected)
      └── 📁 shopDB
           └── 📂 users (3)
                ├── 📄 675d1a... (Manas)
                ├── 📄 675d1b... (Rahul)
                └── 📄 675d1c... (Priya)
```

### Visual Operations (Bina Code Likhe)

| Kaam | Kaise karein |
|------|--------------|
| **Database / Collection banana** | Connection par right-click → **Create Database** (DB + pehli collection ek saath banti hai) |
| **Documents dekhna** | Collection expand karein → kisi bhi `_id` par click karein, wo JSON tab mein khul jayega |
| **Document Edit karna** | JSON tab mein value change karein aur **`Ctrl + S`** (Save) dabayein — data DB mein update ho jayega! |
| **Document Delete karna** | Document par right-click → **Delete Document** |
| **Collection Drop karna** | Collection par right-click → **Drop Collection** |
| **Indexes dekhna** | Collection expand karke **Indexes** folder dekhein (wahan se naya index bhi bana sakte hain) |

---

## 5. 🎮 MongoDB Playground kya hai aur kaise use karein?

> **MongoDB Playground** ek interactive JavaScript environment (`.mongodb.js` file) hai jahan aap queries likhkar ek click mein run kar sakte hain aur side-by-side JSON output dekh sakte hain.

### Playground kaise banayein?

1. Active connection par hover karein aur **"Create New Playground"** icon par click karein (ya Command Palette `Ctrl + Shift + P` kholkar `MongoDB: Create MongoDB Playground` search karein).
2. Ek nayi file khulegi jiska extension **`.mongodb.js`** hoga.
3. Top-right corner mein ek **▶ (Play / Run All)** button dikhega.

### Playground ke Andar Code Run Karne ke Tarike

| Tarika | Shortcut / Action | Kab use karein |
|--------|-------------------|----------------|
| **Poori file run karna** | Top-right **▶ Play Icon** click karein | Jab file ki saari queries chalani hon |
| **Sirf selected lines run karna** | Code select karein → Right-click → **Run Selected Lines From Playground** | Jab 10 queries mein se sirf 1 test karni ho |
| **Snippet insert karna** | Type karein `mongodb` aur `Ctrl + Space` dabayein | Ready-made CRUD/Aggregation templates ke liye |

---

## 6. 💻 Playground mein CRUD Operations (Practical Examples)

Apni `.mongodb.js` file mein niche diya gaya code likhein aur **▶ Play** button dabayein:

```javascript
// 1. Database select karein (agar nahi hai toh data insert hote hi ban jayega)
use('collegeDB');

// 2. CREATE — Ek ya kai documents insert karna
db.students.insertMany([
  { name: 'Manas', age: 21, city: 'Kolkata', course: 'MERN' },
  { name: 'Priya', age: 20, city: 'Delhi', course: 'PERN' },
  { name: 'Rahul', age: 22, city: 'Patna', course: 'MERN' }
]);

// 3. READ — Data fetch aur filter karna
const mernStudents = db.students.find(
  { course: 'MERN' },
  { name: 1, city: 1, _id: 0 } // Projection: sirf name aur city dikhao
).sort({ age: 1 });

console.log('MERN Students:', mernStudents.toArray());

// 4. UPDATE — Existing document update karna
db.students.updateOne(
  { name: 'Manas' },
  { $set: { age: 22 }, $push: { skills: 'MongoDB' } }
);

// 5. DELETE — Document delete karna
db.students.deleteOne({ name: 'Rahul' });
```

> 💡 **Output Kahan Dikhega?** Play dabate hi VS Code ke right side mein ek naya **Playground Result** tab khulega jisme clean JSON format mein result dikhega!

---

## 7. ⌨️ VS Code Integrated Terminal mein `mongosh` chalana

Agar aap classic CLI (`mongosh`) use karna chahte hain, toh alag Command Prompt kholne ki zaroorat nahi hai:

1. VS Code mein **`Ctrl + ` `** (Backtick) dabayein — neeche **Terminal** khul jayega.
2. Terminal mein type karein:

```bash
# Local MongoDB shell open karne ke liye
mongosh

# Ya connection panel se direct launch karne ke liye:
# Sidebar mein Connection par Right-Click → "Launch MongoDB Shell"
```

> 🔥 **Pro Shortcut:** Sidebar mein apne connected database par **Right-Click → "Launch MongoDB Shell"** par click karenge toh VS Code khud terminal kholkar connection string ke saath `mongosh` connect kar dega!

---

## 8. 🟢 Node.js + Mongoose Project ko VS Code mein Run karna

Real projects mein aap VS Code mein **Express + Mongoose** backend likhte hain aur side-by-side MongoDB extension se data verify karte hain:

### Folder Structure in VS Code

```
my-backend/
 ├── .env               # MONGO_URI="mongodb://localhost:27017/shopDB"
 ├── package.json
 └── server.js
```

### `server.js` Example

```javascript
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected in VS Code!'))
  .catch(err => console.error('❌ Error:', err.message));

// Schema & Model
const userSchema = new mongoose.Schema({
  name: String,
  email: String
});
const User = mongoose.model('User', userSchema);

// API Route
app.post('/users', async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});

app.listen(5000, () => console.log('🚀 Server running on port 5000'));
```

### Workflow in VS Code:
1. Terminal mein `node server.js` chalayein.
2. API se `POST /users` hit karein.
3. Left sidebar mein **🍃 MongoDB → `shopDB` → `users` → Refresh Icon** dabayein — naya user turant dikh jayega!

---

## 9. ⚡ Useful VS Code Shortcuts & Pro Tips

| Feature | Kaise Use Karein |
|---------|------------------|
| **Export to Language** | Playground mein query likhkar `Ctrl + Shift + P` → **`MongoDB: Export Query to Language`** se use Node.js, Python ya Java code mein convert kar sakte hain! |
| **Schema Generate karna** | Collection par right-click → **`Generate Mongoose Schema`** (Beta) se existing data ke basis par Mongoose model bana sakte hain. |
| **Refresh Data** | Database se naya data insert hone ke baad sidebar mein collection ke paas **↻ Refresh** icon zaroor dabayein. |
| **Save Playground** | Apni `.mongodb.js` file ko project ke andar `queries/test.mongodb.js` naam se save kar sakte hain (par `.gitignore` mein daalna na bhulein). |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
|---------|--------|-------|
| `mongod` service band rakhkar local connect karna | Pehle check karein ki MongoDB service running hai | Warna `connect ECONNREFUSED 127.0.0.1:27017` error aayega |
| Playground file ka naam `test.js` rakhna | Extension **`.mongodb.js`** rakhein | Bina `.mongodb.js` ke ▶ Play button aur `use()` syntax kaam nahi karega |
| Document JSON edit karke `Ctrl + S` na dabana | Edit ke baad **`Ctrl + S`** zaroor dabayein | Bina save kiye changes MongoDB server par update nahi hote |
| Database mein insert karne ke baad sidebar mein data na dikhna | Collection par **Refresh (`↻`)** icon click karein | VS Code sidebar auto-refresh nahi hota, manual refresh karna padta hai |
| Atlas connection string mein password ke special characters (`@`, `#`) bina encode kiye daalna | Special characters ko URL-encode karein (`@` → `%40`) | Connection string parse error aayega |
| Playground mein `use('myDB')` likhe bina query chalana | Sabse upar `use('database_name')` likhein | Warna query default `test` database mein chali jayegi |

---

## 🎯 Interview Questions

### Q1. What is the MongoDB Playground in VS Code and how is it useful?

**✅ Answer**
- **MongoDB Playground** (`.mongodb.js` file) is an interactive scripting environment inside VS Code provided by the official MongoDB extension.
- It allows developers to write, execute, and test MongoDB CRUD queries and aggregation pipelines directly in the editor with **syntax highlighting, autocomplete, and instant JSON output**, without switching to Compass or a separate terminal.

**🗣️ Hinglish Explanation**
MongoDB Playground VS Code ke andar ek `.mongodb.js` file hoti hai jahan hum JavaScript syntax mein MongoDB queries likhkar ek click (▶) se run kar sakte hain. Isme autocomplete milta hai aur result side mein JSON format mein dikhta hai, jisse Compass ya alag terminal kholne ki zaroorat nahi padti.

---

### Q2. Can we edit MongoDB documents directly inside VS Code?

**✅ Answer**
- **Yes.** Using the **MongoDB for VS Code** extension, you can expand any database and collection in the left sidebar, click on a document to open it as a JSON file in the editor tab, modify its fields, and press **`Ctrl + S` (Save)** to persist the changes directly to the MongoDB server.

**🗣️ Hinglish Explanation**
Haan, bilkul! VS Code ke left sidebar mein MongoDB icon par click karke collection kholein, kisi bhi document par click karein toh wo JSON file ki tarah khul jayega. Usme value edit karke `Ctrl + S` dabate hi data seedha MongoDB database mein update ho jaata hai.

---

### Q3. How do you launch `mongosh` directly for a connected database in VS Code?

**✅ Answer**
- In the **MongoDB Connections** sidebar in VS Code, right-click on your active connection and select **"Launch MongoDB Shell"**. VS Code automatically opens the integrated terminal and connects `mongosh` using that connection string.

**🗣️ Hinglish Explanation**
VS Code ke left sidebar mein apne connected MongoDB server par right-click karke **"Launch MongoDB Shell"** select karein. VS Code khud neeche integrated terminal kholkar `mongosh` ko us database se connect kar dega.

---

## ✅ Revision Checklist

- [ ] VS Code mein **MongoDB for VS Code** official extension install kar liya hai
- [ ] Left sidebar mein 🍃 Leaf icon se Local (`mongodb://localhost:27017`) ya Atlas connect kar sakte hain
- [ ] Sidebar se database, collections aur documents visually expand karke dekh sakte hain
- [ ] Document ko JSON tab mein kholkar edit aur `Ctrl + S` se save karna aata hai
- [ ] `.mongodb.js` Playground file banakar ▶ Play button se queries run kar sakte hain
- [ ] Playground mein `use('dbName')`, `insertMany()`, `find()`, `updateOne()`, `deleteOne()` chala sakte hain
- [ ] Right-click → **Launch MongoDB Shell** se integrated terminal mein `mongosh` open kar sakte hain
- [ ] Node.js/Mongoose server chalakar sidebar mein Refresh (`↻`) se live data verify kar sakte hain

---

⭐ Happy Coding!