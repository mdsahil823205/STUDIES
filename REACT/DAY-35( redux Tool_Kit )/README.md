# 🧰 Redux Toolkit (`RTK`) + `createAsyncThunk` + `redux-persist` — Complete Guide

**Redux Toolkit (RTK)** React mein global state management ka official aur modern tareeka hai. Purane Redux mein bahut zyada boilerplate code (actions, action types, switch-case reducers) likhna padta tha — RTK ne in sab ko simple aur clean bana diya hai.

Is README mein hum **Redux Toolkit ka core setup (`configureStore`, `createSlice`)**, **React mein use (`useSelector`, `useDispatch`)**, **Async API calls (`createAsyncThunk` + `extraReducers`)**, **Page reload par state bachane ke liye `redux-persist` (`persistReducer`, `persistStore`, `PersistGate`)**, **Common Mistakes**, aur **Interview Questions** Hinglish mein detail se samjhenge.

---

## 📚 Table of Contents

1. [What is Redux Toolkit & Why Use It?](#-what-is-redux-toolkit--why-use-it)
2. [Installation](#-installation)
3. [Redux Architecture (Data Flow)](#-redux-architecture-data-flow)
4. [Part 1: Basic Setup (`createSlice` + `configureStore`)](#-part-1-basic-setup-createslice--configurestore)
5. [Connecting Store & Using in React (`useSelector` & `useDispatch`)](#-connecting-store--using-in-react-useselector--usedispatch)
6. [Part 2: Async API Calls with `createAsyncThunk`](#-part-2-async-api-calls-with-createasyncthunk)
7. [Part 3: Saving State Across Reloads with `redux-persist`](#-part-3-saving-state-across-reloads-with-redux-persist)
8. [Complete Folder Structure (Production Ready)](#-complete-folder-structure-production-ready)
9. [💡 Tips & Best Practices](#-tips--best-practices)
10. [⚠️ Common Mistakes](#-common-mistakes)
11. [🎯 Interview Questions](#-interview-questions)
12. [✅ Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept                  | Ek line mein                                                                                                      |
| :----------------------- | :---------------------------------------------------------------------------------------------------------------- |
| **`configureStore()`**   | App ka central Redux Store banata hai (Redux DevTools & Thunk automatically included)                             |
| **`createSlice()`**      | State, reducers, aur action creators ko ek hi jagah define karta hai                                              |
| **`useSelector()`**      | Store se koi specific state data padhne ka React Hook                                                             |
| **`useDispatch()`**      | Store ko action bhejne (state update karne) ka React Hook                                                         |
| **`createAsyncThunk()`** | Async kaam (API calls) karne aur `pending` / `fulfilled` / `rejected` states handle karne ke liye                 |
| **`extraReducers`**      | Slice ke bahar banne wale actions (jaise `createAsyncThunk`) ko handle karta hai                                  |
| **`redux-persist`**      | Redux store ki state ko `localStorage` / `sessionStorage` mein save rakhta hai taaki page refresh par data na ude |

---

## 🤔 What is Redux Toolkit & Why Use It?

Jab app bada hota hai (E-commerce cart, Auth user, Notifications, Filters), toh state ko ek central **Store** mein rakhna aasaan hota hai.

### Purana Redux vs Redux Toolkit (RTK)

| Feature              | Purana Redux (Legacy)                                        | Redux Toolkit (Modern RTK)                                                                                   |
| :------------------- | :----------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| **Boilerplate Code** | Bahut zyada (`constants`, `actions.js`, `reducers.js`)       | Bahut kam (sirf ek `createSlice`)                                                                            |
| **State Mutation**   | Directly mutate mana tha (`...state` spread karna padta tha) | Direct mutation jaisa syntax likh sakte ho (`state.count += 1` — andar **Immer.js** immutable bana deta hai) |
| **Async API Calls**  | Alag se `redux-thunk` install & configure karna padta tha    | Built-in `createAsyncThunk` milta hai                                                                        |
| **DevTools Setup**   | Manually setup karna padta tha                               | By default enabled rehta hai                                                                                 |

---

## 📦 Installation

Terminal mein apne React project ke andar ye packages install karo:

```bash
npm install @reduxjs/toolkit react-redux redux-persist
```

- **`@reduxjs/toolkit`:** Core Redux Toolkit (`configureStore`, `createSlice`, `createAsyncThunk`).
- **`react-redux`:** React ko Redux se jodne wale hooks & components (`Provider`, `useSelector`, `useDispatch`).
- **`redux-persist`:** State ko `localStorage` mein persist (save) karne ke liye.

---

## 🔄 Redux Architecture (Data Flow)

Redux mein data hamesha **ek hi direction (One-Way Data Flow)** mein chalta hai:

```
  [ React UI Component ]
          │
          │  1. User button dabata hai → dispatch(incrementByAmount(5))
          ▼
    [ Action Object ]   ──►  { type: "counter/incrementByAmount", payload: 5 }
          │
          │  2. Store action ko sahi Reducer ke paas bhejta hai
          ▼
   [ Slice Reducer ]    ──►  Purani state + action.payload se nayi state banata hai
          │
          │  3. Store update hota hai
          ▼
  [ Redux Store State ] ──►  useSelector() ko naya data milta hai → UI Re-render!
```

---

## 🛠️ Part 1: Basic Setup (`createSlice` + `configureStore`)

### Step 1: Slice banao (`src/features/counter/counterSlice.js`)

Ek **Slice** app ke ek feature ka state aur uske logic ko sambhalta hai.

```js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter", // Action type ka prefix banega: "counter/increment"
  initialState,
  reducers: {
    increment: (state) => {
      // Immer.js ki wajah se direct mutation safe hai!
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action) => {
      // Extra data action.payload mein aata hai
      state.value += action.payload;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

// 1. Actions export karo (components mein dispatch karne ke liye)
export const { increment, decrement, incrementByAmount, reset } =
  counterSlice.actions;

// 2. Reducer export karo (store mein lagane ke liye)
export default counterSlice.reducer;
```

### Step 2: Store banao (`src/app/store.js`)

```js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer, // state.counter se access hoga
  },
});
```

---

## ⚛️ Connecting Store & Using in React (`useSelector` & `useDispatch`)

### Step 3: App ko `<Provider>` se wrap karo (`src/main.jsx`)

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./app/store";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store="{store}">
    <App />
  </Provider>,
);
```

### Step 4: Component mein State Padho aur Update Karo (`Counter.jsx`)

```jsx
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
  reset,
} from "./features/counter/counterSlice";

function Counter() {
  // Store se state nikalna
  const count = useSelector((state) => state.counter.value);

  // Actions bhejne ke liye dispatch function
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(decrement())}>-1</button>
      <button onClick={() => dispatch(incrementByAmount(5))}>+5</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}

export default Counter;
```

---

## 🌐 Part 2: Async API Calls with `createAsyncThunk`

Redux ke normal `reducers` synchronous hote hain — unke andar `fetch` ya `axios` API calls nahi kar sakte. Async operations ke liye **`createAsyncThunk`** use hota hai.

Ye automatically **3 lifecycle actions** generate karta hai:

1. **`pending`:** API request shuru hui (`loading = true`)
2. **`fulfilled`:** API request safal hui (`data` mil gaya, `loading = false`)
3. **`rejected`:** API request fail hui (`error` mil gaya, `loading = false`)

### Step 1: Thunk aur Slice banao (`src/features/users/userSlice.js`)

```js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// 1. Async Thunk banao
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers", // Action type prefix
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)",
      );
      if (!response.ok) {
        throw new Error("Server se data nahi mila!");
      }
      const data = await response.json();
      return data; // Ye action.payload bankar fulfilled mein jayega
    } catch (error) {
      return rejectWithValue(error.message); // Ye rejected mein jayega
    }
  },
);

// 2. Slice mein extraReducers ke zariye 3 states handle karo
const userSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearUsers: (state) => {
      state.list = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Kuch galat ho gaya!";
      });
  },
});

export const { clearUsers } = userSlice.actions;
export default userSlice.reducer;
```

### Step 2: Component mein Thunk Dispatch karo (`UsersList.jsx`)

```jsx
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchUsers } from "./features/users/userSlice";

function UsersList() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers()); // Async thunk ko bilkul normal action ki tarah dispatch karte hain!
  }, [dispatch]);

  if (loading) return <p>⏳ Loading users...</p>;
  if (error) return <p>❌ Error: {error}</p>;

  return (
    <div>
      <h2>Users List</h2>
      <ul>
        {list.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UsersList;
```

> 💡 **Argument bhejna ho toh?** `dispatch(fetchUserById(42))` — aur thunk ke andar `async (userId, thunkAPI) => { ... }` mein pehla parameter `userId` (`42`) mil jayega!

---

## 💾 Part 3: Saving State Across Reloads with `redux-persist`

Redux store browser ki **RAM (memory)** mein rehta hai. Jaise hi user page refresh (`F5`) karta hai, poora Redux state reset ho jaata hai (jaise Auth token ya Shopping Cart gayab ho jaana).

**`redux-persist`** Redux store ko automatically **`localStorage`** (ya `sessionStorage`) ke saath sync rakhta hai!

### Step 1: Store ko `persistReducer` aur `persistStore` se configure karo (`src/app/store.js`)

```js
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; // Default: localStorage for web

import counterReducer from "../features/counter/counterSlice";
import userReducer from "../features/users/userSlice";

// 1. Saare reducers ko combine karo
const rootReducer = combineReducers({
  counter: counterReducer,
  users: userReducer,
});

// 2. Persist configuration banao
const persistConfig = {
  key: "root", // localStorage mein "persist:root" naam se save hoga
  storage, // localStorage use karega
  whitelist: ["counter"], // Sirf 'counter' save hoga! ('users' API data reload par fresh aayega)
  // blacklist: ["users"], // Ya ulta: jinhe save NAHI karna unhe blacklist mein daalo
};

// 3. Root reducer ko persistReducer se wrap karo
const persistedReducer = persistReducer(persistConfig, rootReducer);

// 4. Store banao (serializableCheck ignore karna zaroori hai warna console warning aati hai)
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// 5. Persistor export karo
export const persistor = persistStore(store);
```

### Step 2: App ko `<PersistGate>` se wrap karo (`src/main.jsx`)

`<PersistGate>` tab tak UI render hone se rokta hai jab tak `localStorage` se purani state wapas Redux store mein load (**Rehydrate**) nahi ho jaati.

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor } from "./app/store";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store="{store}">
    {/* loading mein null ya koi <Loader/> component de sakte ho */}
    <PersistGate loading="{null}" persistor="{persistor}">
      <App />
    </PersistGate>
  </Provider>,
);
```

### `whitelist` vs `blacklist` (Kaunsa state save karein?)

| Config Option                     | Kaam                                                | Kab use karein?                                                       |
| :-------------------------------- | :-------------------------------------------------- | :-------------------------------------------------------------------- |
| **`whitelist: ["auth", "cart"]`** | Sirf inhi slices ko `localStorage` mein save karega | Jab zyada slices hon aur sirf 1-2 (jaise Auth/Cart) persist karne hon |
| **`blacklist: ["users"]`**        | In slices ko chhod kar baaki sab save karega        | Jab temporary loading/API slices ko save hone se rokna ho             |

---

## 📁 Complete Folder Structure (Production Ready)

```text
src/
├── app/
│   └── store.js                  # configureStore + redux-persist setup
├── features/
│   ├── auth/
│   │   └── authSlice.js          # Login/Logout state & thunks
│   ├── cart/
│   │   └── cartSlice.js          # Cart items & quantity logic
│   └── users/
│       └── userSlice.js          # createAsyncThunk + extraReducers
├── components/
│   ├── Counter.jsx
│   └── UsersList.jsx
├── App.jsx
└── main.jsx                      # <Provider> + <PersistGate>
```

---

## 💡 Tips & Best Practices

| #     | Tip                                                  | Detail                                                                                                                                                 |
| :---- | :--------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1** | **Har state Redux mein mat daalo**                   | Form inputs, modal open/close, ya sirf 1 component ki state ko local `useState` hi rakho. Global state (Auth, Cart, Theme) ke liye Redux use karo.     |
| **2** | **`whitelist` zaroor use karo `redux-persist` mein** | Loading/Error states (`loading: true`) ko persist mat karo, warna page reload par app hamesha loading spinner mein atka dikh sakta hai!                |
| **3** | **API errors ke liye `rejectWithValue` use karo**    | `createAsyncThunk` ke `catch` block mein `return rejectWithValue(err.message)` likhne se `rejected` reducer mein clean custom error message milta hai. |
| **4** | **`sessionStorage` chahiye toh?**                    | `import storageSession from "redux-persist/lib/storage/session"` import karke `storage: storageSession` likh do (tab band hote hi data clear).         |

---

## ⚠️ Common Mistakes

| ❌ Galat                                                                | ✅ Sahi                                                                      | Kyun?                                                                                                                   |
| :---------------------------------------------------------------------- | :--------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| `dispatch(increment)` (brackets bhool jaana)                            | `dispatch(increment())`                                                      | `increment` ek action creator function hai, use call karke action object banana padta hai.                              |
| Reducer ke andar `state = newValue` reassign karna                      | `state.value = newValue` ya `return newState`                                | Immer sirf `state` ki properties mutate karne par track karta hai, poora `state` variable reassign karne par nahi.      |
| `redux-persist` ke saath `serializableCheck` middleware ignore na karna | `ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]` lagana | `redux-persist` ke internal actions mein functions hote hain, jisse RTK console mein non-serializable warning deta hai. |
| `createAsyncThunk` ke andar `try/catch` mein error throw na karna       | `catch (err) { return rejectWithValue(err.message); }`                       | Agar `catch` mein error handle karke return nahi karoge, toh thunk `fulfilled` maan lega!                               |
| `useSelector((state) => state)` (poora store select karna)              | `useSelector((state) => state.counter.value)`                                | Poora store select karne par store ke kisi bhi hisse mein change hone par component faltu re-render hoga.               |

---

## 🎯 Interview Questions

### Q1. How does Redux Toolkit simplify traditional Redux?

**✅ Answer:**

- Redux Toolkit eliminates boilerplate by combining action types, action creators, and reducers into a single **`createSlice`** function.
- It uses **Immer.js** internally, allowing developers to write mutable-looking state updates safely while keeping state immutable under the hood.
- **`configureStore`** automatically sets up Redux DevTools and `redux-thunk` middleware out of the box.

**🗣️ Hinglish Explanation:**
Purane Redux mein action types, action creators, aur switch-case reducers alag-alag files mein likhne padte the. Redux Toolkit ne `createSlice` dekar ye sab ek jagah kar diya. Iske andar Immer library chalti hai jisse hum `state.value += 1` jaisa seedha code likh sakte hain aur woh behind-the-scenes immutable update hi karta hai.

---

### Q2. What is `createAsyncThunk` and how do we handle its states?

**✅ Answer:**

- `createAsyncThunk` is an RTK utility used to handle asynchronous logic like API calls.
- It automatically dispatches three lifecycle action types: **`pending`**, **`fulfilled`**, and **`rejected`**.
- These states are handled inside the slice's **`extraReducers`** field using `builder.addCase(...)` to update loading flags, store fetched data, or capture errors.

**🗣️ Hinglish Explanation:**
`createAsyncThunk` async kaam (jaise API se data laana) karne ke liye use hota hai. Ye khud-ba-khud teen actions banata hai — `pending` (request chal rahi hai), `fulfilled` (data aa gaya), aur `rejected` (error aa gaya). In teeno ko hum slice ke `extraReducers` mein handle karke `loading`, `data`, aur `error` state update karte hain.

---

### Q3. Why do we need `redux-persist` and how does it work?

**✅ Answer:**

- Redux stores state in memory, so refreshing the browser wipes out all state data.
- `redux-persist` saves the Redux store state to persistent storage (like `localStorage` or `sessionStorage`) whenever the state updates, and **rehydrates** (restores) it back into the store when the app reloads via `<PersistGate>`.

**🗣️ Hinglish Explanation:**
Redux ka data browser ki memory mein rehta hai, isliye page refresh karne par saara state (jaise logged-in user ya cart items) gayab ho jaata hai. `redux-persist` store ki state ko `localStorage` mein save kar deta hai aur reload hone par `<PersistGate>` ki madad se wapas store mein bhar (rehydrate) deta hai.

---

### Q4. What is the difference between `reducers` and `extraReducers` in `createSlice`?

**✅ Answer:**

- **`reducers`** defines synchronous actions that belong directly to that slice and automatically generates action creators for them.
- **`extraReducers`** allows a slice to respond to actions defined _outside_ the slice — such as `createAsyncThunk` lifecycle actions or actions from another slice.

**🗣️ Hinglish Explanation:**
`reducers` mein hum woh functions likhte hain jo usi slice ke apne actions hain (jinhe hum `slice.actions` se export karte hain). `extraReducers` tab use hota hai jab slice ko kisi bahari action (jaise `createAsyncThunk` ke `pending`/`fulfilled`/`rejected` actions) par react karna ho.

---

## ✅ Revision Checklist

- [ ] `configureStore` aur `createSlice` se basic Redux Toolkit store setup kar sakte ho
- [ ] `useSelector` se state padhna aur `useDispatch` se actions bhejna aata hai
- [ ] `createAsyncThunk` banakar API call kar sakte ho (`rejectWithValue` ke saath)
- [ ] `extraReducers` mein `pending`, `fulfilled`, aur `rejected` cases handle kar sakte ho
- [ ] `redux-persist` (`persistConfig`, `persistReducer`, `persistStore`, `<PersistGate>`) setup kar sakte ho
- [ ] `whitelist` / `blacklist` aur `serializableCheck` ignore karna kyun zaroori hai, samajh aa gaya

---

⭐ **Happy Coding!**
