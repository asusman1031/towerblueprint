-- Blueprint No. 041: Sawyer's Queen of Heaven Palace (Best Design, Extreme Ultra Expert).
insert into public.blueprints (
  slug, number, name, tagline, description, inspired_by, fun_fact, sections, cubes,
  difficulty, price_cents, status, photo_url, designer, award, sort_order
)
values (
  'queen-of-heaven-palace',
  (select coalesce(max(number), 0) + 1 from public.blueprints),
  'Queen of Heaven Palace',
  'Sawyer''s biggest palace ever: two sky-high towers, a columned palace and four stair mounds!',
  'Sawyer''s Queen of Heaven Palace! A huge floor holds a grand palace with four tall columns inside it and a doorway at the front. Two super tall towers rise behind it, each with a skinny stem reaching toward the sky, and stepped mounds fill the front corners. It''s the biggest blueprint on the site, and the winner of the Best Design award!',
  '',
  'The tallest towers in the world have tall, thin tops called spires. Spires reach up high so they can be seen from far away, just like the stems on top of these towers.',
  '[{"w": 1, "d": 1, "count": 1}]'::jsonb,
  '{"need": "939 magnetic cube blocks (any pictures or colors)", "photos": ["/photos/queen-of-heaven-palace-side.webp"], "steps": [{"label": "The Big Floor", "note": "Start with a huge, flat floor: 20 blocks wide, 12 deep and 1 tall. The whole palace stands on it.", "boxes": [{"x": 0, "y": 0, "z": 0, "w": 20, "d": 12, "h": 1}]}, {"label": "The Tall Left Tower", "note": "Near the back left, build the tallest tower: 3 blocks wide, 3 long and 20 tall. Stand a skinny stem of 6 blocks on the middle of its roof.", "boxes": [{"x": 2, "y": 6, "z": 1, "w": 3, "d": 3, "h": 20}, {"x": 3, "y": 7, "z": 21, "w": 1, "d": 1, "h": 6}]}, {"label": "The Right Tower", "note": "Near the back right, build the second tower: 3 wide, 3 long and 17 tall, with a skinny stem of 5 blocks on top.", "boxes": [{"x": 15, "y": 6, "z": 1, "w": 3, "d": 3, "h": 17}, {"x": 16, "y": 7, "z": 18, "w": 1, "d": 1, "h": 5}]}, {"label": "The Palace Walls", "note": "In the middle, build the palace walls, 1 block thick and 7 tall: a left wall and a right wall, each 6 long, a back wall 5 wide, and two short walls at the front with a 1-block doorway between them.", "boxes": [{"x": 7, "y": 3, "z": 1, "w": 1, "d": 6, "h": 7}, {"x": 13, "y": 3, "z": 1, "w": 1, "d": 6, "h": 7}, {"x": 8, "y": 3, "z": 1, "w": 5, "d": 1, "h": 7}, {"x": 8, "y": 8, "z": 1, "w": 2, "d": 1, "h": 7}, {"x": 11, "y": 8, "z": 1, "w": 2, "d": 1, "h": 7}]}, {"label": "The Columns Inside", "note": "Inside the palace, stand 4 tall columns on the floor, each 1 block wide, 1 long and 7 tall. Put them in a square with 1 empty block between them.", "boxes": [{"x": 9, "y": 5, "z": 1, "w": 1, "d": 1, "h": 7}, {"x": 11, "y": 5, "z": 1, "w": 1, "d": 1, "h": 7}, {"x": 9, "y": 7, "z": 1, "w": 1, "d": 1, "h": 7}, {"x": 11, "y": 7, "z": 1, "w": 1, "d": 1, "h": 7}]}, {"label": "The Palace Roof", "note": "Cover the palace with a flat roof: 7 blocks wide, 6 long and 1 tall. It rests on the walls and on the four columns.", "boxes": [{"x": 7, "y": 3, "z": 8, "w": 7, "d": 6, "h": 1}]}, {"label": "The Palace Steps", "note": "Along the left side of the palace, build 3 steps, each 1 block wide and 6 long: the first is 1 tall, the second 2 tall and the third 3 tall, right next to the wall.", "boxes": [{"x": 4, "y": 3, "z": 1, "w": 1, "d": 6, "h": 1}, {"x": 5, "y": 3, "z": 1, "w": 1, "d": 6, "h": 2}, {"x": 6, "y": 3, "z": 1, "w": 1, "d": 6, "h": 3}]}, {"label": "The Left Mound", "note": "In the front left corner, build a mound that goes up like steps: 5 wide and 5 deep for the first layer, then 4 by 4, then 3 by 3, each 1 tall. Finish with a skinny column of 3 blocks on the corner.", "boxes": [{"x": 0, "y": 0, "z": 1, "w": 5, "d": 5, "h": 1}, {"x": 0, "y": 0, "z": 2, "w": 4, "d": 4, "h": 1}, {"x": 0, "y": 0, "z": 3, "w": 3, "d": 3, "h": 1}, {"x": 0, "y": 0, "z": 4, "w": 1, "d": 1, "h": 3}]}, {"label": "The Right Mound", "note": "In the front right corner, build a matching mound: 5 wide and 5 deep, then 4 by 4, then 3 by 3, each 1 tall. Finish with a skinny column of 4 blocks.", "boxes": [{"x": 15, "y": 0, "z": 1, "w": 5, "d": 5, "h": 1}, {"x": 16, "y": 0, "z": 2, "w": 4, "d": 4, "h": 1}, {"x": 17, "y": 0, "z": 3, "w": 3, "d": 3, "h": 1}, {"x": 18, "y": 1, "z": 4, "w": 1, "d": 1, "h": 4}]}]}'::jsonb,
  5,
  500,
  'live',
  '/photos/queen-of-heaven-palace.webp',
  '',
  'Best Design',
  (select coalesce(max(sort_order), 0) + 1 from public.blueprints)
)
on conflict (slug) do nothing;

insert into private.blueprint_keys (blueprint_id)
select id from public.blueprints where slug = 'queen-of-heaven-palace'
on conflict (blueprint_id) do nothing;

notify pgrst, 'reload schema';
