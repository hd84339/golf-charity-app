# Golf Charity Subscription Platform

> Digital Heroes — Trainee Selection Project

A subscription-driven web app combining golf performance tracking, charity fundraising, and a monthly draw reward engine.

## Tech Stack

| Layer      | Technology            |
|------------|-----------------------|
| Frontend   | React + Vite          |
| Backend    | Node.js + Express     |
| Database   | Supabase / PostgreSQL |
| Payments   | Stripe                |
| Auth       | JWT                   |
| Deploy     | Vercel (client) + Railway/Render (server) |

## Quick Start

```bash
# 1. Clone & install
git clone <repo>
cd golf-charity-app

# 2. Setup env
cp .env.example .env
# Fill in your values

# 3. Start backend
cd server && npm install && npm run dev

# 4. Start frontend (new terminal)
cd client && npm install && npm run dev
```

## Project Structure

```
golf-charity-app/
├── client/          → React frontend (Vite)
├── server/          → Node.js + Express API
├── .env.example     → Environment variable template
└── README.md
```

## Key Features

- Monthly/yearly subscription via Stripe
- Stableford score entry (rolling last 5)
- Monthly prize draw engine (random / algorithmic)
- Charity selection + contribution logic
- Admin dashboard — users, draws, charities, winners
- Winner verification & payout tracking
