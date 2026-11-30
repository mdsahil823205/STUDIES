# 🧭 React Router DOM (v6 & Data Router) — Complete Guide

**React Router DOM** React ki sabse popular client-side routing library hai jo **Single Page Applications (SPA)** banane mein madad karta hai. Isme user bina poora page refresh kiye ek page se doosre page par navigate kar sakta hai — sirf zaroori components update hote hain, jisse performance aur UX dono fast ho jaate hain.

Is README mein hum **React Router v6 (Classic Setup)** aur **Newer Data Router (`createBrowserRouter`)** dono ke saare topics — `Link`, `NavLink`, Dynamic Routing (`useParams`), Programmatic Navigation (`useNavigate`), `<Navigate />` Redirect, Nested Routing (`<Outlet />`), aur Data Loaders — Hinglish mein complete working code ke saath samjhenge.

---

## 📚 Table of Contents

1. [What is React Router & SPA?](#-what-is-react-router--spa)
2. [Installation](#-installation)
3. [Part 1: Classic Setup (`BrowserRouter` + `Routes` + `Route`)](#-part-1-classic-setup-browserrouter--routes--route)
4. [`Link` & `NavLink` (Navigation Without Reload)](#-link--navlink-navigation-without-reload)
5. [Dynamic Routing (`useParams`)](#-dynamic-routing-useparams)
6. [Programmatic Navigation (`useNavigate`)](#-programmatic-navigation-usenavigate)
7. [Redirect — `<Navigate />` Component](#-redirect--navigate--component)
8. [Nested Routing (`<Outlet />`)](#-nested-routing-outlet-)
9. [Part 2: Newer Version (`createBrowserRouter` + `RouterProvider`)](#-part-2-newer-version-createbrowserrouter--routerprovider)
10. [Fetch Data Before Component Loads (`loader`)](#-fetch-data-before-component-loads-loader)
11. [Classic Setup vs Newer Data Router](#-classic-setup-vs-newer-data-router)
12. [💡 Tips & Best Practices](#-tips--best-practices)
13. [⚠️ Common Mistakes](#-common-mistakes)
14. [🎯 Interview Questions](#-interview-questions)
15. [✅ Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
| :--- | :--- |
| **Client-Side Routing** | Bina page reload kiye URL ke hisaab se components badalna |
| **`<BrowserRouter>`** | Poore app ko routing capability dene wala wrapper (Classic setup) |
| **`<Routes>` & `<Route>`** | URL `path` ko specific React `element` (component) se match karta hai |
| **`<Link to="...">`** | `<a>` tag ka React version — bina refresh page badalta hai |
| **`<NavLink>`** | `Link` jaisa hi, par active route par automatic `.active` class deta hai |
| **`useParams()`** | Dynamic URL parameters padhne ke liye (e.g., `/user/:id` se `id` nikalna) |
| **`useNavigate()`** | Code ke andar se page change karne ke liye (e.g., login submit ke baad) |
| **`<Navigate to="..." />`** | JSX ke andar se kisi doosre route par redirect karne ke liye |
| **`<Outlet />`** | Parent route ke andar child (nested) route dikhane ki jagah |
| **`createBrowserRouter`** | Modern Data Router setup jo `loader` aur `action` support karta hai |

---

## 🤔 What is React Router & SPA?

### Traditional Websites vs Single Page Application (SPA)

| Feature | Traditional Multi-Page Website | React SPA (with React Router) |
| :--- | :--- | :--- |
| **Page Change par** | Server se nayi HTML file aati hai, **poora page reload** hota hai | Browser mein hi **sirf component badalta hai**, koi reload nahi |
| **Speed & UX** | Har click par white screen flash / loading | Instant navigation, native app jaisa smooth feel |
| **State** | Page reload par JavaScript state reset ho jaati hai | App ki state bani rehti hai |

> 💡 **Simple samjho:** React Router browser ke URL ko dekhta hai aur bina server ko dubara HTML bhejne ka request kiye, screen par sahi component render kar deta hai.

---

## 📦 Installation

Terminal mein apne React project ke andar ye command chalao:

```bash
npm install react-router-dom
```

---

## 🛠️ Part 1: Classic Setup (`BrowserRouter` + `Routes` + `Route`)

Sabse pehle poore app ko `<BrowserRouter>` se wrap karte hain, aur phir `<Routes>` ke andar har page ke liye `<Route>` define karte hain.

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar yahan rakhoge toh har page par dikhega */}
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        {/* 404 Page: Jab koi bhi path match na ho */}
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```

### Har part ka matlab

| Component / Prop | Kaam |
| :--- | :--- |
| `<BrowserRouter>` | Browser ki History API se connect karta hai taaki URL change track ho sake |
| `<Routes>` | Saare `<Route>` ko dekhta hai aur current URL se **best matching** route render karta hai |
| `path="/about"` | URL ka rasta batata hai |
| `element={<About />}` | Jab URL match ho toh kaunsa component dikhana hai |
| `path="*"` | Wildcard route — koi galat URL daalne par 404 page dikhane ke liye |

---

## 🔗 `Link` & `NavLink` (Navigation Without Reload)

React mein kabhi bhi `<a href="/about">` use **nahi** karte kyunki `<a>` tag poora page reload kar deta hai. Iski jagah `Link` aur `NavLink` use hote hain.

### 1. `<Link>` (Normal Navigation)

```jsx
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}
```

### 2. `<NavLink>` (Active Menu Highlight karne ke liye)

`NavLink` bilkul `Link` jaisa hi hai, bas ye jaanta hai ki user abhi **kaunse route par hai** (`isActive`). Iska use Navbar mein active link ko highlight karne ke liye hota hai.

```jsx
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <NavLink className="{({" isActive to="/"> (isActive ? "text-blue-500 font-bold" : "text-gray-600")}
      >
        Home
      </NavLink>

      <NavLink isActive style="{({" to="/about"> ({ color: isActive ? "red" : "black" })}
      >
        About
      </NavLink>
    </nav>
  );
}
```

| `Link` | `NavLink` |
| :--- | :--- |
| Simple navigation ke liye | Navigation + Active state styling ke liye |
| `isActive` prop nahi milta | Automatically `.active` class aur `{ isActive }` function deta hai |

---

## 🎯 Dynamic Routing (`useParams`)

Jab ek hi component alag-alag IDs ya usernames ke liye dikhana ho (jaise `/products/101`, `/products/102`, ya `/user/sahil`), tab hum **Dynamic Route** banate hain colon (`:`) lagakar.

### Step 1: Route mein `:paramName` define karo

```jsx
<Routes>
  <Route path="/products" element={<ProductList/>} />
  <Route path="/products/:id" element={<ProductDetail/>} />
</Routes>
```

### Step 2: Component mein `useParams()` se value nikalo

```jsx
import { useParams } from "react-router-dom";

function ProductDetail() {
  // URL agar /products/42 hai, toh id = "42" milegi (hamesha string)
  const { id } = useParams();

  return (
    <div>
      <h2>Product Details</h2>
      <p>Showing details for Product ID: {id}</p>
    </div>
  );
}
```

> 💡 **Multiple Params bhi ho sakte hain:** `path="/category/:catName/item/:itemId"` → `const { catName, itemId } = useParams();`

---

## 🚀 Programmatic Navigation (`useNavigate`)

Kai baar user kisi link par click nahi karta, balki kisi **action ke complete hone par** humein use doosre page par bhejna hota hai — jaise:
* Login / Form submit hone ke baad Dashboard par bhejna
* Payment success hone ke baad Thank You page par bhejna
* "Go Back" button dabane par pichhle page par jaana

```jsx
import { useNavigate } from "react-router-dom";

function LoginForm() {
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    // Login API check karne ke baad...
    navigate("/dashboard");
  }

  return (
    <div>
      <form onSubmit={handleLogin}>
        <input type="text" placeholder="Username" required />
        <button type="submit">Login</button>
      </form>

      {/* Browser history mein 1 step peeche jaane ke liye */}
      <button onClick={() => navigate(-1)}>⬅️ Go Back</button>
    </div>
  );
}
```

### `useNavigate` ke useful tricks

| Command | Kaam |
| :--- | :--- |
| `navigate("/dashboard")` | `/dashboard` page par le jaata hai |
| `navigate("/login", { replace: true })` | Redirect karta hai aur browser history se purana page hata deta hai (Back dabane par wapas nahi aayega) |
| `navigate(-1)` | Browser ke Back button jaisa kaam karta hai |
| `navigate(1)` | Browser ke Forward button jaisa kaam karta hai |

---

## 🔀 Redirect — `<Navigate />` Component

Jab tumhe JSX ke andar (render ke waqt) kisi condition ke base par user ko doosre route par bhejna ho, tab `<Navigate />` component use hota hai. Ye **Protected Routes** (Auth check) mein sabse zyada kaam aata hai.

```jsx
import { Navigate } from "react-router-dom";

function ProtectedRoute({ isLoggedIn, children }) {
  // Agar user logged in nahi hai, toh seedha /login par redirect kar do
  if (!isLoggedIn) {
    return <Navigate replace to="/login"/>;
  }

  return children;
}

// App.jsx mein use:
<Route
  path="/dashboard"
  element={
    <ProtectedRoute isLoggedIn="{userLoggedIn}">
      <Dashboard/>
    </ProtectedRoute>
  }
/>
```

> 💡 **`useNavigate` vs `<Navigate />`:** Event handler (`onClick`, `onSubmit`) ke andar `useNavigate()` use karo, aur JSX return ke andar condition par redirect karne ke liye `<Navigate />` component use karo.

---

## 🪆 Nested Routing (`<Outlet />`)

Jab ek parent page ke andar sub-pages khulne hon (jaise `/dashboard` ke andar `/dashboard/profile` aur `/dashboard/settings`), aur parent ka layout (Sidebar/Header) same rahe, tab **Nested Routing** use hoti hai.

### Step 1: Parent Route ke andar Child Routes rakho

```jsx
<Routes>
  <Route path="/dashboard" element={<DashboardLayout/>}>
    {/* Default child route jab URL sirf /dashboard ho */}
    <Route index element={<DashboardHome/>} />
    {/* Child routes mein aage '/' nahi lagate */}
    <Route path="profile" element={<Profile/>} />
    <Route path="settings" element={<Settings/>} />
  </Route>
</Routes>
```

### Step 2: Parent Component mein `<Outlet />` lagao

`<Outlet />` ek placeholder hai jo batata hai ki child component screen par **kahan render hoga**.

```jsx
import { Link, Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {/* Sidebar hamesha dikhega */}
      <aside>
        <h3>Dashboard Menu</h3>
        <Link to="/dashboard">Overview</Link> <br />
        <Link to="profile">Profile</Link> <br />
        <Link to="settings">Settings</Link>
      </aside>

      {/* Yahan URL ke hisaab se Overview, Profile, ya Settings dikhega */}
      <main>
        <Outlet/>
      </main>
    </div>
  );
}
```

---

## 🆕 Part 2: Newer Version (`createBrowserRouter` + `RouterProvider`)

React Router v6.4+ mein naya **Data Router** introduce hua. Isme routes JSX ki jagah ek JavaScript array/object mein define hote hain, jisse **Data Fetching (`loader`)**, **Form Actions (`action`)**, aur **Error Handling (`errorElement`)** built-in milte hain.

> 📌 **Note:** `Link`, `NavLink`, `useParams`, `useNavigate`, `<Navigate />`, aur `<Outlet />` — ye saare features naye version mein bhi bilkul waise hi kaam karte hain!

```jsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import UserDetail from "./pages/UserDetail";
import ErrorPage from "./pages/ErrorPage";

// 1. Routes ka configuration object banao
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout/>,
    errorElement: <ErrorPage/>, // Koi error ya 404 aane par ye dikhega
    children: [
      { index: true, element: <Home/> },
      { path: "about", element: <About/> },
      { path: "users/:id", element: <UserDetail/> },
    ],
  },
]);

// 2. App mein RouterProvider pass karo
function App() {
  return <RouterProvider router="{router}"/>;
}

export default App;
```

---

## ⚡ Fetch Data Before Component Loads (`loader`)

Naye `createBrowserRouter` ka sabse bada fayda **`loader`** function hai!

* **Purane tareeke (`useEffect`) mein:** Pehle component render hota tha → phir loading spinner dikhta tha → phir API call hoti thi (Waterfall problem).
* **Naye `loader` tareeke mein:** Jaise hi user link par click karta hai, React Router **component render hone se pehle hi** data fetch karna shuru kar deta hai, aur `useLoaderData()` se component ko seedha data mil jaata hai!

### Complete Working Example

```jsx
import { createBrowserRouter, RouterProvider, useLoaderData, Link } from "react-router-dom";

// 1. Loader Function (Component load hone se pehle chalega)
async function usersLoader() {
  const res = await fetch("[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)");
  if (!res.ok) {
    throw new Error("Users fetch karne mein error aaya!");
  }
  return res.json();
}

// 2. Component jo loader ka data padhega
function UsersList() {
  const users = useLoaderData(); // Seedha fetched data mil gaya, koi useEffect nahi!

  return (
    <div>
      <h2>Users List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to="{`/users/${user.id}`}">{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// 3. Single User Loader (params bhi milte hain loader mein!)
async function singleUserLoader({ params }) {
  const res = await fetch(`[https://jsonplaceholder.typicode.com/users/$](https://jsonplaceholder.typicode.com/users/$){params.id}`);
  return res.json();
}

function UserProfile() {
  const user = useLoaderData();
  return (
    <div>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
    </div>
  );
}

// 4. Router mein loader attach karo
const router = createBrowserRouter([
  {
    path: "/",
    element: <UsersList/>,
    loader: usersLoader,
  },
  {
    path: "/users/:id",
    element: <UserProfile/>,
    loader: singleUserLoader,
  },
]);

export default function App() {
  return <RouterProvider router="{router}"/>;
}
```

---

## ⚖️ Classic Setup vs Newer Data Router

| Feature | Classic (`BrowserRouter`) | Newer (`createBrowserRouter`) |
| :--- | :--- | :--- |
| **Setup Style** | JSX components (`<Routes>`, `<Route>`) | JavaScript array/objects + `<RouterProvider>` |
| **Data Fetching** | Component ke andar `useEffect` se | Route level par `loader` + `useLoaderData()` se |
| **Error Boundary** | Alag se custom ErrorBoundary banana padta hai | Built-in `errorElement` har route par milta hai |
| **Form Mutations** | Manual `onSubmit` + state management | Built-in `action` aur `<Form>` support |
| **Kab use karein?** | Chhote apps ya beginners ke liye | Production apps jahan fast data loading chahiye |

---

## 💡 Tips & Best Practices

| # | Tip | Detail |
| :--- | :--- | :--- |
| **1** | **Hamesha `Link` / `NavLink` use karo** | Internal pages ke liye `<a>` tag kabhi mat lagao, warna SPA ka fayda khatam ho jayega (poora page reload hoga). |
| **2** | **404 Fallback Route zaroor rakho** | Classic setup mein `path="*"` aur Data Router mein `errorElement` zaroor lagao taaki galat URL par blank screen na dikhe. |
| **3** | **Nested routes mein `/` mat lagao** | Parent `/dashboard` ke andar child `path="settings"` likho, `path="/settings"` likhne par woh root path ban jaata hai. |
| **4** | **`replace: true` ka sahi use** | Login aur Logout ke baad `navigate("/login", { replace: true })` use karo taaki user Browser Back button dabakar wapas protected page par na ja sake. |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
| :--- | :--- | :--- |
| `<a href="/about">About</a>` | `<Link to="/about">About</Link>` | `<a>` tag poora page reload karta hai aur React state uda deta hai. |
| `<BrowserRouter>` ke bahar `useNavigate()` ya `<Link>` use karna | `<BrowserRouter>` ke **andar** hi hooks/links use karo | Router context ke bahar ye hooks crash ho jaate hain. |
| Parent layout mein `<Outlet />` lagana bhool jaana | Parent component mein `<Outlet />` lagao | Bina `<Outlet />` ke child routes ka URL badlega par screen par kuch nahi dikhega. |
| Nested route mein `path="/profile"` likhna | `path="profile"` likho (bina leading slash ke) | Leading `/` lagane se React Router use root se match karne lagta hai. |
| `useParams()` se mile `id` ko seedha number se `===` compare karna | `Number(id) === 1` ya `"1"` se compare karo | `useParams()` se aane wali har value **string** hoti hai. |
| `loader` ke liye `BrowserRouter` use karna | `createBrowserRouter` + `RouterProvider` use karo | `loader` aur `useLoaderData()` sirf Data Router (`createBrowserRouter`) mein kaam karte hain. |

---

## 🎯 Interview Questions

### Q1. What is React Router and how does client-side routing work?
**✅ Answer:**
* React Router is a standard client-side routing library for React used to build Single Page Applications (SPAs).
* Instead of requesting a new HTML document from the server on every URL change, it intercepts URL changes using the browser's History API and dynamically renders the matching React component without reloading the page.

**🗣️ Hinglish Explanation:**
React Router ek client-side routing library hai jo Single Page Applications (SPA) banane ke kaam aati hai. Jab user kisi link par click karta hai, toh browser server se naya page mangwane ke bajaye sirf URL update karta hai aur React Router us URL ke hisaab se screen par component badal deta hai — bina page refresh kiye.

---

### Q2. What is the difference between `<Link>` and `<NavLink>`?
**✅ Answer:**
* Both are used for client-side navigation without page reloads.
* `<NavLink>` is a special version of `<Link>` that knows whether or not it is "active" (matches the current URL), automatically applying an `active` class or passing `{ isActive }` to `className` and `style` props.

**🗣️ Hinglish Explanation:**
Dono bina page reload kiye ek route se doosre route par le jaate hain. Fark bas itna hai ki `<NavLink>` ko pata hota hai ki woh abhi active hai ya nahi — isliye Navbar mein current page ko highlight karne ke liye `NavLink` use hota hai.

---

### Q3. What is the purpose of `<Outlet />` in React Router?
**✅ Answer:**
* `<Outlet />` is used inside a parent route component to render its matching child route components in nested routing setups.
* It acts as a placeholder where child routes appear while keeping the parent layout (like a sidebar or navbar) intact.

**🗣️ Hinglish Explanation:**
Nested routing mein jab parent component (jaise Dashboard Layout) ke andar child routes (jaise Profile, Settings) dikhane hote hain, tab parent component mein `<Outlet />` lagate hain. Ye ek placeholder hai jahan child component render hota hai.

---

### Q4. How is `createBrowserRouter` different from `BrowserRouter`?
**✅ Answer:**
* `BrowserRouter` uses declarative JSX (`<Routes>` and `<Route>`) for routing, where data is usually fetched inside components via `useEffect`.
* `createBrowserRouter` (introduced in v6.4+) uses a route configuration object and unlocks Data APIs like `loader` (to fetch data *before* a component renders), `action` (for mutations), and `errorElement`.

**🗣️ Hinglish Explanation:**
`BrowserRouter` purana JSX-based tareeka hai jisme hum component render hone ke baad `useEffect` se data fetch karte hain. `createBrowserRouter` naya Data Router hai jisme routes ek array mein bante hain aur `loader` ki madad se component load hone se **pehle hi** data fetch ho jaata hai, jisse loading waterfall khatam ho jaata hai.

---

### Q5. When should you use `useNavigate()` vs `<Navigate />`?
**✅ Answer:**
* Use the `useNavigate()` hook inside imperative code like event handlers (`onClick`, `onSubmit`) or `useEffect`.
* Use the `<Navigate />` component declaratively inside JSX when rendering (e.g., redirecting unauthenticated users in a Protected Route).

**🗣️ Hinglish Explanation:**
Jab kisi button click ya form submit ke baad page badalna ho, tab `useNavigate()` hook use karo. Aur jab JSX return ke andar kisi condition par (jaise user login nahi hai) redirect karna ho, tab `<Navigate to="/login" />` component use karo.

---

## ✅ Revision Checklist

- [ ] SPA aur client-side routing bina page reload ke kaise kaam karti hai, clear hai
- [ ] Classic setup (`BrowserRouter` + `Routes` + `Route`) likh sakte ho
- [ ] `<a>` ki jagah `<Link>` aur active styling ke liye `<NavLink>` use karna aata hai
- [ ] Dynamic routes (`/user/:id`) banakar `useParams()` se value nikal sakte ho
- [ ] Form submit ya button click par `useNavigate()` se navigate kar sakte ho
- [ ] Protected routes mein `<Navigate />` se redirect karna samajh aa gaya
- [ ] Nested routes banakar parent mein `<Outlet />` lagana aata hai
- [ ] Naya Data Router (`createBrowserRouter` + `RouterProvider`) setup kar sakte ho
- [ ] Component load hone se pehle `loader` aur `useLoaderData()` se data fetch kar sakte ho

---

⭐ **Happy Coding!**