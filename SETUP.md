# RunTrack – Setup Guide

## Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) account (free tier works)
- A [Vercel](https://vercel.com) account
- (Optional) [GitHub CLI](https://cli.github.com) for easy repo creation

---

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → **New project**
2. Choose your organization, pick a name (e.g. `runtrack`), set a database password, and select a region close to you
3. Wait ~2 minutes for the project to spin up

---

## 2. Run the database schema

1. In your Supabase dashboard, click **SQL Editor** in the left sidebar
2. Click **New query**
3. Paste the entire contents of `supabase/migrations/001_initial.sql`
4. Click **Run** — you should see "Success. No rows returned"

This creates the `profiles`, `runs`, `lap_records`, and `journal_entries` tables with Row Level Security enabled.

---

## 3. Copy your Supabase credentials

1. In your project dashboard go to **Settings → API**
2. Copy:
   - **Project URL** (looks like `https://abcdefghij.supabase.co`)
   - **anon / public** key (the long JWT string under "Project API keys")

---

## 4. Set up environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in your values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

---

## 5. Enable Google OAuth (optional)

1. Go to [console.cloud.google.com](https://console.cloud.google.com) → create a project
2. Enable the **Google+ API** (or **People API**)
3. Go to **Credentials → Create OAuth 2.0 Client ID**
   - Application type: **Web application**
   - Authorized redirect URI: `https://your-project-ref.supabase.co/auth/v1/callback`
4. Copy the **Client ID** and **Client Secret**
5. In Supabase dashboard → **Authentication → Providers → Google**
   - Toggle **Enable**, paste Client ID and Secret
   - Save

---

## 6. Enable Apple Sign In (optional)

Apple Sign In requires an Apple Developer account ($99/year).

1. In Apple Developer → **Certificates, Identifiers & Profiles → Identifiers**
   - Create an **App ID** with Sign In with Apple enabled
   - Create a **Services ID** (this is your OAuth client ID)
2. Create a **Key** with Sign In with Apple enabled, download the `.p8` file
3. In Supabase dashboard → **Authentication → Providers → Apple**
   - Paste your Services ID, Team ID, Key ID, and the contents of the `.p8` file
   - Authorized redirect URI: `https://your-project-ref.supabase.co/auth/v1/callback`

---

## 7. Install dependencies and run locally

```bash
cd runtrack-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you should be redirected to `/auth`.

---

## 8. Push to GitHub

**Option A — GitHub CLI (easiest):**
```bash
cd runtrack-app
git init
git add .
git commit -m "Initial RunTrack app"
gh repo create runtrack-app --public --source=. --push
```

**Option B — Manual:**
1. Go to [github.com/new](https://github.com/new), create an empty repo named `runtrack-app`
2. Don't initialize with README or .gitignore
3. Then:
```bash
cd runtrack-app
git init
git add .
git commit -m "Initial RunTrack app"
git remote add origin https://github.com/YOUR_USERNAME/runtrack-app.git
git push -u origin main
```

---

## 9. Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository** → select `runtrack-app`
3. Framework preset will auto-detect as **Next.js**
4. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL` → your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` → your anon key
5. Click **Deploy**

Vercel will give you a URL like `https://runtrack-app-xyz.vercel.app`.

---

## 10. Update OAuth redirect URLs

After deploying, go back to Supabase:

1. **Authentication → URL Configuration**
   - **Site URL**: `https://your-vercel-url.vercel.app`
   - **Redirect URLs**: add `https://your-vercel-url.vercel.app/auth/callback`
2. If using Google OAuth, also add `https://your-vercel-url.vercel.app/auth/callback` to the Google Cloud Console authorized redirect URIs

---

## Project structure

```
runtrack-app/
├── app/
│   ├── auth/
│   │   ├── page.tsx              # Sign in / Sign up page
│   │   ├── callback/route.ts     # OAuth callback handler
│   │   └── reset-password/       # Password reset page
│   ├── (app)/                    # Protected route group
│   │   ├── layout.tsx            # Shared nav layout
│   │   ├── home/page.tsx         # Dashboard
│   │   ├── run/page.tsx          # Active run timer
│   │   ├── gear/page.tsx         # Clothing recommendations
│   │   ├── journal/page.tsx      # Post-run journal
│   │   ├── history/page.tsx      # Run history
│   │   └── log/page.tsx          # Manual run entry
│   ├── globals.css               # Design tokens + base styles
│   └── layout.tsx                # Root layout
├── components/
│   ├── auth/                     # Auth form components
│   ├── nav/                      # AppNav top + bottom nav
│   └── home/                     # Home page components
├── lib/supabase/
│   ├── client.ts                 # Browser Supabase client
│   └── server.ts                 # Server Supabase client
├── middleware.ts                 # Session refresh + route protection
├── types/database.ts             # TypeScript database types
└── supabase/migrations/
    └── 001_initial.sql           # Database schema
```

---

## What's built vs what's next

### Done
- Auth: email/password sign-in, sign-up, forgot password, Google OAuth, Apple Sign In, guest mode
- Home page with live stats from Supabase
- Full database schema with RLS

### Still to build (app screens)
The following pages need to be created at their respective routes. They follow the same design language as the HTML mockups in the parent folder:
- `/run` — Active run timer (`runtrack_run.html` → Next.js)
- `/gear` — Clothing recommendations (`runtrack_gear.html` → Next.js)
- `/journal` — Post-run journal (`runtrack_journal.html` → Next.js)
- `/history` — Run history (`runtrack_history.html` → Next.js)
- `/log` — Log past run (`runtrack_log.html` → Next.js)
