# 🌐 React Context API & Provider (`createContext` + `useContext`) — Complete Guide

React mein jab koi data (jaise Logged-in User, Theme — Dark/Light, Language, ya Shopping Cart) app ke **kai saare components** ko chahiye hota hai, toh har level par props pass karna (**Prop Drilling**) bahut messy ho jaata hai. Is problem ko solve karne ke liye React ka built-in **Context API** aur **Context Provider** use hota hai.

Is README mein hum **Prop Drilling kya hai**, **Context API ke 3 steps** (`createContext`, `Provider`, `useContext`), **Dynamic State ke saath Provider** (Theme Switcher & Auth Context), **Custom Context Hook pattern**, **Performance Tips**, **Common Mistakes**, aur **Interview Questions** Hinglish mein detail se samjhenge.

---

## 📚 Table of Contents

1. [The Problem: What is Prop Drilling?](#-the-problem-what-is-prop-drilling)
2. [What is Context API & Context Provider?](#-what-is-context-api--context-provider)
3. [The 3-Step Workflow (Basic Example)](#-the-3-step-workflow-basic-example)
4. [Real-World Example 1: Dynamic Theme Provider (Dark / Light Mode)](#-real-world-example-1-dynamic-theme-provider-dark--light-mode)
5. [Real-World Example 2: Auth Context + Custom Hook (`useAuth`)](#-real-world-example-2-auth-context--custom-hook-useauth)
6. [Using Multiple Context Providers Together](#-using-multiple-context-providers-together)
7. [Context API vs Props vs Redux / Zustand](#-context-api-vs-props-vs-redux--zustand)
8. [💡 Tips & Best Practices](#-tips--best-practices)
9. [⚠️ Common Mistakes](#-common-mistakes)
10. [🎯 Interview Questions](#-interview-questions)
11. [✅ Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
| :--- | :--- |
| **Prop Drilling** | Data ko parent se deep child tak pahunchane ke liye beech ke components se zabardasti props pass karna |
| **Context API** | React ka built-in system jo data ko bina prop drilling ke globally share karta hai |
| **`createContext()`** | Ek naya Context object (data tunnel) banata hai |
| **`<MyContext.Provider>`** | Wrapper component jo `value` prop ke zariye saare child components ko data supply karta hai |
| **`useContext(MyContext)`** | Kisi bhi child component mein Provider se bheji gayi `value` ko directly padhne ka Hook |
| **Custom Hook (`useTheme`)** | `useContext` ko wrap karke clean syntax aur error safety dene ka best pattern |

---

## 😩 The Problem: What is Prop Drilling?

Maan lo tumhare paas `App` mein `user` ka data hai, aur woh data `Navbar` → `UserMenu` → `ProfileAvatar` tak pahunchana hai. Beech ke `Navbar` aur `UserMenu` ko `user` ki koi zaroorat nahi hai, phir bhi unhe props aage pass karne padte hain:

```
App (user = "Sahil")
 │  props: user
 ▼
Navbar (sirf aage pass kar raha hai)
 │  props: user
 ▼
UserMenu (sirf aage pass kar raha hai)
 │  props: user
 ▼
ProfileAvatar (yahan asli use hai!)
```

### Iske nuksaan:
* Code faltu lamba aur ganda ho jaata hai.
* Beech ke components unnecessarily coupled ho jaate hain.
* Prop ka naam badalna ho toh 4-5 files mein change karna padta hai.

> 💡 **Solution:** **Context Provider** ek direct **Wi-Fi / Broadcast** ki tarah kaam karta hai — `App` data broadcast karta hai, aur jis component ko chahiye woh seedha `useContext` se pakad leta hai!

---

## 🤔 What is Context API & Context Provider?

**Context API** React ka built-in feature hai jo component tree mein data ko **without manually passing props at every level** share karne deta hai.

Iske **2 main hisse** hote hain:
1. **Provider (`<Context.Provider value={...}>`):** Data dene wala (Broadcaster). Ye apne andar wrapped saare children (aur unke children) ko `value` available karata hai.
2. **Consumer (`useContext(Context)`):** Data lene wala (Receiver). Koi bhi nested component is hook se directly data padh sakta hai.

```
         ┌─────────────────────────────┐
         │  <UserContext.Provider>     │  ◄── Data yahan se supply hota hai
         └──────────────┬──────────────┘
                        │ (Direct access, no prop drilling!)
        ┌───────────────┼───────────────┐
        ▼               ▼               ▼
     Navbar          Sidebar      ProfileAvatar  ◄── useContext(UserContext)
```

---

## 🛠️ The 3-Step Workflow (Basic Example)

Context use karne ke hamesha **3 simple steps** hote hain:

### Step 1: Context Create karo (`UserContext.js`)

```js
import { createContext } from "react";

// Default value (optional) — tab kaam aati hai jab component Provider ke bahar ho
export const UserContext = createContext(null);
```

### Step 2: App ko Provider se Wrap karo (`App.jsx`)

```jsx
import { UserContext } from "./UserContext";
import Profile from "./Profile";

function App() {
  const userName = "Sahil";

  return (
    // value prop mein jo doge, wahi neeche sabko milega
    <UserContext.Provider value="{userName}">
      <div>
        <h1>Welcome to Dashboard</h1>
        <Profile/>
      </div>
    </UserContext.Provider>
  );
}

export default App;
```

### Step 3: Child Component mein Consume karo (`Profile.jsx`)

```jsx
import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profile() {
  // Seedha value nikal li, koi props nahi aaye!
  const user = useContext(UserContext);

  return <h2>Logged in as: {user}</h2>;
}

export default Profile;
```

### Har part ka matlab

| Part | Kaam |
| :--- | :--- |
| `createContext()` | Ek naya context object banata hai |
| `<UserContext.Provider value={...}>` | Iske andar aane wale **saare components** ko `value` ka access deta hai |
| `value={userName}` | Asli data (string, number, object, array, ya function) jo share karna hai |
| `useContext(UserContext)` | Sabse kareebi (nearest) upar wale Provider ki `value` return karta hai |

---

## 🌗 Real-World Example 1: Dynamic Theme Provider (Dark / Light Mode)

Sirf static value nahi, hum `useState` aur state-updater function (`toggleTheme`) ko bhi Provider ke `value` prop mein bhej sakte hain! Isse koi bhi child component global state ko **padh bhi sakta hai aur badal bhi sakta hai**.

### 1. Dedicated Provider Component banao (`ThemeContext.jsx`)

```jsx
import { createContext, useState } from "react";

// 1. Context banaya
export const ThemeContext = createContext();

// 2. Custom Provider Wrapper Component banaya
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    // State aur function dono ko object banakar value mein pass kiya
    <ThemeContext.Provider theme, toggleTheme value="{{" }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

### 2. `main.jsx` ya `App.jsx` mein Wrap karo

```jsx
import { ThemeProvider } from "./ThemeContext";
import Navbar from "./Navbar";
import Content from "./Content";

function App() {
  return (
    <ThemeProvider>
      <Navbar/>
      <Content/>
    </ThemeProvider>
  );
}

export default App;
```

### 3. Kisi bhi Component mein Use karo (`Navbar.jsx`)

```jsx
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav
      style={{
        background: theme === "dark" ? "#222" : "#eee",
        color: theme === "dark" ? "#fff" : "#000",
        padding: "16px",
      }}
    >
      <span>Current Theme: {theme.toUpperCase()}</span>
      <button onClick={toggleTheme} style={{ marginLeft: "12px" }}>
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </nav>
  );
}

export default Navbar;
```

---

## 🔐 Real-World Example 2: Auth Context + Custom Hook (`useAuth`)

Production React projects mein hum har component mein `useContext` aur `AuthContext` dono import nahi karte — balki ek **Custom Hook** bana lete hain. Ye cleanest aur safest pattern hai!

```jsx
import { createContext, useContext, useState } from "react";

// 1. Context
const AuthContext = createContext(null);

// 2. Provider Component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login(userData) {
    setUser(userData);
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider !!user isAuthenticated: login, logout, user, value="{{" }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Custom Hook (Safe & Clean!)
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider!");
  }
  return context;
}
```

### Ab kisi bhi component mein use karna kitna aasaan hai:

```jsx
import { useAuth } from "./AuthContext";

function Header() {
  const { user, login, logout, isAuthenticated } = useAuth();

  return (
    <header>
      {isAuthenticated ? (
        <>
          <span>Hello, {user.name} 👋</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <button onClick={() => login({ name: "Sahil", role: "Developer" })}>
          Login
        </button>
      )}
    </header>
  );
}
```

---

## 🧩 Using Multiple Context Providers Together

Bade apps mein alag-alag kaam ke liye alag Providers hote hain (e.g., `AuthProvider`, `ThemeProvider`, `CartProvider`). Unhe ek ke andar ek nest kar sakte hain:

```jsx
function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <CartProvider>
          <MainRoutes/>
        </CartProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
```

> 💡 **Order ka dhyan:** Agar `CartProvider` ko `AuthProvider` ke `user` ki zaroorat hai, toh `AuthProvider` ko bahar (upar) rakho aur `CartProvider` ko uske andar!

---

## ⚖️ Context API vs Props vs Redux / Zustand

| Feature | Normal Props | React Context API | Redux Toolkit / Zustand |
| :--- | :--- | :--- | :--- |
| **Setup** | Zero setup | Built-in React (No extra library) | External library install karni padti hai |
| **Best For** | Parent → Direct Child (1-2 levels) | Low-frequency global data (Theme, Auth, Language) | High-frequency updates & complex global state (Live chat, massive apps) |
| **Prop Drilling** | Hota hai ❌ | Khatam karta hai ✅ | Khatam karta hai ✅ |
| **Re-render Behavior** | Sirf prop badalne par child re-render | Provider ki `value` badalne par **saare consumers** re-render | Selector ke zariye sirf zaroori component re-render |

---

## 💡 Tips & Best Practices

| # | Tip | Detail |
| :--- | :--- | :--- |
| **1** | **Hamesha Custom Hook banao** | `useContext(AuthContext)` ki jagah `useAuth()` export karo — imports kam honge aur Provider miss hone par clear error milega. |
| **2** | **Har state ko Context mein mat daalo** | Jo state sirf ek ya do components mein use hoti hai, use local `useState` + props hi rakho. |
| **3** | **Alag-alag concerns ke liye alag Context** | Ek hi giant `AppContext` mein Auth, Theme, Cart sab bharne se har chhote update par poora app re-render hoga. Split karo! |
| **4** | **`useMemo` se `value` object optimize karo (bade apps mein)** | Agar Provider ka parent baar-baar render hota hai, toh `value` object ko `useMemo` mein wrap karne se faltu re-renders rukte hain. |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
| :--- | :--- | :--- |
| Component ko `<Provider>` ke **bahar** rakh kar `useContext` call karna | Component ko `<MyProvider>` ke **andar** wrap karo | Provider ke bahar `useContext` sirf default value (`undefined` / `null`) dega aur crash hoga. |
| `<MyContext.Provider>` par `value` prop bhool jaana | `<MyContext.Provider value={data}>` dena | Bina `value` prop ke consumers ko `undefined` milega. |
| `<MyContext value={...}>` (React 18 aur purane versions mein) | `<MyContext.Provider value={...}>` likhna | React 18 tak `.Provider` lagana zaroori hai (React 19+ mein `<MyContext>` directly kaam karta hai). |
| Har form input ki state Context mein rakhna | Form inputs ke liye local `useState` use karna | Har keystroke par Context update hoga toh saare consumer components lagatar re-render honge (lag). |
| Ek hi Context mein saara app data daal dena | Feature-wise Contexts (`AuthContext`, `ThemeContext`) banana | Ek chhoti value badalne par doosre unrelated consumers bhi re-render ho jaate hain. |

---

## 🎯 Interview Questions

### Q1. What is React Context API and why do we use it?
**✅ Answer:**
* The React Context API is a built-in feature that allows sharing state and data across the entire component tree without manually passing props down at every level (solving **Prop Drilling**).
* It is commonly used for global data such as authenticated user details, UI themes (dark/light), language preferences, and shopping cart state.

**🗣️ Hinglish Explanation:**
Context API React ka built-in tareeka hai jisse hum data ko bina har level par props pass kiye (**Prop Drilling** se bachte hue) kisi bhi nested component tak pahuncha sakte hain. Iska use Theme, User Auth, aur Language jaise global data ke liye hota hai.

---

### Q2. What are the main parts of Context API?
**✅ Answer:**
1. **`createContext(defaultValue)`:** Creates a Context object.
2. **`<Context.Provider value={...}>`:** Wraps the component tree and broadcasts the `value` to all descendant components.
3. **`useContext(Context)`:** A React Hook used inside any child component to subscribe to and read the nearest Provider's value.

**🗣️ Hinglish Explanation:**
Teen main parts hain: pehle `createContext()` se context banate hain, doosra `<Context.Provider value={...}>` se parent ko wrap karke data supply karte hain, aur teesra kisi bhi child mein `useContext()` hook lagakar us data ko padh lete hain.

---

### Q3. What happens when the `value` prop of a Context Provider changes?
**✅ Answer:**
* Whenever the `value` passed to `<Context.Provider>` changes (compared using `Object.is`), **every component** that consumes that context via `useContext` will automatically re-render with the new value, even if parent components in between skipped rendering (`React.memo`).

**🗣️ Hinglish Explanation:**
Jab bhi Provider ki `value` badalti hai, toh us Context ko use karne wale **saare child components** automatically re-render ho jaate hain taaki unhe latest data mil sake — chahe beech ke components `React.memo` se optimize hi kyun na kiye gaye hon.

---

### Q4. Why is creating a custom hook (like `useAuth`) recommended with Context?
**✅ Answer:**
* It abstracts away `useContext` and the Context object import into a single clean function call.
* It allows adding a runtime check (`if (!context) throw new Error(...)`) to immediately catch bugs if a developer forgets to wrap a component inside the Provider.

**🗣️ Hinglish Explanation:**
Custom hook (`useAuth`) banane se do fayde hote hain: ek toh har file mein `useContext` aur `AuthContext` dono import nahi karne padte, aur doosra hum hook ke andar check laga sakte hain ki agar koi component `<AuthProvider>` ke bahar use ho raha hai toh turant clear error mil jaaye.

---

### Q5. When should you NOT use Context API?
**✅ Answer:**
* Avoid Context for state that updates very frequently (like animations, mouse coordinates, or fast typing inputs) across a large tree, as it triggers re-renders in all consuming components.
* Also avoid it when simple component composition (`children` prop) or 1-level prop passing is enough.

**🗣️ Hinglish Explanation:**
Jahan state bahut tezi se baar-baar badalti hai (jaise har keystroke ya real-time animation), wahan Context API avoid karna chahiye kyunki ye saare consumers ko baar-baar re-render karta hai. Aise cases mein local state, component composition (`children`), ya Zustand/Redux better hote hain.

---

## ✅ Revision Checklist

- [ ] **Prop Drilling** kya hota hai aur Context use kaise khatam karta hai, clear hai
- [ ] `createContext()` se naya context bana sakte ho
- [ ] `<MyContext.Provider value={...}>` se components ko wrap kar sakte ho
- [ ] Kisi bhi nested child mein `useContext(MyContext)` se value padh sakte ho
- [ ] State + setter function (`{ theme, toggleTheme }`) ko Provider mein pass karke global state update kar sakte ho
- [ ] Custom Context Hook (`useAuth` / `useTheme`) + Provider component pattern likh sakte ho
- [ ] Context API kab use karna hai aur kab nahi (re-render behavior), interview mein explain kar sakte ho

---

⭐ **Happy Coding!**