# 🟢 Method 05: Continue with Google using Clerk (Auth-as-a-Service)

**Clerk** modern SaaS aur full-stack apps mein **"Continue with Google"** lagane ka sabse **fast aur zero-boilerplate** tareeka hai. Isme aapko na Google Cloud Console mein complex setup karne ki zaroorat hai, na JWT signing likhne ki, aur na hi cookies manage karne ki—Clerk pre-built UI components (`<SignInButton />`, `<UserButton />`) aur Express middleware (`requireAuth()`) seedha provide karta hai.

---

## 📚 Table of Contents

1. [How This Flow Works (Simple Diagram)](#-how-this-flow-works-simple-diagram)
2. [Clerk Dashboard Setup (2 Minutes!)](#-clerk-dashboard-setup-2-minutes)
3. [Project Folder Structure](#-project-folder-structure)
4. [Frontend Setup (React + Vite + `@clerk/clerk-react`)](#-frontend-setup-react--vite--clerkclerk-react)
5. [Backend Setup (Node.js + Express + `@clerk/express`)](#-backend-setup-nodejs--express--clerkexpress)
6. [Optional: Syncing Clerk Users with MongoDB](#-optional-syncing-clerk-users-with-mongodb)
7. [Testing the Complete Flow](#-testing-the-complete-flow)
8. [⚠️ Common Errors & Quick Fixes](#️-common-errors--quick-fixes)
9. [✅ Security & Interview Checklist](#-security--interview-checklist)

---

## 🧠 How This Flow Works (Simple Diagram)

```text
  [1] User clicks Clerk's "Sign In" / "Continue with Google" button in React
                       │
                       ▼
  [2] Clerk handles Google OAuth flow & creates a secure session
                       │
                       ▼
  [3] React uses `getToken()` to attach Clerk JWT in Authorization header
      (Authorization: Bearer <clerk_token>)
                       │
                       ▼
  [4] Express Backend verifies token automatically using `clerkMiddleware()` & `requireAuth()`
                       │
                       ▼
  [5] Protected API returns data (with `req.auth.userId` available!) 🎉
```

---

## 🔑 Clerk Dashboard Setup (2 Minutes!)

1. Go to [clerk.com](https://clerk.com/) and create a free account.
2. Click **Create Application** (e.g., `MERN-Clerk-Demo`).
3. Toggle **Google** ON (enabled by default in Clerk!).
4. Go to **API Keys** in your Clerk Dashboard and copy:
   * **Publishable Key** (`pk_test_...`) → for **Frontend**
   * **Secret Key** (`sk_test_...`) → for **Backend**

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
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env
    └── package.json
```

---

## 💻 Frontend Setup (React + Vite + `@clerk/clerk-react`)

### Step 1: Install Packages
```bash
cd frontend
npm install @clerk/clerk-react axios
```

### Step 2: Create `frontend/.env`
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key
VITE_API_URL=http://localhost:8000
```

### Step 3: Wrap App with `ClerkProvider` (`frontend/src/main.jsx`)
```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App.jsx";

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY in .env");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  </StrictMode>
);
```

### Step 4: Add Auth UI & Call Protected Backend API (`frontend/src/App.jsx`)
```jsx
import { useState } from "react";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
  useAuth,
  useUser,
} from "@clerk/clerk-react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const { getToken } = useAuth();
  const { user } = useUser();
  const [apiMessage, setApiMessage] = useState("");

  const callProtectedRoute = async () => {
    try {
      const token = await getToken();
      const res = await axios.get(`${API_URL}/api/protected`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setApiMessage(res.data.message);
    } catch (err) {
      setApiMessage(err.response?.data?.message || "Failed to fetch protected data");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>MERN Google Login with Clerk</h1>

      <SignedOut>
        <p>Sign in with Google to continue:</p>
        <SignInButton mode="modal">
          <button
            style={{
              padding: "10px 20px",
              fontSize: "16px",
              cursor: "pointer",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          >
            Continue with Google
          </button>
        </SignInButton>
      </SignedOut>

      <SignedIn>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <UserButton />
          <h2>Welcome, {user?.firstName || user?.fullName} 👋</h2>
        </div>

        <button
          onClick={callProtectedRoute}
          style={{ marginTop: "20px", padding: "8px 16px", cursor: "pointer" }}
        >
          Call Protected Backend API
        </button>

        {apiMessage && <p style={{ marginTop: "12px" }}>{apiMessage}</p>}
      </SignedIn>
    </div>
  );
}
```

---

## ⚙️ Backend Setup (Node.js + Express + `@clerk/express`)

### Step 1: Install Packages
```bash
cd backend
npm init -y
npm install express dotenv cors @clerk/express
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
CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key
CLERK_SECRET_KEY=sk_test_your_secret_key
```

### Step 3: Create Server (`backend/server.js`)
```javascript
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { clerkMiddleware, requireAuth, getAuth } from "@clerk/express";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json());

// Attaches Clerk auth state to every request
app.use(clerkMiddleware());

// Public Route
app.get("/api/public", (req, res) => {
  res.json({ message: "This is a public route!" });
});

// Protected Route (Requires valid Clerk session/token)
app.get("/api/protected", requireAuth(), (req, res) => {
  const { userId } = getAuth(req);
  res.json({
    success: true,
    message: `Hello! You are authenticated with Clerk userId: ${userId}`,
    userId,
  });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
```

---

## 🗄️ Optional: Syncing Clerk Users with MongoDB

Kyunki Clerk apna khud ka user database manage karta hai, agar aapko MongoDB mein user data (like `role`, `plan`, `bio`, ya foreign key references) rakhna hai, toh:
1. Apne MongoDB `User` schema mein ek `clerkId: { type: String, unique: true, required: true }` field rakhein.
2. **Production Best Practice:** Clerk Dashboard → **Webhooks** → `user.created` / `user.updated` event ko apne backend route (`/api/webhooks/clerk`) par bhejein (verify signature using `svix`) aur MongoDB mein user create/update karein.

---

## 🧪 Testing the Complete Flow

1. **Start Backend:** `cd backend && npm run dev`
2. **Start Frontend:** `cd frontend && npm run dev`
3. Open `http://localhost:5173`.
4. Click **"Continue with Google"** → Clerk modal open hoga → Google account select karein.
5. Logged in hone ke baad **"Call Protected Backend API"** button dabayein — screen par aapka verified Clerk `userId` dikhega!

---

## ⚠️ Common Errors & Quick Fixes

| Error | Wajah (Reason) | Solution |
| :--- | :--- | :--- |
| **`Missing VITE_CLERK_PUBLISHABLE_KEY`** | Frontend `.env` mein key nahi hai ya `VITE_` prefix missing hai | Exact name `VITE_CLERK_PUBLISHABLE_KEY` use karein aur Vite dev server restart karein. |
| **`401 Unauthorized` on `/api/protected`** | Token missing hai ya invalid `CLERK_SECRET_KEY` | Make sure frontend `Authorization: Bearer ${token}` bhej raha hai aur backend `.env` mein same app ki `CLERK_SECRET_KEY` hai. |
| **CORS error** | `FRONTEND_URL` match nahi kar raha | Backend `.env` mein `FRONTEND_URL=http://localhost:5173` (bina trailing slash `/`) check karein. |

---

## ✅ Security & Interview Checklist

- [ ] `CLERK_SECRET_KEY` sirf **backend `.env`** mein rakha hai
- [ ] Backend protected routes par **`requireAuth()`** middleware use kiya hai
- [ ] `.env` files ko **`.gitignore`** mein add kiya hai
- [ ] Custom user data MongoDB mein store karne ke liye `clerkId` field + Clerk Webhooks ka concept clear hai