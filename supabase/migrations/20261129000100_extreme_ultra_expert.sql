-- A fifth level: Extreme Ultra Expert.
alter table public.blueprints drop constraint if exists blueprints_difficulty_check;
alter table public.blueprints add constraint blueprints_difficulty_check check (difficulty between 1 and 5);

notify pgrst, 'reload schema';
