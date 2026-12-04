# 🧭 React Router DOM — Complete Guide

React Router ek **client-side routing library** hai, jisse hum **Single Page Applications (SPA)** banate hain jahan page **bina refresh** hue badalta hai. Is README mein slide ke dono hisse cover hain: **React Router v6 style** (`BrowserRouter` + `Routes` + `Route`) aur **Newer Version** (`createBrowserRouter` + `RouterProvider`, jisme **component load hone se pehle data fetch** hota hai). Saath mein latest version ke import/installation ke changes bhi explain kiye gaye hain.

---

## 📚 Table of Contents

1. [What is React Router?](#1--what-is-react-router)
2. [⚠️ Version aur Import (zaroor padho)](#2--version-aur-import-zaroor-padho)
3. [Setup](#3--setup)
4. [Part A: React Router v6 style](#-part-a-react-router-v6-style)
   - [A1. Basic Setup](#a1--basic-setup-browserrouter--routes--route)
   - [A2. Link & NavLink](#a2--link--navlink)
   - [A3. Dynamic Routing](#a3--dynamic-routing)
   - [A4. Programmatic Navigation](#a4--programmatic-navigation-usenavigate)
   - [A5. Redirect (Navigate)](#a5--redirect--navigate-component)
   - [A6. Nested Routing](#a6--nested-routing)
5. [Part B: Newer Version (Data Router)](#-part-b-newer-version-data-router)
   - [B1. Basic Setup](#b1--basic-setup-createbrowserrouter--routerprovider)
   - [B2. Link, Dynamic, Navigate, Nested](#b2--link--navlink-dynamic-routing-usenavigate-navigate-nested-routing)
   - [B3. Fetch data before component loads (Loader)](#b3--fetch-data-before-component-loads-loader)
6. [Declarative vs Data Router](#6--v6-style-vs-newer-version-comparison)
7. [Mini Project](#-mini-project-blog-app-routes)
8. [Common Mistakes](#-common-mistakes)
9. [Interview Questions](#-interview-questions)
10. [Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
|---------|--------------|
| **React Router** | Client-side routing library (SPA ke liye) |
| **SPA** | Ek hi HTML page, **bina refresh** ke "pages" badalte hain |
| **`BrowserRouter`** | App ko routing ki power deta hai (wrapper) |
| **`Routes` + `Route`** | URL ko component se map karte hain |
| **`Link` / `NavLink`** | Bina reload ke navigate (NavLink active style ke saath) |
| **`useParams`** | URL ke dynamic part (`/users/:id`) padhna |
| **`useNavigate`** | Code se navigate karna (button click ke baad) |
| **`Navigate`** | Component se redirect |
| **`Outlet`** | Nested route ka child yahan dikhta hai |
| **`createBrowserRouter` + `RouterProvider`** | Newer tarika, **loaders** ke saath data pehle fetch |

---

## 1. 🤔 What is React Router?

> React Router ek **client-side routing library** hai jo humein **Single Page Applications (SPA)** banane deti hai, jahan:

- ✅ **Users pages ke beech navigate** karte hain **bina page refresh** kiye.
- ✅ **Sirf zaroori components update** hote hain, isse **performance aur UX behtar** hota hai.

### Normal website vs SPA

```
Normal website (multi-page):
  Link click → browser server ko naya request bhejta hai → POORA page reload (white flash)

SPA + React Router:
  Link click → URL badalta hai → React sirf zaroori component badalta hai → koi reload nahi ⚡
```

| | **Normal `<a href>`** | **React Router `<Link>`** |
|---|----------------------|-----------------------------|
| Page reload | ✅ Poora reload | ❌ Reload nahi |
| State | Kho jaati hai | **Bachi rehti hai** |
| Speed | Slow | Fast |

> 💡 **Simple samjho:** Ek hi kitaab (HTML page), jisme React Router **pannein (components) palatta** hai. Kitaab dobara nahi kharidni padti (reload nahi).

---

## 2. ⚠️ Version aur Import (zaroor padho)

Slide mein package ka naam **`react-router-dom`** hai, aur do hisse hain: **v6** aur **Newer Version**. Lekin package ke naam mein kaafi badlav aaye hain, isliye ye table dhyan se dekho:

| Version | Package | Import kahan se |
|---------|---------|-----------------|
| **v6** | `react-router-dom` | Sab kuch `react-router-dom` se |
| **v7** | `react-router` (naya), `react-router-dom` bas **compatibility re-export** | `react-router` se (aur `RouterProvider` `react-router/dom` se) |
| **v8** (June 2026 se current) | **sirf `react-router`** | `react-router` se, aur DOM-specific (jaise `RouterProvider`) **`react-router/dom`** se. **`react-router-dom` hata diya gaya hai** |

### Latest tarika (v8 / naye projects)

```bash
npm i react-router
```

```jsx
import { BrowserRouter, Routes, Route, Link } from "react-router";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";      // RouterProvider yahan se
```

### Agar tum `react-router-dom` (v6/v7) use kar rahe ho (jaise course mein)

```bash
npm i react-router-dom
```

```jsx
import { BrowserRouter, Routes, Route, Link, createBrowserRouter, RouterProvider }
  from "react-router-dom";
```

> 💡 **Kya fark padta hai?** Sirf **import ka path**. **Code (`Routes`, `Route`, `Link`, `useParams`, loaders, etc.) same** rehta hai. Is README ke examples **`react-router`** (current) se import karte hain; agar tumhare project mein `react-router-dom` hai toh bas import line badal do.

### Requirements (v8)

| Cheez | Minimum |
|-------|---------|
| Node | 22.22+ |
| React / React DOM | 19.2.7+ |

> ⚠️ Agar tumhara project purane React (18) par hai toh **v7** (`react-router`, ya `react-router-dom@7`) use karo; v8 ke liye React upgrade chahiye. Interview mein bas itna yaad rakhna: **"v6 se v7/v8 mein concepts same, packages ka structure badla."**

---

## 3. ⚙️ Setup

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm i react-router          # (ya npm i react-router-dom jab course follow karna ho)
```

### Folder structure (pages ke saath)

```
src/
 ├── pages/
 │    ├── Home.jsx
 │    ├── About.jsx
 │    ├── Users.jsx
 │    ├── UserDetail.jsx
 │    └── NotFound.jsx
 ├── components/
 │    └── Navbar.jsx
 ├── App.jsx
 └── main.jsx
```

### Teeno pages (dono parts mein use honge)

```jsx
// src/pages/Home.jsx
export default function Home() {
  return <h1>🏠 Home Page</h1>;
}

// src/pages/About.jsx
export default function About() {
  return <h1>ℹ️ About Page</h1>;
}
```

---

# 🅰️ Part A: React Router v6 style

> Slide: **Basic Setup (BrowserRouter + Routes + Route), Link & NavLink, Dynamic Routing, Programmatic Navigation (useNavigate), Redirect (Navigate component), Nested Routing**

---

## A1. 🧱 Basic Setup (BrowserRouter + Routes + Route)

```jsx
// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
```

```jsx
// src/App.jsx
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
```

### Teeno ka kaam

| Component | Kaam |
|-----------|------|
| **`<BrowserRouter>`** | **App ko wrap** karta hai aur browser ke URL (History API) se connect karta hai. Poori app ke **upar** lagta hai (aksar `main.jsx` mein) |
| **`<Routes>`** | Saare `<Route>` ka **container**. URL dekhkar **sirf ek matching route** chunta hai |
| **`<Route path element>`** | **URL path ko component se map** karta hai |

### `Route` ke props

| Prop | Matlab |
|------|--------|
| **`path`** | Kaunsa URL (`"/about"`) |
| **`element`** | Kaunsa component dikhana hai (**JSX**: `<About />`) |

> ⚠️ `element={<About />}` likhte hain (JSX), `element={About}` nahi. v5 mein `component={About}` hota tha, v6 se ye badal gaya.

### Flow

```
URL: /about
   │
   ▼
<Routes> sab <Route> check karta hai
   │
   ▼
path="/about" match  →  <About /> screen par
```

### 404 Page (`path="*"`)

`*` ka matlab **"koi bhi URL jo upar match nahi hua"**. Ye sabse neeche likhte hain.

```jsx
// src/pages/NotFound.jsx
import { Link } from "react-router";

export default function NotFound() {
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <Link to="/">Go Home</Link>
    </div>
  );
}
```

> 💡 v6 mein routes ka **order matter nahi karta**. Router khud sabse specific match chunta hai (isliye `*` kahin bhi likho chalega, convention sabse neeche hai).

---

## A2. 🔗 Link & NavLink

### `Link`: bina reload ke navigate

```jsx
import { Link } from "react-router";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
    </nav>
  );
}
```

| | `<a href="/about">` | `<Link to="/about">` |
|---|--------------------|------------------------|
| Prop | `href` | **`to`** |
| Reload | ✅ Hota hai | ❌ Nahi hota |

> ⚠️ Internal pages ke liye **hamesha `<Link>`** use karo. `<a>` sirf **external links** (google.com) ke liye.

### `NavLink`: Link + active styling

> `NavLink` bhi `Link` jaisa hai, lekin ye batata hai ki **current URL se match** ho raha hai ya nahi (**active link**), jisse navbar mein **highlight** kar sakte ho.

```jsx
import { NavLink } from "react-router";

function Navbar() {
  return (
    <nav>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
  );
}
```

React Router active link par **automatically `active` class** laga deta hai:

```css
/* index.css */
a.active {
  color: tomato;
  font-weight: bold;
  border-bottom: 2px solid tomato;
}
```

### Custom active style (function ke saath)

```jsx
<NavLink
  to="/about"
  className={({ isActive }) => (isActive ? "link active-link" : "link")}
  style={({ isActive }) => ({ color: isActive ? "tomato" : "black" })}
>
  About
</NavLink>
```

| Part | Matlab |
|------|--------|
| **`({ isActive })`** | NavLink function ko ek object deta hai, `isActive` true agar ye link active hai |
| **`className` / `style` function** | `isActive` ke hisaab se alag class/style |

### `end` prop kyun?

```jsx
<NavLink to="/">Home</NavLink>
// "/" har URL ka hissa hai (/about, /users...), isliye Home hamesha active dikhega ❌

<NavLink to="/" end>Home</NavLink>
// end = "poora match" tabhi active jab URL bilkul "/" ho ✅
```

### 🆚 Link vs NavLink

| | **Link** | **NavLink** |
|---|----------|-------------|
| Navigate (no reload) | ✅ | ✅ |
| Active state pata | ❌ | ✅ (`isActive`, auto `active` class) |
| Kab | Normal links | **Navbar / menu** |

---

## A3. 🎯 Dynamic Routing

> Jab URL ka ek hissa **badalta rehta hai** (user id, product id), toh path mein **`:param`** likhte hain.

```jsx
// Routes
<Route path="/users/:id" element={<UserDetail />} />
```

```jsx
// src/pages/UserDetail.jsx
import { useParams } from "react-router";

export default function UserDetail() {
  const { id } = useParams();
  return <h1>User ID: {id}</h1>;
}
```

| URL | `id` ki value |
|-----|---------------|
| `/users/1` | `"1"` |
| `/users/42` | `"42"` |
| `/users/manas` | `"manas"` |

### Kaise kaam karta hai?

- `:id` ek **placeholder** hai, matlab "yahan kuch bhi aa sakta hai".
- **`useParams()`** ek **object** return karta hai: `{ id: "42" }`.

> ⚠️ **`useParams` ki values hamesha `string` hoti hain!** Number chahiye toh `Number(id)`.

```jsx
const { id } = useParams();
const userId = Number(id);
```

### List se detail page tak (real example)

```jsx
// src/pages/Users.jsx
import { Link } from "react-router";

const users = [
  { id: 1, name: "Manas" },
  { id: 2, name: "Muskan" },
  { id: 3, name: "Mehek" },
];

export default function Users() {
  return (
    <ul>
      {users.map(u => (
        <li key={u.id}>
          <Link to={`/users/${u.id}`}>{u.name}</Link>
        </li>
      ))}
    </ul>
  );
}
```

```jsx
// UserDetail.jsx
import { useParams } from "react-router";

export default function UserDetail() {
  const { id } = useParams();
  const user = users.find(u => u.id === Number(id));

  if (!user) return <p>User not found</p>;
  return <h1>{user.name}</h1>;
}
```

### Multiple params

```jsx
<Route path="/category/:cat/product/:pid" element={<Product />} />

const { cat, pid } = useParams();      // /category/phones/product/7
```

### Query string (`?page=2`): `useSearchParams`

```jsx
import { useSearchParams } from "react-router";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = searchParams.get("page") || 1;        // /products?page=2

  return <button onClick={() => setSearchParams({ page: Number(page) + 1 })}>Next</button>;
}
```

| | **Route param** (`:id`) | **Query param** (`?page=2`) |
|---|-------------------------|------------------------------|
| URL | `/users/5` | `/users?page=2&sort=asc` |
| Hook | `useParams` | `useSearchParams` |
| Kab | **Kaun si cheez** (id) | **Filter, search, pagination** |

---

## A4. 🚀 Programmatic Navigation (`useNavigate`)

> Jab navigate **code se** karna ho (button click ke baad, form submit ke baad, login ke baad), `Link` nahi, **`useNavigate`** use karte hain.

```jsx
import { useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();

  function handleLogin() {
    // ... login logic
    navigate("/dashboard");
  }

  return <button onClick={handleLogin}>Login</button>;
}
```

### `navigate()` ke options

```jsx
navigate("/about");                       // /about par jao
navigate("/dashboard", { replace: true }); // history replace (back dabane par login par wapas nahi)
navigate(-1);                              // ek page peeche (browser back)
navigate(1);                               // ek page aage
navigate("/search?q=react");               // query string ke saath
navigate("/profile", { state: { from: "login" } });   // data bhejna
```

| Call | Kaam |
|------|------|
| `navigate("/path")` | Us path par jao |
| **`navigate(-1)`** | Back button jaisa |
| **`{ replace: true }`** | History mein **current entry badal** do (back karne par wapas nahi aayega) |
| `{ state: {...} }` | Next page ko data bhejna (`useLocation().state` se padho) |

### Real example: Form submit ke baad

```jsx
function AddUser() {
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    await api.post("/users", formData);
    navigate("/users", { replace: true });     // list par bhejo
  }

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### 🆚 Link vs useNavigate

| | **`<Link>`** | **`useNavigate()`** |
|---|--------------|---------------------|
| Kab | **User click** karke jaaye (menu, list) | **Code** decide kare (login ke baad, form submit ke baad) |
| Type | Component (JSX) | Hook (function) |
| SEO / accessibility | ✅ Real `<a>` tag | ❌ |

> 💡 **Rule:** Agar user ko seedha link click karna hai → `Link`. Kuch kaam karne ke **baad** navigate karna hai → `useNavigate`.

---

## A5. ↪️ Redirect: `Navigate` component

> `<Navigate>` render hote hi **automatically redirect** kar deta hai (component form mein).

```jsx
import { Navigate } from "react-router";

// 1. Purane URL ko naye par bhejna
<Route path="/old-about" element={<Navigate to="/about" replace />} />

// 2. Home par aate hi dashboard bhejna
<Route path="/" element={<Navigate to="/home" />} />
```

### Protected Route (sabse common use) 🔐

```jsx
import { Navigate } from "react-router";

function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
```

```jsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute isLoggedIn={isLoggedIn}>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

### Kaise kaam karta hai?

| Situation | Kya hota hai |
|-----------|--------------|
| User **logged in** | `children` (Dashboard) dikhta hai |
| User **logged in nahi** | `<Navigate to="/login" />` render hota hai → `/login` par redirect |

### 🆚 Navigate vs useNavigate

| | **`<Navigate>`** | **`useNavigate()`** |
|---|------------------|---------------------|
| Type | **Component** (JSX mein) | **Hook** (function) |
| Kab | **Render ke time** redirect (condition ke hisaab se) | **Event ke baad** (click, submit) |
| Example | Protected route, purana URL redirect | Login button click |

> ⚠️ `navigate("/login")` ko **render ke dauran seedha call mat karo** (component body mein). Ya event handler mein, ya `useEffect` mein. Render ke time redirect ke liye `<Navigate>` use karo.

---

## A6. 🪆 Nested Routing

> Routes ke **andar routes**. Parent route ka **layout** (navbar, sidebar) common rehta hai, aur **child route sirf andar ka hissa** badalta hai.

### Layout ke saath

```jsx
// src/App.jsx
import { Routes, Route } from "react-router";
import Layout from "./components/Layout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="users" element={<Users />} />
        <Route path="users/:id" element={<UserDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
```

```jsx
// src/components/Layout.jsx
import { Outlet, NavLink } from "react-router";

export default function Layout() {
  return (
    <div>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/users">Users</NavLink>
      </nav>

      <main>
        <Outlet />          {/* child route yahan dikhega */}
      </main>

      <footer>© 2026</footer>
    </div>
  );
}
```

### Kaise kaam karta hai?

```
URL: /about

<Layout>                    ← parent, hamesha dikhta hai (navbar + footer)
   <nav>...</nav>
   <Outlet />   ──►  <About />   ← child, URL ke hisaab se badalta hai
   <footer>...</footer>
</Layout>
```

| Cheez | Matlab |
|-------|--------|
| **Parent `<Route element={<Layout />}>`** | Common layout |
| **Child `<Route>`** | Parent ke andar ke pages |
| **`<Outlet />`** | **Parent ke andar wo jagah jahan child render hota hai** (nested routing ka sabse important component) |
| **`index`** | Parent ka **default child** (jab URL sirf `/` ho) |
| **Child `path`** | **Relative** (bina `/` ke): `"about"` = `/about` |

### Dashboard jaisa 2-level nesting

```jsx
<Route path="dashboard" element={<DashboardLayout />}>
  <Route index element={<Overview />} />            {/* /dashboard */}
  <Route path="profile" element={<Profile />} />    {/* /dashboard/profile */}
  <Route path="settings" element={<Settings />} />  {/* /dashboard/settings */}
</Route>
```

```jsx
function DashboardLayout() {
  return (
    <div style={{ display: "flex" }}>
      <aside>
        <NavLink to="/dashboard" end>Overview</NavLink>
        <NavLink to="/dashboard/profile">Profile</NavLink>
        <NavLink to="/dashboard/settings">Settings</NavLink>
      </aside>
      <section><Outlet /></section>
    </div>
  );
}
```

### ✅ Nested routing ke fayde

| Fayda | Matlab |
|-------|--------|
| **Layout reuse** | Navbar/footer ek baar likho |
| **Sirf andar ka hissa update** | Sidebar/navbar dobara render nahi hote |
| **URL structure saaf** | `/dashboard/profile` |

### Pathless layout route (path ke bina)

Sirf layout lagana ho, URL mein kuch add na karna ho:

```jsx
<Route element={<AuthLayout />}>
  <Route path="login" element={<Login />} />
  <Route path="signup" element={<Signup />} />
</Route>
```

---

# 🅱️ Part B: Newer Version (Data Router)

> Slide: **Basic Setup (createBrowserRouter + RouterProvider), Link & NavLink, Dynamic Routing, Programmatic Navigation, Redirect (Navigate), Nested Routing, Fetch data before component loads**

Newer version mein **routes ek object/array ki tarah banate hain** aur `RouterProvider` se app mein dete hain. Ye **data APIs** unlock karta hai, jaise **loaders** (data pehle fetch) aur **actions**, **errorElement**. (Docs mein ise **Data mode** kehte hain, aur v6 style ko **Declarative mode**.)

---

## B1. 🧱 Basic Setup (`createBrowserRouter` + `RouterProvider`)

```jsx
// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import Home from "./pages/Home";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
  { path: "*", element: <NotFound /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
```

### Kaise kaam karta hai?

| Part | Kaam |
|------|------|
| **`createBrowserRouter([...])`** | Routes ki **array of objects** leta hai aur ek `router` banata hai |
| **`{ path, element }`** | Har object ek route (v6 ke `<Route path element>` ke barabar) |
| **`<RouterProvider router={router} />`** | Router ko app mein **render/provide** karta hai (`BrowserRouter` + `Routes` ki jagah) |

> 📝 `RouterProvider` ko `react-router/dom` se import karte hain (v7/v8). `react-router-dom` (v6) mein `import { createBrowserRouter, RouterProvider } from "react-router-dom"` hi chalta tha.

### v6 style se compare

```jsx
// v6 style (JSX routes)
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
</BrowserRouter>

// Newer (object routes)
const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/about", element: <About /> },
]);
<RouterProvider router={router} />
```

> 💡 **Ek aur tarika:** `createRoutesFromElements` se JSX routes ko bhi data router mein use kar sakte ho, lekin object style zyada common hai.

---

## B2. 🔗 Link & NavLink, Dynamic Routing, useNavigate, Navigate, Nested Routing

**Ye sab Part A jaise hi kaam karte hain**, bas **routes ka tarika alag hai**. `Link`, `NavLink`, `useParams`, `useNavigate`, `<Navigate>`, `<Outlet>` same hain.

```jsx
// src/router.jsx  (routes alag file mein)
import { createBrowserRouter, Navigate } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Users from "./pages/Users";
import UserDetail from "./pages/UserDetail";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,                       // parent (Outlet wala)
    children: [                                // nested routes
      { index: true, element: <Home /> },      // default child
      { path: "about", element: <About /> },
      { path: "users", element: <Users /> },
      { path: "users/:id", element: <UserDetail /> },     // dynamic
      { path: "old-about", element: <Navigate to="/about" replace /> },   // redirect
      { path: "*", element: <NotFound /> },
    ],
  },
]);
```

```jsx
// src/main.jsx
import { RouterProvider } from "react-router/dom";
import { router } from "./router";

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);
```

### v6 vs Newer: kaun sa part kaise likhte hain

| Feature | **v6 style (JSX)** | **Newer (object)** |
|---------|--------------------|--------------------|
| Basic route | `<Route path="/about" element={<About />} />` | `{ path: "/about", element: <About /> }` |
| Index route | `<Route index element={...} />` | `{ index: true, element: ... }` |
| Nested | `<Route> ... <Route/> </Route>` (JSX andar) | **`children: [ ... ]`** |
| Dynamic | `path="/users/:id"` | `path: "/users/:id"` (same) |
| Redirect | `element={<Navigate to="/x" />}` | `element: <Navigate to="/x" />` (same) |
| 404 | `path="*"` | `path: "*"` (same) |
| `Link`, `NavLink`, `useNavigate`, `useParams`, `Outlet` | Same | **Same** |

### Layout (same as before)

```jsx
// Layout.jsx
import { Outlet, NavLink } from "react-router";

export default function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/users">Users</NavLink>
      </nav>
      <Outlet />
    </>
  );
}
```

---

## B3. ⚡ Fetch data before component loads (Loader)

> Ye newer version ka **sabse bada fayda** hai: **component render hone se pehle** data fetch ho jaata hai.

### Purana tarika (`useEffect`) ka problem

```jsx
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/users").then(r => r.json()).then(d => { setUsers(d); setLoading(false); });
  }, []);

  if (loading) return <p>Loading...</p>;
  return <ul>...</ul>;
}
```

| Problem | Matlab |
|---------|--------|
| **Pehle component render, phir fetch** | Pehle khaali/loading screen dikhti hai |
| **Loading state haath se** | `useState` + `useEffect` + loading + error |
| **Waterfall** | Page load → component → fetch → data (dheere) |

### ✅ Loader ka tarika

```jsx
// src/pages/Users.jsx
import { useLoaderData, Link } from "react-router";

// 1. Loader: component se PEHLE chalta hai
export async function usersLoader() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Response("Failed to load users", { status: res.status });
  return res.json();
}

// 2. Component: data seedha mil jaata hai
export default function Users() {
  const users = useLoaderData();

  return (
    <ul>
      {users.map(u => (
        <li key={u.id}><Link to={`/users/${u.id}`}>{u.name}</Link></li>
      ))}
    </ul>
  );
}
```

```jsx
// router.jsx
import Users, { usersLoader } from "./pages/Users";

{ path: "users", element: <Users />, loader: usersLoader }
```

### Kaise kaam karta hai?

```
User "/users" par click karta hai
        │
        ▼
Router: loader chalta hai  (data fetch)      ← component abhi render NAHI hua
        │
        ▼
Data aa gaya
        │
        ▼
<Users /> render hota hai, useLoaderData() se data ready ✅
```

| Part | Kaam |
|------|------|
| **`loader`** | Route ka function jo **component se pehle** chalta hai |
| **`useLoaderData()`** | Loader ne jo return kiya, wo component mein milta hai |
| **Koi `useEffect` / `useState` nahi** | Loading/data state ki zaroorat nahi |

### Dynamic route ke saath loader (`params`)

```jsx
// UserDetail.jsx
import { useLoaderData } from "react-router";

export async function userLoader({ params }) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`);
  if (!res.ok) throw new Response("User not found", { status: 404 });
  return res.json();
}

export default function UserDetail() {
  const user = useLoaderData();
  return <h1>{user.name}</h1>;
}
```

```jsx
{ path: "users/:id", element: <UserDetail />, loader: userLoader }
```

- Loader ko ek object milta hai: `{ params, request }`.
- **`params.id`** URL ke `:id` ka value (jaise `useParams` ka).

### Error handle karna: `errorElement`

Loader mein error aaye (ya `throw`) toh `errorElement` dikhta hai:

```jsx
import { useRouteError, isRouteErrorResponse } from "react-router";

function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return <h1>{error.status}: {error.data}</h1>;       // thrown Response
  }
  return <h1>Something went wrong: {error.message}</h1>;
}
```

```jsx
{
  path: "users/:id",
  element: <UserDetail />,
  loader: userLoader,
  errorElement: <ErrorPage />,
}
```

### Loading UI: `useNavigation`

Loader chalte waqt (data aane tak) purana page dikhta rehta hai. Loading indicator ke liye:

```jsx
import { useNavigation, Outlet } from "react-router";

function Layout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <>
      <nav>...</nav>
      {isLoading && <p>Loading...</p>}
      <Outlet />
    </>
  );
}
```

| `navigation.state` | Matlab |
|--------------------|--------|
| `"idle"` | Kuch nahi ho raha |
| `"loading"` | Loader chal raha hai |
| `"submitting"` | Form action chal raha hai |

### 🆚 useEffect vs Loader

| | **`useEffect` + fetch** | **`loader`** |
|---|--------------------------|--------------|
| Fetch kab | **Render ke baad** | **Render se pehle** (navigation ke saath) |
| Loading/error state | Haath se | Router sambhalta hai (`errorElement`, `useNavigation`) |
| Code | Zyada (`useState`, `useEffect`) | Kam (`useLoaderData`) |
| Availability | Har router | **Sirf data router** (`createBrowserRouter`) |
| Kab best | Chhote/component-level fetch | Page-level data |

> 📝 Roadmap ke hisaab se aage **React Query** aur **TanStack Router** bhi aayenge, jo isi tarah ka data-fetching/routing ka behtar control dete hain.

---

## 6. ⚖️ v6 style vs Newer Version (Comparison)

| | **v6 style** (`BrowserRouter`) | **Newer** (`createBrowserRouter`) |
|---|--------------------------------|-------------------------------------|
| Setup | `<BrowserRouter><Routes><Route/>...` | `createBrowserRouter([...])` + `<RouterProvider>` |
| Routes ka format | **JSX** | **Object array** (JSX bhi chal sakta hai) |
| Data fetching | `useEffect` | **`loader`** (render se pehle) |
| Form submit handling | Haath se | **`action`** (data API) |
| Error handling | Error Boundary | **`errorElement`** |
| Loading state | Haath se | `useNavigation` |
| Seekhna | Aasaan, shuru ke liye achha | Thoda zyada, lekin powerful |
| `Link`, `useParams`, `useNavigate`, `Outlet` | ✅ | ✅ (same) |

### 🎯 Kab kya?

| Situation | Choice |
|-----------|--------|
| Seekh rahe ho / chhota app | v6 style (`BrowserRouter`) |
| Bada app, page-level data, error pages | **Newer (data router)** |
| Naya project | **Newer** (docs bhi isi ko recommend karte hain) |

> 💡 **Ek line mein:** Dono mein **routing ka concept same** hai. Newer version mein bas **routes ka setup alag** aur **loader/action/errorElement** extra milte hain.

---

## 🧪 Mini Project: Blog App Routes

Sab concepts ek saath (data router + nested + dynamic + loader + redirect + 404):

```jsx
// router.jsx
import { createBrowserRouter, Navigate } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Posts, { postsLoader } from "./pages/Posts";
import PostDetail, { postLoader } from "./pages/PostDetail";
import ErrorPage from "./pages/ErrorPage";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "posts", element: <Posts />, loader: postsLoader },
      { path: "posts/:id", element: <PostDetail />, loader: postLoader },
      { path: "blog", element: <Navigate to="/posts" replace /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
```

```jsx
// pages/Posts.jsx
import { Link, useLoaderData } from "react-router";

export async function postsLoader() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
  return res.json();
}

export default function Posts() {
  const posts = useLoaderData();
  return (
    <ul>
      {posts.map(p => (
        <li key={p.id}><Link to={`/posts/${p.id}`}>{p.title}</Link></li>
      ))}
    </ul>
  );
}
```

```jsx
// pages/PostDetail.jsx
import { useLoaderData, useNavigate } from "react-router";

export async function postLoader({ params }) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`);
  if (!res.ok) throw new Response("Post not found", { status: 404 });
  return res.json();
}

export default function PostDetail() {
  const post = useLoaderData();
  const navigate = useNavigate();

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <button onClick={() => navigate(-1)}>← Back</button>
    </article>
  );
}
```

### Is project mein kya-kya use hua?

| Concept | Kahan |
|---------|-------|
| `createBrowserRouter` + `RouterProvider` | Setup |
| **Nested routing** | `children` + `<Outlet />` (Layout) |
| **Index route** | `{ index: true, element: <Home /> }` |
| **Dynamic routing** | `posts/:id` |
| **Loader** | `postsLoader`, `postLoader` |
| **`useLoaderData`** | Posts, PostDetail |
| **`params`** | `postLoader({ params })` |
| **`errorElement`** | Layout par (loader error pakadne ke liye) |
| **`<Navigate>` redirect** | `/blog` → `/posts` |
| **`useNavigate`** | Back button (`navigate(-1)`) |
| **404** | `path: "*"` |
| **`Link`** | Post list se detail |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
|---------|--------|-------|
| `<Route path="/about" component={About} />` | `element={<About />}` | v6+ mein `element` + JSX |
| `<Route>` ko `<Routes>` ke bahar likhna | `<Routes>` ke andar | `Routes` container zaroori hai |
| `<BrowserRouter>` na lagana | App ko wrap karo | Bina uske `Link`, `Routes` error denge |
| `<a href="/about">` internal link ke liye | `<Link to="/about">` | `<a>` poora page reload karta hai |
| `<Link href="/about">` | `<Link to="/about">` | Prop ka naam `to` hai |
| `NavLink to="/"` bina `end` | `NavLink to="/" end` | Home hamesha active dikhega |
| Nested route mein parent mein `<Outlet />` bhoolna | Layout mein `<Outlet />` lagao | Child kahin render nahi hoga |
| Child path mein `/` lagana (`path="/about"` nested mein) | `path="about"` (relative) | Nested paths relative hote hain |
| `useParams` se number samajhna | `Number(id)` | Params hamesha string |
| `useParams` jab route mein `:id` nahi | Path mein `:id` do | `undefined` milega |
| Render ke dauran `navigate("/x")` call | `<Navigate to="/x" />` ya event/`useEffect` mein | Render mein side effect galat hai |
| `window.location.href = "/x"` se navigate | `navigate("/x")` | Poora reload hota hai |
| `loader` mein hooks (`useParams`) use karna | `loader({ params })` ke arguments | Loader component nahi hai |
| `useLoaderData` jab route par `loader` nahi | Route object mein `loader` do | `undefined` milega |
| `createBrowserRouter` ke saath `<BrowserRouter>` bhi lagana | Sirf `<RouterProvider>` | Dono saath nahi |
| 404 route (`*`) na rakhna | `path="*"` | Galat URL par khaali screen |
| Naye React 19 / v8 project mein `react-router-dom` install | `react-router` (+ `react-router/dom`) | v8 mein `react-router-dom` remove ho gaya |
| Tutorial ka version dekhe bina copy karna | Pehle version check karo | v5/v6/v7/v8 mein imports/API alag |

---

## 🎯 Interview Questions

### Q1. What is React Router and why do we need it?

**✅ Answer**
- React Router is a **client-side routing library** for building **Single Page Applications**.
- It lets users **navigate between "pages" without a full page refresh**; only the **necessary components update**, improving **performance and UX**.
- It maps **URLs to components** and keeps the **browser history** in sync.

**🗣️ Hinglish Explanation**
React app mein asal mein ek hi HTML page hota hai. React Router URL dekhkar decide karta hai ki kaunsa component dikhana hai, aur page ko reload kiye bina badal deta hai. Isse app fast lagti hai aur state bachi rehti hai.

---

### Q2. What is the difference between `Link` and `<a>`? And `Link` vs `NavLink`?

**✅ Answer**
- `<a href>` triggers a **full page reload**; `<Link to>` navigates **client-side** without reloading.
- `NavLink` is a `Link` that knows whether it is **active** (`isActive`, automatic `active` class), useful for **navbars**. Use the **`end`** prop for the root `/` link.

**🗣️ Hinglish Explanation**
`<a>` click karne par poora page reload hota hai. `<Link>` sirf URL badalta hai aur React component swap karta hai. `NavLink` bhi Link hi hai, par ye bata deta hai ki current URL se match kar raha hai ya nahi, toh navbar mein active link highlight kar sakte ho.

---

### Q3. How do you create dynamic routes and read the parameter?

**✅ Answer**
- Define the path with **`:param`**, e.g. `/users/:id`.
- Read it with the **`useParams()`** hook, which returns an object like `{ id: "42" }`.
- Param values are always **strings**.
- For query strings (`?page=2`) use **`useSearchParams()`**.

**🗣️ Hinglish Explanation**
Jab URL ka ek hissa badalta rehta ho (jaise user id), path mein `:id` likhte hain. Component mein `useParams()` se wo value mil jaati hai. Dhyan rahe ki value hamesha string hoti hai, number chahiye toh `Number(id)` karo.

---

### Q4. What is the difference between `useNavigate` and `<Navigate>`?

**✅ Answer**
- **`useNavigate()`** is a **hook** returning a function; use it for **imperative navigation** after events (login click, form submit).
- **`<Navigate>`** is a **component** that **redirects when rendered**; use it for **conditional redirects** like **protected routes**.
- `{ replace: true }` replaces the current history entry; `navigate(-1)` goes back.

**🗣️ Hinglish Explanation**
`useNavigate` code ke andar (button click, form submit ke baad) navigate karne ke liye hai. `<Navigate>` ek component hai jo render hote hi redirect kar deta hai, jaise login nahi hai toh `/login` par bhejna. Render ke beech mein seedha `navigate()` call karna galat hai.

---

### Q5. What is nested routing and what does `<Outlet />` do?

**✅ Answer**
- Nested routing means **routes inside routes**: a parent route with a **shared layout** and **child routes** for inner content.
- **`<Outlet />`** marks **where the matched child route is rendered** inside the parent.
- `index` routes are the **default child**; child paths are **relative**.

**🗣️ Hinglish Explanation**
Nested routing mein parent route ek common layout (navbar, sidebar) deta hai aur child routes uske andar badalte hain. Parent ke andar `<Outlet />` wahi jagah hai jahan child page dikhta hai. Isse layout baar-baar nahi likhna padta.

---

### Q6. What is the difference between `BrowserRouter` and `createBrowserRouter`?

**✅ Answer**
- **`BrowserRouter`** (with `Routes`/`Route`) is the **component-based** router; simple, JSX routes.
- **`createBrowserRouter`** + **`RouterProvider`** is the **data router**: routes are defined as **objects** and unlock **loaders, actions, `errorElement`, `useNavigation`**.
- Both support `Link`, `useParams`, `useNavigate`, nested routes.

**🗣️ Hinglish Explanation**
`BrowserRouter` seedha aur simple hai, routes JSX mein likhte hain. `createBrowserRouter` newer tarika hai jisme routes object array mein hote hain aur `RouterProvider` se chalte hain. Iske fayde: loaders se component se pehle data fetch, actions, aur `errorElement` jaise features.

---

### Q7. What is a `loader` and why use it instead of `useEffect`?

**✅ Answer**
- A **`loader`** is a function on a route that runs **before the route component renders** (during navigation) and returns data accessed via **`useLoaderData()`**.
- Benefits: **no render-then-fetch waterfall**, **less state boilerplate** (no manual `useState`/`useEffect`/loading), built-in **error handling** (`errorElement`) and loading info (`useNavigation`).
- It is available only with **data routers** (`createBrowserRouter`).

**🗣️ Hinglish Explanation**
Loader ek function hai jo route ka component render hone se pehle chalta hai aur data le aata hai. Component mein `useLoaderData()` se wo data seedha mil jaata hai. `useEffect` mein pehle component render hota hai, phir fetch, isliye loading state haath se banani padti hai. Loader mein ye sab router sambhalta hai.

---

### Q8. How do you protect a route (authentication) in React Router?

**✅ Answer**
- Create a **wrapper component** (`ProtectedRoute`) that checks authentication.
- If **not authenticated**, return **`<Navigate to="/login" replace />`**; else render **`children`** (or `<Outlet />` for a layout route).
- In a data router, the same check can also be done in a **`loader`** by throwing a `redirect("/login")`.

**🗣️ Hinglish Explanation**
Ek `ProtectedRoute` component banate hain jo check karta hai ki user logged in hai ya nahi. Nahi hai toh `<Navigate to="/login" />` se login par bhej dete hain, hai toh andar ka page dikha dete hain. `replace` isliye lagate hain ki back dabane par user dobara protected page par na aa jaaye.

---

### Q9. How do you handle a 404 page?

**✅ Answer**
- Add a **catch-all route `path="*"`** pointing to a **NotFound** component.
- It matches any URL that no other route matched.

**🗣️ Hinglish Explanation**
Sabse neeche `path="*"` wala route likhte hain, jo koi bhi aisa URL pakad leta hai jo baaki routes se match nahi hua, aur wahan "404 Page Not Found" dikha dete hain.

---

### Q10. How did the packages change from v6 to v7/v8?

**✅ Answer**
- **v6:** everything came from **`react-router-dom`**.
- **v7:** **`react-router`** became the main package; `react-router-dom` stayed as a **compatibility re-export**.
- **v8:** **`react-router-dom` was removed**; import common APIs from **`react-router`** and DOM-specific ones like `RouterProvider` from **`react-router/dom`**.
- The **routing concepts and most APIs stayed the same**.

**🗣️ Hinglish Explanation**
v6 mein sab `react-router-dom` se aata tha. v7 mein main package `react-router` ban gaya (`react-router-dom` bas purane code ke liye bacha tha). v8 mein `react-router-dom` hata diya gaya, ab `react-router` aur `RouterProvider` ke liye `react-router/dom` se import karte hain. Concepts same hain, bas import ka path badla.

---

## ✅ Revision Checklist

- [ ] React Router kya hai aur SPA mein kyun chahiye, pata hai
- [ ] `Link` vs `<a>` aur `Link` vs `NavLink` ka fark clear hai
- [ ] `BrowserRouter` + `Routes` + `Route` se basic setup kar sakte ho
- [ ] `element={<About />}` (JSX) aur `path="*"` (404) pata hai
- [ ] `NavLink` ka `isActive` aur `end` prop samajh aaya
- [ ] Dynamic routes (`:id`) aur `useParams` (string value) aate hain
- [ ] `useSearchParams` se query string padh sakte ho
- [ ] `useNavigate` ke options (`-1`, `replace`, `state`) yaad hain
- [ ] `<Navigate>` aur protected route bana sakte ho
- [ ] Nested routing, `Outlet`, `index` route samajh aaye
- [ ] `createBrowserRouter` + `RouterProvider` se setup kar sakte ho
- [ ] `loader` + `useLoaderData` + `errorElement` ka use aata hai
- [ ] v6 style vs Newer version ka fark bata sakte ho
- [ ] v6/v7/v8 mein package aur import changes pata hain

---

⭐ Happy Coding!