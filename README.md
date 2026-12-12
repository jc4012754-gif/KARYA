# KARYA — Local service marketplace

KARYA connects households, shops and offices with skilled and unskilled
workers nearby: electricians, plumbers, maids, tutors, drivers and more.

This repository holds the React frontend at the root and the Express + MongoDB
API in `server/`.

## Run the frontend

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build in dist/
```

The frontend calls the API on its own origin (`VITE_API_URL=/api` in `.env`).
Vite forwards `/api` to `http://127.0.0.1:8001` in both `npm run dev` and
`npm run preview`, so the app works from any host name. Change the target in
`vite.config.js` if the API runs on another port.

When the API is not running, every service falls back to local demo data, so
the app still works on its own:

- workers and reviews come from `src/utils/mockData.js`
- bookings are kept in the browser (`localStorage`)
- login and registration accept any email with a password of 6+ characters

Pick a role (customer / worker / admin) on the login form to open that
dashboard.

## Run the backend

You need a MongoDB database. Use a local server or a free MongoDB Atlas
cluster.

```bash
# local MongoDB (data kept in .data/mongodb)
mongod --dbpath .data/mongodb --bind_ip 127.0.0.1 --port 27017

cd server
cp .env.example .env     # set MONGO_URL, JWT_SECRET, ADMIN_PASSWORD
npm install
npm run seed:demo        # optional starter workers and a customer
npm run dev              # http://localhost:8001
```

`server/.env` for a local database:

```
MONGO_URL=mongodb://127.0.0.1:27017
DB_NAME=karya
PORT=8001
JWT_SECRET=<long random string>
CORS_ORIGINS=http://localhost:3000
ADMIN_EMAIL=admin@karya.com
ADMIN_PASSWORD=<strong password>
```

For Atlas, set `MONGO_URL` to the cluster connection string
(`mongodb+srv://user:pass@cluster.mongodb.net`). The admin user is created on
first start from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

Check it: `curl http://localhost:8001/api/health`.

## Database data

The `db-export/` folder holds the current database as JSON: `users.json`,
`workers.json`, `bookings.json` and `reviews.json`. Passwords are stored as
bcrypt hashes, so the same accounts work after an import.

```bash
cd server
npm run db:import     # load db-export/*.json into the database
npm run db:export     # write the current database back to db-export/
```

## Test accounts (from `npm run seed:demo`)

- customer: `sneha@karya.com` / `Password@123`
- worker: `ramesh@karya.com` / `Password@123`
- admin: `admin@karya.com` / your `ADMIN_PASSWORD`

Register new accounts from the sign-up page for real use.

## Structure

- `src/components/` — reusable UI building blocks
- `src/pages/{public,customer,worker,admin}/` — route-level pages
- `src/layouts/` — public layout (navbar + footer) and dashboard layout
- `src/context/` — Auth, Worker and Booking contexts
- `src/services/` — Axios service files with demo-data fallbacks
- `src/routes/` — lazy route definitions
- `server/` — Express API: auth, customers, workers, bookings, reviews, admin

## Scope

Authentication, worker search, booking, ratings and an admin area. Payments,
chat, notifications and video calls are not included.
