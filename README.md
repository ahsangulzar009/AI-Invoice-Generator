# InvoiceFlow — AI Invoice Generator

# Live Demo:
```
  https://invoiceflow-aiinvoice.vercel.app
```

Create, manage and export professional invoices. Fill the form manually, or describe the invoice in plain language and let AI fill it for you.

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


## Project Structure

```
prisma/                 schema.prisma + generated client + migrations
src/
  app/
    (not-logged-in)/    login, signup
    (app)/              authenticated shell (Navbar + auth guard)
      dashboard/        stats + recent invoices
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
  validators/           Zod schemas (auth, business profile, invoice, AI)
```

