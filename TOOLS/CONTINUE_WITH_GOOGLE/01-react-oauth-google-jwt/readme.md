# 🟢 Method 01: Continue with Google using `@react-oauth/google` + `google-auth-library` + Custom JWT

Ye MERN stack mein **"Continue with Google"** lagane ka sabse **clean, modern, aur beginner-friendly** tareeka hai. Isme React par Google ka official button lagta hai, jo ek secure **`credential` (ID Token)** deta hai. Hum us token ko apne Express backend par bhej kar **`google-auth-library`** se verify karte hain, MongoDB mein user save/find karte hain, aur apna khud ka **JWT (`HttpOnly` Cookie)** return karte hain.

---

## 📚 Table of Contents

1. [How This Flow Works (Simple Diagram)](#-how-this-flow-works-simple-diagram)
2. [Prerequisites & Google Cloud Console Setup](#-prerequisites--google-cloud-console-setup)
3. [Project Folder Structure](#-project-folder-structure)
4. [Backend Setup (Node.js + Express + MongoDB)](#-backend-setup-nodejs--express--mongodb)
5. [Frontend Setup (React + Vite)](#-frontend-setup-react--vite)
6. [Testing the Complete Flow](#-testing-the-complete-flow)
7. [⚠️ Common Errors & Quick Fixes](#️-common-errors--quick-fixes)
8. [✅ Security & Interview Checklist](#-security--interview-checklist)

---

## 🧠 How This Flow Works (Simple Diagram)

```text
  [1] User clicks "Continue with Google" in React
                       │
                       ▼
  [2] Google Popup opens → User selects Gmail account
                       │
                       ▼
  [3] Google sends `credential` (signed ID Token) to React
                       │
                       ▼
  [4] React sends POST /api/auth/google { credential } to Express Backend
                       │
                       ▼
  [5] Express verifies token with `google-auth-library` (checks Google signature)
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

> 💡 **Golden Rule:** Frontend se kabhi bhi `{ name, email }` directly backend par trust mat karo. Hamesha Google ka signed **`credential` token** bhejo aur backend par verify karo!

---

## 🔑 Prerequisites & Google Cloud Console Setup

1. Go to [console.cloud.google.com](https://console.cloud.google.com/).
2. Create a **New Project** (e.g., `MERN-Google-Login`).
3. Go to **APIs & Services → OAuth consent screen**:
   * Choose **External** → click **Create**.
   * Fill App Name, User Support Email, and Developer Email → Save & Continue.
4. Go to **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   * Application Type: **Web application**.
   * **Authorized JavaScript origins:**
     * `http://localhost:5173` *(aapke React Vite app ka URL)*
     * `http://localhost` *(optional, sometimes helpful)*
   * Click **Create**.
5. Apna **Client ID** copy kar lein (`xxxxx.apps.googleusercontent.com`).
   *(Is method mein `Client Secret` ki zaroorat nahi hoti kyunki hum Google ID Token verify kar rahe hain!)*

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
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env
    └── package.json
```

---

## ⚙️ Backend Setup (Node.js + Express + MongoDB)

### Step 1: Install Packages
```bash
cd backend
npm init -y
npm install express mongoose dotenv cors cookie-parser jsonwebtoken google-auth-library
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
JWT_SECRET=super_secret_random_string_change_this
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### Step 3: Create User Model (`backend/models/User.js`)
```javascript
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    avatar: {
      type: String,
      default: "",
    },
    googleId: {
      type: String,
      default: null,
    },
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

### Step 4: Create Google Auth Route (`backend/routes/auth.routes.js`)
```javascript
import express from "express";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import { User } from "../models/User.js";

const router = express.Router();
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// POST /api/auth/google
router.post("/google", async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({ message: "Google credential token is required" });
    }

    // 1. Verify Google ID Token on Backend
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const { sub: googleId, email, name, picture, email_verified } = payload;

    if (!email_verified) {
      return res.status(400).json({ message: "Google email is not verified" });
    }

    // 2. Find or Create User in MongoDB (with safe account linking)
    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name,
        email,
        avatar: picture,
        googleId,
        authProvider: "google",
      });
    } else if (!user.googleId) {
      // Agar user pehle normal email/password se register tha, toh googleId link kar do
      user.googleId = googleId;
      if (!user.avatar && picture) user.avatar = picture;
      await user.save();
    }

    // 3. Generate Custom JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 4. Send JWT in HttpOnly Cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).json({
      success: true,
      message: "Google login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Google Auth Error:", error.message);
    return res.status(401).json({ message: "Invalid or expired Google token" });
  }
});

// POST /api/auth/logout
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

// Middlewares
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true, // Required for sending/receiving HttpOnly cookies
  })
);
app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);

// Connect MongoDB & Start Server
const PORT = process.env.PORT || 8000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err.message));
```

---

## 💻 Frontend Setup (React + Vite)

### Step 1: Install Packages
```bash
cd frontend
npm install @react-oauth/google axios
```

### Step 2: Create `frontend/.env`
```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
VITE_API_URL=http://localhost:8000
```

> ⚠️ **Note:** React (Vite) mein `Client ID` public hoti hai isliye `VITE_` prefix ke saath rakh sakte hain. `JWT_SECRET` ya `MONGO_URI` kabhi frontend mein mat rakhna!

### Step 3: Wrap App with `GoogleOAuthProvider` (`frontend/src/main.jsx`)
```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GoogleOAuthProvider } from "@react-oauth/google";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </StrictMode>
);
```

### Step 4: Add Google Login Button (`frontend/src/App.jsx`)
```jsx
import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setError("");
      // credentialResponse.credential holds Google's signed ID Token
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/google`,
        { credential: credentialResponse.credential },
        { withCredentials: true } // Required so browser saves HttpOnly cookie
      );

      setUser(res.data.user);
    } catch (err) {
      setError(err.response?.data?.message || "Google login failed");
    }
  };

  const handleLogout = async () => {
    await axios.post(
      `${import.meta.env.VITE_API_URL}/api/auth/logout`,
      {},
      { withCredentials: true }
    );
    setUser(null);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>MERN Continue with Google Demo</h1>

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
        <div>
          <p>Sign in to continue:</p>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setError("Google popup closed or failed")}
          />
        </div>
      )}

      {error && <p style={{ color: "red", marginTop: "12px" }}>{error}</p>}
    </div>
  );
}
```

---

## 🧪 Testing the Complete Flow

1. **Start Backend:**
   ```bash
   cd backend && npm run dev
   ```
2. **Start Frontend:**
   ```bash
   cd frontend && npm run dev
   ```
3. Open `http://localhost:5173` in your browser.
4. Click **"Sign in with Google"** → apna Gmail account select karo.
5. Check:
   * Screen par aapka **Name, Email, aur Profile Picture** dikhega.
   * **Browser DevTools → Application → Cookies** mein `token` cookie (`HttpOnly: true`) save ho jayegi.
   * **MongoDB Atlas / Compass** mein naya user record create ho jayega!

---

## ⚠️ Common Errors & Quick Fixes

| Error | Wajah (Reason) | Solution |
| :--- | :--- | :--- |
| **`origin_mismatch` / `[GSI_LOGGER]: The given origin is not allowed`** | Google Cloud Console mein frontend URL add nahi hai | Google Console → Credentials → **Authorized JavaScript origins** mein exact `http://localhost:5173` add karein (trailing slash `/` ke bina). |
| **Cookie browser mein save nahi ho rahi** | CORS ya Axios mein credentials missing hain | Backend CORS mein `credentials: true` aur frontend Axios call mein `{ withCredentials: true }` dono lagayein. |
| **`Wrong recipient, payload audience != requiredAudience`** | Frontend aur Backend mein alag `GOOGLE_CLIENT_ID` hain | Check karein ki `frontend/.env` aur `backend/.env` dono mein bilkul same Client ID hai. |
| **Popup blocked ya blank screen** | Incognito / browser third-party cookie restrictions | Normal browser window mein test karein aur ad-blocker temporarily disable karke dekhein. |

---

## ✅ Security & Interview Checklist

- [ ] Backend par `google-auth-library` se **`verifyIdToken()`** run kiya hai (frontend data par blind trust nahi kiya)
- [ ] `email_verified === true` check kiya hai
- [ ] Custom JWT **`HttpOnly` Cookie** mein bheja hai (not `localStorage`)
- [ ] Agar user pehle email/password se tha, toh existing account ke saath safely `googleId` link kiya hai
- [ ] `.env` files ko `.gitignore` mein add kiya hai