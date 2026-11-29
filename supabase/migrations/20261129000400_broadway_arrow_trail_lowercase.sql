-- Broadway Arrow Trail: say "start" and "finish" in plain lowercase.
update public.blueprints set
  tagline = replace(tagline, 'from START all the way to FINISH!', 'from start all the way to finish!'),
  description = replace(replace(description, 'the word START, then', 'the word start, then'), 'the number 3 and FINISH, right near', 'the number 3 and finish, right near'),
  cubes = replace(replace(replace(replace(replace(replace(cubes::text,
    '"label": "START"', '"label": "Start"'),
    'Lay the word START flat', 'Lay the word start flat'),
    '"label": "FINISH, Part 1"', '"label": "Finish, part 1"'),
    '"label": "FINISH, Part 2"', '"label": "Finish, part 2"'),
    'start spelling FINISH: F, I and N', 'start spelling finish: F, I and N'),
    '"need"', '"need"')::jsonb
where slug = 'broadway-arrow-trail';

notify pgrst, 'reload schema';
