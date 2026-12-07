# 🔁 `useCallback()` Hook in React — Complete Guide

**`useCallback()`** React ka ek built-in performance optimization Hook hai jo kisi **function ki definition (reference)** ko renders ke beech cache (memoize) karke rakhta hai. Default behavior mein jab bhi component re-render hota hai, uske andar likhe saare functions dubara naye memory reference par bante hain — jisse `React.memo` child components faltu re-render hote hain aur `useEffect` mein functions pass karne par infinite loop lag sakta hai! **`useCallback()`** React ko batata hai ki jab tak dependency array `[deps]` ki values nahi badalti, tab tak **wahi purana function reference return karo**.

Is README mein hum **The Problem (Function Re-creation on Every Render)**, **How `useCallback` Works & Syntax**, **Use Case 1: Passing Callbacks to `React.memo` Child Components**, **Use Case 2: Functions Inside `useEffect` Dependencies**, **Functional State Updates (`prev => ...`) se Dependency Kam Karna**, **`useCallback` vs `useMemo` vs `React.memo`**, **Common Mistakes**, aur **Interview Questions** Hinglish mein detail se samjhenge.

---

## 📚 Table of Contents

1. [What is `useCallback` & Why Do We Need It?](#-what-is-usecallback--why-do-we-need-it)
2. [Basic Syntax & Mental Model](#-basic-syntax--mental-model)
3. [Use Case 1: Preventing Child Re-renders (`React.memo` + `useCallback`)](#-use-case-1-preventing-child-re-renders-reactmemo--usecallback)
4. [Use Case 2: Stabilizing Functions in `useEffect` Dependencies](#-use-case-2-stabilizing-functions-in-useeffect-dependencies)
5. [Pro Trick: Functional State Updates (`prev => ...`) with `useCallback`](#-pro-trick-functional-state-updates-prev---with-usecallback)
6. [`useCallback` vs `useMemo` vs `React.memo`](#-usecallback-vs-usememo-vs-reactmemo)
7. [When to Use vs When NOT to Use `useCallback`](#-when-to-use-vs-when-not-to-use-usecallback)
8. [💡 Tips & Best Practices](#-tips--best-practices)
9. [⚠️ Common Mistakes](#-common-mistakes)
10. [🎯 Interview Questions](#-interview-questions)
11. [✅ Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
| :--- | :--- |
| **`useCallback(fn, [deps])`** | Ek function (`fn`) ke **reference** ko renders ke beech cache karke rakhta hai (bina use chalaye) |
| **Function Reference Trap** | JavaScript mein har render par `() => {}` ek naye memory address par banta hai (`fn1 !== fn2`) |
| **Dependency Array `[deps]`** | Sirf tabhi naya function banega jab is array ki koi value badlegi |
| **Empty Array `[]`** | Function sirf **1 baar** mount par banega, har re-render par wahi exact reference milega |
| **Main Use 1** | `React.memo` se wrapped child components ko function props bhejte waqt faltu re-render rokna |
| **Main Use 2** | Jab koi function `useEffect` ke dependency array mein ho, toh infinite loop rokna |

---

## 🤔 What is `useCallback` & Why Do We Need It?

JavaScript mein functions bhi **Objects** hote hain. Jab ek React component re-render hota hai, toh uske andar likhe saare functions dubara create hote hain aur unhe **naya memory address** milta hai:

```js
// Render 1 par bana function:
const handleClick1 = () => console.log("Hi");

// Render 2 par bana bilkul wahi function:
const handleClick2 = () => console.log("Hi");

console.log(handleClick1 === handleClick2); // false! (Alag memory references)
```

### Problem kya aati hai?
1. Agar tumne kisi Child component ko `React.memo` se optimize kiya hai aur use prop mein `onClick={handleClick}` bhej rahe ho, toh har Parent render par `handleClick` ka reference badalne se **`React.memo` fail ho jaata hai** aur Child har baar re-render hota hai!
2. Agar tum kisi function ko `useEffect(() => { fetchData(); }, [fetchData])` mein daalte ho, toh har render par naya `fetchData` banne se **`useEffect` infinite loop** mein chala jaata hai!

```
  Without useCallback:
  Parent Re-renders ──► New handleClick created (0x999) ──► Memoized Child sees new prop ──► Re-renders! ❌

  With useCallback:
  Parent Re-renders ──► Same handleClick reused (0x111) ──► Memoized Child sees same prop ──► Skipped! ⚡
```

> 💡 **Simple samjho:** `useCallback` ek **Function Locker** ki tarah hai. Pehli baar function bankar locker mein rakh diya jaata hai. Jab tak dependency nahi badalti, har re-render par React wahi purana function locker se nikaal kar de deta hai — naya function nahi banata!

---

## 🛠️ Basic Syntax & Mental Model

```jsx
import { useCallback } from "react";

const cachedFunction = useCallback(() => {
  // Function ka logic yahan likho
  doSomething(a, b);
}, [a, b]); // Jab tak 'a' ya 'b' nahi badlega, cachedFunction ka reference same rahega
```

### Har part ka matlab

| Part | Kaam |
| :--- | :--- |
| `() => { ... }` | **Callback function** jise cache karna hai (ye abhi execute nahi hoga, sirf store hoga) |
| `[a, b]` | **Dependency Array** — jab `a` ya `b` badlega tabhi naya function reference banega |
| `cachedFunction` | Wahi **memoized function** jise tum `onClick`, `onChange`, ya `useEffect` mein pass karoge |

---

## 🚀 Use Case 1: Preventing Child Re-renders (`React.memo` + `useCallback`)

Ye `useCallback` ka sabse common use-case hai. Yaad rakho: **`useCallback` akele child re-render nahi rokta — use `React.memo` child ke saath jodi banakar use karte hain!**

### Complete Working Example:

```jsx
import { useState, useCallback, memo } from "react";

// 1. Child ko React.memo se wrap kiya
const ExpensiveButton = memo(function ExpensiveButton({ onIncrement, label }) {
  console.log(`🔘 "${label}" button render hua!`);
  return <button onClick={onIncrement}>{label}</button>;
});

function CounterApp() {
  const [count, setCount] = useState(0);
  const [darkTheme, setDarkTheme] = useState(false);

  // 2. Function ko useCallback mein wrap kiya taaki reference stable rahe
  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []); // Empty array: ye function kabhi dubara nahi banega!

  return (
    <div style={{ background: darkTheme ? "#222" : "#fff", color: darkTheme ? "#fff" : "#000" }}>
      <h2>Count: {count}</h2>

      {/* Theme toggle karne par Parent render hoga, par ExpensiveButton SKIP hoga! */}
      <button onClick={() => setDarkTheme(!darkTheme)}>Toggle Theme</button>

      <ExpensiveButton label="Increase Count" onIncrement="{handleIncrement}"/>
    </div>
  );
}

export default CounterApp;
```

### Flow samjho:
1. User **Toggle Theme** dabata hai → `darkTheme` badalta hai → `CounterApp` re-render hota hai.
2. `useCallback` ki wajah se `handleIncrement` ka memory reference bilkul wahi purana rehta hai.
3. `ExpensiveButton` (`React.memo`) dekhta hai ki `label` aur `onIncrement` dono same hain — isliye woh **re-render nahi hota**!

---

## 🔗 Use Case 2: Stabilizing Functions in `useEffect` Dependencies

Jab tum kisi API call function ko component ke andar banate ho aur use `useEffect` ke dependency array mein daalte ho, toh `useCallback` infinite loop se bachata hai:

```jsx
import { useState, useEffect, useCallback } from "react";

function UserPosts({ userId }) {
  const [posts, setPosts] = useState([]);

  // ✅ 'fetchPosts' ka reference tab tak nahi badlega jab tak 'userId' na badle
  const fetchPosts = useCallback(async () => {
    const res = await fetch(`[https://jsonplaceholder.typicode.com/posts?userId=$](https://jsonplaceholder.typicode.com/posts?userId=$){userId}`);
    const data = await res.json();
    setPosts(data);
  }, [userId]);

  // ✅ Safe to put 'fetchPosts' in dependency array (No infinite loop!)
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <div>
      <h3>Total Posts: {posts.length}</h3>
      {/* Refresh button par bhi wahi function reuse kar sakte hain! */}
      <button onClick={fetchPosts}>🔄 Refresh Posts</button>
    </div>
  );
}
```

---

## ⚡ Pro Trick: Functional State Updates (`prev => ...`) with `useCallback`

Agar tum `useCallback` ke andar state update kar rahe ho, toh state variable ko dependency array mein daalne ke bajaye **Functional Update (`prev => ...`)** use karo. Isse dependency array `[]` khali rahega aur function kabhi recreate nahi hoga!

```jsx
// ❌ Isme har baar 'todos' badalne par handleAddTodo naya banega:
const handleAddTodo = useCallback(
  (text) => {
    setTodos([...todos, { id: Date.now(), text }]);
  },
  [todos]
);

// ✅ Pro Way: Functional update use karo — dependency array [] khali rahega!
const handleAddTodo = useCallback((text) => {
  setTodos((prevTodos) => [...prevTodos, { id: Date.now(), text }]);
}, []);
```

---

## ⚖️ `useCallback` vs `useMemo` vs `React.memo`

| Feature | `useCallback` | `useMemo` | `React.memo` |
| :--- | :--- | :--- | :--- |
| **Kya cache karta hai?** | Poore **Function ki definition (reference)** ko | Function ko chalakar uski **return value** ko | Poore **Component ke JSX output** ko |
| **Function run karta hai?** | ❌ **Nahi** (sirf function store karta hai) | ✅ **Haan** (turant run karke value nikalta hai) | Component tabhi run hota hai jab props badle hon |
| **Equivalent Formula** | `useCallback(fn, deps)` | `useMemo(() => fn, deps)` ke barabar hota hai! | Higher-Order Component (`memo(Comp)`) |
| **Kab use karein?** | Child component ko callback prop bhejne ya `useEffect` mein function dene par | Heavy calculation skip karne ya object/array reference stable rakhne par | Pure child component ke faltu re-renders rokne par |

---

## 🧭 When to Use vs When NOT to Use `useCallback`

### ✅ Kab Use Karein:
1. **Prop to `React.memo` Child:** Jab tum function ko ek `React.memo`-wrapped child component mein pass kar rahe ho.
2. **Dependency in `useEffect` / `useMemo`:** Jab woh function kisi `useEffect` ya doosre hook ke dependency array mein ja raha ho.
3. **Custom Hooks se Function Return karte waqt:** Jab tum apna Custom Hook bana rahe ho (jaise `useToggle` ya `useCounter`), toh return kiye jaane wale functions ko `useCallback` mein wrap karna best practice hai taaki hook use karne wale components safe rahein!

### ❌ Kab Use NA Karein:
1. **Normal HTML Elements par:** `<button onClick={handleClick}>` — normal DOM tags (`<button>`, `<input>`, `<div>`) par `useCallback` lagane ka **koi fayda nahi** hota!
2. **Non-Memoized Child Components par:** Agar Child component par `React.memo` **nahi** laga hai, toh parent render hone par Child waise bhi re-render hoga — `useCallback` lagana bekar hai!

---

## 💡 Tips & Best Practices

| # | Tip | Detail |
| :--- | :--- | :--- |
| **1** | **`React.memo` ke saath hi asar dikhata hai** | Prop pass karte waqt `useCallback` tabhi kaam aayega jab receiving child component `React.memo` se wrapped ho. |
| **2** | **Functional state updates (`prev => ...`) use karo** | `setState(prev => ...)` likhne se state ko dependency array mein daalne ki zaroorat khatam ho jaati hai. |
| **3** | **Custom Hooks mein hamesha lagao** | Agar tum koi reusable Custom Hook likh rahe ho jo functions return karta hai, toh un functions ko `useCallback` mein wrap karo. |
| **4** | **Har `onClick` par mat thopo** | Simple buttons aur non-memoized components par `useCallback` mat lagao — function recreate karna JavaScript mein nanoseconds ka kaam hai, jabki `useCallback` memory aur comparison cost leta hai. |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
| :--- | :--- | :--- |
| `useCallback` lagaya par Child par `React.memo` nahi lagaya | Child ko `React.memo(Child)` se wrap karo | Bina `React.memo` ke parent render hote hi child har haal mein re-render hoga. |
| Normal `<button>` ke `onClick` ke liye `useCallback` lagana | Simple inline function ya normal function use karo | Native HTML `<button>` React component nahi hai; ispar memoization ka koi impact nahi hota. |
| Dependency array mein variable chhod dena:<br>`useCallback(() => console.log(count), [])` | `[count]` daalo ya functional update use karo | `count` hamesha purani initial value (`0`) hi print karega (**Stale Closure Bug**). |
| `useCallback` ke andar function call kar dena:<br>`useCallback(handleClick(), [])` | Function pass karo (call mat karo):<br>`useCallback(() => handleClick(), [])` | Call karne se function render ke dauran hi chal jayega aur uski return value store hogi. |
| `useCallback` aur `useMemo` mein confuse hona | Function store karna = `useCallback`<br>Value store karna = `useMemo` | `useCallback(fn, deps)` function return karta hai; `useMemo(fn, deps)` function ka output return karta hai. |

---

## 🎯 Interview Questions

### Q1. What is `useCallback` in React and why is it used?
**✅ Answer:**
* `useCallback` is a React Hook that memoizes a **function definition (reference)** between re-renders.
* In JavaScript, functions are recreated with a new memory reference on every render. `useCallback` preserves the same function reference unless its dependencies change, preventing unnecessary re-renders in `React.memo` child components and avoiding infinite loops in `useEffect`.

**🗣️ Hinglish Explanation:**
`useCallback` ek Hook hai jo kisi function ke memory reference ko renders ke beech cache karke rakhta hai. React mein har re-render par functions dubara bante hain jisse unka reference badal jaata hai. `useCallback` use karne se jab tak dependency nahi badalti, wahi purana function reference milta hai — jisse `React.memo` child components faltu re-render nahi hote.

---

### Q2. Does `useCallback` prevent a function from being recreated on every render?
**✅ Answer:**
* **Technically, no — the inline function expression is still created in JS memory**, passed to `useCallback`, and then **ignored/discarded** by React if the dependencies haven't changed, returning the **previously cached function reference** instead.
* Its main benefit is **referential equality** (keeping the same reference across renders), not saving the tiny CPU cost of creating a function object.

**🗣️ Hinglish Explanation:**
Bahut achha tricky interview question! JavaScript mein function expression toh har render par banta hai, par `useCallback` us naye function ko ignore karke **purana cached reference** return kar deta hai (agar dependencies same hon). Iska asli fayda CPU bachana nahi balki **reference same rakhna** hai taaki `React.memo` aur `useEffect` break na hon.

---

### Q3. What is the exact relationship between `useCallback` and `useMemo`?
**✅ Answer:**
* `useCallback(fn, deps)` is completely equivalent to `useMemo(() => fn, deps)`.
* `useMemo` invokes the function and caches its return value, whereas `useCallback` caches the function itself without invoking it.

**🗣️ Hinglish Explanation:**
`useCallback(fn, deps)` aur `useMemo(() => fn, deps)` andar se bilkul ek hi cheez hain! `useMemo` function ko chalakar uska answer cache karta hai, jabki `useCallback` poore function ko bina chalaye cache karta hai.

---

### Q4. Why is using `useCallback` without `React.memo` usually pointless for child props?
**✅ Answer:**
* In React, when a parent component re-renders, all of its child components re-render by default regardless of whether their props changed.
* Unless the child component is wrapped in `React.memo` (which checks if props changed before re-rendering), stabilizing a callback prop with `useCallback` will not stop the child from re-rendering.

**🗣️ Hinglish Explanation:**
React ka default rule hai ki parent render hoga toh saare child components render honge — chahe props same hon ya alag! Isliye agar child component par `React.memo` nahi laga hai, toh parent mein `useCallback` lagane se child ka re-render nahi rukega. Dono ko saath mein use karna padta hai.

---

## ✅ Revision Checklist

- [ ] `useCallback` function ke **reference** ko cache karta hai (function ko execute nahi karta), clear hai
- [ ] JavaScript mein `(() => {}) === (() => {})` `false` hota hai, ye concept samajh aa gaya
- [ ] `React.memo` child component ke saath `useCallback` lagakar faltu re-renders rok sakte ho
- [ ] `useEffect` dependency array mein function dene ke liye `useCallback` use kar sakte ho
- [ ] Functional state updates (`setState(prev => ...)`) lagakar dependency array ko clean rakh sakte ho
- [ ] `useCallback`, `useMemo`, aur `React.memo` mein kya fark hai, interview mein explain kar sakte ho
- [ ] Kab `useCallback` use karna chahiye aur kab nahi, pata hai

---

⭐ **Happy Coding!**