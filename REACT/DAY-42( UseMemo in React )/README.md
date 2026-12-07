# 🧠 `useMemo()` Hook in React — Complete Guide

**`useMemo()`** React ka ek built-in performance optimization Hook hai jo kisi **expensive calculation ke result (value)** ko cache (memoize) karke rakhta hai. Default behavior mein jab bhi component re-render hota hai, uske andar likha saara JavaScript code dubara chalta hai — chahe us calculation ke inputs badle hon ya na badle hon! **`useMemo()`** React ko batata hai ki jab tak dependency array `[deps]` ki values nahi badalti, tab tak **purana cached result hi return karo**, heavy calculation dubara mat chalao.

Is README mein hum **The Problem (Expensive Calculations on Every Render)**, **How `useMemo` Works & Syntax**, **Use Case 1: Heavy Calculations / Large List Filtering**, **Use Case 2: Referential Equality (`React.memo` & `useEffect` ke saath)**, **`useMemo` vs `useCallback` vs `React.memo`**, **When NOT to Use `useMemo`**, **Common Mistakes**, aur **Interview Questions** Hinglish mein detail se samjhenge.

---

## 📚 Table of Contents

1. [What is `useMemo` & What is Memoization?](#-what-is-usememo--what-is-memoization)
2. [Basic Syntax & Mental Model](#-basic-syntax--mental-model)
3. [Use Case 1: Caching Expensive Calculations (Filter / Sort / Math)](#-use-case-1-caching-expensive-calculations-filter--sort--math)
4. [Use Case 2: Maintaining Referential Equality (Objects & Arrays)](#-use-case-2-maintaining-referential-equality-objects--arrays)
5. [`useMemo` vs `useCallback` vs `React.memo`](#-usememo-vs-usecallback-vs-reactmemo)
6. [When to Use vs When NOT to Use `useMemo`](#-when-to-use-vs-when-not-to-use-usememo)
7. [💡 Tips & Best Practices](#-tips--best-practices)
8. [⚠️ Common Mistakes](#-common-mistakes)
9. [🎯 Interview Questions](#-interview-questions)
10. [✅ Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
| :--- | :--- |
| **`useMemo(fn, [deps])`** | Ek function (`fn`) chalata hai aur uski **return value** ko cache karke rakhta hai |
| **Memoization** | Calculation ke answer ko memory mein yaad rakhna taaki same inputs par dubara mehnat na karni pade |
| **Dependency Array `[deps]`** | Sirf tabhi calculation dubara chalegi jab is array ki koi value badlegi |
| **Empty Array `[]`** | Calculation sirf **1 baar** mount par chalegi, har re-render par wahi result milega |
| **Main Use 1** | Heavy calculations (10,000 items filter/sort karna, complex math) ko skip karna |
| **Main Use 2** | Object/Array ka memory reference stable rakhna (`React.memo` aur `useEffect` ke liye) |

---

## 🤔 What is `useMemo` & What is Memoization?

### Memoization kya hai?
Programming mein **Memoization** ka matlab hai kisi function ke output ko cache (save) kar lena. Agar wahi function dubara **same inputs** ke saath call ho, toh calculation dubara karne ke bajaye seedha cached answer de dena.

### React mein Problem kya hoti hai?
Jab bhi ek React component re-render hota hai (jaise koi chhota sa theme toggle ya counter badalne par), toh component function top-to-bottom dubara execute hota hai. Agar uske andar koi heavy loop ya filtering logic likha hai, toh woh **har chhote re-render par dubara chalega** aur UI ko slow (freeze) kar dega!

```
  Without useMemo:
  Theme Toggle ──► Re-render ──► 50,000 items filter again! (Lag 🐢)

  With useMemo:
  Theme Toggle ──► Re-render ──► Inputs same? Return cached list! (Instant ⚡)
```

> 💡 **Simple samjho:** `useMemo` ek **Smart Calculator** ki tarah hai jo apni notebook mein pichhla sawal aur jawab likh leta hai. Agar tum phir se wahi sawal poochho, toh woh dubara hisab lagane ke bajaye seedha notebook se dekh kar jawab bata deta hai!

---

## 🛠️ Basic Syntax & Mental Model

```jsx
import { useMemo } from "react";

const cachedValue = useMemo(() => {
  // Koi bhi heavy calculation ya object/array creation
  return expensiveFunction(a, b);
}, [a, b]); // Jab tak 'a' ya 'b' nahi badlega, cachedValue wahi rahegi
```

### Har part ka matlab

| Part | Kaam |
| :--- | :--- |
| `() => { return ... }` | **Calculation function** — iske andar logic likhte hain aur final result `return` karna zaroori hai |
| `[a, b]` | **Dependency Array** — React purane `a, b` ko naye `a, b` se compare karta hai (`Object.is`) |
| `cachedValue` | Function se return hui **asli value** (number, string, array, object — function nahi!) |

---

## 🚀 Use Case 1: Caching Expensive Calculations (Filter / Sort / Math)

Maan lo tumhare paas ek Products list hai aur saath mein ek Dark/Light theme button bhi hai. Jab user sirf **Theme** badle, toh products ko dubara filter karne ki koi zaroorat nahi hai!

### ❌ Without `useMemo` (Har theme click par slow filtering chalegi):

```jsx
import { useState } from "react";

const allProducts = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  category: i % 2 === 0 ? "Electronics" : "Clothing",
}));

function ProductSearch() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // ❌ Dark mode toggle karne par bhi ye 10,000 items par loop chalega!
  const filteredProducts = allProducts.filter((item) => {
    console.log("Filtering chal raha hai...");
    return item.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div style={{ background: darkMode ? "#222" : "#fff", color: darkMode ? "#fff" : "#000" }}>
      <button onClick={() => setDarkMode(!darkMode)}>Toggle Theme</button>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search product..."
      />
      <p>Total Found: {filteredProducts.length}</p>
    </div>
  );
}
```

### ✅ With `useMemo` (Sirf `search` badalne par filter chalega):

```jsx
import { useState, useMemo } from "react";

function ProductSearch() {
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // ✅ Ab sirf tabhi filter chalega jab 'search' badlega!
  // 'darkMode' badalne par purana cached array turant mil jayega.
  const filteredProducts = useMemo(() => {
    console.log("⚡ Filtering sirf search badalne par chala!");
    return allProducts.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div style={{ background: darkMode ? "#222" : "#fff", color: darkMode ? "#fff" : "#000" }}>
      <button onClick={() => setDarkMode(!darkMode)}>Toggle Theme</button>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search product..."
      />
      <p>Total Found: {filteredProducts.length}</p>
    </div>
  );
}
```

---

## 🔗 Use Case 2: Maintaining Referential Equality (Objects & Arrays)

JavaScript mein do objects ya arrays chahe dikhne mein bilkul same hon, unka **memory reference** alag hota hai:

```js
{ theme: "dark" } === { theme: "dark" }   // false!
[1, 2, 3] === [1, 2, 3]                   // false!
```

Iski wajah se do jagah bugs aate hain:
1. Jab tum kisi **`React.memo` child component** ko object/array prop bhejte ho.
2. Jab tum kisi object/array ko **`useEffect` ke dependency array** mein daalte ho (infinite loop!).

### Example: `React.memo` Child + `useEffect` ke saath `useMemo`

```jsx
import { useState, useMemo, useEffect, memo } from "react";

const UserChart = memo(function UserChart({ options }) {
  console.log("📊 UserChart render hua!");
  return <div>Chart Color: {options.color}</div>;
});

function Dashboard() {
  const [count, setCount] = useState(0);
  const [color, setColor] = useState("blue");

  // ✅ 'chartOptions' ka memory reference tab tak same rahega jab tak 'color' na badle
  const chartOptions = useMemo(() => {
    return { color: color, showGrid: true };
  }, [color]);

  // ✅ Ab ye useEffect har 'count' click par nahi chalega, sirf 'chartOptions' badalne par chalega!
  useEffect(() => {
    console.log("Chart options updated:", chartOptions);
  }, [chartOptions]);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <button onClick={() => setColor("green")}>Change Color</button>
      <UserChart options="{chartOptions}"/>
    </div>
  );
}
```

---

## ⚖️ `useMemo` vs `useCallback` vs `React.memo`

Ye teeno React optimization tools hain, par inke kaam mein ek clear difference hai:

| Feature | `useMemo` | `useCallback` | `React.memo` |
| :--- | :--- | :--- | :--- |
| **Kya cache karta hai?** | Function ki **return value** (number, array, object) | Poore **function ki definition** ko (bina chalaye) | Poore **component ke JSX output** ko |
| **Function execute karta hai?** | ✅ **Haan** — function ko run karke uska result store karta hai | ❌ **Nahi** — function ko store karta hai taaki baad mein call ho sake | Component ko tabhi render karta hai jab props badle hon |
| **Equivalent Relation** | `useMemo(() => fn, deps)` | Bilkul `useCallback(fn, deps)` ke barabar hai! | Component level wrapper (HOC) |
| **Example** | `const total = useMemo(() => calc(a), [a])` | `const handle = useCallback(() => doWork(a), [a])` | `export default React.memo(Card)` |

---

## 🧭 When to Use vs When NOT to Use `useMemo`

### ✅ Kab Use Karein:
1. **Slow / Heavy Calculations:** Jab koi loop, sorting, ya filtering **1ms+ (noticeable time)** le rahi ho (jaise thousands of items process karna).
2. **Prop for `React.memo` Child:** Jab tum kisi memoized child component ko object ya array pass kar rahe ho.
3. **Dependency of Another Hook:** Jab koi object/array kisi `useEffect` ya `useMemo` ke dependency array mein ja raha ho.

### ❌ Kab Use NA Karein:
1. **Simple Calculations:** `const fullName = firstName + " " + lastName` ya `const isAdult = age >= 18` — inpar `useMemo` lagana ulta slow padta hai kyunki React ko function create karne aur dependencies compare karne mein zyada memory lagti hai!
2. **Har Variable par Aankh Band Karke:** Premature optimization code ko ganda aur hard-to-read banata hai.

---

## 💡 Tips & Best Practices

| # | Tip | Detail |
| :--- | :--- | :--- |
| **1** | **Calculation ko Pure rakho** | `useMemo` ke andar API calls, `setState`, ya DOM manipulation (side effects) kabhi mat karo — ye sirf pure calculation ke liye hai. |
| **2** | **`return` keyword mat bhoolna** | Arrow function mein agar `{}` curly braces lagaye hain, toh `return` zaroor likho warna `undefined` cache ho jayega! |
| **3** | **Performance measure karo (`console.time`)** | Agar doubt ho ki calculation sach mein heavy hai ya nahi, toh `console.time("filter")` aur `console.timeEnd("filter")` se time check karo. |
| **4** | **Static objects ko component ke bahar rakho** | Agar kisi object/array mein koi state ya prop use nahi ho raha, toh `useMemo(..., [])` ke bajaye use seedha component function ke bahar `const CONFIG = { ... }` bana do — zero cost! |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
| :--- | :--- | :--- |
| `useMemo` mein `return` bhool jaana:<br>`useMemo(() => { a + b; }, [a, b])` | `useMemo(() => a + b, [a, b])` ya `{ return a + b; }` | Bina `return` ke `cachedValue` hamesha `undefined` milegi! |
| Dependency array mein variable chhod dena:<br>`useMemo(() => items.filter(x => x > min), [items])` | Saari used values daalo:<br>`[items, min]` | `min` badalne par bhi purana cached result dikhta rahega (Stale Closure bug). |
| `useMemo` ke andar API call ya `setState` karna | Side effects ke liye `useEffect` use karo | `useMemo` rendering ke dauran chalta hai; render ke beech side effects bugs aur infinite loops laate hain. |
| Chhoti calculations par `useMemo` lagana:<br>`useMemo(() => a + b, [a, b])` | Normal JS likho:<br>`const sum = a + b;` | `useMemo` khud memory aur dependency comparison ka overhead leta hai. |
| Ye samajhna ki `useMemo` component ka re-render rokta hai | Component re-render rokne ke liye `React.memo` use karo | `useMemo` sirf component ke **andar ki calculation** ko skip karta hai, poore component ke re-render ko nahi. |

---

## 🎯 Interview Questions

### Q1. What is `useMemo` in React and how does it work?
**✅ Answer:**
* `useMemo` is a React Hook that caches (memoizes) the **result of a calculation** between component re-renders.
* It takes two arguments: a calculation function and a dependency array. On subsequent renders, React re-runs the function *only* if one of the dependencies has changed; otherwise, it returns the previously cached value.

**🗣️ Hinglish Explanation:**
`useMemo` ek React Hook hai jo kisi calculation ke output ko cache karke rakhta hai. Jab component re-render hota hai, toh React dependency array check karta hai — agar dependencies nahi badli hain, toh `useMemo` dubara calculation chalane ke bajaye purana saved answer return kar deta hai, jisse app fast rehta hai.

---

### Q2. What is the difference between `useMemo` and `useCallback`?
**✅ Answer:**
* **`useMemo`** executes the provided function and memoizes its **returned value** (e.g., a filtered array, computed number, or object).
* **`useCallback`** does *not* execute the function; it memoizes the **function reference itself** so that the same function instance is preserved across renders (commonly used when passing callbacks to `React.memo` children).

**🗣️ Hinglish Explanation:**
`useMemo` function ko chalakar uske **result (value)** ko cache karta hai, jabki `useCallback` function ko chalaye bina poore **function ke reference** ko cache karta hai. Simple formula: `useCallback(fn, deps)` bilkul `useMemo(() => fn, deps)` ke barabar hota hai.

---

### Q3. Besides expensive calculations, what is the other major use case of `useMemo`?
**✅ Answer:**
* Preserving **referential equality** for objects and arrays across re-renders.
* Since JavaScript compares objects/arrays by reference (`{} !== {}`), wrapping an object/array in `useMemo` prevents unnecessary re-renders in `React.memo` child components and avoids infinite loops when that object/array is listed in a `useEffect` dependency array.

**🗣️ Hinglish Explanation:**
Heavy calculations ke alawa `useMemo` ka doosra sabse bada kaam hai **objects aur arrays ka memory reference stable rakhna**. Har render par naya `{}` ya `[]` banne se `React.memo` child components faltu re-render ho jaate hain aur `useEffect` mein infinite loop lag sakta hai — `useMemo` isse bachata hai.

---

### Q4. Should we wrap every calculation in `useMemo` for maximum performance?
**✅ Answer:**
* **No.** Memoization is not free — React has to allocate memory to store the cached value and run dependency comparisons on every render.
* For fast, simple operations (like string concatenation or basic arithmetic), `useMemo` adds unnecessary overhead and makes code harder to maintain. It should only be used for genuinely expensive computations or referential stability.

**🗣️ Hinglish Explanation:**
Bilkul nahi! `useMemo` free nahi hota — React ko purani value memory mein rakhni padti hai aur har render par dependencies compare karni padti hain. Chhoti calculations (jaise `a + b`) par `useMemo` lagane se performance badhne ke bajaye kam ho sakti hai aur code faltu complex ho jaata hai.

---

## ✅ Revision Checklist

- [ ] `useMemo` kya karta hai (calculation ke **result** ko cache karta hai), clear hai
- [ ] Syntax `useMemo(() => value, [deps])` aur `return` likhna yaad hai
- [ ] Heavy list filtering/sorting mein `useMemo` lagakar faltu work skip kar sakte ho
- [ ] Object/Array props ke reference ko stable rakhne ke liye `React.memo` aur `useEffect` ke saath use kar sakte ho
- [ ] `useMemo`, `useCallback`, aur `React.memo` mein kya fark hai, interview mein explain kar sakte ho
- [ ] Kab `useMemo` use karna chahiye aur kab nahi (premature optimization), samajh aa gaya

---

⭐ **Happy Coding!**