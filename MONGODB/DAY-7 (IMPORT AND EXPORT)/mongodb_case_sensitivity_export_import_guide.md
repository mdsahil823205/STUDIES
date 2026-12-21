# 📦 MongoDB Case Sensitivity & Export/Import — Complete Beginner Guide

MongoDB mein **Case Sensitivity** ek bahut important rule hai jiski wajah se beginners ko aksar empty results ya duplicate collections ki problem aati hai. Saath hi, real-world projects mein data backup, migration, ya JSON/CSV files load karne ke liye **`mongoexport`** aur **`mongoimport`** tools use hote hain. Is README mein **Case Sensitivity rules**, **`mongoimport` & `mongoexport` commands** (`--jsonArray`, `--type csv`), **note on PDF typo (`--file` vs `--out`)**, common mistakes, interview questions, aur revision checklist Hinglish mein cover kiye gaye hain.

---

## 📚 Table of Contents

1. [Case Sensitivity in MongoDB](#1--case-sensitivity-in-mongodb)
2. [MongoDB Database Tools (`mongoimport` & `mongoexport`)](#2--mongodb-database-tools-mongoimport--mongoexport)
3. [Data Export (`mongoexport`)](#3--data-export-mongoexport)
4. [Data Import (`mongoimport`)](#4--data-import-mongoimport)
5. [`--jsonArray` Flag kab lagayein?](#5--jsonarray-flag-kab-lagayein)
6. [CSV Import & Export (Bonus Pro Commands)](#6--csv-import--export-bonus-pro-commands)
7. [Export vs Import Quick Cheat Sheet](#7--export-vs-import-quick-cheat-sheet)
8. [Common Mistakes](#-common-mistakes)
9. [Interview Questions](#-interview-questions)
10. [Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
|---------|--------------|
| **Collection Names** | **Case-sensitive** hote hain (`users` ≠ `Users`) |
| **Field Names** | **Case-sensitive** hote hain (`name` ≠ `Name`) |
| **Field Values** | Default **case-sensitive** match (`"manas"` ≠ `"Manas"`) |
| **`mongoexport`** | MongoDB collection ka data JSON/CSV file mein **export (save/backup)** karne ke liye |
| **`mongoimport`** | JSON/CSV file se data MongoDB collection mein **import (load)** karne ke liye |
| **`--file`** | **`mongoimport`** mein input file ka naam dene ke liye |
| **`--out`** | **`mongoexport`** mein output file ka naam dene ke liye |
| **`--jsonArray`** | Jab JSON file `[ {...}, {...} ]` array format mein ho |

---

## 1. 🔤 Case Sensitivity in MongoDB

MongoDB mein **case sensitivity** ka matlab hai ki **capital (`A`)** aur **small (`a`)** letters ko alag-alag maana jaata hai.

### 1.1 Collection Names are Case-Sensitive

`users` aur `Users` MongoDB ke liye **do bilkul alag collections** hain!

```js
db.users.insertOne({ name: "Manas" })   // "users" collection mein jaayega
db.Users.find()                          // ❌ Empty result! "Users" alag collection hai
```

### 1.2 Field Names within Documents are Case-Sensitive

Ek hi collection mein `name` aur `Name` **do alag fields** maane jaate hain.

```js
// Document in DB:
{ "_id": 1, "name": "Manas", "age": 21 }

// Queries:
db.users.find({ name: "Manas" })   // ✅ Mil jaayega
db.users.find({ Name: "Manas" })   // ❌ Kuch nahi milega (Name ≠ name)
```

### 1.3 Values bhi Case-Sensitive hoti hain

```js
db.users.find({ name: "manas" })                        // ❌ Nahi milega ("manas" ≠ "Manas")
db.users.find({ name: { $regex: "manas", $options: "i" } }) // ✅ Case-insensitive search
```

> 💡 **Best Practice:** Hamesha **consistent naming convention** follow karo — collections ke liye `lowercase plural` (`users`, `products`) aur fields ke liye `camelCase` (`firstName`, `createdAt`).

---

## 2. 🛠️ MongoDB Database Tools (`mongoimport` & `mongoexport`)

> Ye dono **command-line tools** hain jo **regular terminal / CMD / PowerShell** mein chalte hain — **`mongosh` shell ke andar NAHI!**

| Tool | Kaam | Direction |
|------|------|-----------|
| **`mongoexport`** | Database se file mein data **bahar nikalna** (backup/share) | MongoDB ──► JSON / CSV File |
| **`mongoimport`** | File se database mein data **andar daalna** (load/restore) | JSON / CSV File ──► MongoDB |

> ⚠️ **Important Note:** Agar PDF mein `--file` aur `--out` ulte likhe hon, toh dhyan rakho:
> - **`mongoexport`** mein output save karne ke liye **`--out <file_name>`** lagta hai.
> - **`mongoimport`** mein input file read karne ke liye **`--file <file_name>`** lagta hai.

---

## 3. 📤 Data Export (`mongoexport`)

Collection ke saare documents ko ek **JSON file** mein export karne ke liye:

### Basic Syntax (NDJSON — ek line mein ek document)

```bash
mongoexport --db <db_name> --collection <collection_name> --out <file_name>.json
```

**Example:**

```bash
mongoexport --db shopDB --collection users --out users.json
```

### JSON Array Format mein Export (`--jsonArray`)

Agar aap chahte ho ki exported file ek proper JSON array `[ {...}, {...} ]` ke roop mein save ho (jo JS/Postman mein aasaani se read ho sake):

```bash
mongoexport --db <db_name> --collection <collection_name> --out <file_name>.json --jsonArray
```

**Example:**

```bash
mongoexport --db shopDB --collection users --out users.json --jsonArray --pretty
```

| Flag | Matlab |
|------|--------|
| `--db` | Database ka naam |
| `--collection` | Collection ka naam |
| `--out` | Jis file mein data **save (export)** karna hai |
| `--jsonArray` | Output ko `[ {...}, {...} ]` array format mein likho |
| `--pretty` | File ko readable/indented format mein save karo |

---

## 4. 📥 Data Import (`mongoimport`)

Kisi **JSON file** ka data seedha MongoDB collection mein load karne ke liye:

### Basic Syntax (Har line mein ek JSON document)

```bash
mongoimport --db <db_name> --collection <collection_name> --file <file_name>.json
```

**Example:**

```bash
mongoimport --db shopDB --collection users --file users.json
```

### JSON Array Import (`--jsonArray`)

Agar aapki JSON file `[ { "name": "Manas" }, { "name": "Rahul" } ]` array format mein hai, toh **`--jsonArray`** lagana **zaroori** hai:

```bash
mongoimport --db <db_name> --collection <collection_name> --file <file_name>.json --jsonArray
```

**Example:**

```bash
mongoimport --db shopDB --collection users --file users.json --jsonArray
```

| Flag | Matlab |
|------|--------|
| `--db` | Jis database mein data daalna hai |
| `--collection` | Jis collection mein data daalna hai |
| `--file` | Jis file se data **padhna (import)** hai |
| `--jsonArray` | Batata hai ki input file ek JSON array `[...]` hai |
| `--drop` | *(Optional)* Import se pehle purani collection **delete** kar deta hai |

---

## 5. 🧩 `--jsonArray` Flag kab lagayein?

| File ka Format | `--jsonArray` zaroori hai? | Example |
|----------------|---------------------------|---------|
| **JSON Array** | ✅ **Haan** | `[{"name":"Manas"}, {"name":"Rahul"}]` |
| **NDJSON (Line-by-line)** | ❌ **Nahi** | `{"name":"Manas"}`<br>`{"name":"Rahul"}` |

> 💡 Agar JSON array file ko bina `--jsonArray` ke import karoge toh error aayega: `cannot decode array into a primitive.D`.

---

## 6. 📊 CSV Import & Export (Bonus Pro Commands)

Real-world projects mein aksar Excel/CSV files ke saath kaam karna padta hai:

```bash
# CSV Import (--headerline pehli row ko field names maan lega)
mongoimport --db shopDB --collection users --type csv --headerline --file users.csv

# CSV Export (--fields batata hai kaun-se columns export karne hain)
mongoexport --db shopDB --collection users --type csv --fields name,email,age --out users.csv
```

---

## 7. 📋 Export vs Import Quick Cheat Sheet

| Kaam | Command |
|------|---------|
| **Export (NDJSON)** | `mongoexport --db myDB --collection users --out users.json` |
| **Export (JSON Array)** | `mongoexport --db myDB --collection users --out users.json --jsonArray` |
| **Import (NDJSON)** | `mongoimport --db myDB --collection users --file users.json` |
| **Import (JSON Array)** | `mongoimport --db myDB --collection users --file users.json --jsonArray` |
| **Import (Drop + Fresh)** | `mongoimport --db myDB --collection users --file users.json --jsonArray --drop` |
| **Import (CSV)** | `mongoimport --db myDB --collection users --type csv --headerline --file users.csv` |

> 🔐 **MongoDB Atlas (Cloud) ke saath:** `--uri` flag use karo:
> ```bash
> mongoimport --uri "mongodb+srv://user:pass@cluster0.xxxx.mongodb.net/shopDB" --collection users --file users.json --jsonArray
> ```

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
|---------|--------|-------|
| `mongoimport` ko `mongosh` shell ke andar chalana | Normal **Terminal / CMD / PowerShell** mein chalao | Ye alag CLI tools hain, shell commands nahi |
| `mongoimport` mein `--out` aur `mongoexport` mein `--file` likhna | `mongoimport` = **`--file`** • `mongoexport` = **`--out`** | Import file read karta hai, export file write karta hai |
| `[ {...}, {...} ]` file ko bina `--jsonArray` import karna | `--jsonArray` flag lagao | Warna array decode error aayega |
| `db.Users.find()` jab collection `users` hai | Exact same case (`db.users.find()`) likho | Collection names case-sensitive hote hain |
| `find({ Name: "Manas" })` jab field `name` hai | Exact same case (`{ name: "Manas" }`) likho | Field names case-sensitive hote hain |
| CSV import mein `--headerline` bhoolna | `--type csv --headerline` lagao | Pehli row field names ban jaati hai |
| `--db` / `--collection` mein single dash `-db` | Double dash **`--db`**, **`--collection`** use karo | Standard long-option syntax |

---

## 🎯 Interview Questions

### Q1. Are collection names and field names case-sensitive in MongoDB?

**✅ Answer**
- **Yes**, both **collection names** and **field names** within documents are **case-sensitive** in MongoDB.
- For example, `users` and `Users` are treated as two different collections, and `name` and `Name` are treated as two different fields.

**🗣️ Hinglish Explanation**
Haan, MongoDB mein collection names aur field names dono case-sensitive hote hain. `users` aur `Users` alag collections hain, aur ek document mein `name` aur `Name` alag fields maane jaate hain.

### Q2. What is the difference between `mongoimport` and `mongoexport`?

**✅ Answer**
- **`mongoimport`** loads data **from** a JSON, CSV, or TSV file **into** a MongoDB collection (uses `--file`).
- **`mongoexport`** exports data **from** a MongoDB collection **to** a JSON or CSV file (uses `--out`).

**🗣️ Hinglish Explanation**
`mongoimport` file (JSON/CSV) se data MongoDB mein daalne ke kaam aata hai (`--file` flag ke saath), jabki `mongoexport` MongoDB se data file mein nikalne/backup lene ke kaam aata hai (`--out` flag ke saath).

### Q3. Why do we use the `--jsonArray` flag with `mongoimport` and `mongoexport`?

**✅ Answer**
- By default, MongoDB tools read/write **newline-delimited JSON (NDJSON)** — one document per line.
- The **`--jsonArray`** flag tells `mongoimport` or `mongoexport` to treat the entire file as a **single JSON array** (`[ {...}, {...} ]`).

**🗣️ Hinglish Explanation**
By default `mongoimport` / `mongoexport` ek line mein ek JSON document expect karte hain. Agar aapki file ek proper JSON array `[ {...}, {...} ]` ke format mein hai, toh **`--jsonArray`** lagana zaroori hota hai.

---

## ✅ Revision Checklist

- [ ] Collection names aur field names case-sensitive hote hain, yaad hai
- [ ] Value matching default case-sensitive hoti hai aur regex `"i"` se case-insensitive hoti hai
- [ ] `mongoimport` aur `mongoexport` normal terminal mein chalte hain (`mongosh` mein nahi)
- [ ] `mongoimport` mein **`--file`** aur `mongoexport` mein **`--out`** lagta hai
- [ ] `--jsonArray` kab lagana hai, clear hai
- [ ] CSV import (`--type csv --headerline`) aur export (`--fields`) ka syntax yaad hai

---

⭐ Happy Coding!