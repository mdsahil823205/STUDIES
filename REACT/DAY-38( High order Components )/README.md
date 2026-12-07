# 🎁 Higher-Order Components (`HOC`) in React — Complete Guide

**Higher-Order Component (HOC)** React ka ek advanced design pattern hai jo **component logic ko reuse** karne ke kaam aata hai. Bilkul waise hi jaise JavaScript mein Higher-Order Function ek function ko input lekar naya function return karta hai, waise hi React mein **HOC ek component ko input lekar ek naya, enhanced component return karta hai**.

Is README mein hum **HOC kya hai**, **Naming Convention (`with...`)**, **Basic Syntax**, **Real-World Examples** (`withAuth` Protected Route, `withLoading` Spinner, `withLogger`), **Props Forwarding (`{...props}`)**, **HOC vs Custom Hooks**, **Common Mistakes**, aur **Interview Questions** Hinglish mein detail se samjhenge.

---

## 📚 Table of Contents

1. [What is a Higher-Order Component (HOC)?](#-what-is-a-higher-order-component-hoc)
2. [Mental Model & Visual Flow](#-mental-model--visual-flow)
3. [Basic Syntax (Step-by-Step)](#-basic-syntax-step-by-step)
4. [Real-World Example 1: `withAuth` (Authentication Check)](#-real-world-example-1-withauth-authentication-check)
5. [Real-World Example 2: `withLoading` (Reusable Loading Spinner)](#-real-world-example-2-withloading-reusable-loading-spinner)
6. [Passing Extra Arguments to an HOC](#-passing-extra-arguments-to-an-hoc)
7. [HOC vs Custom Hooks (Modern Comparison)](#-hoc-vs-custom-hooks-modern-comparison)
8. [💡 Tips & Best Practices](#-tips--best-practices)
9. [⚠️ Common Mistakes](#-common-mistakes)
10. [🎯 Interview Questions](#-interview-questions)
11. [✅ Revision Checklist](#-revision-checklist)

---

## ⚡ Quick Summary

| Concept | Ek line mein |
| :--- | :--- |
| **HOC Definition** | Ek function jo ek component leta hai aur extra features ke saath naya component return karta hai |
| **Formula** | `const EnhancedComponent = withExtraFeature(OriginalComponent)` |
| **Purpose** | Same logic (Auth check, Loading UI, Logging, Analytics) ko multiple components mein reuse karna (DRY principle) |
| **Naming Rule** | Hamesha `with` prefix se naam rakhte hain (e.g., `withAuth`, `withLoading`, `withTheme`) |
| **Props Rule** | `{...props}` spread karke original component ke saare props aage pass karna zaroori hai |
| **Pure Function** | HOC original component ko modify (mutate) nahi karta, balki use wrap karke naya component banata hai |

---

## 🤔 What is a Higher-Order Component (HOC)?

React docs ke according:
> **"A Higher-Order Component is a function that takes a component and returns a new component."**

### JavaScript Higher-Order Function se compare karo:

```js
// JavaScript Higher-Order Function
function addTax(calculatePrice) {
  return function (amount) {
    return calculatePrice(amount) + 18;
  };
}

// React Higher-Order Component (HOC)
function withBorder(WrappedComponent) {
  return function EnhancedComponent(props) {
    return (
      <div style={{ border: "2px solid blue", padding: "10px" }}>
        <WrappedComponent {...props}/>
      </div>
    );
  };
}
```

> 💡 **Simple samjho:** HOC ek **Gift Wrapper** ki tarah hai! Tumhara original component ek gift hai — HOC uske upar ek naya wrapper chadha deta hai (jaise security check ya loading spinner) aur ek upgraded gift return kar deta hai, bina andar ke original gift ko badle.

---

## 🔄 Mental Model & Visual Flow

```
  Original Component (Dashboard)
              │
              ▼
  ┌───────────────────────────┐
  │   withAuth(Dashboard)     │  ◄── HOC Function
  │  ┌─────────────────────┐  │
  │  │ Check isLoggedIn?   │  │  ◄── Extra Reusable Logic
  │  │  • No  → Login Page │  │
  │  │  • Yes → Render 👇  │  │
  │  │   ┌─────────────┐   │  │
  │  │   │ <Dashboard/>│   │  │  ◄── Wrapped Component ({...props} ke saath)
  │  │   └─────────────┘   │  │
  │  └─────────────────────┘  │
  └───────────────────────────┘
              │
              ▼
  Enhanced Component (ProtectedDashboard)
```

---

## 🛠️ Basic Syntax (Step-by-Step)

Maan lo humein kai saare components ke chaaron taraf ek stylish card box dikhana hai. Har component mein same CSS likhne ke bajaye hum `withCard` HOC banayenge:

### Step 1: HOC Function banao (`withCard.jsx`)

```jsx
function withCard(WrappedComponent) {
  // Ek naya component return karo
  return function EnhancedComponent(props) {
    return (
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        {/* Saare original props aage pass karna mat bhoolna! */}
        <WrappedComponent {...props}/>
      </div>
    );
  };
}

export default withCard;
```

### Step 2: Normal Component ko HOC se Wrap karo (`App.jsx`)

```jsx
import withCard from "./withCard";

function UserProfile({ name, role }) {
  return (
    <div>
      <h3>Name: {name}</h3>
      <p>Role: {role}</p>
    </div>
  );
}

// Original component ko HOC mein pass karke enhanced component banaya
const UserProfileWithCard = withCard(UserProfile);

function App() {
  return (
    <div>
      {/* Props bilkul pehle ki tarah pass karo */}
      <UserProfileWithCard name="Sahil" role="Full-Stack Developer"/>
    </div>
  );
}

export default App;
```

### Har part ka matlab

| Part | Kaam |
| :--- | :--- |
| `withCard(WrappedComponent)` | HOC function jo original component ko parameter mein leta hai |
| `return function EnhancedComponent(props)` | Naya wrapper component jo render hoga |
| `{...props}` | Parent se aaye saare props (`name`, `role`) ko andar ke `WrappedComponent` tak pahunchata hai |

---

## 🔐 Real-World Example 1: `withAuth` (Authentication Check)

Jab tumhare paas `Dashboard`, `Profile`, aur `Settings` jaise 5-10 pages hon aur sabme check karna ho ki **user logged in hai ya nahi**, tab har page mein `if (!isLoggedIn)` likhne ke bajaye ek `withAuth` HOC bana lo!

### `withAuth.jsx`

```jsx
function withAuth(WrappedComponent) {
  return function AuthenticatedComponent(props) {
    // Real app mein ye Context, Redux, ya localStorage se aayega
    const isAuthenticated = Boolean(localStorage.getItem("token"));

    if (!isAuthenticated) {
      return (
        <div style={{ color: "red", padding: "20px" }}>
          <h2>⛔ Access Denied!</h2>
          <p>Is page ko dekhne ke liye pehle Login karo.</p>
        </div>
      );
    }

    // Agar user logged in hai, toh original component render karo
    return <WrappedComponent {...props}/>;
  };
}

export default withAuth;
```

### Use kaise karein:

```jsx
import withAuth from "./withAuth";

function Dashboard({ username }) {
  return <h1>Welcome to Dashboard, {username}! 🎉</h1>;
}

function Settings() {
  return <h1>Account Settings ⚙️</h1>;
}

// Ek line mein dono pages protected ban gaye!
const ProtectedDashboard = withAuth(Dashboard);
const ProtectedSettings = withAuth(Settings);

function App() {
  return (
    <div>
      <ProtectedDashboard username="Sahil"/>
      <ProtectedSettings/>
    </div>
  );
}
```

---

## ⏳ Real-World Example 2: `withLoading` (Reusable Loading Spinner)

API se data aane tak loading spinner dikhane ka logic bhi HOC mein daal sakte ho:

```jsx
function withLoading(WrappedComponent) {
  return function LoadingComponent({ isLoading, ...restProps }) {
    if (isLoading) {
      return <p>⏳ Data load ho raha hai, please wait...</p>;
    }

    // isLoading prop ko consume kar liya, baaki saare props aage bhej diye
    return <WrappedComponent {...restProps}/>;
  };
}

// Normal List Component
function UsersList({ users }) {
  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}

const UsersListWithLoading = withLoading(UsersList);

// Usage:
// <UsersListWithLoading isLoading="{loading}" users="{usersData}"/>
```

---

## ⚙️ Passing Extra Arguments to an HOC

Kai baar HOC ko component ke saath extra configuration bhi chahiye hoti hai (jaise role-based access: `"admin"` ya `"user"`). Iske liye HOC ek aur outer function leta hai (Currying pattern):

```jsx
// Outer function configuration leta hai, inner function component leta hai
function withRole(allowedRole) {
  return function (WrappedComponent) {
    return function RoleProtectedComponent(props) {
      const currentUserRole = "user"; // Example role

      if (currentUserRole !== allowedRole) {
        return <h3>🚫 Sirf {allowedRole} is page ko access kar sakta hai!</h3>;
      }

      return <WrappedComponent {...props}/>;
    };
  };
}

function AdminPanel() {
  return <h1>Secret Admin Panel 🔑</h1>;
}

// Usage:
const ProtectedAdminPanel = withRole("admin")(AdminPanel);
```

> 💡 **Real-World Example:** React-Redux ka purana `connect(mapStateToProps)(Component)` isi pattern par kaam karta tha!

---

## ⚖️ HOC vs Custom Hooks (Modern Comparison)

React 16.8 mein **Hooks** aane ke baad zyada tar logic reuse ab **Custom Hooks** se hota hai, lekin HOC abhi bhi kai jagah (aur interviews mein) bahut important hai.

| Feature | Higher-Order Component (`HOC`) | Custom Hooks (`use...`) |
| :--- | :--- | :--- |
| **Kya return karta hai?** | Ek **naya JSX Component** return karta hai | Sirf **data / functions** return karta hai (no JSX) |
| **UI / JSX wrap kar sakta hai?** | ✅ **Haan** (Spinner, Layout, Error UI directly dikha sakta hai) | ❌ **Nahi** (Component khud UI decide karta hai) |
| **Wrapper Hell** | Bahut saare HOCs milane par `<WithA><WithB><WithC>` tree deep ho jaata hai | Flat rehta hai — component ke andar bas 3 hooks call karo |
| **Props Collision** | Ho sakta hai agar do HOCs same prop naam inject karein | Nahi hota (variables ko apna naam de sakte ho) |
| **Kab use karein?** | Jab **UI aur Logic dono** ko wrap karna ho (e.g., Route protection, Error boundaries, Layout wrappers) | Jab sirf **stateful logic** share karna ho (e.g., `useFetch`, `useAuth`, `useWindowSize`) |

---

## 💡 Tips & Best Practices

| # | Tip | Detail |
| :--- | :--- | :--- |
| **1** | **Original Component ko Mutate mat karo** | Kabhi bhi `WrappedComponent.prototype.something = ...` mat karo. Hamesha composition (wrapping) use karo. |
| **2** | **Unrelated Props pass-through karo** | `{...props}` hamesha `<WrappedComponent {...props} />` par lagao taaki original component ke props khoye nahi. |
| **3** | **Component ke bahar HOC call karo** | HOC ko kabhi bhi kisi component ke `render` / return function ke andar call mat karo, warna har render par naya component banega aur state reset ho jayegi! |
| **4** | **`displayName` set karo debugging ke liye** | React DevTools mein aasaan debugging ke liye `EnhancedComponent.displayName = `WithAuth(${WrappedComponent.name})`` set kar sakte ho. |

---

## ⚠️ Common Mistakes

| ❌ Galat | ✅ Sahi | Kyun? |
| :--- | :--- | :--- |
| Component ke andar HOC call karna:<br>`function App() { const Comp = withAuth(Home); return <Comp />; }` | Component ke bahar call karna:<br>`const ProtectedHome = withAuth(Home);` | Render ke andar call karne par har re-render mein naya component reference banta hai, jisse child unmount/remount hokar apni state kho deta hai! |
| `<WrappedComponent />` (bina `{...props}` ke) | `<WrappedComponent {...props} />` | Bina `{...props}` ke parent se bheje gaye props andar wale component ko milenge hi nahi. |
| Original component ko modify karna | Ek naya wrapper component return karna | React components pure functions hone chahiye; mutation se bugs aate hain. |
| Har chhote logic ke liye HOC banana | Sirf logic share karna ho toh **Custom Hook** banao | Faltu HOCs lagane se React DevTools mein "Wrapper Hell" ban jaata hai. |

---

## 🎯 Interview Questions

### Q1. What is a Higher-Order Component (HOC) in React?
**✅ Answer:**
* A Higher-Order Component (HOC) is an advanced pattern in React for reusing component logic.
* Technically, it is a pure function that takes a component as an argument and returns a new, enhanced component with additional props, behavior, or UI wrapping.

**🗣️ Hinglish Explanation:**
Higher-Order Component ek JavaScript function hai jo ek React component ko input ke roop mein leta hai aur usme kuch extra functionality (jaise authentication check, loading UI, ya extra props) jodkar ek naya component return karta hai. Isse humein same code baar-baar alag components mein nahi likhna padta.

---

### Q2. Why should you NEVER use an HOC inside a component's render method?
**✅ Answer:**
* Calling `withFeature(MyComponent)` inside `render` creates a brand-new component reference on every single render.
* React sees a different component type during reconciliation, unmounts the entire previous subtree, and remounts it from scratch — destroying all local state and hurting performance.

**🗣️ Hinglish Explanation:**
Agar tum component ke andar HOC call karoge, toh har re-render par ek naya component banega. React ko lagega ki purana component hat gaya aur naya aa gaya — isliye woh poore component ko destroy karke dubara mount karega, jisse uske andar ki saari `useState` aur input values reset ho jayengi!

---

### Q3. What is the difference between an HOC and a Custom Hook?
**✅ Answer:**
* An **HOC** wraps a component and returns a **new component** (so it can inject JSX, layouts, or conditionally block rendering).
* A **Custom Hook** is a function starting with `use` that shares **stateful logic** and returns data/functions without dictating any UI/JSX, avoiding "Wrapper Hell" and prop collisions.

**🗣️ Hinglish Explanation:**
HOC ek component ko wrap karke naya component return karta hai, isliye ye UI bhi badal sakta hai (jaise login na hone par seedha error UI dikha dena). Custom Hook sirf logic share karta hai aur values return karta hai — UI kya dikhana hai ye component khud decide karta hai. Aajkal zyada tar logic ke liye Custom Hooks prefer kiye jaate hain.

---

### Q4. Why is `{...props}` important inside an HOC?
**✅ Answer:**
* An HOC acts as a middleman between the parent and the `WrappedComponent`.
* Spreading `{...props}` onto `<WrappedComponent {...props} />` ensures that all props passed to the enhanced component are forwarded intact to the original component.

**🗣️ Hinglish Explanation:**
Kyunki user ab original component ki jagah HOC se bane enhanced component ko props pass karega, isliye HOC ki zimmedari hai ki woh `{...props}` lagakar un saare props ko andar ke original component tak aage pahunchaye, warna original component ko `undefined` milega.

---

## ✅ Revision Checklist

- [ ] Higher-Order Component (HOC) kya hai (`Component => EnhancedComponent`), clear hai
- [ ] HOC ka naam hamesha `with` prefix se shuru karte hain (`withAuth`, `withLoading`), yaad hai
- [ ] Basic HOC banakar usme `{...props}` forward karna aata hai
- [ ] Real-world `withAuth` ya `withLoading` HOC likh sakte ho
- [ ] HOC ko component ke render ke **bahar** call karna kyun zaroori hai, pata hai
- [ ] HOC vs Custom Hooks mein kya fark hai aur kab kaunsa use karein, interview mein explain kar sakte ho

---

⭐ **Happy Coding!**