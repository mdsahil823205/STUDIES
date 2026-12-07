# 🪝 Custom Hooks in React (`use...`) — Complete Guide

**Custom Hooks** React mein **stateful logic ko reuse** karne ka sabse clean aur modern tareeka hai. Jab ek hi logic (jaise API data fetching, `localStorage` sync, form handling, window resize, ya debouncing) multiple components mein baar-baar likhna pad raha ho, tab hum us logic ko ek custom function mein nikaal kar apna khud ka Hook bana lete hain — jiska naam hamesha **`use`** se shuru hota hai (e.g., `useFetch`, `useLocalStorage`, `useDebounce`).

Is README mein hum **Custom Hook kya hai**, **Rules of Hooks**, **Basic Custom Hook (`useToggle` & `useCounter`)**, **Real-World Custom Hooks** (`useFetch` API Hook, `useLocalStorage`, `useDebounce`), **Custom Hooks vs Normal Utility Functions**, **Common Mistakes**, aur **Interview Questions** Hinglish mein detail se samjhenge.

---

## 📚 Table of Contents

1. [What is a Custom Hook & Why Use It?](#-what-is-a-custom-hook--why-use-it)
2. [Rules of Custom Hooks (Very Important)](#-rules-of-custom-hooks-very-important)
3. [Basic Example 1: `useToggle` Hook](#-basic-example-1-usetoggle-hook)
4. [Basic Example 2: `useCounter` Hook](#-basic-example-2-usecounter-hook)
5. [Real-World Example 1: `useFetch` (Reusable API Fetching)](#-real-world-example-1-usefetch-reusable-api-fetching)
6. [Real-World Example 2: `useLocalStorage` (Persistent State)](#-real-world-example-2-uselocalstorage-persistent-state)
7. [Real-World Example 3: `useDebounce` (Search Optimization)](#-real-world-example-3-usedebounce-search-optimization)
8. [Custom Hook vs Normal JS Function vs Component](#-custom-hook-vs-normal-js-function-vs-component)
9. [💡 Tips & Best Practices](#-tips--best-practices)
10. [⚠️ Common Mistakes](#-common-mistakes)
11. [🎯 Interview Questions](#-interview-questions)
12. [✅ Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
| :--- | :--- |
| **Custom Hook** | Ek JavaScript function jiska naam `use` se shuru hota hai aur jo andar React hooks (`useState`, `useEffect`) use karta hai |
| **Main Purpose** | Components ke beech **logic reuse** karna (bina duplicate code ya Wrapper Hell ke) |
| **Naming Rule** | Hamesha `use` prefix zaroori hai (e.g., `useFetch`, `useAuth`, `useOnlineStatus`) |
| **State Isolation** | Har component jo same Custom Hook call karta hai, use **apni alag independent state** milti hai |
| **Return Value** | Kuch bhi return kar sakte ho — single value, array `[val, setVal]`, ya object `{ data, loading, error }` |

---

## 🤔 What is a Custom Hook & Why Use It?

React mein built-in hooks hain jaise `useState`, `useEffect`, `useRef`, `useContext`. Jab hum in built-in hooks ko milakar apna ek reusable function banate hain, use **Custom Hook** kehte hain.

### Problem (Bina Custom Hook ke):
Maan lo tumhare paas `UsersPage` aur `PostsPage` do components hain. Dono mein API se data fetch karne ke liye same 15 line ka `useState` (`data`, `loading`, `error`) aur `useEffect` likhna pad raha hai:

```
UsersPage.jsx  ──►  useState + useEffect (Fetch Logic)  ──►  Repeated Code!
PostsPage.jsx  ──►  useState + useEffect (Fetch Logic)  ──►  Repeated Code!
```

### Solution (Custom Hook `useFetch` ke saath):

```
                    ┌──────────────────────────────┐
                    │       useFetch(url)          │  ◄── Logic ek hi jagah!
                    │  (useState + useEffect)      │
                    └──────────────┬───────────────┘
                         ┌─────────┴─────────┐
                         ▼                   ▼
                  UsersPage.jsx        PostsPage.jsx  ◄── Sirf 1 line mein use!
```

> 💡 **Simple samjho:** Normal component **UI (JSX)** reuse karne ke liye hota hai, jabki Custom Hook **Logic (State + Effects)** reuse karne ke liye hota hai!

---

## 📏 Rules of Custom Hooks (Very Important)

Custom Hooks par bhi React ke saare **Rules of Hooks** apply hote hain:

1. **Naam `use` se shuru hona chahiye:** Jaise `useFetch`, `useForm`, `useWindowWidth`. Isse React aur ESLint ko pata chalta hai ki ye ek Hook hai aur ispar Hook rules check karne hain.
2. **Sirf Top-Level par call karo:** Custom Hook ko kabhi bhi `if/else` condition, `for/while` loop, ya nested function ke andar call mat karo.
3. **Sirf React Components ya doosre Custom Hooks ke andar call karo:** Normal JS functions (jaise `utils.js` ke plain functions) mein Custom Hook call nahi kar sakte.
4. **Har call ki apni alag state hoti hai:** Agar `ComponentA` aur `ComponentB` dono `useCounter()` call karte hain, toh dono ka `count` bilkul alag-alag chalega (state share nahi hoti, sirf logic share hota hai!).

---

## 🛠️ Basic Example 1: `useToggle` Hook

Modal open/close, Dark mode on/off, ya Password show/hide karne ke liye baar-baar `setIsOpen(!isOpen)` likhne se achha ek `useToggle` hook bana lo:

### 1. Hook banao (`hooks/useToggle.js`)

```js
import { useState } from "react";

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  function toggle() {
    setValue((prev) => !prev);
  }

  // Array return kar rahe hain (useState jaisa feel dene ke liye)
  return [value, toggle];
}

export default useToggle;
```

### 2. Component mein use karo (`App.jsx`)

```jsx
import useToggle from "./hooks/useToggle";

function App() {
  const [isModalOpen, toggleModal] = useToggle(false);
  const [showPassword, togglePassword] = useToggle(false);

  return (
    <div>
      <button onClick={toggleModal}>
        {isModalOpen ? "Close Modal" : "Open Modal"}
      </button>
      {isModalOpen && <p>🎉 Ye ek Modal Box hai!</p>}

      <hr />

      <input type={showPassword ? "text" : "password"} placeholder="Password" />
      <button onClick={togglePassword}>
        {showPassword ? "🙈 Hide" : "👁️ Show"}
      </button>
    </div>
  );
}

export default App;
```

---

## 🔢 Basic Example 2: `useCounter` Hook

Ek counter hook jisme `increment`, `decrement`, aur `reset` sab built-in ho:

```js
import { useState } from "react";

function useCounter(initialValue = 0, step = 1) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((prev) => prev + step);
  const decrement = () => setCount((prev) => prev - step);
  const reset = () => setCount(initialValue);

  // Object return kar rahe hain kyunki 3 se zyada cheezein hain
  return { count, increment, decrement, reset };
}

export default useCounter;
```

```jsx
// Component mein usage:
function CartQuantity() {
  const { count, increment, decrement, reset } = useCounter(1, 1);

  return (
    <div>
      <button onClick={decrement}>-</button>
      <span> {count} </span>
      <button onClick={increment}>+</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

---

## 🌐 Real-World Example 1: `useFetch` (Reusable API Fetching)

Ye interviews aur real projects ka sabse favorite Custom Hook hai! Isme `AbortController` bhi lagaya gaya hai taaki agar component unmount ho jaaye toh memory leak na ho.

### `hooks/useFetch.js`

```js
import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController(); // Cleanup ke liye
    setLoading(true);
    setError(null);

    async function fetchData() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`HTTP Error! Status: ${response.status}`);
        }
        const json = await response.json();
        setData(json);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    // Cleanup function: URL badalne ya component hatne par purani request cancel
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
```

### Component mein use karo (`UsersList.jsx`)

```jsx
import useFetch from "./hooks/useFetch";

function UsersList() {
  const { data: users, loading, error } = useFetch(
    "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)"
  );

  if (loading) return <p>⏳ Loading users...</p>;
  if (error) return <p>❌ Error: {error}</p>;

  return (
    <ul>
      {users?.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UsersList;
```

---

## 💾 Real-World Example 2: `useLocalStorage` (Persistent State)

Bilkul `useState` ki tarah kaam karta hai, bas state ko automatically browser ke `localStorage` mein bhi save karta rehta hai!

### `hooks/useLocalStorage.js`

```js
import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {
  // 1. Lazy initialization: pehle localStorage check karo
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("LocalStorage read error:", error);
      return initialValue;
    }
  });

  // 2. Jab bhi key ya storedValue badle, localStorage update karo
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error("LocalStorage write error:", error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
```

### Component mein usage:

```jsx
import useLocalStorage from "./hooks/useLocalStorage";

function Settings() {
  // Page refresh karne par bhi username aur theme yaad rahenge!
  const [username, setUsername] = useLocalStorage("username", "Sahil");

  return (
    <div>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter name"
      />
      <p>Saved Name: {username}</p>
    </div>
  );
}
```

---

## ⏱️ Real-World Example 3: `useDebounce` (Search Optimization)

Search bar mein user har letter type kare (`"r"`, `"re"`, `"rea"`, `"reac"`, `"react"`) aur har keystroke par API call ho — ye bahut mehenga padta hai. **`useDebounce`** tab tak wait karta hai jab tak user type karna band na kar de (e.g., 500ms tak).

### `hooks/useDebounce.js`

```js
import { useState, useEffect } from "react";

function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Agar delay poora hone se pehle user ne naya letter type kiya, toh purana timer cancel!
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
```

### Component mein usage (`SearchBox.jsx`)

```jsx
import { useState, useEffect } from "react";
import useDebounce from "./hooks/useDebounce";

function SearchBox() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearch) {
      console.log("🚀 API Call for:", debouncedSearch);
      // Yahan API call karo!
    }
  }, [debouncedSearch]);

  return (
    <input
      type="text"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      placeholder="Search products..."
    />
  );
}
```

---

## ⚖️ Custom Hook vs Normal JS Function vs Component

| Feature | Normal JS Function (`formatDate`) | Custom Hook (`useFetch`) | React Component (`<UserCard />`) |
| :--- | :--- | :--- | :--- |
| **React Hooks (`useState`, `useEffect`) use kar sakta hai?** | ❌ **Nahi** | ✅ **Haan** | ✅ **Haan** |
| **Kya return karta hai?** | Pure calculation / value | State, data, ya functions | **JSX (UI)** |
| **Naming Convention** | Normal camelCase (`calculateTotal`) | Hamesha `use` prefix (`useTotal`) | PascalCase (`TotalBox`) |
| **Kab banayein?** | Jab koi React state/lifecycle na chahiye ho | Jab **stateful logic** reuse karna ho | Jab **UI design** reuse karna ho |

---

## 💡 Tips & Best Practices

| # | Tip | Detail |
| :--- | :--- | :--- |
| **1** | **Array vs Object Return kab karein?** | Agar hook sirf **2 values** return kar raha hai (jaise `[value, toggle]`), toh **Array** return karo taaki user apna naam rakh sake. Agar **3+ values** hain (`{ data, loading, error }`), toh **Object** return karo taaki order yaad na rakhna pade! |
| **2** | **Cleanup functions mat bhoolna** | Agar hook ke andar `setInterval`, `setTimeout`, `addEventListener`, ya `fetch` use kar rahe ho, toh `useEffect` mein `return () => ...` cleanup zaroor lagao. |
| **3** | **Ek Hook = Ek Zimmedari** | Ek hi giant `useEverything` hook mat banao. Chhote, focused hooks (`useFetch`, `useDebounce`, `useWindowSize`) banao aur zaroorat padne par ek hook ke andar doosra hook call karo! |
| **4** | **Alag `hooks/` folder mein rakho** | Saare custom hooks ko `src/hooks/` folder mein rakho taaki project structure clean rahe. |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
| :--- | :--- | :--- |
| Hook ka naam `fetchData()` rakhna (bina `use` ke) | `useFetchData()` rakhna | Bina `use` prefix ke React ise normal function maanta hai aur Hook rules/linting kaam nahi karti. |
| `if (isLoggedIn) { const data = useFetch(url); }` | `const data = useFetch(isLoggedIn ? url : null);` | Hooks ko kabhi bhi `if` condition ke andar call nahi karte; condition hook ke andar daalo. |
| Ye samajhna ki do components mein same hook call karne se state share hogi | State share karne ke liye **Context API** ya **Redux** use karo | Custom Hook sirf **logic** share karta hai; har component ko apni alag state milti hai. |
| Pure helper function (jaise `sum(a, b)`) ko `useSum` bana dena | Normal helper function hi rakho | Agar andar koi React hook (`useState`, `useEffect`, etc.) use nahi ho raha, toh use Custom Hook mat banao. |
| `useEffect` mein dependency array bhool jaana | Saari external dependencies `[url, delay]` pass karna | Dependency missing hone par stale data ya infinite loop bug aa sakta hai. |

---

## 🎯 Interview Questions

### Q1. What is a Custom Hook in React and why do we create them?
**✅ Answer:**
* A Custom Hook is a JavaScript function whose name starts with **`use`** and that can call other React Hooks (`useState`, `useEffect`, `useRef`, etc.).
* We create them to extract and reuse **stateful logic** across multiple components without duplicating code or adding extra wrapper components to the tree.

**🗣️ Hinglish Explanation:**
Custom Hook ek normal JavaScript function hi hai jiska naam `use` se shuru hota hai aur jo andar React ke built-in hooks use karta hai. Jab same stateful logic (jaise API fetching ya form handling) kai components mein repeat ho raha ho, toh hum use Custom Hook mein nikaal kar clean tareeke se reuse kar lete hain.

---

### Q2. Do two components using the same Custom Hook share the same state?
**✅ Answer:**
* **No.** Custom Hooks reuse **stateful logic**, not **state itself**.
* Every call to a Custom Hook gets its own completely isolated state and effects — just like calling `useState` twice in different components creates two independent state variables.

**🗣️ Hinglish Explanation:**
Bilkul nahi! Agar `ComponentA` aur `ComponentB` dono `useCounter()` call karte hain, toh dono ko apna alag `count` state milta hai. Custom Hook sirf **logic** share karta hai, **data/state** nahi. Agar state share karni ho toh Context API ya Redux use karte hain.

---

### Q3. Why must a Custom Hook's name start with `use`?
**✅ Answer:**
* The `use` prefix is a strict convention enforced by React and its official ESLint plugin (`eslint-plugin-react-hooks`).
* It tells React that the function follows the **Rules of Hooks** (only called at the top level and inside React functions), allowing tooling to automatically detect bugs like conditional hook calls.

**🗣️ Hinglish Explanation:**
`use` prefix lagane se React aur ESLint ko pata chalta hai ki ye function ek Hook hai. Isse React automatically check kar paata hai ki kahin is function ko kisi `if` condition ya loop ke andar toh call nahi kiya gaya, jisse runtime crashes se bacha ja sakta hai.

---

### Q4. Can a Custom Hook call another Custom Hook?
**✅ Answer:**
* **Yes!** Since Custom Hooks are just functions that follow Hook rules, you can compose multiple small Custom Hooks together (for example, calling `useDebounce` and `useFetch` inside a `useSearchUsers` hook).

**🗣️ Hinglish Explanation:**
Haan bilkul! Ek Custom Hook ke andar tum doosre Custom Hooks ko easily call kar sakte ho. Jaise ek `useSearch` hook ke andar `useDebounce` aur `useFetch` dono ko milakar use kar sakte ho.

---

## ✅ Revision Checklist

- [ ] Custom Hook kya hai aur ye **logic** reuse karta hai (state nahi), clear hai
- [ ] Hook ka naam hamesha `use` se shuru hona chahiye aur top-level par call hona chahiye, yaad hai
- [ ] Basic `useToggle` ya `useCounter` hook bana sakte ho
- [ ] Real-world `useFetch` hook (`data`, `loading`, `error`, `AbortController`) likh sakte ho
- [ ] `useLocalStorage` aur `useDebounce` hooks samajh aa gaye
- [ ] Array return (`[val, fn]`) vs Object return (`{ a, b, c }`) kab use karna hai, pata hai
- [ ] Normal JS function, Custom Hook, aur Component mein kya fark hai, interview mein explain kar sakte ho

---

⭐ **Happy Coding!**