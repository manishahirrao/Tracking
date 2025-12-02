# 🚀 Quick Start (No Docker Required!)

## Simple 3-Step Setup

### Step 1: Start Backend

```bash
cd backend-simple
npm install
npm run init-db
npm start
```

✅ Backend running at http://localhost:3000

### Step 2: Start Frontend (New Terminal)

```bash
cd tracking
npm install
npm run dev
```

✅ Frontend running at http://localhost:5173

### Step 3: Open Browser

Go to: **http://localhost:5173**

Try these tracking numbers:
- `AB123456789CD`
- `XY987654321ZW`
- `PQ555666777RS`

---

## That's It!

No Docker, no PostgreSQL, no Redis. Just works! 🎉

---

## Troubleshooting

**Backend won't start:**
- Make sure you ran `npm run init-db` first
- Check if port 3000 is available

**Frontend can't connect:**
- Make sure backend is running on port 3000
- Check the browser console for errors

**Need to reset database:**
```bash
cd backend-simple
del tracking.db
npm run init-db
```
