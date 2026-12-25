# NEXT DIGITECH

Agency website with a lead-capture backend and an admin dashboard.
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide · PostgreSQL.

## Shared hosting without Node.js

See [HOSTING.md](HOSTING.md): `SITE_URL=https://yourdomain.com pnpm export:static`.

## Advertising

See [ADS_SETUP.md](ADS_SETUP.md) for the landing pages, lead tracking and Google Ads setup.

## Run it locally

```bash
pnpm install
cp .env.example .env.local      # then set APP_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
pnpm db:local                   # Terminal 1: a local PostgreSQL (or: docker compose up -d)
pnpm db:migrate                 # Terminal 2
pnpm db:seed
pnpm admin:create
pnpm dev --port 3400
```

Website: http://localhost:3400 · Admin: http://localhost:3400/admin

| Command | What it does |
|---|---|
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm lint` · `pnpm type-check` · `pnpm test` | Checks |

## Before going live

1. **Database**: any managed PostgreSQL. Set `DATABASE_URL` (and `DATABASE_SSL=require` if needed), then run `db:migrate`, `db:seed`, `admin:create` against it. Back it up.
2. **Environment**: `NEXT_PUBLIC_SITE_URL` (your real domain, set at build time), `APP_SECRET`, and `SMTP_*` + `LEAD_NOTIFY_EMAIL`. Send yourself a test enquiry.
3. **Admin → Settings**: business email, WhatsApp number, phone, booking link and social profiles. Empty ones are hidden on the site.
4. **Content to confirm**: service copy, FAQ answers, process and industry text are drafts. Testimonials are labelled placeholders and case studies are labelled samples until you replace them.
5. **Legal**: have a lawyer review the Privacy Policy and Terms (they assume Indian governing law and a 24-month enquiry retention period).
6. **Analytics** (optional): `NEXT_PUBLIC_GA_ID` or `NEXT_PUBLIC_GTM_ID`. A consent banner appears and tags load only after acceptance. Form submissions fire a `generate_lead` event.
7. **Hosting**: run behind a proxy that sets `x-real-ip` or `x-forwarded-for` (Vercel and most platforms do); rate limiting relies on it. Serve over HTTPS.

## How it fits together

```
src/app/(site)      public pages
src/app/admin       dashboard (every page checks the session)
src/app/api         contact form and admin endpoints
src/components      ui / sections / home / admin
src/content         starting content and types
src/lib             database, auth, validation, email, admin resource definitions
db/migrations       SQL schema
```

- **Adding an editable field**: add a migration, then one entry in `src/lib/admin/resources.ts`. Form, validation and SQL follow from it.
- **Enquiries** are saved first (with a lead in the pipeline) and emailed after the response. A mail failure never loses an enquiry; the admin shows the status and can resend.
- **Content** is read from Postgres and cached; admin edits refresh the pages immediately. Without `DATABASE_URL` the starting content renders and the form says it cannot save.
- **Industries, FAQs and process steps** are edited in `src/content/site.ts`, not in the admin.
