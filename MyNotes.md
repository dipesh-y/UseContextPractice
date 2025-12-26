# 🧠 mynotes.md (Easy • Interactive • Zero Confusion)

```md
# 🧠 React useContext – My Personal Notes

## ❓ Why useContext exists?

Problem: Props drilling  
Solution: useContext

Instead of passing data like:
App → Navbar → Profile → Avatar  

We use Context:
Context → Any component directly

---

## 🧩 3 MAIN TERMS (VERY IMPORTANT)

### 1️⃣ Context
- Created using `createContext()`
- Acts like a global data box

### 2️⃣ Provider
- Supplies data to components
- Wraps the app or part of app

### 3️⃣ useContext
- Reads data from context
- Used inside components

---

## 🔁 Golden Flow (MEMORIZE THIS)

createContext
→ Provider
→ Wrap App
→ useContext

yaml
Copy code

---

## 📁 Clean Folder Rule

Context/ → only createContext
Providers/ → state + logic

yaml
Copy code

---
