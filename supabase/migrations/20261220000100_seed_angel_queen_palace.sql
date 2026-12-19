-- Blueprint No. 040: Sawyer's Angel Queen Palace.
insert into public.blueprints (
  slug, number, name, tagline, description, inspired_by, fun_fact, sections, cubes,
  difficulty, price_cents, status, photo_url, designer, sort_order
)
values (
  'angel-queen-palace',
  (select coalesce(max(number), 0) + 1 from public.blueprints),
  'Angel Queen Palace',
  'A grand palace with four columns inside and two tall towers guarding it!',
  'Sawyer''s Angel Queen Palace! A grand palace sits in the middle of a big floor, with a doorway at the front and four tall columns standing inside. Two tall towers guard the back corners, each with a skinny stem on top, and little steps climb up along the side.',
  '',
  'Many real palaces have rows of tall columns inside. In ancient Greece and Rome, columns held up the roof of big buildings like temples and palaces.',
  '[{"w": 1, "d": 1, "count": 1}]'::jsonb,
  '{"need": "684 magnetic cube blocks (any pictures or colors)", "steps": [{"label": "The Big Floor", "note": "Start with a big, flat floor: 16 blocks wide, 12 deep and 1 tall. The whole palace stands on it.", "boxes": [{"x": 0, "y": 0, "z": 0, "w": 16, "d": 12, "h": 1}]}, {"label": "The Left Tower", "note": "Near the back left corner, build a tall tower: 3 blocks wide, 3 long and 15 tall. Stand a skinny stem of 5 blocks in the middle of its roof.", "boxes": [{"x": 1, "y": 1, "z": 1, "w": 3, "d": 3, "h": 15}, {"x": 2, "y": 2, "z": 16, "w": 1, "d": 1, "h": 5}]}, {"label": "The Right Tower", "note": "Near the back right corner, build the second tower: 3 wide, 3 long and 13 tall. It has a skinny stem of 4 blocks on top.", "boxes": [{"x": 12, "y": 1, "z": 1, "w": 3, "d": 3, "h": 13}, {"x": 13, "y": 2, "z": 14, "w": 1, "d": 1, "h": 4}]}, {"label": "The Palace Walls", "note": "In the middle, build the palace walls, 1 block thick and 7 tall: a left wall 6 long, a right wall 6 long, and a back wall 5 wide. The front has two short walls with a doorway, 2 blocks wide, in between.", "boxes": [{"x": 5, "y": 4, "z": 1, "w": 1, "d": 6, "h": 7}, {"x": 11, "y": 4, "z": 1, "w": 1, "d": 6, "h": 7}, {"x": 6, "y": 4, "z": 1, "w": 5, "d": 1, "h": 7}, {"x": 6, "y": 9, "z": 1, "w": 2, "d": 1, "h": 7}, {"x": 9, "y": 9, "z": 1, "w": 2, "d": 1, "h": 7}]}, {"label": "The Columns", "note": "Inside the palace, stand 4 tall columns on the floor, 1 block wide, 1 long and 6 tall. Put them in a square, with 1 empty block between them.", "boxes": [{"x": 7, "y": 5, "z": 1, "w": 1, "d": 1, "h": 6}, {"x": 9, "y": 5, "z": 1, "w": 1, "d": 1, "h": 6}, {"x": 7, "y": 7, "z": 1, "w": 1, "d": 1, "h": 6}, {"x": 9, "y": 7, "z": 1, "w": 1, "d": 1, "h": 6}]}, {"label": "The Roof", "note": "Cover the palace with a flat roof: 7 blocks wide, 6 long and 1 tall. It rests on the walls and on the four columns.", "boxes": [{"x": 5, "y": 4, "z": 8, "w": 7, "d": 6, "h": 1}]}, {"label": "The Steps", "note": "Along the left side of the palace, build 2 steps: the first is 1 block wide, 6 long and 1 tall, and the second is 1 wide, 6 long and 2 tall, right next to the wall.", "boxes": [{"x": 3, "y": 4, "z": 1, "w": 1, "d": 6, "h": 1}, {"x": 4, "y": 4, "z": 1, "w": 1, "d": 6, "h": 2}]}]}'::jsonb,
  4,
  500,
  'live',
  '/photos/angel-queen-palace.webp',
  '',
  (select coalesce(max(sort_order), 0) + 1 from public.blueprints)
)
on conflict (slug) do nothing;

insert into private.blueprint_keys (blueprint_id)
select id from public.blueprints where slug = 'angel-queen-palace'
on conflict (blueprint_id) do nothing;

notify pgrst, 'reload schema';
