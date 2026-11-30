# 🌐 Fetch & Axios in React — Complete Guide

Server se data lana (API call) har real React app ka hissa hai. Is README mein **Client-Server architecture, JSON, HTTP methods, Fetch, Axios** (config, response types, shorthand methods), **advanced features** (interceptors, timeouts, upload progress) aur **best practice** (Axios instance), saath mein **Fetch vs Axios** ki poori comparison Hinglish mein samjhayi gayi hai.

---

## 📚 Table of Contents

1. [Client Server Architecture](#1--client-server-architecture)
2. [JSON](#2--json)
3. [HTTP Methods](#3--http-methods)
4. [What is Fetch?](#4--what-is-fetch)
5. [What is Axios?](#5--what-is-axios)
6. [Fetch vs Axios](#6--fetch-vs-axios)
7. [Axios Configuration](#7--axios-configuration)
8. [Different Response Types](#8--different-response-types)
9. [Shorthand Request Methods](#9--shorthand-request-methods)
10. [Axios Advanced Features](#10--axios-advanced-features)
11. [Best Practice: Axios Instance](#11--best-practice-axios-instance)
12. [Axios Instance vs Interceptor](#12--axios-instance-vs-interceptor)
13. [Poora Real Example (CRUD)](#13--poora-real-example-loading--error--crud)
14. [Common Mistakes](#-common-mistakes)
15. [Interview Questions](#-interview-questions)
16. [Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
|---------|--------------|
| **Client** | Browser / app jo **request** bhejta hai |
| **Server** | Jo **response** (data) wapas bhejta hai |
| **JSON** | Data exchange ka lightweight **string** format |
| **HTTP methods** | GET, POST, PUT, PATCH, DELETE (server ko batate hain kya karna hai) |
| **Fetch** | Browser ka **built-in**, install nahi, JSON manually parse |
| **Axios** | **External library**, clean syntax, auto JSON, interceptors |
| **Axios instance** | Reusable config (`baseURL`, headers, timeout) |
| **Interceptor** | Har request/response ke beech auto-run hone wala logic |

---

## 1. 🖥️ Client Server Architecture

```
   ┌──────────┐      request  ───────────►      ┌──────────┐
   │  Client  │                                  │  Server  │
   │ (Browser)│      ◄───────────  response     │          │
   └──────────┘                                  └──────────┘
```

- **Client** (browser / React app) server ko **request** bhejta hai.
- **Server** request process karke **response** (data) wapas deta hai.

### API ke saath poori picture

```
Client  ──Request──►  API  ──►  API Server (database)
Client  ◄─Response──  API  ◄──  API Server
```

| Part | Role (restaurant ka example) |
|------|------------------------------|
| **Client** | Customer, jo order deta hai |
| **API** | Waiter, jo order kitchen tak le jaata hai aur khana wapas laata hai |
| **API Server** | Kitchen / chef, jahan kaam hota hai |

> 💡 **Simple samjho:** React app seedha database se baat nahi karta. Wo **API** se baat karta hai, jo request lekar server se data laati hai. Fetch aur Axios dono **client se API ko request bhejne ke tools** hain.

### 📋 Common HTTP status codes

| Code | Matlab |
|------|--------|
| **200** | OK, request successful |
| **201** | Created, naya data ban gaya (POST ke baad) |
| **400** | Bad Request, request galat hai |
| **401** | Unauthorized, login/token chahiye |
| **403** | Forbidden, permission nahi |
| **404** | Not Found, resource nahi mila |
| **500** | Server Error, server mein problem |

---

## 2. 📦 JSON

- JSON ka matlab **JavaScript Object Notation**.
- Ye ek **lightweight data format** hai jo data **store aur exchange** karne ke liye use hota hai, jaise **browser aur server ke beech data bhejna**.

```js
// JavaScript Object
const user = {
  name: "Manas",
  age: 25,
  isStudent: true
};

// JSON version (as a string)
const jsonUser = `{
  "name": "Manas",
  "age": 25,
  "isStudent": true
}`;
```

### 📝 Note (slide se)

- JSON mein **keys aur string values double quotes (`" "`) mein** hoti hain.
- **JSON ek string hai, object nahi.**

### JS Object vs JSON

| | **JS Object** | **JSON** |
|---|---------------|----------|
| Type | **Object** | **String** |
| Keys | Bina quotes ke chalti hain (`name:`) | **Double quotes zaroori** (`"name":`) |
| Quotes | Single ya double | **Sirf double** |
| Functions / `undefined` | ✅ Ho sakte hain | ❌ Nahi ho sakte |
| Comments | ✅ | ❌ |
| Trailing comma | ✅ | ❌ |

### Convert karna

```js
const obj = { name: "Manas", age: 25 };

const jsonString = JSON.stringify(obj);    // Object → JSON string
// '{"name":"Manas","age":25}'

const parsed = JSON.parse(jsonString);     // JSON string → Object
// { name: "Manas", age: 25 }
```

> 💡 **Yaad rakho:** `stringify` = object ko string banao (bhejne se pehle). `parse` = string ko object banao (receive karne ke baad). Fetch mein `res.json()` yahi `parse` kaam karta hai, aur Axios ye **automatic** karta hai.

---

## 3. 🔧 HTTP Methods

> HTTP methods server ko batate hain ki **resource par kya action karna hai**: create, read, update ya delete.

| Method | Kaam | CRUD |
|--------|------|------|
| **GET** | Existing data **lana (fetch)** | **R**ead |
| **POST** | **Naya data add** karna | **C**reate |
| **PUT** | Existing data **modify** karna (**poora resource replace**) | **U**pdate |
| **PATCH** | Existing data **modify** karna (**sirf specific fields**, baaki ko affect kiye bina) | **U**pdate |
| **DELETE** | Existing data **hatana** | **D**elete |

### PUT vs PATCH (interview mein bahut puchha jaata hai)

Maan lo user ka data: `{ id: 1, name: "Manas", age: 21, city: "Kolkata" }`

```js
// PUT: poora object bhejna padta hai, resource REPLACE hota hai
axios.put("/users/1", { name: "Manas", age: 22 });
// Result: { id: 1, name: "Manas", age: 22 }   ← city gayab ho sakti hai!

// PATCH: sirf badla hua field bhejo
axios.patch("/users/1", { age: 22 });
// Result: { id: 1, name: "Manas", age: 22, city: "Kolkata" }   ← baaki safe
```

| | **PUT** | **PATCH** |
|---|---------|-----------|
| Kya bhejte hain | **Poora** resource | Sirf **badli hui fields** |
| Baaki fields | Replace / hat sakti hain | **Safe** rehti hain |
| Kab | Poora record badalna ho | Ek-do field badalni ho |

### REST API ka example (URL pattern)

| Kaam | Method + URL |
|------|--------------|
| Saare users | `GET /users` |
| Ek user | `GET /users/1` |
| Naya user | `POST /users` |
| User poora update | `PUT /users/1` |
| User ek field update | `PATCH /users/1` |
| User delete | `DELETE /users/1` |

---

## 4. 📥 What is Fetch?

- **Browser ka built-in function.**
- **Koi installation nahi** chahiye.
- **Promise return** karta hai.
- **JSON ko readable JavaScript object mein convert karna padta hai** (`res.json()`).
- **Zyada code, kam features.**

### Basic Example (slide se)

```jsx
useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => setUsers(data))
    .catch(err => console.log(err));
}, []);
```

### Step by step

| Step | Kya hota hai |
|------|--------------|
| 1 | `fetch(url)` request bhejta hai, ek **Promise** return karta hai |
| 2 | Pehla `.then(res => res.json())`: **Response object** ko **JSON se JS object** mein badalta hai (ye bhi Promise hai) |
| 3 | Doosra `.then(data => setUsers(data))`: asli **data** milta hai, state mein daal diya |
| 4 | `.catch(...)`: network error pakadta hai |
| 5 | `useEffect(..., [])`: ye sab **sirf ek baar (mount par)** chalta hai |

### `async/await` ke saath (cleaner)

```jsx
useEffect(() => {
  async function loadUsers() {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");

      if (!res.ok) {                                  // ⚠️ zaroori check
        throw new Error("HTTP error: " + res.status);
      }

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.log(err);
    }
  }

  loadUsers();
}, []);
```

### ⚠️ Fetch ka sabse bada gotcha: HTTP errors par `catch` nahi chalta

Slide mein Fetch ka error handling **"Weak"** bataya gaya hai. Iski wajah ye hai:

```js
const res = await fetch("/api/not-found");   // 404 aaya
// ❌ Fetch yahan reject NAHI karta! catch block nahi chalega.
// res.ok = false, res.status = 404, lekin Promise resolve hua.
```

| Situation | Fetch | Axios |
|-----------|-------|-------|
| Network down / server unreachable | ✅ `catch` chalta hai | ✅ `catch` chalta hai |
| **404 / 500 (HTTP error)** | ❌ **`catch` nahi chalta**, `res.ok` khud check karo | ✅ **`catch` chalta hai** (2xx ke bahar sab error) |

> 💡 Isi liye Fetch mein hamesha **`if (!res.ok) throw ...`** likhna padta hai.

### Fetch se POST (extra code dekho)

```js
const res = await fetch("https://jsonplaceholder.typicode.com/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },     // manually
  body: JSON.stringify({ name: "Manas", age: 21 }),    // manually stringify
});
const data = await res.json();                          // manually parse
```

> 💡 Yahi "**more code, less features**" hai: headers, `JSON.stringify` aur `res.json()` sab haath se.

---

## 5. 📤 What is Axios?

> **Axios** ek popular **JavaScript library** hai jo **browser aur Node.js dono** se **HTTP requests** bhejne ke liye use hoti hai, aur server se data lena/bhejna **aasaan** bana deti hai.

### ✅ Features (slide se)

| Feature | Matlab |
|---------|--------|
| **External library** | Install karni padti hai |
| **Clean syntax** | Chhota aur saaf code |
| **Automatic JSON parsing** | `res.data` mein seedha object |
| **Better error handling** | HTTP errors (4xx/5xx) par bhi `catch` chalta hai |
| **Interceptors** | Har request/response ke beech logic inject |
| **Timeouts inside** | Built-in `timeout` option |
| **Upload/Download progress** | Progress track kar sakte ho |

### 📥 Installation (2 tarike)

**1. CDN se** (simple HTML page ke liye):

```html
<script src="https://cdn.jsdelivr.net/npm/axios/dist/axios.min.js"></script>
```

**2. npm se** (React projects ke liye ✅):

```bash
npm install axios
```

```jsx
import axios from "axios";      // component mein import karo
```

> 💡 React projects mein hamesha **npm** wala tarika use karo.

### Basic Example (slide se)

```jsx
import { useEffect, useState } from "react";
import axios from "axios";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}
```

### Fetch se fark (ek nazar mein)

```jsx
// Fetch: 2 .then (pehle json parse, phir data)
fetch(url).then(res => res.json()).then(data => setUsers(data));

// Axios: 1 .then, data seedha res.data mein
axios.get(url).then(res => setUsers(res.data));
```

### `async/await` ke saath

```jsx
async function loadUsers() {
  try {
    const res = await axios.get("https://jsonplaceholder.typicode.com/users");
    setUsers(res.data);          // JSON parse karne ki zaroorat nahi
  } catch (err) {
    console.log(err);            // 404/500 par bhi yahan aayega
  }
}
```

### Axios response object kaisa dikhta hai?

```js
{
  data: [...],            // ⭐ server ka asli data (auto parsed)
  status: 200,            // HTTP status code
  statusText: "OK",
  headers: {...},         // response headers
  config: {...},          // request ka config
  request: {...}          // asli request object
}
```

> 💡 Isliye hum `res.data` likhte hain, ya destructure karte hain: `const { data } = await axios.get(...)`.

---

## 6. ⚖️ Fetch vs Axios

| Feature | **Fetch** | **Axios** |
|---------|-----------|-----------|
| **Built-in** | ✔ Yes | ✖ No (install karna padta hai) |
| **JSON parse** | ❌ Manually (`res.json()`) | ✔ Automatic |
| **Error handling** | Weak (HTTP errors par reject nahi) | Strong |
| **Upload progress** | No | Yes |
| **Interceptors** | No | Yes |
| **Timeout** | Manual | Built-in |
| **Syntax** | Long | Short |

### Fetch ke "Manual" wale points ka matlab

| Point | Fetch mein kaise karte hain |
|-------|------------------------------|
| **Timeout (manual)** | `AbortController` se: `fetch(url, { signal: AbortSignal.timeout(5000) })` |
| **JSON parse (manual)** | `await res.json()` |
| **POST body (manual)** | `JSON.stringify(...)` + `Content-Type` header |
| **HTTP error (manual)** | `if (!res.ok) throw new Error(...)` |

### 🎯 Kab kya use karein?

| Situation | Choice |
|-----------|--------|
| Chhota project, extra library nahi chahiye | **Fetch** |
| Auth token har request mein, global error handling | **Axios** |
| File upload progress dikhana | **Axios** |
| Bade project, team mein | **Axios** (ya React Query + Axios) |
| Server-side / modern frameworks (Next.js) | **Fetch** (built-in, caching ke saath) |

> 📝 Roadmap ke Phase 4 mein **Fetch → Axios → React Query** aata hai. React Query bhi andar se Fetch ya Axios hi use karta hai, aur loading/error/caching ko automatic sambhalta hai.

---

## 7. ⚙️ Axios Configuration

> Request bhejne ke liye available **config options**:

```js
const config = {
  url: './users',
  method: 'get',                  // default
  baseURL: 'https://some-domain.com/api/',
  params: {
    id: 1
  },
  data: {
    name: 'Manas',
    age: 21,
  },
  responseType: 'json',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  }
}

axios(config)
```

### Har option ka matlab

| Option | Kaam |
|--------|------|
| **`url`** | Request ka path (**sirf yahi required hai**) |
| **`method`** | HTTP method (`get`, `post`, ...), **default `get`** |
| **`baseURL`** | `url` ke aage jud jaata hai (`baseURL + url`) |
| **`params`** | **URL query string** banata hai: `?id=1` |
| **`data`** | **Request body** (POST/PUT/PATCH ke liye) |
| **`responseType`** | Response ko kis format mein chahiye (`json` default) |
| **`timeout`** | Kitni der (ms) tak wait, uske baad error |
| **`headers`** | Request headers (`Content-Type`, `Authorization`, ...) |

### 📝 Notes (slide se)

- **`timeout` by default `0`** hai, matlab **koi time limit nahi** (request hamesha wait karegi).
- **Kuch headers by default set** hote hain, toh unhe mention karne ki zaroorat nahi (browser ke **Network tab** mein dekh sakte ho).
- **Sirf `url` required hai.** Method na likho toh request **GET** ban jaati hai.

### `params` vs `data` (confusion clear karo)

```js
axios({ url: "/users", method: "get", params: { id: 1, role: "admin" } });
// Request URL: /users?id=1&role=admin       ← params URL mein jaate hain

axios({ url: "/users", method: "post", data: { name: "Manas" } });
// Request BODY mein: {"name":"Manas"}        ← data body mein jaata hai
```

| | `params` | `data` |
|---|----------|--------|
| Kahan jaata hai | **URL** (query string) | **Request body** |
| Kab | GET (filter, search, pagination) | POST / PUT / PATCH |

### `baseURL` + `url` kaise judte hain

```js
// baseURL: 'https://some-domain.com/api/'
// url: 'users'    →  https://some-domain.com/api/users
```

> 💡 **Tip:** Slide mein `url: './users'` likha hai. Practice mein `baseURL` ke saath relative path (`"users"` ya `"/users"`) likhna common hai.

### Content-Type automatic

Axios jab `data` mein **object** bhejta hai toh khud **`Content-Type: application/json`** laga deta hai aur use JSON mein convert kar deta hai. Isliye Fetch ki tarah `JSON.stringify` nahi karna padta.

---

## 8. 📑 Different Response Types

> `responseType` batata hai ki server se aane wale data ko **kis format mein** padhna hai.

| `responseType` | Used For | Detail |
|----------------|----------|--------|
| **`json`** | API responses (**default**) | Normal API data |
| **`text`** | Plain string / HTML | Text ya HTML content |
| **`blob`** | **File download** | Images, PDFs, videos, zip files |
| **`arraybuffer`** | Low-level binary | Audio processing, video stream buffering, custom binary protocols |
| **`document`** | XML/HTML | Browser mein DOM document ki tarah |
| **`stream`** | Node.js streaming | Sirf Node.js mein |

### Example: File download (blob)

```js
const res = await axios.get("/files/report.pdf", { responseType: "blob" });

const url = window.URL.createObjectURL(new Blob([res.data]));
const link = document.createElement("a");
link.href = url;
link.download = "report.pdf";
link.click();
```

### Example: Plain text

```js
const res = await axios.get("/readme.txt", { responseType: "text" });
console.log(res.data);   // string
```

> 💡 **Yaad rakho:** 95% cases mein `json` (default) hi chalta hai. `blob` file download ke liye, `stream` sirf Node.js ke liye.

---

## 9. ⚡ Shorthand Request Methods

Har request ke liye poora `config` likhne ki jagah **shortcut methods**:

| Method | Syntax | Body (`data`) |
|--------|--------|---------------|
| `axios.request` | `axios.request(config)` | config ke andar |
| **`axios.get`** | `axios.get(url, config)` | ❌ |
| **`axios.delete`** | `axios.delete(url, config)` | ❌ |
| `axios.head` | `axios.head(url, config)` | ❌ |
| `axios.options` | `axios.options(url, config)` | ❌ |
| **`axios.post`** | `axios.post(url, data, config)` | ✅ |
| **`axios.put`** | `axios.put(url, data, config)` | ✅ |
| **`axios.patch`** | `axios.patch(url, data, config)` | ✅ |

### 🔑 Pattern yaad rakho

```
Bina body wale:  (url, config)          → get, delete, head, options
Body wale:       (url, data, config)    → post, put, patch
```

### Code examples

```js
// GET (query params config mein)
const res = await axios.get("/users", { params: { page: 1 } });

// POST (data doosra argument)
const res = await axios.post("/users", { name: "Manas", age: 21 });

// PUT (poora replace)
await axios.put("/users/1", { name: "Manas", age: 22 });

// PATCH (sirf ek field)
await axios.patch("/users/1", { age: 22 });

// DELETE
await axios.delete("/users/1");
```

> ⚠️ **Common galti:** `axios.post(url, config)` likhna (data bhool jaana). POST mein **doosra argument data** hai, **teesra config**.

---

## 10. 🚀 Axios Advanced Features

### 10.1 🪝 Interceptors

> **Request ke beech mein kuch inject karna.** Interceptor har request ya response par **automatically chalta** hai.

#### Request interceptor (token inject)

```js
axios.interceptors.request.use(config => {
  config.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
  return config;
});
```

- **Har request bhejne se pehle** ye chalta hai.
- Yahan har request mein **auth token automatically** lag jaata hai.
- **`return config`** zaroori hai, warna request aage nahi jaayegi.

#### Response interceptor (global error handling)

```js
axios.interceptors.response.use(
  res => res,
  err => {
    console.log("Global Error:", err);
    return Promise.reject(err);
  }
);
```

- **Har response aane ke baad** chalta hai.
- Pehla function **success** (`res => res`, jaisa hai waisa aage bhej do).
- Doosra function **error** (log karo, phir **`Promise.reject(err)`** se error aage bhejo taaki component ka `catch` bhi chale).

#### Flow

```
Aapka code → [Request Interceptor: token lagao] → Server
Aapka code ← [Response Interceptor: error check] ← Server
```

#### 🎯 Interceptors ke real use-cases

| Use case | Kahan |
|----------|-------|
| **Auth token inject** | Request interceptor |
| **Loader dikhana / chhupana** | Request (start) + Response (end) |
| **Logging** | Dono |
| **401 aane par login page bhejna** | Response interceptor |
| **Token refresh** | Response interceptor |

```js
// 401 par auto logout
axios.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);
```

---

### 10.2 ⏱️ Timeouts

```js
axios.get(url, { timeout: 5000 })
  .catch(err => console.log("Timeout Error"));
```

- `timeout: 5000` = **5 second** (milliseconds mein).
- 5 second mein response nahi aaya toh **request cancel** ho jaati hai aur `catch` chalta hai.
- Default `timeout` **0** hai (koi limit nahi).

> ⚠️ **Dhyan do:** `.catch` **har tarah ka error** pakadta hai (network, 404, timeout), sirf timeout nahi. Pakka timeout check karna ho toh:
> ```js
> .catch(err => {
>   if (err.code === "ECONNABORTED") console.log("Timeout Error");
>   else console.log("Other error:", err.message);
> });
> ```

---

### 10.3 📤 File Upload Progress

```js
axios.post(url, formData, {
  onUploadProgress: (progress) => {
    console.log((progress.loaded / progress.total) * 100);
  }
});
```

| Part | Matlab |
|------|--------|
| **`formData`** | File wala `FormData` object |
| **`onUploadProgress`** | Upload ke dauran baar-baar chalta hai |
| **`progress.loaded`** | Ab tak kitne bytes gaye |
| **`progress.total`** | Total bytes |
| **`(loaded / total) * 100`** | **Percentage** |

#### React mein progress bar

```jsx
function Upload() {
  const [percent, setPercent] = useState(0);

  async function handleUpload(e) {
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    await axios.post("/upload", formData, {
      onUploadProgress: (p) => {
        setPercent(Math.round((p.loaded / p.total) * 100));
      },
    });
  }

  return (
    <div>
      <input type="file" onChange={handleUpload} />
      <progress value={percent} max="100" />
      <p>{percent}%</p>
    </div>
  );
}
```

> 💡 Ye feature Fetch mein nahi hai (isliye comparison table mein "Upload progress: No").

---

## 11. 🏆 Best Practice: Axios Instance

> **Ek hi jagah `axios.create()` se ek instance banao**, aur poore project mein wahi use karo.

```jsx
const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com"
});

const fetchUsers = async () => {
  const { data } = await api.get("/users");
  setUsers(data);
};
```

### Instance mein kya-kya set kar sakte ho?

> `baseURL`, default headers, timeout, auth token aur common configuration, etc.

```js
const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000,
  headers: { "Content-Type": "application/json" },
});
```

### ✅ Fayde

| Fayda | Matlab |
|-------|--------|
| **Duplicate config nahi** | `baseURL`, `timeout` har request mein nahi likhna |
| **URL change aasaan** | Ek jagah badlo, sab jagah update |
| **Alag-alag APIs** | Alag instance (`authApi`, `paymentApi`) |
| **Interceptors ek jagah** | Instance par attach karo |

### Folder structure (real projects)

```
src/
 ├── api/
 │    └── axios.js        ← instance + interceptors yahan
 ├── components/
 └── App.jsx
```

```js
// src/api/axios.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000,
});

// Instance par interceptor
api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
```

```jsx
// kisi bhi component mein
import api from "../api/axios";

const { data } = await api.get("/users");
```

---

## 12. 🆚 Axios Instance vs Interceptor

| Feature | **Axios Instance** | **Interceptor** |
|---------|--------------------|-----------------|
| **Purpose** | **Reusable axios config** | Request/response se **pehle ya baad auto-run logic** |
| **Handles** | `baseURL`, `timeout`, `headers`, etc. | Token inject, errors, logging, loader, etc. |
| **Runs** | **Sirf jab call karo** | **Har request/response par automatically** |
| **Without it** | **Config duplicate** har request mein | **Logic duplicate** har request mein |

### 💡 Ek line mein fark

- **Instance** = **settings** ("kahan jaana hai, kitna wait karna hai").
- **Interceptor** = **kaam/logic** ("har request ke saath ye bhi karo").
- Real projects mein **dono saath** use hote hain (instance banao, us par interceptors lagao).

---

## 13. 🧪 Poora Real Example: Loading + Error + CRUD

Sab concepts ek saath (Axios instance + loading/error + GET/POST/PATCH/DELETE):

```jsx
import { useEffect, useState } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 5000,
});

function UserManager() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // READ (GET)
  useEffect(() => {
    async function loadUsers() {
      try {
        const { data } = await api.get("/users");
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);          // success ho ya error, loading band
      }
    }
    loadUsers();
  }, []);

  // CREATE (POST)
  async function addUser() {
    const { data } = await api.post("/users", { name: "New User" });
    setUsers(prev => [...prev, data]);
  }

  // UPDATE (PATCH)
  async function renameUser(id) {
    const { data } = await api.patch(`/users/${id}`, { name: "Renamed" });
    setUsers(prev => prev.map(u => (u.id === id ? { ...u, name: data.name } : u)));
  }

  // DELETE
  async function removeUser(id) {
    await api.delete(`/users/${id}`);
    setUsers(prev => prev.filter(u => u.id !== id));
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
      <button onClick={addUser}>Add User</button>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.name}
            <button onClick={() => renameUser(u.id)}>Rename</button>
            <button onClick={() => removeUser(u.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserManager;
```

### Is code mein kya-kya use hua?

| Concept | Kahan |
|---------|-------|
| **Axios instance** | `axios.create({ baseURL, timeout })` |
| **GET** | `api.get("/users")` |
| **POST** | `api.post("/users", {...})` |
| **PATCH** | `api.patch(`/users/${id}`, {...})` |
| **DELETE** | `api.delete(`/users/${id}`)` |
| **`useEffect([])`** | Mount par ek baar data lana |
| **Loading state** | `useState(true)` + `finally` |
| **Error state** | `catch` + conditional rendering |
| **Immutable state update** | `[...prev, data]`, `.map`, `.filter` |
| **Conditional rendering** | `if (loading) return ...` |
| **List rendering + key** | `users.map(u => <li key={u.id}>)` |

> 📝 `jsonplaceholder` ek **fake API** hai (practice ke liye). POST/PATCH/DELETE ka response milta hai lekin asli data server par change nahi hota, isliye hum state khud update kar rahe hain.

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
|---------|--------|-------|
| Fetch mein `res.json()` bhool jaana | `.then(res => res.json())` | Warna `res` Response object hi rehta hai, data nahi |
| Fetch se 404 par `catch` ki ummeed | `if (!res.ok) throw ...` | Fetch HTTP errors par reject nahi karta |
| Axios mein `setUsers(res)` | `setUsers(res.data)` | Asli data `res.data` mein hota hai |
| Axios mein `res.json()` | Zaroorat nahi (`res.data`) | Axios auto parse karta hai |
| `useEffect(async () => {...})` | Andar alag `async` function banao | Effect Promise return nahi kar sakta |
| `useEffect(() => { fetch... })` bina `[]` | `}, []);` lagao | Warna **infinite loop** (state → render → effect → ...) |
| `axios.post(url, config)` | `axios.post(url, data, config)` | POST mein doosra argument data hai |
| `axios.get(url, data)` (body bhejna) | `params` use karo | GET mein body nahi hoti |
| `params` ki jagah `data` GET mein | `params: { id: 1 }` | `params` URL query banata hai |
| Interceptor mein `return config` bhoolna | `return config;` | Warna request ruk jaati hai |
| Response interceptor mein `Promise.reject(err)` na dena | Error wapas reject karo | Warna component ka `catch` kabhi nahi chalega |
| Har component mein `baseURL` likhna | Axios instance banao | Duplicate config |
| Token `localStorage` se har jagah padhna | Request interceptor mein ek baar | Duplicate logic |
| Loading state na rakhna | `loading` + `error` state | Khaali screen / crash |
| API ka data seedha mutate karna | Naya array/object banao | React immutable updates chahta hai |
| `.catch` ko sirf timeout samajhna | `err.code === "ECONNABORTED"` check karo | `catch` har error pakadta hai |
| JSON mein single quotes / trailing comma | Double quotes, no trailing comma | Invalid JSON, `JSON.parse` error |

---

## 🎯 Interview Questions

### Q1. What is the difference between Fetch and Axios?

**✅ Answer**
- **Fetch** is **built-in** to the browser, needs **manual JSON parsing** (`res.json()`), doesn't reject on **HTTP errors**, and has **no interceptors, progress or built-in timeout**.
- **Axios** is an **external library** with **automatic JSON parsing**, **strong error handling** (rejects on non-2xx), **interceptors**, **built-in timeout**, **upload/download progress**, and **shorter syntax**.

**🗣️ Hinglish Explanation**
Fetch browser mein pehle se hota hai, install nahi karna padta, lekin JSON haath se parse karna padta hai aur 404/500 par error nahi deta. Axios alag library hai (install karni padti hai), lekin JSON automatic parse karta hai, HTTP errors par catch chalata hai, aur interceptors, timeout, progress jaise extra features deta hai. Chhote kaam ke liye Fetch, bade projects ke liye Axios.

---

### Q2. Why does `fetch` not go to `catch` on a 404 or 500 response?

**✅ Answer**
- `fetch` **only rejects on network failures** (no connection, DNS error, CORS block).
- A 404/500 is still a **valid HTTP response**, so the Promise **resolves**; `res.ok` is `false`.
- You must check **`res.ok`** (or `res.status`) and **throw manually**. Axios rejects for any status outside 2xx.

**🗣️ Hinglish Explanation**
Fetch ke hisaab se server se jawab aa gaya (chahe 404 ho), toh request "successful" hai, bas response galat hai. Isliye `catch` nahi chalta. Humein khud `if (!res.ok) throw new Error(...)` likhna padta hai. Axios mein 4xx/5xx par automatically `catch` chalta hai.

---

### Q3. What is JSON and how is it different from a JavaScript object?

**✅ Answer**
- JSON (**JavaScript Object Notation**) is a **lightweight text format** for exchanging data.
- It is a **string**, not an object; **keys and string values use double quotes**; no functions, `undefined`, comments or trailing commas.
- Convert with **`JSON.stringify()`** (object → string) and **`JSON.parse()`** (string → object).

**🗣️ Hinglish Explanation**
JSON ek string hai jo server aur browser ke beech data bhejne ke kaam aati hai. JS object se alag, isme keys aur strings double quotes mein hoti hain aur function ya comments nahi hote. Object ko string banane ke liye `JSON.stringify`, string ko object banane ke liye `JSON.parse`.

---

### Q4. What is the difference between PUT and PATCH?

**✅ Answer**
- **PUT** **replaces the entire resource**; you must send the **full object**.
- **PATCH** updates **only the specified fields**, leaving the rest **unchanged**.

**🗣️ Hinglish Explanation**
PUT mein poora object bhejna padta hai aur wo purane record ko replace kar deta hai (jo field nahi bheji wo gayab ho sakti hai). PATCH mein sirf wahi field bhejte ho jo badalni hai, baaki data safe rehta hai.

---

### Q5. What are Axios interceptors? Give use cases.

**✅ Answer**
- Interceptors are functions that **run automatically before a request is sent** (request interceptor) or **after a response is received** (response interceptor).
- Use cases: **attaching an auth token**, **global error handling** (e.g., redirect on 401), **logging**, **showing/hiding a loader**, **token refresh**.
- In a response error interceptor, **return `Promise.reject(err)`** so callers' `catch` still runs.

**🗣️ Hinglish Explanation**
Interceptor ek "darwaza" hai jisse har request aur response guzarta hai. Request interceptor mein hum har request mein token laga dete hain, aur response interceptor mein global error handle karte hain (jaise 401 par login page). Isse same code baar-baar nahi likhna padta.

---

### Q6. What is an Axios instance and why use it?

**✅ Answer**
- Created with **`axios.create({...})`**; it holds **reusable configuration** (`baseURL`, `timeout`, default headers).
- Avoids **duplicating config** in every request, makes **URL changes easy**, and lets you attach **interceptors** in one place.

**🗣️ Hinglish Explanation**
`axios.create()` se hum ek customized axios banate hain jisme `baseURL`, timeout, headers pehle se set hote hain. Phir har component mein `api.get("/users")` likhte hain. Isse config duplicate nahi hota aur base URL badalna ho toh sirf ek jagah badalna padta hai.

---

### Q7. Axios Instance vs Interceptor: what's the difference?

**✅ Answer**
- **Instance** = **reusable config** (baseURL, timeout, headers); applied only when you **call** it.
- **Interceptor** = **logic that runs automatically** on **every** request/response (token, errors, logging).
- Without an instance you **duplicate config**; without interceptors you **duplicate logic**.

**🗣️ Hinglish Explanation**
Instance settings ka set hai ("kahan jaana hai, kitna wait karna hai"). Interceptor ek kaam hai jo har request ke saath apne aap chalta hai ("token lagao, error check karo"). Dono alag cheezein hain aur real projects mein saath use hoti hain.

---

### Q8. How do you handle timeouts with Fetch and Axios?

**✅ Answer**
- **Axios:** pass **`timeout: 5000`** (ms); default is `0` (no limit). Timeout errors have **`err.code === "ECONNABORTED"`**.
- **Fetch:** no built-in option; use **`AbortController`** (or `AbortSignal.timeout(5000)`) and pass `signal` to `fetch`.

**🗣️ Hinglish Explanation**
Axios mein bas `timeout: 5000` likh do, 5 second mein jawab nahi aaya toh error. Default `0` hai, matlab hamesha wait karega. Fetch mein ye built-in nahi hai, `AbortController` ya `AbortSignal.timeout()` use karna padta hai, isliye comparison table mein Fetch ka timeout "Manual" hai.

---

### Q9. What is the difference between `params` and `data` in Axios config?

**✅ Answer**
- **`params`** are sent in the **URL query string** (`?id=1`), mainly for **GET** (filter, search, pagination).
- **`data`** is sent in the **request body**, for **POST/PUT/PATCH**.

**🗣️ Hinglish Explanation**
`params` URL mein `?id=1&page=2` ban ke jaata hai, GET requests ke liye. `data` request ke body mein jaata hai, POST/PUT/PATCH ke liye. GET mein body nahi hoti, isliye wahan `data` ki jagah `params` use karte hain.

---

### Q10. Where should you call APIs in a React component, and why `useEffect(..., [])`?

**✅ Answer**
- API calls are **side effects**, so they go in **`useEffect`** (or event handlers), **not directly in the component body**.
- The **empty dependency array `[]`** makes it run **once on mount**; without it, state updates would **re-trigger the effect in an infinite loop**.
- Use **`async/await` inside an inner function**, and manage **loading** and **error** states.

**🗣️ Hinglish Explanation**
API call ek side effect hai, isliye `useEffect` mein likhte hain. `[]` dene se wo sirf ek baar (jab component screen par aata hai) chalta hai. Agar `[]` nahi diya toh data aane par state badlegi, component re-render hoga, effect phir chalega, phir state badlegi... aur infinite loop ban jaayega. Saath mein loading aur error state rakhna achhi practice hai.

---

## ✅ Revision Checklist

- [ ] Client-Server aur API ka role (request/response) samajh aaya
- [ ] JSON kya hai, JS object se fark, `stringify` / `parse` pata hai
- [ ] GET, POST, PUT, PATCH, DELETE ka kaam yaad hai (PUT vs PATCH clear)
- [ ] Fetch ki basic example (`.then(res => res.json())`) likh sakte ho
- [ ] Fetch mein HTTP errors par `res.ok` check kyun karte hain, pata hai
- [ ] Axios install (npm aur CDN) aur `res.data` ka use aata hai
- [ ] Fetch vs Axios ki poori table yaad hai
- [ ] Axios config options (`url`, `method`, `baseURL`, `params`, `data`, `timeout`, `headers`) samajh aaye
- [ ] `timeout` default `0` hai, ye yaad hai
- [ ] Response types (`json`, `text`, `blob`, `arraybuffer`, `document`, `stream`) pata hain
- [ ] Shorthand methods ka pattern (`get(url, config)` vs `post(url, data, config)`) yaad hai
- [ ] Interceptors (request aur response) likh sakte ho
- [ ] Timeout aur upload progress ka code aata hai
- [ ] Axios instance (`axios.create`) kyun use karte hain, pata hai
- [ ] Instance vs Interceptor ka fark bata sakte ho
- [ ] Loading + error state ke saath poora CRUD component likh sakte ho

---

⭐ Happy Coding!