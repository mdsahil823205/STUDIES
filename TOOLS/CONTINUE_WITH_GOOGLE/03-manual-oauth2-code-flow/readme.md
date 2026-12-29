# 🔴 Method 03: Continue with Google — Pure Manual OAuth 2.0 Authorization Code Flow (No Passport!)

Agar aap **interviews** ke liye deep understanding chahte hain ya apne backend par **100% control** rakhna chahte hain (bina Passport.js ya kisi heavy auth library ke), toh yeh sabse best method hai. Isme hum pure HTTP requests (`fetch` / `axios`) aur **CSRF `state` security check** ke saath Google ka official **OAuth 2.0 Authorization Code Flow** scratch se implement karte hain.

---

## 📚 Table of Contents

1. [How Manual OAuth 2.0 Flow Works (Step-by-Step Diagram)](#-how-manual-oauth-20-flow-works-step-by-step-diagram)
2. [Why `state` Parameter is Critical (CSRF Protection)](#-why-state-parameter-is-critical-csrf-protection)
3. [Google Cloud Console Setup](#-google-cloud-console-setup)
4. [Project Folder Structure](#-project-folder-structure)
5. [Backend Setup (Node.js + Express + MongoDB — Zero OAuth Libraries!)](#-backend-setup-nodejs--express--mongodb--zero-oauth-libraries)
6. [Frontend Setup (React + Vite)](#-frontend-setup-react--vite)
7. [Testing the Complete Flow](#-testing-the-complete-flow)
8. [⚠️ Common Errors & Quick Fixes](#️-common-errors--quick-fixes)
9. [✅ Security & Interview Checklist](#-security--interview-checklist)

---

## 🧠 How Manual OAuth 2.0 Flow Works (Step-by-Step Diagram)

```text
  [1] User clicks "Continue with Google" in React
                       │
                       ▼  (window.location.href = "http://localhost:8000/api/auth/google")
  [2] Express generates random `state` token → saves it in HttpOnly cookie
      → redirects user to Google OAuth URL with client_id, redirect_uri, scope, state
                       │
                       ▼
  [3] User logs in on Google & clicks "Allow"
                       │
                       ▼
  [4] Google redirects back to Backend:
      GET /api/auth/google/callback?code=4/0A...&state=RANDOM_STRING
                       │
                       ▼
  [5] Express verifies: query `state` === cookie `oauth_state` (CSRF Protection!)
                       │
                       ▼
  [6] Express sends Server-to-Server POST request to Google Token Endpoint:
      https://oauth2.googleapis.com/token
      (with code + client_id + client_secret + redirect_uri)
      → receives `access_token` & `id_token`
                       │
                       ▼
  [7] Express fetches user profile from Google UserInfo Endpoint:
      https://www.googleapis.com/oauth2/v3/userinfo
      (Authorization: Bearer <access_token>)
                       │
                       ▼
  [8] MongoDB Check: Find or Create User (with safe account linking)
                       │
                       ▼
  [9] Express generates Custom JWT → sets in HttpOnly Cookie → redirects to React! 🎉
```

---

## 🛡️ Why `state` Parameter is Critical (CSRF Protection)

Bina `state` parameter ke, koi attacker apne khud ke Google account ka callback URL kisi victim ko bhej kar victim ko **attacker ke account mein login** karwa sakta hai (**Login CSRF Attack**).
* Hum `/api/auth/google` par ek random string (`crypto.randomBytes(32).toString("hex")`) banate hain aur use `oauth_state` HttpOnly cookie mein store karke Google ko bhejte hain.
* Callback par hum check karte hain ki Google se wapas aaya `state` cookie wale `oauth_state` se **exact match** karta hai ya nahi.

---

## 🔑 Google Cloud Console Setup

1. Go to [console.cloud.google.com](https://console.cloud.google.com/).
2. Create or select a project (e.g., `MERN-Manual-OAuth`).
3. Go to **APIs & Services → OAuth consent screen** → choose **External** → fill App Name & Emails → Save.
4. Go to **APIs & Services → Credentials → Create Credentials → OAuth client ID** → **Web application**.
5. Add:
   * **Authorized JavaScript origins:**
     * `http://localhost:5173`
     * `http://localhost:8000`
   * **Authorized redirect URIs:**
     * `http://localhost:8000/api/auth/google/callback`
6. Copy both **Client ID** and **Client Secret**.

---

## 📂 Project Folder Structure

```text
project/
├── backend/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.routes.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   └── App.jsx
    ├── .env
    └── package.json
```

---

## ⚙️ Backend Setup (Node.js + Express + MongoDB — Zero OAuth Libraries!)

### Step 1: Install Minimal Packages
Notice: Hum **`passport`**, **`passport-google-oauth20`**, ya **`google-auth-library`** kuch bhi install nahi kar rahe!
```bash
cd backend
npm init -y
npm install express mongoose dotenv cors cookie-parser jsonwebtoken axios
```

`backend/package.json` mein `"type": "module"` add karein:
```json
{
  "type": "module",
  "scripts": {
    "dev": "node --watch server.js"
  }
}
```

### Step 2: Create `backend/.env`
```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=http://localhost:8000/api/auth/google/callback
JWT_SECRET=super_secret_random_string_change_this
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### Step 3: Create User Model (`backend/models/User.js`)
```javascript
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    avatar: { type: String, default: "" },
    googleId: { type: String, default: null },
    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
```

### Step 4: Manual OAuth 2.0 Routes (`backend/routes/auth.routes.js`)
```javascript
import express from "express";
import crypto from "crypto";
import axios from "axios";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

const router = express.Router();

// 1. Redirect user to Google OAuth Consent Screen
router.get("/google", (req, res) => {
  // Generate random state for CSRF protection
  const state = crypto.randomBytes(32).toString("hex");

  res.cookie("oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 10 * 60 * 1000, // 10 minutes
  });

  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID,
    redirect_uri: process.env.GOOGLE_REDIRECT_URI,
    response_type: "code",
    scope: "openid email profile",
    access_type: "offline",
    prompt: "select_account",
    state,
  });

  const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
  return res.redirect(googleAuthUrl);
});

// 2. Google Callback URL (Exchange code → access_token → user profile → JWT)
router.get("/google/callback", async (req, res) => {
  try {
    const { code, state, error } = req.query;
    const savedState = req.cookies?.oauth_state;

    // Clear temporary state cookie
    res.clearCookie("oauth_state");

    if (error) {
      return res.redirect(`${process.env.FRONTEND_URL}?error=${error}`);
    }

    if (!code || !state || state !== savedState) {
      return res.status(403).json({ message: "Invalid OAuth state (CSRF detected)" });
    }

    // Step A: Exchange Authorization Code for Tokens (Server-to-Server POST)
    const tokenResponse = await axios.post(
      "https://oauth2.googleapis.com/token",
      new URLSearchParams({
        code: String(code),
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI,
        grant_type: "authorization_code",
      }),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );

    const { access_token } = tokenResponse.data;

    // Step B: Fetch Google User Profile using access_token
    const userInfoResponse = await axios.get(
      "https://www.googleapis.com/oauth2/v3/userinfo",
      {
        headers: { Authorization: `Bearer ${access_token}` },
      }
    );

    const { sub: googleId, email, name, picture, email_verified } = userInfoResponse.data;

    if (!email_verified) {
      return res.redirect(`${process.env.FRONTEND_URL}?error=email_not_verified`);
    }

    // Step C: Find or Create User in MongoDB
    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        avatar: picture || "",
        googleId,
        authProvider: "google",
      });
    } else if (!user.googleId) {
      user.googleId = googleId;
      if (!user.avatar && picture) user.avatar = picture;
      await user.save();
    }

    // Step D: Create Custom JWT & set in HttpOnly Cookie
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.redirect(process.env.FRONTEND_URL);
  } catch (err) {
    console.error("Manual OAuth Error:", err.response?.data || err.message);
    return res.redirect(`${process.env.FRONTEND_URL}?error=oauth_failed`);
  }
});

// 3. Get Current Logged-in User
router.get("/me", async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.status(401).json({ message: "Not authenticated" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select("-__v");
    if (!user) return res.status(401).json({ message: "User not found" });

    return res.status(200).json({
      success: true,
      user: { id: user._id, name: user.name, email: user.email, avatar: user.avatar },
    });
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
});

// 4. Logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  return res.json({ success: true, message: "Logged out successfully" });
});

export default router;
```

### Step 5: Main Server File (`backend/server.js`)
```javascript
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 8000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("❌ MongoDB error:", err.message));
```

---

## 💻 Frontend Setup (React + Vite)

Frontend code bilkul clean hai — kisi OAuth package ki zaroorat nahi!

```bash
cd frontend
npm install axios
```

`frontend/.env`:
```env
VITE_API_URL=http://localhost:8000
```

`frontend/src/App.jsx`:
```jsx
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/auth/me`, {
          withCredentials: true,
        });
        setUser(res.data.user);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleGoogleLogin = () => {
    window.location.href = `${API_URL}/api/auth/google`;
  };

  const handleLogout = async () => {
    await axios.post(`${API_URL}/api/auth/logout`, {}, { withCredentials: true });
    setUser(null);
  };

  if (loading) return <p style={{ padding: "40px" }}>Loading...</p>;

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>MERN Manual OAuth 2.0 Demo</h1>

      {user ? (
        <div>
          <img
            src={user.avatar}
            alt={user.name}
            style={{ width: 64, height: 64, borderRadius: "50%" }}
          />
          <h2>Welcome, {user.name} 👋</h2>
          <p>{user.email}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <button
          onClick={handleGoogleLogin}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            cursor: "pointer",
            borderRadius: "6px",
            border: "1px solid #ccc",
            background: "#fff",
          }}
        >
          Continue with Google
        </button>
      )}
    </div>
  );
}
```

---

## 🧪 Testing the Complete Flow

1. Start Backend: `cd backend && npm run dev`
2. Start Frontend: `cd frontend && npm run dev`
3. Open `http://localhost:5173` and click **"Continue with Google"**.
4. Google account select karne ke baad, backend `state` verify karega, `code` ko `access_token` mein exchange karega, profile fetch karega, MongoDB mein user save karega, aur HttpOnly JWT cookie set karke aapko React par redirect kar dega!

---

## ⚠️ Common Errors & Quick Fixes

| Error | Wajah (Reason) | Solution |
| :--- | :--- | :--- |
| **`Invalid OAuth state (CSRF detected)`** | `oauth_state` cookie clear/expire ho gayi ya domain mismatch hai | Make sure aap `http://localhost:8000` (not `127.0.0.1`) consistently use kar rahe hain aur cookie clear na hui ho. |
| **`redirect_uri_mismatch`** | `GOOGLE_REDIRECT_URI` Google Console se exact match nahi kar raha | Google Cloud Console → **Authorized redirect URIs** mein exact `http://localhost:8000/api/auth/google/callback` daalein. |
| **`invalid_grant`** | Authorization `code` expire ho gaya ya do baar use ho gaya | Refresh karne par purana `?code=...` dubara submit hota hai — hamesha React se fresh login start karein. |
| **`invalid_client`** | `GOOGLE_CLIENT_ID` ya `GOOGLE_CLIENT_SECRET` galat hai | `.env` values dubara copy karke server restart karein. |

---

## ✅ Security & Interview Checklist

- [ ] Random **`state` parameter** generate aur verify kiya hai (Login CSRF protection)
- [ ] `code` exchange **server-to-server** (`axios.post`) kiya hai — `GOOGLE_CLIENT_SECRET` kabhi browser ko nahi dikhaya
- [ ] `email_verified === true` check kiya hai
- [ ] Custom JWT **`HttpOnly` Cookie** mein bheja hai (not `localStorage`)
- [ ] Zero heavy OAuth libraries used — poora Authorization Code Flow interviews mein explain kar sakte hain!