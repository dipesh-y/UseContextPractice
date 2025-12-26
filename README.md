# React useContext — Quick Interactive Guide

Purpose: concise, practical notes to learn and try `useContext` in this repo.

## Quick Start
- Install: `npm install`
- Dev server: `npm run dev`

## What this repo shows
- `createContext` + Provider separation
- Multiple contexts (User, Admin) and a central `AppProvider`
- Clean folder layout for real projects

## Important files
- [src/Context/UserContext.jsx](src/Context/UserContext.jsx)
- [src/Context/AdminContext.jsx](src/Context/AdminContext.jsx)
- [src/Providers/UserProvider.jsx](src/Providers/UserProvider.jsx)
- [src/Providers/AppProvider.jsx](src/Providers/AppProvider.jsx)

## Minimal example — how to read/write context

1) Create context (already in repo):

```jsx
// src/Context/UserContext.jsx
export const UserContext = createContext()
```

2) Provide state in a Provider (already in repo):

```jsx
// src/Providers/UserProvider.jsx
const [user, setUser] = useState({ name: 'Alice' })
return (
  <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>
)
```

3) Consume in any component:

```jsx
const { user, setUser } = useContext(UserContext)
// use: <h1>{user.name}</h1>
```

## Short interactive exercises (2–3 minutes)
- Change the default name in [src/Providers/UserProvider.jsx](src/Providers/UserProvider.jsx) and watch the UI update.
- Add a new field `role` to the user object and display it in `App.jsx`.
- Create a small toggle: `setUser(u => ({ ...u, online: !u.online }))` and add a button to test propagation.

## Best practices (one-liners)
- Always pass an object in `value={{...}}`, not an array.
- Keep `createContext()` in `src/Context` and state in `src/Providers`.
- Wrap the app with `AppProvider` in `main.jsx`.

## If something breaks
- Confirm the provider wraps components: check [src/main.jsx](src/main.jsx)
- Ensure imports use correct paths (case-sensitive on some systems)

Want me to add live code examples or a runnable playground snippet? Reply and I'll scaffold it.

## Deep Dive — Tag-Level Notes (crystal clear)


- **Core idea:** `Context` is a named container. `Provider` supplies value. `useContext(Context)` reads the current value.

- **Anatomy (one-liners):
  - `Context` : created with `createContext(default)` — export only the context object.
  - `Provider` : holds state and logic, passes `value={{ ... }}`.
  - `Consumer` : `const ctx = useContext(MyContext)` inside React function components only.

- **Value shape (rules):
  - Always provide an object: `value={{ state, setState, helpers }}`.
  - Keep primitives inside an object to avoid breakage when adding fields.

- **When to use context (tag list):
  - Global UI state (theme, language)
  - Auth/user info (id, role, token references)
  - Feature flags and small cross-cutting data
  - NOT for very high-frequency mutable state (use redux/zustand for that)

- **Patterns (practical):
  - Split contexts by concern (ThemeContext, AuthContext) to reduce re-renders.
  - Use `AppProvider` to compose multiple providers: <AppProvider><UserProvider>…</UserProvider></AppProvider>
  - Expose helpers from provider: `value={{ user, setUser, logout }}` so consumers stay simple.

- **Performance tips (short):
  - Avoid putting large objects or functions directly in `value` without `useMemo`.
  - Wrap derived helper functions with `useCallback` when passed to children.
  - If many components read different parts of state, split contexts to limit re-renders.

- **Common pitfalls (quick fixes):
  - "Undefined context": ensure the Provider wraps the consumer (check `main.jsx`).
  - Passing array as `value`: breaks clarity and order — prefer object.
  - Updating nested object without copying: always return new object (`setUser(u => ({...u, x: y}))`).

- **Testing & Debugging:**
  - Unit test providers by rendering a tiny test component wrapped by the provider.
  - Use React DevTools → Components to inspect Provider values and consumers.

- **TypeScript tips:**
  - Define a typed context: `const UserContext = createContext<UserContextType | null>(null)` and assert in consumer or provide non-null.
  - Provide a small helper `useUser()` that `useContext(UserContext)` and throws a helpful error if missing provider.

- **Async updates / Data fetching:**
  - Keep fetching logic inside provider (useEffect). Provide `loading` and `error` states in `value`.
  - Keep stable references for actions: `const login = useCallback(async (c) => {...}, [])`.

- **Quick recipes (copy-paste):
  - Toggle boolean field safely:
  ```jsx
  const toggleOnline = () => setUser(u => ({ ...u, online: !u.online }))
  ```
  - Derived value inside provider (memoized):
  ```jsx
  const isAdmin = useMemo(() => user?.role === 'admin', [user?.role])
  value={{ user, setUser, isAdmin }}
  ```

- **When to prefer alternatives:**
  - For high-frequency updates with many subscribers use a dedicated state manager.
  - For simple local component state, keep state local.

- **SSR & hydration:**
  - Ensure provider initial state matches server-rendered HTML to avoid hydration warnings.

- **One-line teaching script:**
  1) `createContext()` → 2) Provide state in `Provider` → 3) `useContext()` anywhere below.

If you want, I can now:
- scaffold a small interactive component with buttons to change `user` (playground), or
- add `useUser()` typed helper and tests.