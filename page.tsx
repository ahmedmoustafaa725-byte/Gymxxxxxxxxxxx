# NileFit AI Coach

NileFit AI Coach is a Next.js / React / TypeScript fitness app with Supabase as the production source of truth and Gemini as the AI coaching provider.

The current UI design is preserved. The data layer has been delocalized so real logged-in users read and write their own Supabase data instead of local demo state.

## What Changed in This Version

- Replaced app-wide local fallback state in `lib/app-state.tsx` with Supabase-backed hydration and writes.
- Expanded `services/database/repository.ts` with repository functions for profiles, onboarding answers, calorie targets, workout plans, workouts, scheduled workouts, workout sessions, exercise logs, exercise library, meal plans, meals, food logs, progress entries, weekly check-ins, chat messages, AI-generated plans, and admin settings.
- Added `supabase/migrations/002_delocalized_training_features.sql` for onboarding answers, scheduled workouts, exercise logs, meal plans, planned meals, AI-generated plans, indexes, and RLS policies.
- Updated auth behavior so mock/demo mode only runs when `NEXT_PUBLIC_USE_MOCK_AUTH=true` or Supabase env variables are missing.
- New real accounts start empty: no fake meals, no fake workouts, no fake progress, and no fake workout history.
- First-time users are routed to onboarding before the dashboard.
- Onboarding saves answers to Supabase, saves calorie targets, generates a plan, and marks onboarding complete.
- Added a calendar page at `/calendar` using Supabase-backed workout and meal/session data.
- Workout sessions save to Supabase and create exercise-level logs.
- Workout completion marks the scheduled workout completed.
- Added navigation entry for Calendar.
- Kept demo/mock fallback only for local demos.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Supabase Auth, Postgres, and RLS
- Gemini API through server-side routes
- Recharts
- Lucide React icons
- next-themes

## Required Environment Variables

For Netlify production, set these in **Site configuration → Environment variables**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
AI_PROVIDER=gemini
AI_MODEL=gemini-3.5-flash
NEXT_PUBLIC_APP_URL=https://YOUR_NETLIFY_SITE.netlify.app
NEXT_PUBLIC_USE_MOCK_AUTH=false
```

Notes:

- `NEXT_PUBLIC_USE_MOCK_AUTH=false` is required for real production accounts.
- Mock/demo mode is only active when `NEXT_PUBLIC_USE_MOCK_AUTH=true` or Supabase env variables are missing.
- The Gemini model name must match a model enabled in your Google AI Studio account. If your account does not expose `gemini-3.5-flash`, set `AI_MODEL` to the available flash model used by your app.

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open:

```txt
http://localhost:3000
```

For a quick local demo without Supabase, set:

```env
NEXT_PUBLIC_USE_MOCK_AUTH=true
```

For real local Supabase testing, set Supabase variables and use:

```env
NEXT_PUBLIC_USE_MOCK_AUTH=false
```

## Supabase Setup

### 1. Create a Supabase project

Create a new project in Supabase and copy:

- Project URL → `NEXT_PUBLIC_SUPABASE_URL`
- Project API anon public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 2. Run SQL migrations

Open **Supabase Dashboard → SQL Editor** and run these files in order:

```txt
supabase/migrations/001_initial_schema.sql
supabase/migrations/002_delocalized_training_features.sql
```

The migrations create user-owned tables, relationships, indexes, triggers, and Row Level Security policies.

### 3. Seed public exercise and meal data

Run:

```txt
supabase/seed/001_seed.sql
```

This adds starter exercises, video metadata, meals, ingredients, and admin settings.

### 4. Configure Supabase Auth redirect URLs

In **Supabase Dashboard → Authentication → URL Configuration** set:

```txt
Site URL:
https://YOUR_NETLIFY_SITE.netlify.app
```

Add redirect URLs:

```txt
https://YOUR_NETLIFY_SITE.netlify.app/**
http://localhost:3000/**
```

### 5. Create admin users

Admin access is controlled by the `public.users.role` value.

After creating an account, run:

```sql
update public.users
set role = 'admin'
where email = 'your-admin-email@example.com';
```

## Netlify Deployment

### 1. Push the project to GitHub

Commit the updated project and push it to a GitHub repository.

### 2. Import into Netlify

In Netlify:

1. Add new site.
2. Import from GitHub.
3. Choose the repository.
4. Use these build settings:

```txt
Build command: npm run build
Publish directory: .next
```

Netlify should detect Next.js automatically. If not, install/enable the official Netlify Next.js runtime/plugin.

### 3. Add environment variables

Add all required variables from the environment section.

### 4. Deploy

Trigger a new deploy.

### 5. Test production with a new user account

Use a brand-new email address and verify:

1. Register a new account.
2. The app opens onboarding before dashboard.
3. Dashboard has no fake meals, fake progress, or fake completed sessions.
4. Submit onboarding.
5. A workout plan and calorie target are saved.
6. Calendar shows planned workouts/rest days.
7. Start Today's Workout opens the workout flow.
8. Save a workout session.
9. Progress charts update from saved sessions/logs.
10. Add a manual meal.
11. Food log appears in dashboard, calorie tracker, and calendar.

## Gemini AI Behavior

Gemini is called from server-side routes only:

```txt
app/api/ai/workout-plan/route.ts
app/api/ai/meal-plan/route.ts
app/api/ai/food-parser/route.ts
```

Gemini uses onboarding answers to generate:

- Weekly workout split
- Exercises
- Sets and reps
- Rest times
- Progression advice
- Diet plan suggestions
- Calories and macros
- Injury-aware notes

Gemini must not overwrite manual logs. Regeneration replaces AI-generated plans only; completed workout history, food logs, progress entries, and manual data remain untouched.

## Exercise Videos and External Sources

The app stores exercise metadata and video/source/license fields in Supabase.

`services/database/exerciseVideoSource.ts` documents safe provider options. For Muscle & Strength or any other external exercise site:

- Do not hotlink videos unless the source explicitly allows it.
- Do not scrape or re-host copyrighted videos without permission.
- Store external links and attribution metadata when legally permitted.
- Prefer licensed, owned, Wikimedia, wger-compatible, or explicitly embeddable media.
- Use a seed/import script only for metadata and URLs that you have permission to use.

The phrase “all workouts in the world” is implemented as a scalable professional exercise library structure, not a literal attempt to add every exercise ever created.

## Database Tables Used

User-owned tables:

- `profiles`
- `onboarding_answers`
- `calorie_targets`
- `workout_plans`
- `workouts`
- `scheduled_workouts`
- `workout_sessions`
- `exercise_logs`
- `meal_plans`
- `planned_meals`
- `food_logs`
- `progress_entries`
- `weekly_checkins`
- `chat_messages`
- `ai_generated_plans`

Public/admin tables:

- `users`
- `exercises`
- `exercise_videos`
- `exercise_library` view
- `meals`
- `ingredients`
- `workout_templates`
- `admin_settings`

RLS is enabled. Users can access only their own records. Public library tables are readable. Admin management requires `public.users.role = 'admin'`.

## Verification Checklist

After deployment, verify:

- `localStorage` only appears in mock/demo auth logic.
- No `useLocalStorage` hook is used by production app state.
- New real users start empty.
- Onboarding appears once.
- Gemini creates plans after onboarding.
- Calendar works from Supabase data.
- Start Today's Workout works.
- Workout logs save correctly.
- Exercise videos/source fields render from Supabase data.
- Charts use saved Supabase workout, progress, and food data.
- Admin pages use repository/Supabase CRUD where connected.
- Build passes with:

```bash
npm run build
```
