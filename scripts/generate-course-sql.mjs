// Builds the course SQL from src/lib/preview-fixture.ts, so the content is edited in one place.
//   npm run sql:courses   rewrite both SQL files
//   npm run sql:check     fail if either file is out of date
import { readFileSync, writeFileSync } from "node:fs";
import { previewCourses } from "../src/lib/preview-fixture.ts";

const check = process.argv.includes("--check");
let stale = false;

function output(name, sql) {
  const file = new URL(`../supabase/${name}`, import.meta.url);
  if (!check) return writeFileSync(file, sql);
  if (readFileSync(file, "utf8") !== sql) {
    console.error(`supabase/${name} is out of date. Run: npm run sql:courses`);
    stale = true;
  }
}

const q = v=>v==null?"null":typeof v==="number"?String(v):`'${v.replaceAll("'","''")}'`;
const arr = a=>`array[\n      ${a.map(q).join(",\n      ")}\n    ]`;
const json = m=>`'${JSON.stringify(m,null,2).replaceAll("'","''")}'::jsonb`;
const date = d=>d?`date ${q(d)}`:"null";
const seed = previewCourses.map(c=>`  (\n    ${q(c.slug)}, ${q(c.title)},\n    ${q(c.summary)},\n    ${q(c.best_for)},\n    ${c.sort_order}, false,\n    ${arr(c.outcomes)},\n    ${arr(c.syllabus)},\n    ${json(c.modules)},\n    ${q(c.duration)}, ${q(c.mode)}, ${q(c.fee_pkr)}, ${date(c.next_batch)}\n  )`).join(",\n");
output("seed.sql",`-- For a new database. Rows start unpublished and existing rows are never changed.
-- Fees and durations were confirmed in December 2026. Batch dates and the Digital Marketing duration are not set.
insert into public.courses (
  slug, title, summary, best_for, sort_order, published,
  outcomes, syllabus, modules, duration, mode, fee_pkr, next_batch
) values
${seed}
on conflict (slug) do nothing;
`);
const upd = previewCourses.map(c=>`update public.courses set
  summary = ${q(c.summary)},
  best_for = ${q(c.best_for)},
  outcomes = ${arr(c.outcomes)},
  syllabus = ${arr(c.syllabus)},
  modules = ${json(c.modules)},
  duration = coalesce(duration, ${q(c.duration)}),
  mode = coalesce(mode, ${q(c.mode)}),
  fee_pkr = coalesce(fee_pkr, ${q(c.fee_pkr)}),
  next_batch = coalesce(next_batch, ${date(c.next_batch)})
where slug = ${q(c.slug)};`).join("\n\n");
output("update_live_courses.sql",`-- For the existing live database. Run 002_course_modules.sql first.
-- THIS CHANGES PUBLISHED PAGES IMMEDIATELY. Fees and durations were confirmed in December 2026.
-- Batch dates and the Digital Marketing duration are not set: add them in the Table Editor.
-- Replaces summary, outcomes and syllabus. Fills duration, mode, fee and next batch only where they are empty.
begin;

${upd}

commit;
`);

if (stale) process.exit(1);
