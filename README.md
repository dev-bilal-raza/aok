# Art of Freelancing Karachi

A Next.js App Router website for Art of Freelancing Karachi. The research, site structure and launch checklist are in [docs/WEBSITE-PLAN.md](docs/WEBSITE-PLAN.md). The live catalogue is read directly from Supabase by Server Components. There is no API route, account system, dashboard, payment flow, enrollment form, or tracking.

## Prerequisites

- Node.js 22
- npm

## Install

```bash
npm ci
```

## Local demo

Create `.env.local` or export variables in your shell:

```bash
AOF_DEMO_MODE=true
```

Run:

```bash
npm run dev
```

Open `http://localhost:3000`. Demo mode uses a typed local fixture only outside Vercel Production and adds a visible preview notice plus `noindex`.

## Commands

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

`npm run start` serves the production build on port 3000.

## Supabase setup

New database, in the SQL Editor:

1. Run `supabase/migrations/001_courses.sql`.
2. Run `supabase/migrations/002_course_modules.sql`.
3. Run `supabase/seed.sql`. It is rerunnable and never overwrites existing rows.

Existing live database:

1. Check that the fees in the file are still current. They were confirmed in December 2026.
2. Run `supabase/migrations/002_course_modules.sql`.
3. Run `supabase/update_live_courses.sql`. **Published pages change immediately.** It replaces the summary, outcomes and syllabus, and fills duration, mode, fee and next batch only where they are empty.

Both course SQL files are generated. Edit `src/lib/preview-fixture.ts`, then run `npm run sql:courses`. `npm run sql:check` fails if they are out of date.

The site works before and after the migration, so code and SQL can go out in either order.

The migration creates one `public.courses` table, a UUID key, unique slug, RLS, public `SELECT` grants, and a published-only select policy. Public insert, update, and delete privileges and policies are not granted.

## Publish and edit courses

Use Supabase Table Editor:

1. Open `Table Editor` → `courses`.
2. Edit the title, summary, `best_for`, outcomes, `modules`, duration, `schedule` (class timings), mode, fee, next batch, cover, sort order or published state.
   `modules` is the full syllabus, as `[{"title": "Module", "topics": ["Topic"]}]`. The older `syllabus` list is shown only when `modules` is empty.
3. Set `published` to true only after owner approval.
4. Refresh the Next.js page. The app is dynamically rendered and does not need a rebuild for catalogue edits.

Keep `next_batch` in `YYYY-MM-DD` date format. Expired dates are hidden using Asia/Karachi time.

## Environment values

Copy `.env.example` to `.env.local` and fill only owner-approved values:

```text
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<publishable-key>
AOF_WHATSAPP_NUMBER=<digits-only>
AOF_CAMPUS_ADDRESS=<owner-confirmed street address>
AOF_DEMO_MODE=false
AOF_SITE_URL=<public address, once a custom domain is connected>
```

Use only the Supabase publishable key. Never add or ship a Supabase service-role key.

### WhatsApp number

`AOF_WHATSAPP_NUMBER` must contain 8–15 international digits, starting with a nonzero digit. Do not include `+`, spaces, or punctuation. Example format: `923001234567`.

The WhatsApp link is server-built and pre-fills a draft:

```text
Assalam o Alaikum AOF Karachi! Mujhe [course title] join karna hai. Kya aap next batch, timings, fees aur admission process bata sakte hain?
```

The visitor chooses whether to send. If the number is absent or invalid, the site links to the campus Instagram page instead. The historical candidate `0318 2361219` was not verified and is not configured anywhere in the live site.

## Images

Put campus or course photos in `public/images`.

- Supply an exact `/images/filename.jpg` style `cover_path` in Supabase.
- Supply a useful short `cover_alt`.
- Next.js validates that the path remains local to `/images`.
- Without a cover, the course shows its illustration from `src/components/CourseArt.tsx`. New courses get a generic one.
- The current classroom photos and logo are cropped from the institute's flyers at about 500 px wide. The classroom photos were then enlarged and sharpened. Replace them with originals using the same file names.
- Use `next/image` for meaningful supplied photos.
- The campus tour is `public/videos/campus-tour.mp4`, with its opening picture in `public/images/campus-tour-poster.jpg`. If a replacement has no black bars, update the crop on `.campus-video video` in `globals.css`.
- Do not fabricate campus photography or add earnings or accreditation claims.
- Student reviews live in `src/lib/reviews.ts`. Add only real ones, in the student's own words.

The one existing address in this README, `183D, Siraj Road, PECHS Block 2, Tariq Road, Karachi`, is an unverified historical contact candidate. It must not appear on the live site until owner-confirmed and placed in `AOF_CAMPUS_ADDRESS`.

## Vercel deployment

1. Push this project to GitHub.
2. In Vercel, choose **Add New → Project** and import the GitHub repository.
3. Keep the framework preset as **Next.js**.
4. Add Preview environment variables:
   - Live Supabase URL and publishable key
   - Owner-approved WhatsApp number
   - Owner-approved campus address
   - `AOF_DEMO_MODE=false` for a live catalogue preview
5. For local demo previews, set `AOF_DEMO_MODE=true` and do not add Supabase credentials if fixture-only rendering is desired.
6. Add the same live values to Production, and set `AOF_DEMO_MODE=false`.

Demo mode is ignored in Vercel Production. Production never falls back to fixtures or guessed contact details.

After changing environment variables, redeploy:

```bash
vercel --prod
```

The CLI is optional; Vercel normally redeploys after environment changes from **Deployments → Redeploy**.

## Behaviour

- Live mode with missing Supabase configuration shows a friendly contact state.
- Database failures show a retry/contact state, not a false 404.
- A real slug missing from a successful live read produces 404.
- An empty live catalogue says “Contact the campus for the next course list.”
- Production draft rows remain unpublished and are never rendered.
