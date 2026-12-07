# ⚡ `useEffect()` & Component Lifecycle in React — Complete Guide

**`useEffect()`** React ka sabse important Hook hai jo functional components mein **Side Effects** (API calls, Timers, Event Listeners, DOM updates, Subscriptions) handle karne aur **React Component Lifecycle** (Mount, Update, Unmount) ko control karne ke kaam aata hai.

Is README mein hum **Side Effects kya hote hain**, **Component ke 3 Lifecycle Phases**, **Dependency Array ke 3 Variations** (No array, `[]`, `[dep]`), **Cleanup Function (`return () => ...`)**, **API Data Fetching (with `AbortController`)**, **Class Lifecycle vs `useEffect`**, **Common Mistakes**, aur **Interview Questions** Hinglish mein detail se samjhenge.

---

## 📚 Table of Contents

1. [What is `useEffect` & What are Side Effects?](#-what-is-useeffect--what-are-side-effects)
2. [React Component Lifecycle (3 Phases)](#-react-component-lifecycle-3-phases)
3. [Basic Syntax & Anatomy](#-basic-syntax--anatomy)
4. [The 3 Dependency Array Variations (Most Important)](#-the-3-dependency-array-variations-most-important)
5. [Cleanup Function (`return () => ...`) — Unmount & Re-run](#-cleanup-function-return-----unmount--re-run)
6. [Real-World Example 1: API Data Fetching (`fetch` + `AbortController`)](#-real-world-example-1-api-data-fetching-fetch--abortcontroller)
7. [Real-World Example 2: Event Listeners & Timers](#-real-world-example-2-event-listeners--timers)
8. [Class Lifecycle Methods vs `useEffect`](#-class-lifecycle-methods-vs-useeffect)
9. [💡 Tips & Best Practices](#-tips--best-practices)
10. [⚠️ Common Mistakes](#-common-mistakes)
11. [🎯 Interview Questions](#-interview-questions)
12. [✅ Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
| :--- | :--- |
| **Side Effects** | Component rendering ke alawa bahari kaam (API call, `setInterval`, `localStorage`, `document.title`, event listeners) |
| **3 Lifecycle Phases** | **Mounting** (screen par aana) → **Updating** (state/props badalna) → **Unmounting** (screen se hatna) |
| **`useEffect(fn)`** (No array) | Har render (mount + har update) ke baad chalta hai |
| **`useEffect(fn, [])`** (Empty array) | Sirf **1 baar** component mount hone par chalta hai |
| **`useEffect(fn, [a, b])`** | Mount par + jab bhi `a` ya `b` ki value badle tab chalta hai |
| **Cleanup Function** | `useEffect` ke andar se return kiya gaya function jo unmount hone ya agle effect se pehle safai karta hai |

---

## 🤔 What is `useEffect` & What are Side Effects?

React component ka main kaam hota hai **Props aur State lekar UI (JSX) return karna**. Is rendering process ke bahar jo bhi kaam hota hai jo bahari duniya (Browser, Server, DOM) ko affect karta hai, use **Side Effect** kehte hain:

* 🌐 Backend API se data fetch karna (`fetch` / `axios`)
* ⏱️ Timers chalana (`setTimeout`, `setInterval`)
* 🎧 Browser event listeners lagana (`window.addEventListener("resize", ...)`)
* 💾 `localStorage` mein data read/write karna
* 📄 Directly DOM ya `document.title` update karna

> 💡 **Simple samjho:** `useEffect` React ko batata hai — *"Pehle screen par UI render kar do, uske turant baad mera ye side-effect wala kaam chala dena!"*

---

## 🔄 React Component Lifecycle (3 Phases)

Har React component apni zindagi mein **3 stages (phases)** se guzarta hai:

```
  1. MOUNTING (Janam)          2. UPDATING (Badlav)           3. UNMOUNTING (Bidai)
┌─────────────────────┐      ┌───────────────────────┐      ┌───────────────────────┐
│ Component pehli     │      │ State ya Props        │      │ Component screen/DOM  │
│ baar screen par     │ ───► │ badalne par component │ ───► │ se hataya jaata hai   │
│ render hota hai     │      │ re-render hota hai    │      │ (e.g., page change)   │
└─────────────────────┘      └───────────────────────┘      └───────────────────────┘
         │                              │                              │
         ▼                              ▼                              ▼
 useEffect(..., [])            useEffect(..., [dep])          Cleanup: return () => {}
```

---

## 🛠️ Basic Syntax & Anatomy

```jsx
import { useEffect } from "react";

useEffect(() => {
  // 1. Effect Code (Mount aur Update par chalega)
  console.log("Effect chala!");

  // 2. Cleanup Function (Optional — Unmount ya agle effect se pehle chalega)
  return () => {
    console.log("Cleanup chala!");
  };
}, [dependency1, dependency2]); // 3. Dependency Array (Kab dubara chalana hai)
```

---

## 🎯 The 3 Dependency Array Variations (Most Important)

`useEffect` kab-kab chalega, ye poori tarah uske **2nd argument (Dependency Array)** par depend karta hai:

### Case 1: No Dependency Array (Har Render par chalega)

```jsx
useEffect(() => {
  console.log("Har render ke baad chalunga!");
});
```
* **Kab chalta hai:** Pehli baar mount hone par + **har ek state/prop update** ke baad.
* **Use:** Bahut kam use hota hai (dhyan se use karo warna infinite loop ban sakta hai).

---

### Case 2: Empty Dependency Array `[]` (Sirf Mount par — 1 Baar)

```jsx
useEffect(() => {
  console.log("Sirf pehli baar component mount hone par chalunga!");
}, []);
```
* **Kab chalta hai:** Sirf **ek baar** jab component pehli baar screen par aata hai. Re-renders par dubara nahi chalta.
* **Use:** Initial API data fetch karna, initial event listeners lagana.

---

### Case 3: With Dependencies `[count, search]` (Mount + Specific Change par)

```jsx
import { useState, useEffect } from "react";

function CounterTitle() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Sahil");

  // Sirf tab chalega jab 'count' badlega ('name' badalne par nahi!)
  useEffect(() => {
    document.title = `Count: ${count}`;
    console.log("Count update hua:", count);
  }, [count]);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <button onClick={() => setName("Rahul")}>Change Name ({name})</button>
    </div>
  );
}
```
* **Kab chalta hai:** Pehli baar mount par + jab bhi `count` ki purani aur nayi value alag ho.

---

## 🧹 Cleanup Function (`return () => ...`) — Unmount & Re-run

Agar tumne kisi component mein `setInterval` chalaya ya `window.addEventListener` lagaya, aur user doosre page par chala gaya (component **Unmount** ho gaya), toh woh timer/listener background mein chalta rahega — jisse **Memory Leak** aur bugs aate hain!

Isliye `useEffect` se ek **Cleanup Function** return karte hain.

### Cleanup kab-kab chalta hai?
1. Jab component **Unmount** (screen se gayab) hota hai.
2. Jab dependency badalne par **naya effect chalne se just pehle** (purane effect ki safai karne ke liye).

### Execution Order Flow (Dependency badalne par):

```
1. Render 1 (id = 1)  ──►  Effect 1 chalta hai (id = 1 ke liye)
2. id badal kar 2 hui ──►  Render 2 (UI update)
3. Pehle Cleanup 1 chalta hai (id = 1 ka kaam cancel/clean)
4. Phir Effect 2 chalta hai (id = 2 ke liye)
5. Component Unmount  ──►  Cleanup 2 chalta hai
```

---

## 🌐 Real-World Example 1: API Data Fetching (`fetch` + `AbortController`)

```jsx
import { useState, useEffect } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController(); // Purani request cancel karne ke liye
    setLoading(true);
    setError(null);

    async function fetchUser() {
      try {
        const res = await fetch(
          `[https://jsonplaceholder.typicode.com/users/$](https://jsonplaceholder.typicode.com/users/$){userId}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("User nahi mila!");
        const data = await res.json();
        setUser(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchUser();

    // Cleanup: Agar userId jaldi badal jaaye ya component unmount ho, toh purani fetch cancel!
    return () => controller.abort();
  }, [userId]); // Jab bhi userId badlegi, naya user fetch hoga

  if (loading) return <p>⏳ Loading user...</p>;
  if (error) return <p>❌ Error: {error}</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}
```

---

## ⏱️ Real-World Example 2: Event Listeners & Timers

### Window Resize Tracker (with Cleanup)

```jsx
import { useState, useEffect } from "react";

function WindowWidthTracker() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    // Mount par listener lagaya
    window.addEventListener("resize", handleResize);

    // Unmount par listener hataya (Memory leak se bachne ke liye)
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Sirf 1 baar mount par register hoga

  return <h3>Current Window Width: {width}px</h3>;
}
```

### Live Clock Timer (with Cleanup)

```jsx
import { useState, useEffect } from "react";

function LiveTimer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      // Functional update (prev => prev + 1) use karne se 'seconds' dependency mein nahi daalna padta!
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Component unmount hone par timer band karo
    return () => clearInterval(intervalId);
  }, []);

  return <h2>Timer: {seconds}s</h2>;
}
```

---

## ⚖️ Class Lifecycle Methods vs `useEffect`

Interviews mein aksar pucha jaata hai ki Class components ke lifecycle methods functional components mein kaise likhte hain:

| Class Component Method | Lifecycle Phase | Functional Component (`useEffect`) |
| :--- | :--- | :--- |
| **`componentDidMount()`** | Mounting (1st render ke baad) | `useEffect(() => { ... }, [])` |
| **`componentDidUpdate()`** | Updating (prop/state change par) | `useEffect(() => { ... }, [prop, state])` |
| **`componentWillUnmount()`** | Unmounting (DOM se hatne se pehle) | `useEffect(() => { return () => { ... }; }, [])` |

---

## 💡 Tips & Best Practices

| # | Tip | Detail |
| :--- | :--- | :--- |
| **1** | **Alag kaam ke liye alag `useEffect` banao** | Ek hi `useEffect` mein API call, timer, aur event listener sab mat bharo. Har concern ka apna chhota `useEffect` rakho. |
| **2** | **`async` function andar banao** | `useEffect(async () => ...)` directly mat likho (kyunki `async` function Promise return karta hai, cleanup function nahi!). Andar `async function load() {}` banakar call karo. |
| **3** | **React 18 Strict Mode mein 2 baar chalna normal hai** | Development mode mein `<StrictMode>` mount → unmount → mount test karta hai taaki pata chale tumne cleanup sahi likha hai ya nahi. Production mein sirf 1 baar chalta hai. |
| **4** | **Har calculation ke liye `useEffect` mat lagao** | Agar `fullName` sirf `firstName + " " + lastName` se ban sakta hai, toh use render ke dauran directly calculate karo — `useEffect` + extra `useState` ki zaroorat nahi! |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
| :--- | :--- | :--- |
| **Infinite Loop:**<br>`useEffect(() => { setCount(count + 1); });` (no array ya `[count]`) | Dependency array `[]` do ya functional update `setCount(c => c + 1)` use karo | Bina array ke har render par `setCount` chalega → re-render → phir `setCount` → app freeze! |
| `useEffect(async () => { await fetch(...); }, [])` | `useEffect(() => { async function getData() { ... } getData(); }, [])` | `useEffect` ko cleanup function ya `undefined` chahiye hota hai, Promise nahi. |
| Dependency array mein variable chhod dena (Stale Closure) | Jo bhi state/prop effect ke andar use ho raha hai, use `[dep]` mein daalo | Purani (stale) state value use hoti rahegi aur bugs aayenge. |
| `setInterval` ya `addEventListener` lagakar cleanup return na karna | `return () => clearInterval(id)` / `removeEventListener(...)` | Component unmount hone ke baad bhi background mein chalta rahega (**Memory Leak**). |
| Object ya Array ko dependency mein daalna:<br>`useEffect(..., [{ a: 1 }])` | Primitive values `[obj.a]` daalo ya `useMemo` use karo | Har render par `{ a: 1 }` ka naya memory reference banta hai, jisse `useEffect` har render par chal padta hai! |

---

## 🎯 Interview Questions

### Q1. What is `useEffect` and how does it relate to the React component lifecycle?
**✅ Answer:**
* `useEffect` is a React Hook used to perform **side effects** (like API calls, subscriptions, timers, and manual DOM updates) in functional components after rendering.
* It replaces the three classic class lifecycle methods:
  * **`componentDidMount`** → `useEffect(fn, [])`
  * **`componentDidUpdate`** → `useEffect(fn, [dependencies])`
  * **`componentWillUnmount`** → `return () => cleanup()` inside `useEffect`

**🗣️ Hinglish Explanation:**
`useEffect` functional components mein side effects handle karne ke kaam aata hai. Ye class components ke teeno lifecycle phases ko handle karta hai: empty array `[]` se Mount, `[dep]` array se Update, aur cleanup function `return () => {}` se Unmount.

---

### Q2. Why can't we make the `useEffect` callback itself `async`?
**✅ Answer:**
* An `async` function implicitly returns a **Promise**, whereas `useEffect` expects its callback to return either **nothing (`undefined`)** or a **cleanup function** to run on unmount.
* Therefore, we define an `async` function *inside* `useEffect` and invoke it immediately.

**🗣️ Hinglish Explanation:**
`async` function hamesha ek Promise return karta hai, jabki `useEffect` expect karta hai ki callback ya toh kuch return na kare ya sirf ek cleanup function return kare. Isliye hum `useEffect` ke andar ek alag `async` function banakar call karte hain.

---

### Q3. When does the cleanup function inside `useEffect` run?
**✅ Answer:**
* The cleanup function runs in two scenarios:
  1. When the component **unmounts** from the DOM.
  2. **Before re-running the effect** on subsequent renders when one of its dependencies changes (to clean up the previous render's side effect).

**🗣️ Hinglish Explanation:**
Cleanup function do waqt chalta hai: pehla jab component screen se hatata hai (unmount), aur doosra jab dependency badalne par naya effect chalne wala hota hai — usse just pehle purane effect ki safai karne ke liye.

---

### Q4. Why does `useEffect` run twice on mount in React 18+ during development?
**✅ Answer:**
* React 18's `<StrictMode>` intentionally mounts, unmounts, and remounts components once in development mode.
* This helps developers catch missing cleanup functions (such as unclosed timers, WebSockets, or event listeners) early before production. It only runs once in production builds.

**🗣️ Hinglish Explanation:**
React 18 ke `<StrictMode>` mein development ke dauran React component ko mount karke turant unmount aur phir remount karta hai, taaki ye check ho sake ki tumhara cleanup function sahi se kaam kar raha hai ya nahi. Production build mein ye sirf ek hi baar chalta hai.

---

## ✅ Revision Checklist

- [ ] Side effects kya hote hain aur `useEffect` render ke baad chalta hai, clear hai
- [ ] Component ke 3 lifecycle phases (**Mount**, **Update**, **Unmount**) samajh aa gaye
- [ ] Dependency array ke 3 cases (no array, `[]`, `[dep]`) kab-kab chalte hain, yaad hai
- [ ] Cleanup function (`return () => ...`) kab chalta hai aur memory leaks kaise rokta hai, pata hai
- [ ] `useEffect` ke andar `async/await` + `AbortController` se API data fetch kar sakte ho
- [ ] Class lifecycle methods (`componentDidMount`, `componentDidUpdate`, `componentWillUnmount`) ko `useEffect` se map kar sakte ho
- [ ] Infinite loop kaise banta hai aur usse kaise bachna hai, clear hai

---

⭐ **Happy Coding!**