# 🔑 Access Token & Refresh Token — Complete Beginner-Friendly Guide (MERN Stack)

Is guide mein hum **Access Token** aur **Refresh Token** ko bilkul zero se samjhenge — dono kyun zaroori hain, peeche se kaise kaam karte hain, aur **Node.js + Express + MongoDB + React (Axios Interceptor)** mein production-ready **JWT Access + Refresh Token Rotation** kaise implement karte hain.

---

## 📚 Table of Contents

1. [Why Do We Need Two Tokens? (The Problem)](#-why-do-we-need-two-tokens-the-problem)
2. [Access Token vs Refresh Token (Quick Comparison)](#-access-token-vs-refresh-token-quick-comparison)
3. [How the Full Flow Works (Visual Diagram)](#-how-the-full-flow-works-visual-diagram)
4. [Refresh Token Rotation & Security](#-refresh-token-rotation--security)
5. [Hands-On Part 1: Backend Setup (Express + MongoDB + JWT)](#-hands-on-part-1-backend-setup-express--mongodb--jwt)
6. [Hands-On Part 2: Frontend Setup (React + Axios Interceptor)](#-hands-on-part-2-frontend-setup-react--axios-interceptor)
7. [Testing & Common Mistakes](#-testing--common-mistakes)
8. [🎙️ Interview Questions (English + Exact Hinglish)](#️-interview-questions-english--exact-hinglish)
9. [✅ Revision Checklist](#-revision-checklist)

---

## 🤔 Why Do We Need Two Tokens? (The Problem)

Socho agar aapke app mein sirf **ek hi JWT Token** ho, toh 2 problems aati hain:

* **Agar expiry short rakho (e.g., 15 minutes):** Har 15 minute baad user logout ho jayega aur use baar-baar email/password daalna padega — **bad UX**.
* **Agar expiry long rakho (e.g., 30 days):** Agar kisi hacker ko wo token mil gaya, toh wo 30 din tak user ke account ka access rakh sakta hai — **bad security**.

> 💡 **Solution — 2 Tokens:**
> * **Access Token** = chhota, fast, **short-lived** (`15m`) — har API request mein jaata hai.
> * **Refresh Token** = secure, **long-lived** (`7d` ya `30d`) — sirf naya Access Token mangne ke kaam aata hai aur **database mein saved** rehta hai (taaki logout ya revoke kiya ja sake).

---

## ⚖️ Access Token vs Refresh Token

| Feature | Access Token | Refresh Token |
| :--- | :--- | :--- |
| **Purpose** | Protected APIs access karna (e.g., `/api/profile`, `/api/posts`) | Expired Access Token ke badle **naya Access Token** generate karna |
| **Typical Expiry** | Short (`15m` ya `10m`–`30m`) | Long (`7d` ya `30d`) |
| **Where It's Stored** | React Memory (ya `HttpOnly` Cookie) | **`HttpOnly`, `Secure`, `SameSite` Cookie** + **MongoDB (hashed)** |
| **Sent on Every Request?** | Haan (`Authorization: Bearer <token>` ya cookie) | Nahi — sirf `/api/auth/refresh` endpoint par |
| **Can Be Revoked Immediately?** | Generally nahi (expiry tak valid rehta hai) | Haan (DB se delete karke turant block kar sakte ho) |

---

## 🔄 How the Full Flow Works (Visual Diagram)

```text
  [1] User Logs In (POST /api/auth/login)
               │
               ▼
  [2] Backend verifies credentials & creates TWO tokens:
      • Access Token  (expires in 15m)
      • Refresh Token (expires in 7d) ──► Saved (hashed) in MongoDB
               │
               ▼
  [3] Backend sends:
      • Access Token  ──► JSON response (or HttpOnly cookie)
      • Refresh Token ──► HttpOnly Cookie (JS cannot read it!)
               │
               ▼
  [4] User calls Protected API (GET /api/auth/me)
      • If Access Token is VALID   ──► 200 OK (Data returned)
      • If Access Token is EXPIRED ──► 401 Unauthorized
               │
               ▼
  [5] React Axios Interceptor catches 401 automatically:
      • Calls POST /api/auth/refresh (browser sends Refresh Token cookie)
      • Backend verifies Refresh Token + checks MongoDB match
      • Issues NEW Access Token + NEW Refresh Token (Rotation!)
               │
               ▼
  [6] Axios retries the original failed request (/api/auth/me) ──► 200 OK!
      (User ko pata bhi nahi chalta ki token refresh hua!)
```

---

## 🛡️ Refresh Token Rotation & Security

**Refresh Token Rotation** ka simple matlab hai: **har baar jab `/api/auth/refresh` call ho, purana Refresh Token invalidate karke ek bilkul NAYA Refresh Token + naya Access Token issue karo.**

* **Fayda:** Agar kisi attacker ne purana Refresh Token chura liya aur use use karne ki koshish ki, toh wo DB ke stored token se match nahi karega — backend request reject karke **user ko logout** kar sakta hai.
* **Best Practices:**
  * Access aur Refresh Token ke liye **alag-alag secret keys** rakho (`ACCESS_TOKEN_SECRET` & `REFRESH_TOKEN_SECRET`).
  * Refresh Token ko database mein **plain text ke bajaye SHA-256 hash** karke store karo.
  * Refresh Token ko **`localStorage` mein kabhi mat rakho** — hamesha `httpOnly: true` cookie mein rakho (XSS attacks se bachne ke liye).

---

## 💻 Hands-On Part 1: Backend Setup (Express + MongoDB + JWT)

### Step 1: Install Packages
```bash
npm install express mongoose dotenv jsonwebtoken cookie-parser cors bcryptjs
```

### Step 2: `.env` File
```env
PORT=8000
MONGO_URI=mongodb://127.0.0.1:27017/auth-demo
CLIENT_URL=http://localhost:5173

ACCESS_TOKEN_SECRET=super_secret_access_key_change_me
REFRESH_TOKEN_SECRET=super_secret_refresh_key_change_me
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d
NODE_ENV=development
```

### Step 3: User Model (`models/user.model.js`)
```javascript
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // Hashed refresh token yahan store hoga
    refreshTokenHash: { type: String, default: null },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
```

### Step 4: Token Helper (`utils/tokens.js`)
```javascript
import jwt from "jsonwebtoken";
import crypto from "crypto";

export const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

export const generateAccessToken = (userId) =>
  jwt.sign({ userId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "15m",
  });

export const generateRefreshToken = (userId) =>
  jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY || "7d",
  });

export const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};
```

### Step 5: Auth Middleware (`middlewares/auth.middleware.js`)
```javascript
import jwt from "jsonwebtoken";

export const verifyAccessToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access token missing" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Access token expired or invalid" });
  }
};
```

### Step 6: Auth Routes (`routes/auth.routes.js`)
```javascript
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
  refreshCookieOptions,
} from "../utils/tokens.js";
import { verifyAccessToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// 1. LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    // Save hashed refresh token in MongoDB
    user.refreshTokenHash = hashToken(refreshToken);
    await user.save();

    res.cookie("refreshToken", refreshToken, refreshCookieOptions);
    return res.json({
      accessToken,
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 2. REFRESH TOKEN (with Rotation!)
router.post("/refresh", async (req, res) => {
  try {
    const incomingToken = req.cookies?.refreshToken;
    if (!incomingToken) {
      return res.status(401).json({ message: "Refresh token missing" });
    }

    // Verify JWT signature & expiry
    let decoded;
    try {
      decoded = jwt.verify(incomingToken, process.env.REFRESH_TOKEN_SECRET);
    } catch {
      return res.status(401).json({ message: "Refresh token expired or invalid" });
    }

    const user = await User.findById(decoded.userId);
    if (!user || user.refreshTokenHash !== hashToken(incomingToken)) {
      return res.status(401).json({ message: "Refresh token revoked or reused" });
    }

    // Rotation: Issue brand new Access + Refresh token pair
    const newAccessToken = generateAccessToken(user._id);
    const newRefreshToken = generateRefreshToken(user._id);

    user.refreshTokenHash = hashToken(newRefreshToken);
    await user.save();

    res.cookie("refreshToken", newRefreshToken, refreshCookieOptions);
    return res.json({ accessToken: newAccessToken });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// 3. PROTECTED ROUTE
router.get("/me", verifyAccessToken, async (req, res) => {
  const user = await User.findById(req.userId).select("-password -refreshTokenHash");
  return res.json({ user });
});

// 4. LOGOUT (Revoke Refresh Token)
router.post("/logout", async (req, res) => {
  const incomingToken = req.cookies?.refreshToken;
  if (incomingToken) {
    await User.findOneAndUpdate(
      { refreshTokenHash: hashToken(incomingToken) },
      { refreshTokenHash: null }
    );
  }
  res.clearCookie("refreshToken", refreshCookieOptions);
  return res.json({ message: "Logged out successfully" });
});

export default router;
```

### Step 7: Connect CORS & Cookie Parser (`server.js`)
```javascript
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true, // Cookies bhejne aur receive karne ke liye compulsory!
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(process.env.PORT || 8000, () =>
    console.log("Server running on port 8000")
  );
});
```

---

## 💻 Hands-On Part 2: Frontend Setup (React + Axios Interceptor)

Axios Interceptor automatically **expired Access Token (`401`)** ko pakad kar `/api/auth/refresh` call karta hai, naya Access Token lagata hai, aur original request ko seamlessly retry karta hai!

### Create Axios Instance (`src/api/axios.js`)
```javascript
import axios from "axios";

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token;
};

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true, // HttpOnly refreshToken cookie bhejne ke liye zaroori
});

// 1. Request Interceptor: Har request mein Access Token lagao
api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`; } return config; });  // 2. Response Interceptor: 401 aane par token refresh karo aur retry karo api.interceptors.response.use( (response) => response, async (error) => { const originalRequest = error.config;  // Infinite loop rokne ke liye _retry flag aur /refresh check if ( error.response?.status === 401 && !originalRequest._retry && !originalRequest.url.includes("/auth/refresh") && !originalRequest.url.includes("/auth/login") ) { originalRequest._retry = true;  try { const { data } = await api.post("/auth/refresh"); setAccessToken(data.accessToken); originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest); // Original request dubara chalao
      } catch (refreshError) {
        setAccessToken(null);
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
```

> 💡 **Page Refresh Handling:** Kyunki `accessToken` memory mein hai, page reload hone par wo `null` ho jaata hai. App mount (`useEffect` in `App.jsx`) par ek baar `api.post("/auth/refresh")` call karke user session silently restore kar lo (cookie se naya Access Token aa jayega).

---

## ⚠️ Common Beginner Mistakes & Debugging Tips

| Mistake / Issue | Wajah aur Fix |
| :--- | :--- |
| Cookie browser mein save ya send nahi ho rahi | Backend CORS mein `credentials: true` + exact `origin` (`http://localhost:5173`, `*` nahi!) aur frontend Axios mein `withCredentials: true` lagao. |
| Infinite loop on `/auth/refresh` | Response interceptor mein check lagao ki `!originalRequest._retry` aur `!originalRequest.url.includes("/auth/refresh")`. |
| Localhost par `secure: true` cookie kaam nahi kar rahi | Development (`http://localhost`) par `secure: false` aur `sameSite: "lax"` rakho; production (`https://`) par `secure: true` aur `sameSite: "none"`. |
| Logout ke baad bhi Refresh Token chal raha hai | Sirf `res.clearCookie()` kaafi nahi hai — MongoDB mein `refreshTokenHash: null` bhi karo taaki token server-side revoke ho jaaye. |

---

## 🎙️ Interview Questions (English + Exact Hinglish)

---

### Q1. Why do we use both an Access Token and a Refresh Token instead of a single JWT?

**🗣️ English Answer:**
"It solves the classic trade-off between **security and user experience**. If we used a single short-lived token (say 15 minutes), users would constantly get logged out. If we used a single long-lived token (say 30 days), a leaked token would give an attacker access for a whole month. By pairing a **short-lived Access Token** (`15m`) for API requests with a **long-lived Refresh Token** (`7d`) stored in an HttpOnly cookie and tracked in the database, we keep the exposure window small while letting users stay logged in seamlessly."

**🇮🇳 Hinglish Answer:**
"Ye **security aur user experience** ke beech ke classic trade-off ko solve karta hai. Agar hum sirf ek short-lived token (jaise 15 minute) use karein, toh users baar-baar logout ho jayenge. Agar hum sirf ek long-lived token (jaise 30 din) use karein, toh agar wo leak ho jaaye toh attacker ko poore mahine ka access mil jayega. **Short-lived Access Token** (`15m`) ko API requests ke liye aur **long-lived Refresh Token** (`7d`) ko HttpOnly cookie + database mein rakh kar hum risk ko chhota rakhte hain aur users ko bina ruke logged in rehne dete hain."

---

### Q2. What is Refresh Token Rotation, and why do we hash refresh tokens in MongoDB?

**🗣️ English Answer:**
"**Refresh Token Rotation** means every time the client calls `/refresh` with a valid refresh token, the server invalidates that old token and issues a brand-new refresh token along with a new access token. If an attacker ever tries to reuse a stolen old token, it won't match the database hash and gets rejected immediately. We store a **SHA-256 hash** of the token in MongoDB instead of plain text so that even if the database were compromised, attackers couldn't use the stored values as working tokens."

**🇮🇳 Hinglish Answer:**
"**Refresh Token Rotation** ka matlab hai ki jab bhi client ek valid refresh token ke saath `/refresh` call karta hai, server us purane token ko invalidate karke ek bilkul naya refresh token aur naya access token issue karta hai. Agar koi attacker kabhi churaye hue purane token ko dubara use karne ki koshish kare, toh wo database hash se match nahi karega aur turant reject ho jayega. Hum MongoDB mein plain text ke bajaye token ka **SHA-256 hash** store karte hain taaki agar database compromise bhi ho jaaye, toh attacker stored values ko working tokens ki tarah use na kar sake."

---

### Q3. Why should the Refresh Token be stored in an HttpOnly cookie rather than `localStorage`?

**🗣️ English Answer:**
"Anything stored in `localStorage` can be read by JavaScript running on the page, which means a single **XSS (Cross-Site Scripting)** vulnerability can steal the token. An **`HttpOnly` cookie** cannot be accessed by client-side JavaScript (`document.cookie` won't show it)—the browser sends it automatically only to the matching server. That protects the long-lived refresh token from XSS theft."

**🇮🇳 Hinglish Answer:**
"`localStorage` mein rakhi koi bhi cheez page par chalne wali JavaScript read kar sakti hai, iska matlab ek single **XSS (Cross-Site Scripting)** vulnerability se token chori ho sakta hai. **`HttpOnly` cookie** ko client-side JavaScript access nahi kar sakti (`document.cookie` mein nahi dikhti)—browser use sirf matching server par automatically bhejta hai. Isse long-lived refresh token XSS theft se safe rehta hai."

---

## ✅ Revision Checklist

- [ ] Access Token vs Refresh Token ka purpose, expiry, aur storage difference clear hai
- [ ] Express mein `login`, `refresh` (with Rotation), `me` (protected), aur `logout` (DB revoke) routes samajh aa gaye
- [ ] Refresh Token ko MongoDB mein SHA-256 hash karke store karna aa gaya
- [ ] React Axios Request + Response Interceptors (`_retry` flag ke saath) setup kar sakte ho
- [ ] `credentials: true` (CORS) + `withCredentials: true` (Axios) + `httpOnly` cookie configuration clear hai

---

⭐ **Happy Building Secure MERN Auth!**