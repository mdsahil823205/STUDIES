# 🟢 Method 04: Continue with Google using Firebase Authentication + Backend Verification

**Firebase Authentication** MERN stack mein Google Sign-In lagane ka **sabse fast aur beginner-friendly** tareeka hai—especially MVPs, hackathons, aur multi-provider apps (Google + GitHub + Email) ke liye. Isme React par **`signInWithPopup()`** ek clean popup kholta hai aur Firebase se ek signed **`idToken`** deta hai. Hum us token ko apne Express backend par bhej kar **`firebase-admin`** se verify karte hain, MongoDB mein user save/find karte hain, aur apna custom **JWT (`HttpOnly` Cookie)** return karte hain.

---

## 📚 Table of Contents

1. [How This Flow Works (Simple Diagram)](#-how-this-flow-works-simple-diagram)
2. [Firebase Console Setup (Step-by-Step)](#-firebase-console-setup-step-by-step)
3. [Project Folder Structure](#-project-folder-structure)
4. [Backend Setup (Node.js + Express + `firebase-admin` + MongoDB)](#-backend-setup-nodejs--express--firebase-admin--mongodb)
5. [Frontend Setup (React + Vite + Firebase SDK)](#-frontend-setup-react--vite--firebase-sdk)
6. [Testing the Complete Flow](#-testing-the-complete-flow)
7. [⚠️ Common Errors & Quick Fixes](#️-common-errors--quick-fixes)
8. [✅ Security & Interview Checklist](#-security--interview-checklist)

---

## 🧠 How This Flow Works (Simple Diagram)

```text
  [1] User clicks "Continue with Google" in React
                       │
                       ▼
  [2] Firebase `signInWithPopup()` opens Google Login Popup
                       │
                       ▼
  [3] User selects Gmail account → Firebase returns `idToken`
                       │
                       ▼
  [4] React sends POST /api/auth/firebase { idToken } to Express Backend
                       │
                       ▼
  [5] Express verifies `idToken` using `firebase-admin` SDK
                       │
                       ▼
  [6] MongoDB Check:
      • User exists? → Update googleId if needed & log in
      • New user?    → Create new user document in MongoDB
                       │
                       ▼
  [7] Express creates Custom JWT & sets it inside HttpOnly Cookie
                       │
                       ▼
  [8] React receives user data → Redirects to Dashboard! 🎉
```

> 💡 **Golden Rule:** Firebase se sirf login karwana kaafi nahi hota agar aap MongoDB use kar rahe hain. Hamesha Firebase ka **`idToken`** backend par bhej kar **`admin.auth().verifyIdToken(idToken)`** se verify karo!

---

## 🔑 Firebase Console Setup (Step-by-Step)

1. Go to [console.firebase.google.com](https://console.firebase.google.com/).
2. Click **Add project** → give it a name (e.g., `mern-google-auth`) → Create Project.
3. In left sidebar, go to **Build → Authentication → Get started**.
4. Under **Sign-in method**, click **Google** → **Enable** → select Support Email → **Save**.
5. **For Frontend Config:**
   * Click ⚙️ **Project settings → General → Your apps → Web (`</>`)**.
   * Register app → copy the `firebaseConfig` object values (`apiKey`, `authDomain`, `projectId`, etc.).
6. **For Backend Verification (`firebase-admin`):**
   * In **Project settings → Service accounts**.
   * Click **Generate new private key** → a `.json` file will download.
   * Rename it to `serviceAccountKey.json` and place it inside `backend/config/`.
   * *(Add `serviceAccountKey.json` to `.gitignore` immediately!)*

---

## 📂 Project Folder Structure

```text
project/
├── backend/
│   ├── config/
│   │   ├── firebase.js
│   │   └── serviceAccountKey.json   # ⚠️ Add to .gitignore!
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── auth.routes.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── firebase.js
    │   └── App.jsx
    ├── .env
    └── package.json
```

---

## ⚙️ Backend Setup (Node.js + Express + `firebase-admin` + MongoDB)

### Step 1: Install Packages
```bash
cd backend
npm init -y
npm install express mongoose dotenv cors cookie-parser jsonwebtoken firebase-admin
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
JWT_SECRET=super_secret_random_string_change_this
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### Step 3: Initialize Firebase Admin (`backend/config/firebase.js`)
```javascript
import admin from "firebase-admin";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const serviceAccountPath = path.join(__dirname, "serviceAccountKey.json");
const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf8"));

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export default admin;
```

### Step 4: Create User Model (`backend/models/User.js`)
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

### Step 5: Create Firebase Auth Route (`backend/routes/auth.routes.js`)
```javascript
import express from "express";
import jwt from "jsonwebtoken";
import admin from "../config/firebase.js";
import { User } from "../models/User.js";

const router = express.Router();

// POST /api/auth/firebase
router.post("/firebase", async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({ message: "Firebase idToken is required" });
    }

    // 1. Verify Firebase ID Token on Backend
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const { uid, email, name, picture, email_verified } = decodedToken;

    if (!email || !email_verified) {
      return res.status(400).json({ message: "Verified Google email is required" });
    }

    // 2. Find or Create User in MongoDB
    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name: name || email.split("@")[0],
        email,
        avatar: picture || "",
        googleId: uid,
        authProvider: "google",
      });
    } else if (!user.googleId) {
      // Safe account linking for existing email/password users
      user.googleId = uid;
      if (!user.avatar && picture) user.avatar = picture;
      await user.save();
    }

    // 3. Create Custom JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 4. Send JWT inside HttpOnly Cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
      success: true,
      message: "Firebase Google login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Firebase Auth Error:", error.message);
    return res.status(401).json({ message: "Invalid or expired Firebase token" });
  }
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  return res.json({ success: true, message: "Logged out successfully" });
});

export default router;
```

### Step 6: Main Server File (`backend/server.js`)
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

## 💻 Frontend Setup (React + Vite + Firebase SDK)

### Step 1: Install Packages
```bash
cd frontend
npm install firebase axios
```

### Step 2: Create `frontend/.env`
```env
VITE_API_URL=http://localhost:8000
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
```

### Step 3: Initialize Firebase Client (`frontend/src/firebase.js`)
```javascript
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
```

### Step 4: Build Login UI (`frontend/src/App.jsx`)
```jsx
import { useState } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import axios from "axios";
import { auth, googleProvider } from "./firebase.js";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const handleGoogleLogin = async () => {
    try {
      setError("");
      // 1. Open Google Sign-In Popup via Firebase
      const result = await signInWithPopup(auth, googleProvider);

      // 2. Get signed Firebase ID Token
      const idToken = await result.user.getIdToken();

      // 3. Send idToken to Express Backend for verification & JWT cookie
      const res = await axios.post(
        `${API_URL}/api/auth/firebase`,
        { idToken },
        { withCredentials: true }
      );

      setUser(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Google sign-in failed");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    await axios.post(`${API_URL}/api/auth/logout`, {}, { withCredentials: true });
    setUser(null);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>MERN Google Login with Firebase Auth</h1>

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

      {error && <p style={{ color: "red", marginTop: "12px" }}>{error}</p>}
    </div>
  );
}
```

---

## 🧪 Testing the Complete Flow

1. **Start Backend:** `cd backend && npm run dev`
2. **Start Frontend:** `cd frontend && npm run dev`
3. Open `http://localhost:5173` and click **"Continue with Google"**.
4. Select your Google account in the popup.
5. Backend verifies `idToken` via `firebase-admin`, saves the user in MongoDB, sets an `HttpOnly` JWT cookie, and returns the user object to React!

---

## ⚠️ Common Errors & Quick Fixes

| Error | Wajah (Reason) | Solution |
| :--- | :--- | :--- |
| **`auth/unauthorized-domain`** | Deployed frontend domain Firebase mein added nahi hai | Firebase Console → Authentication → Settings → **Authorized domains** mein apna domain add karein (`localhost` default enabled hota hai). |
| **`auth/popup-closed-by-user`** | User ne login popup close kar diya | Normal behavior hai; UI mein friendly error message dikhayein. |
| **`serviceAccountKey.json` not found** | Private key file galat folder/name mein hai | Check karein ki file `backend/config/serviceAccountKey.json` par hi rakhi hai. |
| **`Firebase ID token has incorrect "aud" claim`** | Frontend aur Backend alag Firebase projects use kar rahe hain | Check karein ki `VITE_FIREBASE_PROJECT_ID` aur `serviceAccountKey.json` ka `project_id` same hai. |

---

## ✅ Security & Interview Checklist

- [ ] `serviceAccountKey.json` ko **`.gitignore`** mein add kiya hai (never commit to GitHub!)
- [ ] Backend par **`admin.auth().verifyIdToken(idToken)`** se token verify kiya hai
- [ ] `email_verified === true` check kiya hai
- [ ] Custom JWT **`HttpOnly` Cookie** mein store kiya hai (not `localStorage`)
- [ ] Logout par Firebase **`signOut(auth)`** aur backend cookie clear dono call kiye hain