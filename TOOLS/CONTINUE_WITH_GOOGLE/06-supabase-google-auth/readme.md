# 🟢 Method 06: Continue with Google using Supabase Auth

**Supabase** ek open-source Firebase alternative hai jo Auth ke saath-saath PostgreSQL database, Storage, aur Realtime APIs bhi deta hai. Agar aap MERN stack mein **Supabase Auth** sirf Google Sign-In ke liye use karna chahte hain, toh frontend par `supabase.auth.signInWithOAuth({ provider: "google" })` ek line mein login karwa deta hai, aur backend par aap Supabase `access_token` ko verify karke apna protected Express API chala sakte hain (aur chahein toh user ko MongoDB mein sync bhi kar sakte hain!).

---

## 📚 Table of Contents

1. [How This Flow Works (Simple Diagram)](#-how-this-flow-works-simple-diagram)
2. [Supabase & Google Cloud Setup](#-supabase--google-cloud-setup)
3. [Project Folder Structure](#-project-folder-structure)
4. [Frontend Setup (React + Vite + `@supabase/supabase-js`)](#-frontend-setup-react--vite--supabasesupabase-js)
5. [Backend Setup (Node.js + Express + Token Verification)](#-backend-setup-nodejs--express--token-verification)
6. [Optional: Syncing Supabase Users with MongoDB](#-optional-syncing-supabase-users-with-mongodb)
7. [Testing the Complete Flow](#-testing-the-complete-flow)
8. [⚠️ Common Errors & Quick Fixes](#️-common-errors--quick-fixes)
9. [✅ Security & Interview Checklist](#-security--interview-checklist)

---

## 🧠 How This Flow Works (Simple Diagram)

```text
  [1] User clicks "Continue with Google" in React
                       │
                       ▼  (supabase.auth.signInWithOAuth({ provider: "google" }))
  [2] Supabase redirects user to Google Login Consent Screen
                       │
                       ▼
  [3] User logs in → Google redirects to Supabase Callback URL
                       │
                       ▼
  [4] Supabase redirects back to React (http://localhost:5173)
      with a valid Session (`access_token`)
                       │
                       ▼
  [5] React sends `Authorization: Bearer <access_token>` to Express Backend
                       │
                       ▼
  [6] Express verifies token with `supabase.auth.getUser(token)`
                       │
                       ▼
  [7] Protected API returns user data (optionally synced to MongoDB)! 🎉
```

---

## 🔑 Supabase & Google Cloud Setup

### Step 1: Create a Supabase Project
1. Go to [supabase.com](https://supabase.com/) and create a free account.
2. Click **New Project** (e.g., `mern-google-auth`).
3. Go to **Project Settings → API** and copy:
   * **Project URL** (`https://xxxx.supabase.co`)
   * **anon / public key** (for **Frontend**)
   * *(For Backend token verification, `anon` key ya `service_role` key dono kaam karti hain; sirf `getUser(token)` ke liye `anon` key safest hai.)*

### Step 2: Enable Google Provider in Supabase
1. Go to **Authentication → Providers → Google** → toggle **ON**.
2. Copy the **Callback URL** shown there (e.g., `https://xxxx.supabase.co/auth/v1/callback`).
3. Go to [Google Cloud Console](https://console.cloud.google.com/) → **APIs & Services → Credentials → OAuth client ID (Web application)**:
   * **Authorized JavaScript origins:** `http://localhost:5173`
   * **Authorized redirect URIs:** Paste the **Supabase Callback URL** you just copied.
4. Copy the Google **Client ID** and **Client Secret** back into Supabase's Google Provider settings → click **Save**.
5. In Supabase, go to **Authentication → URL Configuration** → set **Site URL** to `http://localhost:5173`.

---

## 📂 Project Folder Structure

```text
project/
├── backend/
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── supabase.js
    │   └── App.jsx
    ├── .env
    └── package.json
```

---

## 💻 Frontend Setup (React + Vite + `@supabase/supabase-js`)

### Step 1: Install Packages
```bash
cd frontend
npm install @supabase/supabase-js axios
```

### Step 2: Create `frontend/.env`
```env
VITE_SUPABASE_URL=https://your_project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_URL=http://localhost:8000
```

### Step 3: Initialize Supabase Client (`frontend/src/supabase.js`)
```javascript
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```

### Step 4: Build Login & Profile UI (`frontend/src/App.jsx`)
```jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { supabase } from "./supabase.js";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [session, setSession] = useState(null);
  const [apiMessage, setApiMessage] = useState("");

  useEffect(() => {
    // 1. Check existing session on load
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // 2. Listen for login / logout events
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin, // http://localhost:5173
      },
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setApiMessage("");
  };

  const callProtectedRoute = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/protected`, {
        headers: {
          Authorization: `Bearer ${session?.access_token}`,
        },
      });
      setApiMessage(res.data.message);
    } catch (err) {
      setApiMessage(err.response?.data?.message || "Unauthorized");
    }
  };

  const user = session?.user;

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>MERN Google Login with Supabase Auth</h1>

      {user ? (
        <div>
          {user.user_metadata?.avatar_url && (
            <img
              src={user.user_metadata.avatar_url}
              alt={user.user_metadata?.full_name || "User"}
              style={{ width: 64, height: 64, borderRadius: "50%" }}
            />
          )}
          <h2>Welcome, {user.user_metadata?.full_name || user.email} 👋</h2>
          <p>{user.email}</p>

          <button onClick={callProtectedRoute} style={{ marginRight: "10px" }}>
            Call Protected Backend API
          </button>
          <button onClick={handleLogout}>Logout</button>

          {apiMessage && <p style={{ marginTop: "12px" }}>{apiMessage}</p>}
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

## ⚙️ Backend Setup (Node.js + Express + Token Verification)

### Step 1: Install Packages
```bash
cd backend
npm init -y
npm install express dotenv cors @supabase/supabase-js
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
FRONTEND_URL=http://localhost:5173
SUPABASE_URL=https://your_project.supabase.co
SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 3: Create Protected Server (`backend/server.js`)
```javascript
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// Middleware to verify Supabase JWT
const requireSupabaseAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Missing Bearer token" });
    }

    const token = authHeader.split(" ")[1];
    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data?.user) {
      return res.status(401).json({ message: "Invalid or expired Supabase token" });
    }

    req.user = data.user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Authentication failed" });
  }
};

// Public Route
app.get("/api/public", (req, res) => {
  res.json({ message: "This is a public route!" });
});

// Protected Route
app.get("/api/protected", requireSupabaseAuth, (req, res) => {
  res.json({
    success: true,
    message: `Hello ${req.user.email}! Verified via Supabase Auth.`,
    userId: req.user.id,
  });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
```

---

## 🗄️ Optional: Syncing Supabase Users with MongoDB

Agar aap Auth Supabase se aur Database MongoDB use kar rahe hain, toh `requireSupabaseAuth` middleware ke andar ya ek `/api/auth/sync` route par verified `req.user` ko MongoDB mein upsert kar dein:

```javascript
// Example inside /api/auth/sync
const user = await User.findOneAndUpdate(
  { email: req.user.email },
  {
    name: req.user.user_metadata?.full_name || req.user.email,
    avatar: req.user.user_metadata?.avatar_url || "",
    supabaseId: req.user.id,
  },
  { upsert: true, new: true }
);
```

---

## 🧪 Testing the Complete Flow

1. **Start Backend:** `cd backend && npm run dev`
2. **Start Frontend:** `cd frontend && npm run dev`
3. Open `http://localhost:5173`.
4. Click **"Continue with Google"** → Google account select karein.
5. Redirect back hone ke baad screen par aapka **Name, Email, aur Avatar** dikhega.
6. **"Call Protected Backend API"** button click karein — backend token verify karke success message return karega!

---

## ⚠️ Common Errors & Quick Fixes

| Error | Wajah (Reason) | Solution |
| :--- | :--- | :--- |
| **`Error 400: redirect_uri_mismatch`** | Google Console mein Supabase callback URL galat hai | Google Cloud Console → **Authorized redirect URIs** mein exact `https://xxxx.supabase.co/auth/v1/callback` dalein (localhost URL nahi). |
| **Login ke baad `session` null aa raha hai** | Supabase Site URL mismatch hai | Supabase Dashboard → Authentication → URL Configuration → **Site URL** mein `http://localhost:5173` set karein. |
| **`Invalid or expired Supabase token`** | Frontend/Backend alag Supabase projects use kar rahe hain | Check karein ki dono `.env` files mein exact same `SUPABASE_URL` aur `ANON_KEY` hai. |

---

## ✅ Security & Interview Checklist

- [ ] Google Cloud Console mein **Supabase ka Callback URL** add kiya hai (not React URL)
- [ ] Backend protected routes par **`supabase.auth.getUser(token)`** se token verify kiya hai
- [ ] `service_role` key kabhi frontend `.env` mein nahi rakhi (sirf `VITE_SUPABASE_ANON_KEY` use ki hai)
- [ ] `.env` files ko **`.gitignore`** mein add kiya hai
- [ ] All 6 methods of **"Continue with Google" in MERN** are now complete! 🎉