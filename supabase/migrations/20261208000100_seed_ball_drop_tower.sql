-- Blueprint No. 036: Sawyer's Ball Drop Tower.
insert into public.blueprints (
  slug, number, name, tagline, description, inspired_by, fun_fact, sections, cubes,
  difficulty, price_cents, status, photo_url, designer, sort_order
)
values (
  'ball-drop-tower',
  (select coalesce(max(number), 0) + 1 from public.blueprints),
  'Ball Drop Tower',
  'A tall tower with a ball balanced on top, ready to drop!',
  'Sawyer''s Ball Drop Tower! A flat base plate holds a tall, chunky shaft, and a skinny pole stands on top with a ball balanced at the very end. It''s just like the big ball that drops at midnight on New Year''s Eve!',
  '',
  'Every New Year''s Eve, a giant glittering ball slides down a tall pole in Times Square in New York City at midnight. The very first ball drop there was in 1907!',
  '[{"w": 1, "d": 1, "count": 1}]'::jsonb,
  '{"need": "125 magnetic cube blocks (any pictures or colors), plus 1 light ball for the top", "photos": ["/photos/ball-drop-tower-side.webp"], "steps": [{"label": "The Base Plate", "note": "Start with a flat, solid base plate: 5 blocks wide, 4 deep and 2 tall.", "boxes": [{"x": 0, "y": 0, "z": 0, "w": 5, "d": 4, "h": 2}]}, {"label": "The Tall Shaft", "note": "Build the tall shaft in the middle of the plate: 3 blocks wide, 3 long and 9 tall. Leave 1 row of the plate sticking out in front.", "boxes": [{"x": 1, "y": 1, "z": 2, "w": 3, "d": 3, "h": 9}]}, {"label": "The Ball Pole", "note": "Stand a skinny pole of 4 blocks on the middle of the shaft''s roof. Then balance a light ball on top. Sawyer used a toy golf ball, like the ball that drops on New Year''s Eve!", "boxes": [{"x": 2, "y": 2, "z": 11, "w": 1, "d": 1, "h": 4}]}]}'::jsonb,
  2,
  500,
  'live',
  '/photos/ball-drop-tower.webp',
  '',
  (select coalesce(max(sort_order), 0) + 1 from public.blueprints)
)
on conflict (slug) do nothing;

insert into private.blueprint_keys (blueprint_id)
select id from public.blueprints where slug = 'ball-drop-tower'
on conflict (blueprint_id) do nothing;

notify pgrst, 'reload schema';
