# InvoiceFlow — AI Invoice Generator

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![React](https://img.shields.io/badge/React-19-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)
![Prisma](https://img.shields.io/badge/Prisma-7-2d3748)

Create, manage and export professional invoices. Fill the form manually, or describe the invoice in plain language and let AI fill it for you.

## Live Demo

**[https://invoiceflow-aiinvoice.vercel.app](https://invoiceflow-aiinvoice.vercel.app)**

Sign up, save your business profile once, then try the AI prompt box:

> "Invoice for Ahsan from Acme Trading, 5 hours of web design at $40/hour, 10% tax"

## The Problem

Invoicing is repetitive, manual work. For freelancers and small businesses it usually means:

- Re-typing the same company, client and tax details for every invoice
- Calculating subtotals, tax and totals by hand — and fixing mistakes later
- Fighting with spreadsheets or Word templates just to look professional
- Paying for heavy tools that lock your data in, only to send a single PDF

## The Solution

**InvoiceFlow** turns the whole thing into one short step — describe the invoice and it's ready.

> "Invoice for Ahsan from Acme Trading, 5 hours of web design at $40/hour, 10% tax"

AI turns that into structured invoice data — business details, client, line items, tax and totals — and fills the form for you. You review, save, and export a clean PDF.

## Features

- **Auth** — secure email/password signup & login with session-based authentication and protected routes
- **Business profile** — save your company details, logo, stamp and signature once, then reuse them on every invoice
- **Invoice CRUD** — create, edit, delete, duplicate-friendly defaults, live subtotal/tax/total
- **Invoice list** — search, status filter, pagination (10 per page), multi-select bulk **status update** (Draft / Unpaid / Paid / Overdue) and bulk delete
- **AI generation** — prompt → structured invoice (Gemini via LangChain + zod), fills the form without overwriting fields it doesn't return
- **Preview & PDF** — print-optimised preview, browser “Save as PDF” exports as `invoice.pdf`
- **Dashboard** — per-currency totals (USD/EUR), collected/unpaid/overdue, status breakdown, recent invoices

## Tech Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript 6 · Tailwind CSS 4 · shadcn/ui (base-ui) · Prisma 7 + Neon Postgres · Zod 4 · react-hook-form · LangChain + Google Gemini · Hashids · Sonner


## Getting Started

### Prerequisites

- Node.js 20+ (or [Bun](https://bun.sh) 1.3+ — this repo is pinned to `bun@1.3.9`)
- A Postgres database ([Neon](https://neon.tech) free tier works great — the app uses the Neon driver adapter)
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey) — only needed for the AI generation feature

### 1. Clone & install

```bash
git clone https://github.com/ahsangulzar009/AI-Invoice-Generator.git
cd ai_invoice_generator
bun install    
```

### 2. Create your env file

Copy the template and fill in real values:

```bash
cp .env.example .env
```

> Next.js reads `.env` automatically. Never commit it — only `.env.example` belongs in the repo.

### 3. Generate the Prisma client & push the schema

```bash
bun run db:generate        
bun run db:push            
bun run db:migrate
```

### 4. Run it

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000), sign up, and you're in.

## Environment Variables

Put these in `.env` locally, or in your host's dashboard (Vercel → Settings → Environment Variables). Template: [`.env.example`](./.env.example).

| Variable | What to put |
| --- | --- |
| `DATABASE_URL` | **Required.** Neon Postgres connection string (pooled). |
| `JWT_SECRET` | **Required.** Long random string (32+ chars) — signs auth tokens. |
| `HASHIDS_SALT` | **Required.** Random string — turns DB ids into public ids. Don't change it later. |
| `BASE_URL` | **Required.** `http://localhost:3000` locally, your live domain in production. |
| `GEMINI_API_KEY` | Needed for AI generation. Get it from [Google AI Studio](https://aistudio.google.com/apikey). |
| `BLOB_READ_WRITE_TOKEN` | Optional. Vercel Blob token so uploads persist in production. |
| `NODE_ENV` | Leave empty locally — Vercel sets it automatically. |

Generate a random secret (run twice — one for `JWT_SECRET`, one for `HASHIDS_SALT`):

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Local vs production:** use your dev DB locally and the main DB in production, and set `BASE_URL` to the matching domain. Keep `HASHIDS_SALT` the same everywhere, otherwise old links break.

> ⚠️ Without `BLOB_READ_WRITE_TOKEN`, uploads fail on Vercel (its filesystem is read-only).

## Available Scripts

| Script | Description |
| --- | --- |
| `bun run dev` | Start the dev server (Turbopack) |
| `bun run build` | `prisma generate` + production build |
| `bun run start` | Serve the production build |
| `bun run type-check` | TypeScript type check in watch mode (`tsgo`) |
| `bun run db:generate` | Generate the Prisma client |
| `bun run db:push` | Push `schema.prisma` to the database (no migration files) |
| `bun run db:migrate` | Create + apply a dev migration |
| `bun run db:reset` | Drop, recreate and re-migrate the database (⚠️ destroys data) |

## Project Structure

```
prisma/                 schema.prisma + generated client + migrations
src/
  proxy.ts              route protection (verifies the auth JWT)
  app/
    (not-logged-in)/    login, signup
    (app)/              authenticated shell (Navbar + auth guard)
      dashboard/        stats + recent invoices
      business-profile/ company details, logo, stamp, signature
      invoice/          list, create, edit, preview
    api/                route handlers (auth/me, business-profile, invoice)
  components/           shared UI (shadcn) + Navbar, ImageUpload, etc.
  hooks/                AuthProvider
  lib/
    invoice/
      actions/          'use server' — auth checks + Prisma queries
      apiCalls/         light wrappers around actions
      invoiceApi.ts     single client entry (new InvoiceApi(baseUrl))
    prisma.ts           Prisma client (Neon adapter, dev singleton)
    idParser.ts         Hashids encode/decode
    fileHandle.ts       upload → Vercel Blob or public/uploads
    validators/         Zod schemas (auth, business profile, invoice, AI)
```

## Deploying

The demo runs on Vercel:

1. Import the repo in Vercel (framework preset: **Next.js**).
2. Add every variable from the table above under **Project → Settings → Environment Variables**.
3. Set `BASE_URL` to your production domain and `NODE_ENV` is set for you.
4. Deploy. `postinstall` runs `prisma generate` automatically, so no extra build step is needed.
5. After the first deploy, run `bun run db:push` (or `prisma migrate deploy`) against the production database.

## Notes & Gotchas

- **`BASE_URL` is required on the server.** Server actions call `/api/...` through `InvoiceApi(baseUrl)`; a wrong `BASE_URL` causes "fetch failed" errors in server logs.
- **Hashids salt changes break ids.** Existing invoice/business URLs stop resolving.
- **`JWT_SECRET` rotation** invalidates all active sessions.
- **Uploads on serverless** need `BLOB_READ_WRITE_TOKEN`; otherwise use a persistent volume/object store.
- **Money** is stored as `Decimal` in Postgres and formatted per-currency (USD/EUR) in the UI.


## License

No license file yet. If you'd like others to reuse this code, add a `LICENSE` file (MIT is a common choice). Until then, default copyright applies.

