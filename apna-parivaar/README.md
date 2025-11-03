# Apna Parivaar (Monorepo)

A fresh, full-stack build for a digital family management system with smart relationship mapping and role-based access control.

## Apps
- apps/web — Next.js 15, Tailwind, lucide-react, reactflow
- apps/api — Express + TypeScript + Mongoose (JWT-ready)

## Getting Started

```sh
pnpm install
pnpm dev
```
- Web: http://localhost:3000
- API: http://localhost:4000/health

## Environment
- apps/api: create `.env` with `PORT=4000`, `CORS_ORIGIN=http://localhost:3000`
- Add later: `MONGODB_URI`, `JWT_SECRET`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
