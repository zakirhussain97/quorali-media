# Quorali

Quorali is a hosted video-clipping product. This Next.js site explains the product and pricing, then directs people to the separately deployed app to create an account and turn long videos into vertical clips.

## What's included

- Responsive product pages for the clipping workflow, plans, and examples.
- Short-form previews demonstrating centered 9:16 framing and on-screen captions.
- Contact and consultation booking forms backed by Prisma and SQLite.
- An admin area for reviewing incoming leads and bookings.
- Product plans: Free (3 source videos/month), Starter ($10 for 10), Growth ($20 for 20), and Studio ($30 for 30).
- Signup and sign-in CTAs that link to the clipping app when its origin is configured.

## Repository layout

- `src/` and `prisma/` contain the marketing site.
- `product/` contains the Quorali clipping app source, deployment files, and product tests. Its MIT license is retained.

Run the product test suite from that directory with `python tests/run.py`.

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

Edit `.env` before running the app and set a unique admin password. Keep `.env` private; it is intentionally excluded from Git. In development, the site defaults to the local app at `http://127.0.0.1:8765`. For production, set `NEXT_PUBLIC_CLIPPING_APP_URL` to the app's HTTPS origin (for example, `https://app.quoralimedia.com`) before building the site. Next.js embeds this public setting at build time, so rebuild after changing it.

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

The clipping app runs as a separate service. Its public Docker configuration enables accounts and currently enforces the Free allowance of 3 source videos/month, 720p exports, and a Quorali watermark. Paid plans are displayed as upcoming; checkout is not connected and no payments are taken. Before going public, configure the app's persistent storage, HTTPS, email verification, server-managed AI service, capacity limits, and any social-platform OAuth credentials.
