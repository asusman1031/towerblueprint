-- Blueprint No. 038: Sawyer's Stabilized Tower.
insert into public.blueprints (
  slug, number, name, tagline, description, inspired_by, fun_fact, sections, cubes,
  difficulty, price_cents, status, photo_url, designer, sort_order
)
values (
  'stabilized-tower',
  (select coalesce(max(number), 0) + 1 from public.blueprints),
  'Stabilized Tower',
  'A tall tower that stands on three legs so it never tips over!',
  'Sawyer''s Stabilized Tower! A big, tall body stands on a strong center leg, with two arms sticking out to the sides. A skinny stabilizer leg holds up the end of each arm, so the whole tower stays balanced on three legs.',
  '',
  'A tripod is a stand with three legs. Three legs are the smallest number that can hold something steady on any floor, even a bumpy one!',
  '[{"w": 1, "d": 1, "count": 1}]'::jsonb,
  '{"need": "134 magnetic cube blocks (any pictures or colors)", "photos": ["/photos/stabilized-tower-side.webp"], "steps": [{"label": "The Center Leg", "note": "Start with the middle leg: a block 1 wide, 2 deep and 8 tall, standing on the floor.", "boxes": [{"x": 4, "y": 0, "z": 0, "w": 1, "d": 2, "h": 8}]}, {"label": "The Body", "note": "On top of the leg, build the big body: 4 blocks wide, 2 deep and 12 tall. The center leg is under the middle of the body.", "boxes": [{"x": 3, "y": 0, "z": 8, "w": 4, "d": 2, "h": 12}]}, {"label": "The Arms", "note": "Stick out one arm on each side of the body at the bottom: 3 blocks to the left and 3 blocks to the right.", "boxes": [{"x": 0, "y": 0, "z": 8, "w": 3, "d": 1, "h": 1}, {"x": 7, "y": 0, "z": 8, "w": 3, "d": 1, "h": 1}]}, {"label": "The Stabilizers", "note": "Stand a skinny leg under the end of each arm, 1 block wide and 8 tall. These stabilizers keep the tower from tipping over!", "boxes": [{"x": 0, "y": 0, "z": 0, "w": 1, "d": 1, "h": 8}, {"x": 9, "y": 0, "z": 0, "w": 1, "d": 1, "h": 8}]}]}'::jsonb,
  3,
  500,
  'live',
  '/photos/stabilized-tower.webp',
  '',
  (select coalesce(max(sort_order), 0) + 1 from public.blueprints)
)
on conflict (slug) do nothing;

insert into private.blueprint_keys (blueprint_id)
select id from public.blueprints where slug = 'stabilized-tower'
on conflict (blueprint_id) do nothing;

notify pgrst, 'reload schema';
