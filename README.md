# Smart Expense Tracker (React + TailwindCSS + Recharts + localStorage)

A category-wise expense tracking app with filters, sorting, and dynamic chart visualizations (pie & bar). Built with **React JS**, **TailwindCSS**, **Recharts**, and **Context API**, persisting all data in the browser's **localStorage** — works fully offline.

## Project Structure

```
expense-tracker/
├── frontend/      → React + Vite + TailwindCSS + Recharts app (core product — works fully offline)
└── backend/       → Optional Node/Express API (JSON-file store) for future cloud sync
```

> **Important:** Per the project spec, this app's primary data persistence is **localStorage** via React's **Context API** — the frontend is a complete, self-contained, deployable application on its own. The `backend/` folder is included only for structural parity with other full-stack projects and as an optional extension point if you later want to sync expenses to a server/database. You do **not** need to run or deploy the backend for the app to work.

## Features

- **Expense Entry** — add amount, category, date, and note via a simple form; predefined categories (Food, Travel, Bills, Shopping, Health, Entertainment, Others).
- **Category-wise Tracking** — every entry is tagged by category; category totals recalculate live as you add/edit/delete.
- **Filters & Sorting** — filter by category, date range, and amount range; search by note/category; sort by most recent or highest amount.
- **Chart Display** — toggle between a **Pie Chart** and **Bar Chart** (Recharts) showing category-wise distribution, updating dynamically as data changes.
- **Dashboard** — total spent, total entries, top category, category breakdown list, and recent entries at a glance.
- **Full CRUD** — add, view, edit, and delete expense entries.
- **Offline Support** — all data is read from/written to `localStorage` via Context API on every change; works identically with no network connection.

## Tech Stack

- **Frontend:** React 18, Vite, React Router DOM, TailwindCSS, Recharts, React Icons, React Hot Toast, uuid, date-fns
- **State Management:** React Context API (`ExpenseContext`) — no external state library needed
- **Backend (optional):** Node.js, Express, JSON-file storage, CORS, Helmet, Morgan
- **Deployment:** Frontend → Netlify (or Render); Backend (optional) → Render

## Local Setup

### Frontend (required)
```bash
cd frontend
npm install
npm run dev          # runs on http://localhost:5173
```
That's it — open the browser and start adding expenses. Data persists in `localStorage` across refreshes and browser restarts.

### Backend (optional — only if extending to cloud sync)
```bash
cd backend
cp .env.example .env
npm install
npm run dev           # runs on http://localhost:5000
```

## Data Model

Each expense stored in `localStorage` (key: `expense_tracker_data_v1`) has the shape:

```json
{
  "id": "uuid",
  "amount": 42.50,
  "category": "Food",
  "date": "2026-06-29",
  "note": "Lunch with team",
  "createdAt": "ISO date"
}
```

## Deployment

### Frontend → Netlify
1. Push `frontend/` to GitHub.
2. Create a new site on [Netlify](https://netlify.com), connect the repo (base directory: `frontend`).
3. Build command: `npm run build` · Publish directory: `dist`.
4. `netlify.toml` is included for SPA redirect handling — deploy and you're done. No environment variables are required for core functionality.

### Frontend → Render (Static Site, alternative)
1. Create a new **Static Site** on [Render](https://render.com), connect the repo (root directory: `frontend`).
2. Build command: `npm run build` · Publish directory: `dist`.

### Backend → Render (optional)
1. Push `backend/` to GitHub.
2. Create a new **Web Service** on Render (root directory: `backend`).
3. Build command: `npm install` · Start command: `npm start`.
4. Add `CLIENT_URL` env var pointing to your deployed frontend URL.

## Optional Backend API (for future cloud sync)

| Method | Endpoint | Description |
|--------|----------|--------------|
| GET | `/api/expenses?category=&dateFrom=&dateTo=&minAmount=&maxAmount=&search=&sortBy=` | List expenses with optional filters/sorting |
| GET | `/api/expenses/summary` | Category-wise totals + overall total |
| POST | `/api/expenses` | Create an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |
| POST | `/api/expenses/sync` | Bulk-replace all expenses (push local data to server) |

This API is not wired into the frontend by default (the frontend uses `localStorage` + Context API exclusively), but its shape mirrors the local data model exactly, making it straightforward to swap `utils/storage.js` calls for `axios` calls against this API if cloud persistence is ever needed.
