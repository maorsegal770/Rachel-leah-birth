# Birth-prep site – Rachel Lea Segal

Live: https://rachel-leah-birth.netlify.app

Landing page for a doula / birth-prep instructor. Visitors read the content and
contact her on WhatsApp or by phone; she edits the page herself after an admin login.
Hebrew, RTL.

**Stack:** React + Vite + Tailwind · Supabase (Auth, Postgres + RLS) · Netlify.

Registration with payment, a members-only course area and an emailed lead form were
built earlier and removed to keep the first version simple; they are in git history
(commit `cb30943`) and specified in `docs/PRD.md`.

| Doc | |
|---|---|
| [docs/SETUP.md](docs/SETUP.md) | Step-by-step setup and go-live checklist (Hebrew) |
| [docs/PRD.md](docs/PRD.md) | Product requirements |
| [docs/USER_STORIES.md](docs/USER_STORIES.md) | User stories and acceptance criteria |

## Local development

```bash
cp .env.example .env     # fill in your Supabase URL and anon key
npm install
npm run dev
```

Without `.env` the landing page still renders with built-in fallback content.

## Layout

```
src/
  pages/        Landing (inline admin editing), Login (admin only)
  components/   Layout, Editable, ui, icons, Rich
  lib/          supabase client, auth context, useTable, config (WhatsApp links)
supabase/
  migrations/   schema, row level security, explicit grants
  seed.sql      starting content
```

## Security model

- Row level security on every table; explicit grants (new Supabase projects add none).
- Anyone can read `landing_sections`; only `role = 'admin'` profiles can change it.
- Users cannot change their own `role` (column grants).
- There is no public sign-up page; the admin account is created in the Supabase dashboard.
