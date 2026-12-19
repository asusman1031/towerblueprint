-- Blueprint No. 039: Sawyer's Stairs to Heaven.
insert into public.blueprints (
  slug, number, name, tagline, description, inspired_by, fun_fact, sections, cubes,
  difficulty, price_cents, status, photo_url, designer, sort_order
)
values (
  'stairs-to-heaven',
  (select coalesce(max(number), 0) + 1 from public.blueprints),
  'Stairs to Heaven',
  'A giant floating cube you can see right through, with stairs climbing up to it!',
  'Sawyer''s Stairs to Heaven! A huge, flat floor holds a tall hollow cube, with a window that goes all the way through. A staircase climbs up the side, one step higher each time, right up to the roof. It takes a LOT of blocks, so go slowly and count the layers!',
  '',
  'The Great Pyramid in Egypt has about 200 layers of stone steps, so tall that some early kings believed it was a staircase to the sky!',
  '[{"w": 1, "d": 1, "count": 1}]'::jsonb,
  '{"need": "561 magnetic cube blocks (any pictures or colors)", "photos": ["/photos/stairs-to-heaven-side.webp"], "steps": [{"label": "The Floor", "note": "Start with a big, flat floor: 12 blocks wide, 10 deep and 1 tall. The whole tower stands on it.", "boxes": [{"x": 0, "y": 0, "z": 0, "w": 12, "d": 10, "h": 1}]}, {"label": "The Two Walls", "note": "Along the left side, build two tall walls, each 2 blocks wide, 7 deep and 7 tall. Leave a gap of 3 blocks between them. You''ll be able to see right through the gap!", "boxes": [{"x": 0, "y": 3, "z": 1, "w": 2, "d": 7, "h": 7}, {"x": 5, "y": 3, "z": 1, "w": 2, "d": 7, "h": 7}]}, {"label": "The Back Wall", "note": "Close the back with a wall between the two walls: 3 blocks wide, 2 deep and 7 tall. Now there''s an open window at the front.", "boxes": [{"x": 2, "y": 8, "z": 1, "w": 3, "d": 2, "h": 7}]}, {"label": "The Roof", "note": "Cover everything with a big roof: 7 blocks wide, 7 deep and 2 tall. It looks like a hollow cube!", "boxes": [{"x": 0, "y": 3, "z": 8, "w": 7, "d": 7, "h": 2}]}, {"label": "The Stairs to Heaven", "note": "Build the stairs along the right side of the walls. Each step is 1 block wide and 7 deep. The first one is 5 blocks tall, then 4, 3, 2 and 1.", "boxes": [{"x": 7, "y": 3, "z": 1, "w": 1, "d": 7, "h": 5}, {"x": 8, "y": 3, "z": 1, "w": 1, "d": 7, "h": 4}, {"x": 9, "y": 3, "z": 1, "w": 1, "d": 7, "h": 3}, {"x": 10, "y": 3, "z": 1, "w": 1, "d": 7, "h": 2}, {"x": 11, "y": 3, "z": 1, "w": 1, "d": 7, "h": 1}]}]}'::jsonb,
  4,
  500,
  'live',
  '/photos/stairs-to-heaven.webp',
  '',
  (select coalesce(max(sort_order), 0) + 1 from public.blueprints)
)
on conflict (slug) do nothing;

insert into private.blueprint_keys (blueprint_id)
select id from public.blueprints where slug = 'stairs-to-heaven'
on conflict (blueprint_id) do nothing;

notify pgrst, 'reload schema';
