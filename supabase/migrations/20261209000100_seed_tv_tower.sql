-- Blueprint No. 037: Sawyer's TV Tower.
insert into public.blueprints (
  slug, number, name, tagline, description, inspired_by, fun_fact, sections, cubes,
  difficulty, price_cents, status, photo_url, designer, sort_order
)
values (
  'tv-tower',
  (select coalesce(max(number), 0) + 1 from public.blueprints),
  'TV Tower',
  'A big TV screen with a tall antenna sticking up from the top!',
  'Sawyer''s TV Tower! It''s a big, wide TV made of lots of colorful pictures, with a tall antenna tower rising from the top and a skinny tip at the very end. Look closely at the screen and you''ll spot all sorts of different block pictures.',
  '',
  'Before cable and the internet, TVs got their shows through a tall antenna on the roof. Some TV towers in the world are taller than 600 meters!',
  '[{"w": 1, "d": 1, "count": 1}]'::jsonb,
  '{"need": "189 magnetic cube blocks (any pictures or colors)", "steps": [{"label": "The TV", "note": "Build the TV: a wide, solid wall 11 blocks wide, 2 deep and 7 tall. Sawyer made the screen area out of lots of different pictures.", "boxes": [{"x": 0, "y": 0, "z": 0, "w": 11, "d": 2, "h": 7}]}, {"label": "The Antenna Tower", "note": "On top of the TV, a little to the left of the middle, build a tower 2 blocks wide, 2 deep and 8 tall.", "boxes": [{"x": 4, "y": 0, "z": 7, "w": 2, "d": 2, "h": 8}]}, {"label": "The Antenna Tip", "note": "Finish with a skinny stem of 3 blocks standing on top of the tower. That''s the antenna!", "boxes": [{"x": 4, "y": 0, "z": 15, "w": 1, "d": 1, "h": 3}]}]}'::jsonb,
  2,
  500,
  'live',
  '/photos/tv-tower.webp',
  '',
  (select coalesce(max(sort_order), 0) + 1 from public.blueprints)
)
on conflict (slug) do nothing;

insert into private.blueprint_keys (blueprint_id)
select id from public.blueprints where slug = 'tv-tower'
on conflict (blueprint_id) do nothing;

notify pgrst, 'reload schema';
