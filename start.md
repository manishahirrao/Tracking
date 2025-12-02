# 🚀 Quick Start Guide

## Step-by-Step Instructions

### 1️⃣ Start Backend

Open a terminal and run these commands:

```bash
# Navigate to backend folder
cd backend

# Install dependencies (first time only)
npm install

# Start PostgreSQL and Redis with Docker
docker-compose up -d

# Wait a few seconds for databases to start, then initialize the database
docker exec -i courier_tracking_db psql -U postgres -d courier_tracking < src/database/migrations/001_initial_schema.sql

# Load sample data
docker exec -i courier_tracking_db psql -U postgres -d courier_tracking < src/database/seed.sql

# Create .env file (first time only)
echo "PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=courier_tracking
DB_USER=postgres
DB_PASSWORD=postgres
REDIS_HOST=localhost
REDIS_PORT=6379
CORS_ORIGIN=http://localhost:5173" > .env

# Start the backend server
npm run dev
```

✅ Backend will be running at: **http://localhost:3000**

---

### 2️⃣ Start Frontend

Open a **NEW terminal** (keep backend running) and run:

```bash
# Navigate to tracking folder
cd tracking

# Install dependencies (first time only)
npm install

# Start the frontend development server
npm run dev
```

✅ Frontend will be running at: **http://localhost:5173**

---

## 🎯 Test the Application

1. Open your browser to **http://localhost:5173**

2. Try these sample tracking numbers:
   - `AB123456789CD` (In Transit)
   - `XY987654321ZW` (Out for Delivery)  
   - `PQ555666777RS` (Delivered)

3. You can also test multiple tracking numbers at once!

---

## 🛠️ Troubleshooting

### Backend Issues

**Docker containers not starting:**
```bash
docker-compose down
docker-compose up -d
docker ps  # Check if containers are running
```

**Database connection error:**
```bash
# Check if database exists
docker exec -it courier_tracking_db psql -U postgres -l

# Restart containers
docker-compose restart
```

**Port 3000 already in use:**
```bash
# Find and kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change PORT in backend/.env to 3001
```

### Frontend Issues

**Port 5173 already in use:**
- Vite will automatically try the next available port (5174, 5175, etc.)

**Can't connect to backend:**
- Make sure backend is running on port 3000
- Check the API_URL in `tracking/src/App.jsx` (should be `http://localhost:3000`)

---

## 📊 API Endpoints

Once backend is running, you can test these endpoints:

- **Health Check**: http://localhost:3000/health
- **API Info**: http://localhost:3000/api
- **Track Package**: http://localhost:3000/api/tracking/AB123456789CD

---

## 🧪 Run Tests

```bash
cd backend
npm test
```

This will run all property-based tests (100+ iterations each).

---

## 🛑 Stop Everything

**Stop Frontend:** Press `Ctrl+C` in the frontend terminal

**Stop Backend:** Press `Ctrl+C` in the backend terminal

**Stop Docker:**
```bash
cd backend
docker-compose down
```

---

## 📝 Notes

- First time setup takes a few minutes to download Docker images
- Backend must be running before frontend can fetch data
- Sample data includes 3 packages with tracking history
- Rate limit: 100 requests per 15 minutes per IP
