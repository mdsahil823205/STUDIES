# 🟡 Method 02: Continue with Google using `Passport.js` (`passport-google-oauth20`) + Custom JWT

**Passport.js** Node.js/Express ka sabse classic aur battle-tested authentication middleware hai. Is method mein poora Google OAuth flow **backend-driven redirect** ke zariye chalta hai—React bas user ko backend ke `/api/auth/google` route par redirect karta hai, aur Passport.js Google se login karwa kar, token exchange karke, user ko MongoDB mein save/find karta hai, aur hamara custom **JWT (`HttpOnly` Cookie)** set karke wapas React par bhej deta hai.

---

## 📚 Table of Contents

1. [How This Flow Works (Simple Diagram)](#-how-this-flow-works-simple-diagram)
2. [Google Cloud Console Setup (Redirect URI Important!)](#-google-cloud-console-setup-redirect-uri-important)
3. [Project Folder Structure](#-project-folder-structure)
4. [Backend Setup (Node.js + Express + Passport.js + MongoDB)](#-backend-setup-nodejs--express--passportjs--mongodb)
5. [Frontend Setup (React + Vite)](#-frontend-setup-react--vite)
6. [Testing the Complete Flow](#-testing-the-complete-flow)
7. [⚠️ Common Errors & Quick Fixes](#️-common-errors--quick-fixes)
8. [✅ Security & Interview Checklist](#-security--interview-checklist)

---

## 🧠 How This Flow Works (Simple Diagram)

```text
  [1] User clicks "Continue with Google" button in React
                       │
                       ▼  (window.location.href = "http://localhost:8000/api/auth/google")
  [2] Express redirects user to Google Login Consent Screen
                       │
                       ▼
  [3] User selects Gmail account & clicks "Allow"
                       │
                       ▼
  [4] Google redirects back to Backend Callback URL:
      GET /api/auth/google/callback?code=4/0A...
                       │
                       ▼
  [5] Passport.js exchanges `code` for Google Profile (using Client Secret)
                       │
                       ▼
  [6] MongoDB Check:
      • User exists? → Update googleId if needed & pass user forward
      • New user?    → Create new user document in MongoDB
                       │
                       ▼
  [7] Express creates Custom JWT & sets it inside HttpOnly Cookie
                       │
                       ▼
  [8] Express redirects browser back to React Dashboard (http://localhost:5173)
                       │
                       ▼
  [9] React calls GET /api/auth/me (withCredentials: true) → Gets logged-in user! 🎉
```

> 💡 **Note:** Is guide mein hum **`session: false`** use kar rahe hain, taaki Passport.js sirf Google login handle kare aur hamara app **stateless JWT + HttpOnly Cookie** par chale (bina `express-session` ke memory overhead ke!).

---

## 🔑 Google Cloud Console Setup (Redirect URI Important!)

1. Go to [console.cloud.google.com](https://console.cloud.google.com/).
2. Select your project (ya naya project banayein, e.g., `MERN-Passport-OAuth`).
3. Go to **APIs & Services → OAuth consent screen**:
   * Choose **External** → fill App Name, Support Email, Developer Email → Save.
4. Go to **APIs & Services → Credentials → Create Credentials → OAuth client ID**:
   * Application Type: **Web application**.
   * **Authorized JavaScript origins:**
     * `http://localhost:5173`
     * `http://localhost:8000`
   * **Authorized redirect URIs** *(Ye step sabse zaroori hai!)*:
     * `http://localhost:8000/api/auth/google/callback`
   * Click **Create**.
5. Apna **Client ID** aur **Client Secret** dono copy kar lein.
   *(Is method mein `GOOGLE_CLIENT_SECRET` backend par required hota hai.)*

---

## 📂 Project Folder Structure

```text
project/
├── backend/
│   ├── config/
│   │   └── passport.js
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

## ⚙️ Backend Setup (Node.js + Express + Passport.js + MongoDB)

### Step 1: Install Packages

```bash
cd backend
npm init -y
npm install express mongoose dotenv cors cookie-parser jsonwebtoken passport passport-google-oauth20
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
GOOGLE_CALLBACK_URL=http://localhost:8000/api/auth/google/callback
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

### Step 4: Configure Passport Google Strategy (`backend/config/passport.js`)

```javascript
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import dotenv from "dotenv";
import { User } from "../models/User.js";

dotenv.config();

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        const avatar = profile.photos?.[0]?.value || "";
        const name = profile.displayName;
        const googleId = profile.id;

        if (!email) {
          return done(new Error("No email found in Google profile"), null);
        }

        // Check if user already exists in MongoDB
        let user = await User.findOne({ email });

        if (!user) {
          user = await User.create({
            name,
            email,
            avatar,
            googleId,
            authProvider: "google",
          });
        } else if (!user.googleId) {
          // Safe account linking if user signed up via email/password earlier
          user.googleId = googleId;
          if (!user.avatar && avatar) user.avatar = avatar;
          await user.save();
        }

        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

export default passport;
```

### Step 5: Create Auth Routes (`backend/routes/auth.routes.js`)

```javascript
import express from "express";
import jwt from "jsonwebtoken";
import passport from "../config/passport.js";
import { User } from "../models/User.js";

const router = express.Router();

// 1. Start Google Login (redirects user to Google)
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
    session: false,
  })
);

// 2. Google Callback URL (Google redirects back here)
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: `${process.env.FRONTEND_URL}?error=google_auth_failed`,
    session: false,
  }),
  (req, res) => {
    // req.user is populated by Passport's done(null, user)
    const token = jwt.sign(
      { userId: req.user._id, email: req.user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Set JWT in HttpOnly cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    // Redirect user back to React app
    return res.redirect(process.env.FRONTEND_URL);
  }
);

// 3. Get Current Logged-in User (React calls this on page load)
router.get("/me", async (req, res) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select("-__v");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
});

// 4. Logout Route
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
import passport from "./config/passport.js";
import authRoutes from "./routes/auth.routes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true, // Required for HttpOnly cookies
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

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

Is method mein frontend par kisi Google OAuth package ki zaroorat nahi hai—sirf `axios` kaafi hai!

### Step 1: Install Axios

```bash
cd frontend
npm install axios
```

### Step 2: Create `frontend/.env`

```env
VITE_API_URL=http://localhost:8000
```

### Step 3: Build Login & Profile UI (`frontend/src/App.jsx`)

```jsx
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in (via HttpOnly cookie)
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

  // Redirect browser directly to Backend Google OAuth route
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
      <h1>MERN Google OAuth with Passport.js</h1>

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

1. **Start Backend:**
   ```bash
   cd backend && npm run dev
   ```
2. **Start Frontend:**
   ```bash
   cd frontend && npm run dev
   ```
3. Open `http://localhost:5173` in your browser.
4. Click **"Continue with Google"** → browser redirect hoga Google Login page par.
5. Account select karne ke baad Google aapko backend callback (`/api/auth/google/callback`) par bhejega, jahan se JWT cookie set hokar wapas `http://localhost:5173` open hoga.
6. `App.jsx` ka `useEffect` `/api/auth/me` call karega aur aapka **Name, Email, aur Avatar** screen par aa jayega!

---

## ⚠️ Common Errors & Quick Fixes

| Error | Wajah (Reason) | Solution |
| :--- | :--- | :--- |
| **`Error 400: redirect_uri_mismatch`** | Callback URL Google Console se match nahi kar raha | Google Cloud Console → **Authorized redirect URIs** mein exact `http://localhost:8000/api/auth/google/callback` add karein (no trailing slash). |
| **Redirect ke baad user `null` aa raha hai** | Cookie save/send nahi hui | Backend CORS mein `credentials: true` aur React Axios call mein `{ withCredentials: true }` check karein. |
| **`TokenError: Unauthorized`** | `GOOGLE_CLIENT_SECRET` galat ya empty hai | `backend/.env` mein exact Client ID aur Client Secret copy karein aur server restart karein. |
| **`passport.authenticate` says `req.session` error** | `session: false` pass karna bhool gaye | Dono `passport.authenticate("google", { ... })` calls mein **`session: false`** zaroor rakhein. |

---

## ✅ Security & Interview Checklist

- [ ] `GOOGLE_CLIENT_SECRET` sirf **backend `.env`** mein rakha hai (frontend mein kabhi nahi)
- [ ] Stateless architecture ke liye **`session: false`** + **Custom JWT in `HttpOnly` Cookie** use kiya hai
- [ ] Existing email/password users ke liye safely `googleId` link kiya hai
- [ ] Production mein `sameSite: "none"` aur `secure: true` (HTTPS) enable rakha hai
- [ ] `.env` ko `.gitignore` mein add kiya hai