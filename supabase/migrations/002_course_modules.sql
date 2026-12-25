-- Adds the fields used by the course list and course pages. Safe to rerun.
alter table public.courses
  add column if not exists best_for text null,
  add column if not exists schedule text null,
  add column if not exists modules jsonb null;

comment on column public.courses.best_for is 'One sentence: who this course suits.';
comment on column public.courses.schedule is 'Class days and times, for example: Sunday, 2 PM to 5 PM.';
comment on column public.courses.modules is 'Syllabus: [{"title": "Module name", "topics": ["Topic", "Topic"]}]';

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'courses_modules_is_array' and conrelid = 'public.courses'::regclass
  ) then
    alter table public.courses
      add constraint courses_modules_is_array
      check (modules is null or jsonb_typeof(modules) = 'array');
  end if;
end $$;
