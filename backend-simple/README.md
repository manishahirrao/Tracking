# Simple Courier Tracking Backend

**No Docker Required!** This version uses SQLite instead of PostgreSQL and runs without Redis.

## Quick Start

### 1. Install Dependencies

```bash
cd backend-simple
npm install
```

### 2. Start Server

```bash
npm start
```

Server will run on `http://localhost:3000`

## Test It

Open your browser to:
- http://localhost:3000/health
- http://localhost:3000/api/tracking/AB123456789CD

## Sample Tracking Numbers

- `AB123456789CD` - In Transit
- `XY987654321ZW` - Out for Delivery
- `PQ555666777RS` - Delivered

## API Endpoints

- `GET /api/tracking/:trackingNumber` - Get package details
- `GET /api/tracking/:trackingNumber/history` - Get tracking history
- `POST /api/tracking/query` - Query multiple packages

## Frontend Setup

The frontend in the `tracking` folder will work with this backend automatically!

```bash
cd tracking
npm install
npm run dev
```

Then open http://localhost:5173

## That's It!

No Docker, no PostgreSQL, no Redis needed. Just Node.js!
