# Quorali Media

Quorali Media is a website for a short-form video editing service. It presents how long-form videos can be repurposed into vertical clips for YouTube Shorts, Instagram Reels, and TikTok.

## What's included

- Responsive marketing pages for services, industries, pricing, and work samples.
- Short-form previews demonstrating centered 9:16 framing and on-screen captions.
- Contact and consultation booking forms backed by Prisma and SQLite.
- An admin area for reviewing incoming leads and bookings.
- Shared monthly packages: Starter ($5 for 5 clips), Growth ($15 for 20 clips), and Scale ($29 for 50 clips).

## Tech stack

- Next.js 16, React 19, and TypeScript
- Tailwind CSS 4
- Prisma ORM with SQLite
- Zod request validation

## Getting started

### Requirements

- Node.js 20.9 or newer
- npm

### Install and configure

```bash
npm ci
cp .env.example .env
```

Edit `.env` before running the app and set a unique admin password. Keep `.env` private; it is intentionally excluded from Git.

The default `DATABASE_URL` stores the local SQLite database at `prisma/dev.db`. Initialize the database and create the sample pricing plans:

```bash
npx prisma db push
npx prisma generate
npm run prisma:seed
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The admin sign-in page is at `/admin/login` and uses `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run prisma:seed` | Add the sample pricing plans to the database |

## Database and deployment

SQLite is configured for local development. The database and its journal files are excluded from Git; use `prisma/schema.prisma` to manage the schema. For deployment, configure a persistent database location and protect it with backups. Do not commit credentials, production data, or `.env` files.
