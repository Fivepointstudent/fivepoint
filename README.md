# FivePoint

Free AP academic support for high-school students. Its main feature is the **AP Project Studio**.

**Stack:** Next.js 16 (App Router, TypeScript) · Tailwind CSS 4 · Supabase (Postgres, Auth, Storage) · Vercel

## Status

| Stage | Scope | Status |
|---|---|---|
| 0 | Scaffold, design tokens, Supabase clients, env setup | ✅ Done |
| 1 | Landing page, auth pages, app shell, Dashboard / Project Studio / Assistant UI | ✅ Done |
| 2 | Supabase Auth, onboarding, database schema with Row Level Security | Next |
| 3 | Real projects: create, checklist, workspace, file uploads | |
| 4 | AI layer: Rubric Decoder, basic assistant | |
| 5 | Feedback, next action, Rescue Mode, outlines | |

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # fill in values when you have them
npm run dev                  # http://localhost:3000
```

The UI runs without any keys. Until Supabase keys are set, app pages (`/dashboard`, `/projects`, …) are open so they can be previewed. When the keys are set, `src/proxy.ts` sends signed-out visitors to `/login`.

Other scripts: `npm run build`, `npm run lint`.

## Environment variables

| Name | Where it's used | Secret? |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Browser and server | No: public by design |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser and server | No: RLS protects the data |
| `AI_API_KEY` | Server only (`src/lib/ai`) | **Yes. Never prefix it with `NEXT_PUBLIC_`.** |

Rules:
- Never commit `.env.local`. It is ignored by git.
- Anything prefixed `NEXT_PUBLIC_` is sent to the browser. Secrets must never have this prefix.
- AI calls happen only in server code (`src/app/api/...`, server actions). The browser never sees the AI key.

## Deploy (GitHub → Vercel)

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, then import the repo. The framework is detected as Next.js automatically.
3. Add the environment variables above under **Settings → Environment Variables**.
4. Deploy. Every push to `main` deploys to production, and other branches get preview URLs.
5. Stage 2: in Supabase → Authentication → URL Configuration, set the Site URL to your Vercel domain.

## Project structure

```
src/
├── app/
│   ├── (marketing)/      Public site: landing, about, privacy, terms
│   ├── (auth)/           login, signup, reset-password
│   ├── (app)/            Signed-in app: dashboard, projects, assistant, settings
│   ├── layout.tsx        Root layout (Inter font, metadata)
│   └── globals.css       Design tokens (colors, radius, font)
├── components/
│   ├── ui/               Button, Card, Badge, ProgressBar, EmptyState, form fields…
│   ├── layout/           Marketing nav, footer, app shell, sidebar
│   ├── marketing/        Landing page sections
│   ├── auth/             Auth form and card
│   ├── projects/         Project Studio components
│   └── assistant/        Assistant chat UI
├── lib/
│   ├── supabase/         client.ts (browser), server.ts (server), proxy.ts (session refresh)
│   ├── ai/               Provider-neutral AI layer (server-only)
│   ├── courses.ts        AP course catalog
│   └── demo-project.ts   Sample data for the Stage 1 Studio preview
├── types/database.ts     Generated Supabase types (Stage 2)
└── proxy.ts              Runs on every request: refreshes session, protects routes
```

## Notes for developers

- **This is Next.js 16.** `middleware.ts` is now `proxy.ts`, and Cache Components is enabled. Any component that reads cookies or the session (for example `lib/supabase/server.ts`) must render inside `<Suspense>`. Docs are bundled in `node_modules/next/dist/docs/`.
- **Design tokens** live in `src/app/globals.css` and come from the PRD palette. Use classes like `bg-navy`, `text-muted`, `border-line` and `bg-teal-soft`.
- **Security model:** every table gets Row Level Security, so a student can only access their own rows and files. `proxy.ts` is only a fast first check; it is not the real protection.
