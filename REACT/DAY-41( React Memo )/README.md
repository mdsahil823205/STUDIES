# ⚡ `React.memo` (`memo`) in React — Complete Guide

**`React.memo`** React ka ek built-in **Higher-Order Component (HOC)** hai jo component ke re-renders ko optimize karne ke kaam aata hai. Default behavior mein jab bhi kisi Parent component ki state badalti hai, toh uske **saare Child components bhi re-render** ho jaate hain — chahe un child components ke props badle hon ya na badle hon! **`React.memo`** child component ko wrap karke React ko batata hai ki agar **props same hain, toh is component ko dubara render mat karo** (purana cached result hi use kar lo).

Is README mein hum **The Problem (Unnecessary Re-renders)**, **How `React.memo` Works**, **Basic Syntax & Working Example**, **Object/Array & Function Props Trap (`useMemo` + `useCallback` ka combo)**, **Custom Comparison Function (`arePropsEqual`)**, **`React.memo` vs `useMemo` vs `useCallback`**, **Common Mistakes**, aur **Interview Questions** Hinglish mein detail se samjhenge.

---

## 📚 Table of Contents

1. [The Problem: Unnecessary Child Re-renders](#-the-problem-unnecessary-child-re-renders)
2. [What is `React.memo` & How Does It Work?](#-what-is-reactmemo--how-does-it-work)
3. [Basic Syntax & Working Example](#-basic-syntax--working-example)
4. [The Biggest Trap: Object, Array & Function Props](#-the-biggest-trap-object-array--function-props)
5. [Custom Comparison Function (`arePropsEqual`)](#-custom-comparison-function-arepropsequal)
6. [`React.memo` vs `useMemo` vs `useCallback`](#-reactmemo-vs-usememo-vs-usecallback)
7. [When to Use vs When NOT to Use `React.memo`](#-when-to-use-vs-when-not-to-use-reactmemo)
8. [💡 Tips & Best Practices](#-tips--best-practices)
9. [⚠️ Common Mistakes](#-common-mistakes)
10. [🎯 Interview Questions](#-interview-questions)
11. [✅ Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
| :--- | :--- |
| **`React.memo(Component)`** | Ek Higher-Order Component jo component ko tabhi re-render karta hai jab uske **props badle hon** |
| **Memoization** | Pichhle render ke output ko memory mein cache karke rakhna taaki same input par dubara mehnat na karni pade |
| **Shallow Comparison** | `React.memo` purane aur naye props ko `Object.is` (shallow check) se compare karta hai |
| **Internal State / Context** | Props same hone par bhi agar component ki **apni `useState`** ya **`useContext`** badle, toh component re-render hoga |
| **Best Combo** | `React.memo` (component) + `useCallback` (function props) + `useMemo` (object/array props) |

---

## 😩 The Problem: Unnecessary Child Re-renders

React ka default rule hai: **"Jab Parent render hota hai, toh uske andar ke saare Children bhi render hote hain."**

```jsx
import { useState } from "react";

function Child({ name }) {
  console.log("👶 Child render hua!");
  return <h3>Hello, {name}!</h3>;
}

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase Count</button>

      {/* 'name' prop hamesha "Sahil" hi hai, phir bhi har button click par Child render hoga! */}
      <Child name="Sahil"/>
    </div>
  );
}
```

### Yahan kya galat ho raha hai?
1. User **Increase Count** button dabata hai → `Parent` ka `count` badalta hai.
2. `Child` ko `count` se koi matlab nahi hai, uska prop `name="Sahil"` bilkul wahi hai.
3. Phir bhi har click par `👶 Child render hua!` print hoga! Agar `Child` ek bada list, chart, ya heavy table hai, toh app slow (laggy) ho jayega.

---

## 🤔 What is `React.memo` & How Does It Work?

**`React.memo`** (React v16.6+ mein introduce hua) ek **Memoization** wrapper hai. Jab tum kisi component ko `memo(...)` se wrap karte ho:

```
  Parent Re-renders
         │
         ▼
  ┌─────────────────────────────────────────┐
  │         React.memo(Child)               │
  │  Compare: prevProps === nextProps ?     │
  │   • YES (Same)   ──► Skip Render! ⚡    │  ◄── Purana cached JSX reuse!
  │   • NO (Changed) ──► Re-render Child 🔄 │  ◄── Naye props ke saath render!
  └─────────────────────────────────────────┘
```

> 💡 **Simple samjho:** `React.memo` ek **Security Guard** ki tarah hai jo `Child` component ke darwaze par khada rehta hai. Jab bhi Parent re-render hota hai, Guard check karta hai — *"Kya koi naya prop aaya hai?"* Agar props bilkul purane wale hain, toh Guard andar jaane hi nahi deta aur purana result dikha deta hai!

---

## 🛠️ Basic Syntax & Working Example

Tum `memo` ko React se directly import karke component ko wrap kar sakte ho:

```jsx
import { useState, memo } from "react";

// 1. Child component ko memo() mein wrap kar diya
const Child = memo(function Child({ name }) {
  console.log("👶 Child render hua!");
  return <h3>Hello, {name}!</h3>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [userName, setUserName] = useState("Sahil");

  return (
    <div>
      <h2>Count: {count}</h2>
      {/* Is button se sirf Parent render hoga, Child SKIP hoga! */}
      <button onClick={() => setCount(count + 1)}>Increase Count</button>

      {/* Is button se 'userName' prop badlega, tabhi Child re-render hoga! */}
      <button onClick={() => setUserName("Rahul")}>Change Name</button>

      <Child name="{userName}"/>
    </div>
  );
}

export default Parent;
```

### Export karte waqt wrap karne ka tareeka (Most Common):

```jsx
function ProductCard({ title, price }) {
  return (
    <div>
      <h4>{title}</h4>
      <p>₹{price}</p>
    </div>
  );
}

export default React.memo(ProductCard);
```

---

## 🪤 The Biggest Trap: Object, Array & Function Props

`React.memo` props ko **Shallow Comparison (`Object.is`)** se check karta hai:
* **Primitive values** (`string`, `number`, `boolean`): Value compare hoti hai (`"Sahil" === "Sahil"` → `true` ✅).
* **Non-Primitive values** (`object`, `array`, `function`): **Memory Reference** compare hota hai!

JavaScript mein har render par naya object `{}` ya naya function `() => {}` ek **naye memory address** par banta hai:

```js
{ a: 1 } === { a: 1 }           // false! (Alag memory reference)
(() => {}) === (() => {})       // false! (Alag memory reference)
```

### ❌ Trap Example (Jahan `React.memo` fail ho jaata hai):

```jsx
const Child = memo(function Child({ onClick, config }) {
  console.log("👶 Child phir se render ho gaya!");
  return <button onClick={onClick}>{config.label}</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  // ❌ Har render par naya object aur naya function ban raha hai!
  const config = { label: "Click Me" };
  const handleClick = () => console.log("Clicked!");

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {/* Props dikhne mein same hain, par reference badalne se Child har baar render hoga! */}
      <Child config="{config}" onClick="{handleClick}"/>
    </div>
  );
}
```

### ✅ Solution: `useMemo` + `useCallback` ke saath use karo!

```jsx
import { useState, useMemo, useCallback, memo } from "react";

const Child = memo(function Child({ onClick, config }) {
  console.log("👶 Child ab sirf 1 baar render hoga!");
  return <button onClick={onClick}>{config.label}</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  // ✅ Object ka reference freeze kiya
  const config = useMemo(() => ({ label: "Click Me" }), []);

  // ✅ Function ka reference freeze kiya
  const handleClick = useCallback(() => {
    console.log("Clicked!");
  }, []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      <Child config="{config}" onClick="{handleClick}"/>
    </div>
  );
}
```

---

## 🔧 Custom Comparison Function (`arePropsEqual`)

By default `React.memo` saare props ko shallow compare karta hai. Lekin agar tum khud control karna chahte ho ki **kin props ke badalne par re-render ho aur kin par nahi**, toh 2nd argument mein ek custom comparison function pass kar sakte ho:

```jsx
import { memo } from "react";

function MovieCard({ title, rating, lastUpdated }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>Rating: ⭐ {rating}</p>
    </div>
  );
}

// Custom comparator: true return karega toh render SKIP hoga, false par RE-RENDER hoga!
function arePropsEqual(prevProps, nextProps) {
  return (
    prevProps.title === nextProps.title &&
    prevProps.rating === nextProps.rating
    // 'lastUpdated' ko jaan-boojh kar ignore kar diya!
  );
}

export default memo(MovieCard, arePropsEqual);
```

> ⚠️ **Dhyan do:** `arePropsEqual` bilkul `shouldComponentUpdate` ka **ulta** return karta hai:
> * `true` = Props equal hain → **Re-render MAT karo (Skip)**
> * `false` = Props alag hain → **Re-render KARO**

---

## ⚖️ `React.memo` vs `useMemo` vs `useCallback`

Ye teeno React optimization tools hain, par teeno alag cheezon ko cache (memoize) karte hain:

| Feature | `React.memo` | `useMemo` | `useCallback` |
| :--- | :--- | :--- | :--- |
| **Kya hai?** | Higher-Order Component (HOC) | React Hook | React Hook |
| **Kya cache karta hai?** | Poore **Component ke rendered JSX** ko | Kisi **heavy calculation ki return value** (number, array, object) ko | Kisi **Function ki definition (reference)** ko |
| **Kahan lagate hain?** | Component ke bahar (`export default memo(Comp)`) | Component ke andar (`const val = useMemo(...)`) | Component ke andar (`const fn = useCallback(...)`) |
| **Kab chalta hai?** | Jab component ke **props** badalte hain | Jab dependency array `[deps]` ki value badalti hai | Jab dependency array `[deps]` ki value badalti hai |

---

## 🧭 When to Use vs When NOT to Use `React.memo`

### ✅ Kab Use Karein:
* Component **pure** hai (same props dene par hamesha same UI dikhata hai).
* Component **bahut baar re-render** hota hai (jaise parent mein typing ya timer chal raha hai) aur uske props aksar same rehte hain.
* Component **heavy** hai (badi lists, charts, complex SVG, ya slow rendering components).

### ❌ Kab Use NA Karein:
* Component ke props **har render par badalte hi rehte hain** (memoization ka comparison overhead faltu lagega).
* Component bahut chhota aur light hai (jaise simple `<Button />` ya `<Badge />` — React ka normal render props compare karne se zyada fast hota hai!).
* Component `children` prop leta hai (kyunki `<MemoComp><span>Hi</span></MemoComp>` mein `children` har baar naya JSX object banta hai!).

---

## 💡 Tips & Best Practices

| # | Tip | Detail |
| :--- | :--- | :--- |
| **1** | **Pehle measure karo, phir optimize** | Har component par aankh band karke `React.memo` mat lagao. React DevTools Profiler se dekho ki kaunsa component sach mein slow hai. |
| **2** | **Primitive props bhejne ki koshish karo** | Poora `user` object bhejne ke bajaye `name={user.name}` aur `age={user.age}` bhejo — primitive values bina `useMemo` ke directly compare ho jaati hain! |
| **3** | **State ko neeche push karo (State Colocation)** | Agar koi state sirf ek chhote hisse ko chahiye, toh use Parent mein rakhne ke bajaye usi child component mein rakh do — `React.memo` ki zaroorat hi nahi padegi! |
| **4** | **Component ke andar `memo()` mat call karo** | Hamesha component ke bahar top-level par `memo(MyComp)` banao, warna har render par naya component banega aur state reset ho jayegi. |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
| :--- | :--- | :--- |
| `memo(Child)` lagaya par parent se inline arrow function bheja:<br>`<Child onClick={() => doSomething()} />` | Parent mein `useCallback` lagao:<br>`const handle = useCallback(() => doSomething(), []);` | Inline arrow function har render par naya reference banata hai, jisse `React.memo` bypass ho jaata hai. |
| Inline object/array prop bhejna:<br>`<Child items={[1, 2, 3]} />` | `useMemo` se array/object cache karo ya bahar constant banao | `[1, 2, 3] === [1, 2, 3]` JavaScript mein `false` hota hai. |
| `<MemoWrapper><p>Hello</p></MemoWrapper>` | `children` ke saath `React.memo` avoid karo (ya `children` ko `useMemo` mein rakho) | `<p>Hello</p>` ek JSX object hai jo parent ke har render par naya reference banata hai. |
| Ye sochna ki `React.memo` component ki apni `useState` ya `useContext` badalne par bhi render rokega | Internal state/context badalne par component **hamesha** re-render hoga | `React.memo` sirf **parent se aane wale props** ke badlav ko check karta hai, internal state ko nahi. |
| Custom comparator `arePropsEqual` mein `true`/`false` ulta likh dena | Yaad rakho: `true` = skip render, `false` = re-render | Ulta return karne par component kabhi update hi nahi hoga (frozen UI bug). |

---

## 🎯 Interview Questions

### Q1. What is `React.memo` and how does it improve performance?
**✅ Answer:**
* `React.memo` is a Higher-Order Component (HOC) that memoizes a functional component.
* When a parent component re-renders, React skips re-rendering the `React.memo`-wrapped child if its props have not changed (verified via shallow comparison using `Object.is`), reusing the last rendered result instead.

**🗣️ Hinglish Explanation:**
`React.memo` ek Higher-Order Component hai jo kisi functional component ke output ko cache kar leta hai. Jab parent component re-render hota hai, toh React check karta hai ki child ke props badle hain ya nahi. Agar props bilkul same hain, toh child component re-render nahi hota aur purana result hi dikh jaata hai — jisse performance fast hoti hai.

---

### Q2. Why does `React.memo` fail when passing functions or objects as props, and how do you fix it?
**✅ Answer:**
* `React.memo` performs a **shallow comparison** of props. In JavaScript, functions, objects, and arrays are compared by reference, and every re-render of the parent creates brand-new references for inline functions/objects.
* To fix this, wrap function props in **`useCallback`** and object/array props in **`useMemo`** in the parent component so their references stay stable across renders.

**🗣️ Hinglish Explanation:**
`React.memo` props ko shallow comparison se check karta hai. JavaScript mein objects aur functions ka memory reference check hota hai, aur parent ke har render par naya object ya arrow function naye address par banta hai. Isliye `React.memo` ko lagta hai ki prop badal gaya! Ise fix karne ke liye parent mein function ke liye `useCallback` aur object/array ke liye `useMemo` lagate hain.

---

### Q3. Will a `React.memo` component re-render if its own `useState` or `useContext` updates?
**✅ Answer:**
* **Yes.** `React.memo` only prevents re-renders triggered by a parent re-rendering with unchanged props.
* If the memoized component's own internal state (`useState`/`useReducer`) changes or a Context (`useContext`) it consumes updates, it will still re-render normally.

**🗣️ Hinglish Explanation:**
Haan, bilkul re-render hoga! `React.memo` sirf parent ke re-render hone par faltu child re-render ko rokta hai (jab props same hon). Agar component ki khud ki `useState` badle ya woh kisi `useContext` se juda ho aur context ki value badle, toh component normal tareeke se re-render hoga.

---

### Q4. What is the difference between `React.memo` and `useMemo`?
**✅ Answer:**
* **`React.memo`** is an HOC that wraps an entire component to skip re-rendering when its props haven't changed.
* **`useMemo`** is a Hook used *inside* a component to cache the return value of an expensive calculation (or maintain referential equality of an object/array) between renders.

**🗣️ Hinglish Explanation:**
`React.memo` poore component ko wrap karta hai taaki props same hone par component dubara render na ho. Jabki `useMemo` ek Hook hai jo component ke andar kisi heavy calculation ke result (ya object/array reference) ko cache karne ke kaam aata hai.

---

## ✅ Revision Checklist

- [ ] Default React behavior (Parent render → saare Children render) aur `React.memo` ise kaise rokta hai, clear hai
- [ ] `React.memo` shallow comparison (`Object.is`) karta hai, ye yaad hai
- [ ] Component ko `React.memo` se wrap karke export kar sakte ho
- [ ] Object/Array/Function props pass karne par `React.memo` kyun fail hota hai, aur `useMemo` + `useCallback` se kaise fix karte hain, pata hai
- [ ] Custom comparison function `arePropsEqual(prevProps, nextProps)` (`true` = skip, `false` = render) likh sakte ho
- [ ] `React.memo`, `useMemo`, aur `useCallback` mein kya fark hai, interview mein explain kar sakte ho
- [ ] Kab `React.memo` use karna chahiye aur kab nahi, samajh aa gaya

---

⭐ **Happy Coding!**