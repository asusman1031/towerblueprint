import "server-only";
import { db } from "@/lib/supabase";
import { cleanStructure, type Structure } from "@/lib/structure";
import { cleanBoxes, type BoxDesign } from "@/lib/boxes";
import { cleanBricks, type BrickDesign } from "@/lib/bricks";
import { cleanDice, type DiceDesign } from "@/lib/dice";
import { cleanCubes, type CubeDesign } from "@/lib/cubes";
import { cleanPaper, type PaperDesign } from "@/lib/paper";
import { cleanTiles, type TileDesign } from "@/lib/tiles";
import { cleanSections, type Section } from "@/lib/tower";

export type Status = "draft" | "coming_soon" | "live";

export type Blueprint = {
  id: string;
  slug: string;
  number: number;
  name: string;
  tagline: string;
  description: string;
  inspired_by: string;
  fun_fact: string;
  sections: Section[];
  structure: Structure | null; // set for sideways builds; then `sections` is only a placeholder
  tiles: TileDesign | null; // set for magnetic tile builds; then `sections` is only a placeholder
  bricks: BrickDesign | null; // set for studded brick builds (LEGO); then `sections` is only a placeholder
  boxes: BoxDesign | null; // set for cardboard box builds; then `sections` is only a placeholder
  dice: DiceDesign | null; // set for dice builds; then `sections` is only a placeholder
  paper: PaperDesign | null; // set for packing paper builds; then `sections` is only a placeholder
  cubes: CubeDesign | null; // set for free-form magnetic block builds; then `sections` is only a placeholder
  difficulty: number;
  price_cents: number;
  checkout_url: string | null;
  status: Status;
  photo_url: string | null;
  designer: string;
  award?: string | null; // a prize the blueprint won, like "Best Design"
  original_pages: number;
  preview_url: string | null;
  sort_order: number;
};

export type OriginalFile = { id: number; mime: string; filename: string };

export type SiteSettings = {
  architectNote: string;
  customPriceCents: number;
  customOpen: boolean;
};

// Used until the database is connected, and as the seed row in Supabase.
export const SEED_BLUEPRINTS: Blueprint[] = [
  {
    id: "seed-jeddah",
    slug: "jeddah-tower",
    number: 1,
    name: "Jeddah Tower",
    tagline: "A super-skinny supertall that goes up, up, up.",
    description:
      "Sawyer's very first blueprint. Four sections that get skinnier as they go up, just like the real tower. It starts with a wide, strong base and ends with a spire one block wide.",
    inspired_by: "Jeddah Tower, Saudi Arabia",
    fun_fact:
      "The real Jeddah Tower is being built in Saudi Arabia. When it's finished it is planned to be about 1 kilometer tall (more than 3,000 feet), which would make it the tallest building in the world, taller than the Burj Khalifa.",
    sections: [
      { w: 5, d: 5, count: 6, label: "The Base" },
      { w: 3, d: 3, count: 12, label: "The Lower Tower" },
      { w: 2, d: 2, count: 12, label: "The Upper Tower" },
      { w: 1, d: 1, count: 21, label: "The Spire" },
    ],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/jeddah-tower-v2.jpg",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 1,
  },
  {
    id: "seed-snake-rope",
    slug: "snake-rope",
    number: 2,
    name: "The Snake Rope",
    tagline: "A bridge on pillars that leaps across two chairs and snakes over the table.",
    description:
      "Sawyer's second blueprint, and his first one that goes sideways! Three pillars hold up a long beam. It crosses two chairs, drops down, and turns into a zig-zag snake on the table.",
    inspired_by: "Sawyer's imagination",
    fun_fact:
      "Bridges and buildings use pillars (engineers call them columns) to carry weight down to the ground. The longer the beam between two pillars, the stronger it has to be. That's why Pillar C stands right under the lower beam.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: {
      startLayer: 19,
      photos: ["/photos/snaking-pillar-structure-chairs.jpg"],
      parts: [
        {
          kind: "pillar",
          label: "Pillar A",
          on: "first chair",
          base: { w: 3, d: 2, layers: 4 },
          holds: { part: 2, block: 1 },
          note: "Build it on the seat of the first chair, near the back.",
        },
        {
          kind: "pillar",
          label: "Pillar B",
          on: "first chair",
          base: { w: 3, d: 2, layers: 4 },
          holds: { part: 2, block: 9 },
          note: "Build it on the same chair seat, next to Pillar A.",
        },
        {
          kind: "path",
          label: "The Top Beam",
          runs: [{ dir: "E", n: 13 }],
          note: "Start on top of Pillar A. The beam sits right on top of Pillar B, then keeps going until it reaches the back of the second chair.",
        },
        {
          kind: "path",
          label: "The Drop",
          runs: [{ dir: "D", n: 4 }],
          note: "Hang blocks straight down from the end of the top beam. Sawyer used a TNT block here!",
        },
        {
          kind: "pillar",
          label: "Pillar C",
          on: "second chair",
          base: { w: 3, d: 2, layers: 7 },
          holds: { part: 5, block: 3 },
          note: "Build it on the seat of the second chair, between the chair back and the table.",
        },
        {
          kind: "path",
          label: "The Lower Beam",
          runs: [{ dir: "E", n: 8 }],
          note: "Stick it to the side of the last block of the drop and head for the table. Pillar C holds it up.",
        },
        {
          kind: "path",
          label: "The Snake",
          on: "table",
          runs: [
            { dir: "E", n: 7 },
            { dir: "N", n: 10 },
            { dir: "E", n: 5 },
            { dir: "N", n: 8 },
            { dir: "E", n: 2 },
            { dir: "N", n: 1 },
            { dir: "E", n: 16 },
            { dir: "N", n: 11 },
          ],
          note: "Keep going onto the table and zig-zag like a snake!",
        },
      ],
    },
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/snaking-pillar-structure.jpg",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 2,
  },
  {
    id: "seed-dragon-tower",
    slug: "dragon-tower",
    number: 3,
    name: "The Dragon Tower",
    tagline: "A tall tower with a big ring around its middle.",
    description:
      "Our first guest architect! Sawyer's little brother Ashton designed this one. A big strong base, a skinny neck, a wide ring in the middle, then up, up, up to a pointy spire.",
    inspired_by: "",
    fun_fact:
      "Lots of tall towers have a ring partway up where people can look out. The CN Tower in Toronto has a glass floor up in its ring, 342 meters (more than 1,100 feet) above the ground, and you can stand right on it!",
    sections: [
      { w: 4, d: 4, count: 9, label: "The Big Base" },
      { w: 2, d: 2, count: 5, label: "The Neck" },
      { w: 4, d: 4, count: 2, label: "The Ring" },
      { w: 2, d: 2, count: 7, label: "The Tower" },
      { w: 2, d: 1, count: 5, label: "The Skinny Part" },
      { w: 1, d: 1, count: 4, label: "The Spire" },
    ],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/dragon-tower.jpg",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 3,
  },
  {
    id: "seed-sims-tower",
    slug: "sims-tower",
    number: 4,
    name: "The Sims Tower",
    tagline: "A stepped base and a super-tall tower with a spire on top.",
    description:
      "Sawyer's newest tower. A wide base steps in like a pyramid, then a 2×2 tower shoots straight up and ends with a 9-block spire.",
    inspired_by: "",
    fun_fact:
      "Lots of skyscrapers get skinnier as they go up, in steps like this one. Builders call those steps setbacks. The Empire State Building in New York has them, and they help sunlight reach the street below.",
    sections: [
      { w: 7, d: 7, count: 1, label: "The Base" },
      { w: 5, d: 5, count: 3, label: "The First Step" },
      { w: 3, d: 3, count: 2, label: "The Second Step" },
      { w: 2, d: 2, count: 28, label: "The Tower" },
      { w: 1, d: 1, count: 9, label: "The Spire" },
    ],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/sims-tower.jpg",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 4,
  },
  {
    id: "seed-museum-of-tiles",
    slug: "museum-of-tiles",
    number: 5,
    name: "Museum of Tiles",
    tagline: "A see-through museum with two halls, a courtyard, and a tower on top.",
    description:
      "Ashton's second blueprint, and the first one built with magnetic tiles instead of blocks! Two halls, an open courtyard with a floor, a gallery upstairs, and a tower on top.",
    inspired_by: "",
    fun_fact:
      "The Louvre in Paris is the most visited art museum in the world. Its famous entrance is a giant pyramid made of 673 glass panes, kind of like a huge build of see-through tiles!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: {
      photos: ["/photos/museum-of-tiles-back.jpg"],
      rooms: [
        { label: "The Left Hall", x: 0, y: 0, z: 0, w: 1, d: 2, h: 2, roof: true, floor: false, note: "Build it right on the floor: walls all the way around, then the roof." },
        { label: "The Courtyard", x: 1, y: 0, z: 0, w: 2, d: 2, h: 2, roof: false, floor: true, note: "Lay the floor down first, then build the walls. Leave the top open so visitors can look in!" },
        { label: "The Right Hall", x: 3, y: 0, z: 0, w: 1, d: 2, h: 2, roof: true, floor: false, note: "Build it on the other side of the courtyard, then put on its roof." },
        { label: "The Gallery", x: 1, y: 0, z: 2, w: 2, d: 1, h: 1, roof: true, floor: false, note: "Stand it on the back half of the courtyard. It rests on the tops of the walls." },
        { label: "The Tower", x: 1, y: 0, z: 3, w: 1, d: 1, h: 2, roof: true, floor: false, note: "Stand it on the left side of the gallery roof. Go slow, it gets tall!" },
      ],
    },
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 1,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/museum-of-tiles.jpg",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 5,
  },
  {
    id: "seed-ring-tower",
    slug: "ring-tower",
    number: 6,
    name: "Ring Tower",
    tagline: "A tall tower wrapped in rings, with a tiny ring at the very top.",
    description:
      "Sawyer's newest tower has rings! Three wide 5×5 rings stick out around the tower, and a little 3×3 ring sits near the top, just under the spire.",
    inspired_by: "",
    fun_fact:
      "Real supertall skyscrapers have extra-strong floors partway up, called belt floors. They wrap around the building like a ring and help keep it from swaying in the wind.",
    sections: [
      { w: 5, d: 5, count: 1, label: "The Bottom Ring" },
      { w: 5, d: 3, count: 3, label: "The Base" },
      { w: 5, d: 5, count: 1, label: "The Second Ring" },
      { w: 5, d: 3, count: 4, label: "The Lower Tower" },
      { w: 3, d: 3, count: 5, label: "The Middle" },
      { w: 5, d: 5, count: 1, label: "The Third Ring" },
      { w: 5, d: 3, count: 3, label: "The Upper Tower" },
      { w: 3, d: 3, count: 4, label: "The Top Tower" },
      { w: 1, d: 1, count: 2, label: "The Neck" },
      { w: 3, d: 3, count: 1, label: "The Top Ring" },
      { w: 1, d: 1, count: 4, label: "The Spire" },
    ],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/sawyer-ring-tower.jpg",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 6,
  },
  {
    id: "seed-tic-tac-toe-twin-towers",
    slug: "tic-tac-toe-twin-towers",
    number: 7,
    name: "Tic Tac Toe Twin Towers",
    tagline: "Two little towers, one for X and one for O. Who wins?",
    description:
      "Sawyer built this one with tic-tac-toe pieces! Two towers stand side by side: the X Tower and the O Tower. It's his smallest blueprint yet, perfect for little builders.",
    inspired_by: "",
    fun_fact:
      "Tic-tac-toe is really old: the ancient Romans played a game like it called terni lapilli. And if both players make the best move every time, nobody can win. It always ends in a tie!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: {
      startLayer: 1,
      need: "8 tic-tac-toe pieces (or any 8 blocks), with an X and an O for the tops",
      parts: [
        {
          kind: "path",
          label: "The X Tower",
          start: { x: 0, y: 0, z: 0 },
          runs: [{ dir: "U", n: 3 }],
          mark: "X",
          note: "Stack 4 pieces. Put the X on top!",
        },
        {
          kind: "path",
          label: "The O Tower",
          start: { x: 2, y: 0, z: 0 },
          runs: [{ dir: "U", n: 3 }],
          mark: "O",
          note: "Leave one empty space next to the X Tower, then stack 4 more. Put the O on top!",
        },
      ],
    },
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 1,
    price_cents: 200,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/tic-tac-toe-twin-towers.jpg",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 7,
  },
  {
    id: "seed-crazy-lego-tower",
    slug: "crazy-lego-tower",
    number: 8,
    name: "Crazy Lego Tower",
    tagline: "A rainbow brick tower with a zig-zag top that sticks way out.",
    description:
      "Ashton's third blueprint, built with big LEGO DUPLO bricks! A strong yellow base, a patchwork middle, rainbow stripes, and a crazy zig-zag top that sticks way out to the side.",
    inspired_by: "",
    fun_fact:
      "DUPLO bricks are exactly twice as long, twice as wide and twice as tall as regular LEGO bricks, and the two kinds can even click together!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: {
      need: "21 DUPLO-size bricks, including one thin 2×4 plate",
      photos: ["/photos/crazy-lego-tower-back.webp"],
      steps: [
        {
          label: "The Base",
          note: "Start with the thin green plate. Then stack the yellow layers: two small bricks, one long brick, two small, one long. Switching keeps the tower strong!",
          bricks: [
            { x: 0, y: 0, z: 0, w: 4, d: 2, h: 1, color: "lime" },
            { x: 0, y: 0, z: 1, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 2, y: 0, z: 1, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 0, z: 4, w: 4, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 0, z: 7, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 2, y: 0, z: 7, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 0, z: 10, w: 4, d: 2, h: 3, color: "yellow" },
          ],
        },
        {
          label: "The Patchwork",
          note: "Two small bricks side by side on each layer. The yellow star brick is two bricks tall, so the top layer only needs one small blue brick next to it.",
          bricks: [
            { x: 0, y: 0, z: 13, w: 2, d: 2, h: 3, color: "green" },
            { x: 2, y: 0, z: 13, w: 2, d: 2, h: 3, color: "red" },
            { x: 0, y: 0, z: 16, w: 2, d: 2, h: 3, color: "lime" },
            { x: 2, y: 0, z: 16, w: 2, d: 2, h: 3, color: "orange" },
            { x: 0, y: 0, z: 19, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 0, z: 19, w: 2, d: 2, h: 6, color: "yellow" },
            { x: 0, y: 0, z: 22, w: 2, d: 2, h: 3, color: "blue" },
          ],
        },
        {
          label: "The Stripes",
          note: "Three long bricks, each one lined up right on top of the last.",
          bricks: [
            { x: 0, y: 0, z: 25, w: 4, d: 2, h: 3, color: "lime" },
            { x: 0, y: 0, z: 28, w: 4, d: 2, h: 3, color: "sky" },
            { x: 0, y: 0, z: 31, w: 4, d: 2, h: 3, color: "lime" },
          ],
        },
        {
          label: "The Crazy Top",
          note: "The extra-long blue brick sits on just half of the top and sticks way out. Then zig-zag: orange over the tower, orange shifted back, red on top. Hold it while you press!",
          bricks: [
            { x: -6, y: 0, z: 34, w: 8, d: 2, h: 3, color: "blue" },
            { x: 0, y: 0, z: 37, w: 4, d: 2, h: 3, color: "orange" },
            { x: -2, y: 0, z: 40, w: 4, d: 2, h: 3, color: "orange" },
            { x: 0, y: 0, z: 43, w: 4, d: 2, h: 3, color: "red" },
          ],
        },
      ],
    },
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/crazy-lego-tower.webp",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 8,
  },
  {
    id: "seed-james-tower",
    slug: "james-tower",
    number: 9,
    name: "The James Tower",
    tagline: "A super-tall rainbow tower with a hat, a lookout eye, and a propeller on top.",
    description:
      "Sawyer's first LEGO DUPLO blueprint! A rainbow tower four studs wide, a hat that sticks out on both sides, a skinny neck with an eye peeking out, and a propeller on top.",
    inspired_by: "",
    fun_fact: "The name LEGO comes from two Danish words, \"leg godt\", which mean \"play well\".",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: {
      need: "69 DUPLO-size bricks, including two thin 2×4 plates",
      photos: ["/photos/james-tower-back.webp"],
      steps: [
        {
          label: "The Rainbow Base",
          note: "Every layer has a back row and a front row. Long bricks fill a whole row. On the maps, the front row is at the bottom.",
          bricks: [
            { x: 0, y: 0, z: 0, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 0, z: 0, w: 2, d: 2, h: 3, color: "green" },
            { x: 0, y: 2, z: 0, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 2, z: 0, w: 2, d: 2, h: 3, color: "green" },
            { x: 0, y: 0, z: 3, w: 4, d: 2, h: 3, color: "lime" },
            { x: 0, y: 2, z: 3, w: 4, d: 2, h: 3, color: "orange" },
            { x: 0, y: 0, z: 6, w: 4, d: 2, h: 3, color: "sky" },
            { x: 0, y: 2, z: 6, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 2, y: 2, z: 6, w: 2, d: 2, h: 3, color: "lime" },
            { x: 0, y: 0, z: 9, w: 2, d: 2, h: 3, color: "orange" },
            { x: 2, y: 0, z: 9, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 2, z: 9, w: 2, d: 2, h: 3, color: "blue" },
            { x: 2, y: 2, z: 9, w: 2, d: 2, h: 3, color: "lime" },
            { x: 0, y: 0, z: 12, w: 2, d: 2, h: 3, color: "green" },
            { x: 2, y: 0, z: 12, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 2, z: 12, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 2, z: 12, w: 2, d: 2, h: 3, color: "orange" },
          ],
        },
        {
          label: "The Middle",
          note: "Keep stacking, back row then front row. Press each layer down hard so the tower stays straight.",
          bricks: [
            { x: 0, y: 0, z: 15, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 0, z: 15, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 2, z: 15, w: 2, d: 2, h: 3, color: "lime" },
            { x: 2, y: 2, z: 15, w: 2, d: 2, h: 3, color: "lime" },
            { x: 0, y: 0, z: 18, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 0, z: 18, w: 2, d: 2, h: 3, color: "blue" },
            { x: 0, y: 2, z: 18, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 2, z: 18, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 0, z: 21, w: 2, d: 2, h: 3, color: "orange" },
            { x: 2, y: 0, z: 21, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 2, z: 21, w: 2, d: 2, h: 3, color: "blue" },
            { x: 2, y: 2, z: 21, w: 2, d: 2, h: 3, color: "blue" },
            { x: 0, y: 0, z: 24, w: 4, d: 2, h: 3, color: "blue" },
            { x: 0, y: 2, z: 24, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 2, z: 24, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 0, z: 27, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 0, z: 27, w: 2, d: 2, h: 3, color: "lime" },
            { x: 0, y: 2, z: 27, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 2, z: 27, w: 2, d: 2, h: 3, color: "yellow" },
          ],
        },
        {
          label: "The Top of the Tower",
          note: "Look for the green brick with an eye and turn it to look out the front! The last layer is two long bricks.",
          bricks: [
            { x: 0, y: 0, z: 30, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 0, z: 30, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 2, z: 30, w: 2, d: 2, h: 3, color: "blue" },
            { x: 2, y: 2, z: 30, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 0, z: 33, w: 2, d: 2, h: 3, color: "green" },
            { x: 2, y: 0, z: 33, w: 2, d: 2, h: 3, color: "orange" },
            { x: 0, y: 2, z: 33, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 2, y: 2, z: 33, w: 2, d: 2, h: 3, color: "green" },
            { x: 0, y: 0, z: 36, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 0, z: 36, w: 2, d: 2, h: 3, color: "red" },
            { x: 0, y: 2, z: 36, w: 2, d: 2, h: 3, color: "lime" },
            { x: 2, y: 2, z: 36, w: 2, d: 2, h: 3, color: "orange" },
            { x: 0, y: 0, z: 39, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 2, y: 0, z: 39, w: 2, d: 2, h: 3, color: "green" },
            { x: 0, y: 2, z: 39, w: 2, d: 2, h: 3, color: "green" },
            { x: 2, y: 2, z: 39, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 0, z: 42, w: 4, d: 2, h: 3, color: "green" },
            { x: 0, y: 2, z: 42, w: 4, d: 2, h: 3, color: "blue" },
          ],
        },
        {
          label: "The Hat",
          note: "Four small bricks right on top. Then a row of three across the middle: the side bricks stick out one stud, and the green one starts the neck.",
          bricks: [
            { x: 0, y: 2, z: 45, w: 2, d: 2, h: 3, color: "orange" },
            { x: 2, y: 2, z: 45, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 0, z: 45, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 0, z: 45, w: 2, d: 2, h: 3, color: "blue" },
            { x: -1, y: 1, z: 48, w: 2, d: 2, h: 3, color: "sky" },
            { x: 1, y: 1, z: 48, w: 2, d: 2, h: 3, color: "green" },
            { x: 3, y: 1, z: 48, w: 2, d: 2, h: 3, color: "blue" },
          ],
        },
        {
          label: "The Neck",
          note: "Four small bricks straight up on the green one. The yellow brick has an eye, so turn it to look out the front!",
          bricks: [
            { x: 1, y: 1, z: 51, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 1, y: 1, z: 54, w: 2, d: 2, h: 3, color: "orange" },
            { x: 1, y: 1, z: 57, w: 2, d: 2, h: 3, color: "blue" },
            { x: 1, y: 1, z: 60, w: 2, d: 2, h: 3, color: "lime" },
          ],
        },
        {
          label: "The Propeller",
          note: "A long blue brick on the neck. Then the yellow brick in the middle, with a thin plate on each side sticking way out.",
          bricks: [
            { x: 0, y: 1, z: 63, w: 4, d: 2, h: 3, color: "blue" },
            { x: -3, y: 1, z: 66, w: 4, d: 2, h: 1, color: "sky" },
            { x: 1, y: 1, z: 66, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 3, y: 1, z: 66, w: 4, d: 2, h: 1, color: "orange" },
          ],
        },
      ],
    },
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/james-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 9,
  },
  {
    id: "seed-box-tower",
    slug: "box-tower",
    number: 10,
    name: "Box Tower",
    tagline: "A tower of cardboard boxes, with a lookout box poking out the top.",
    description:
      "Sawyer's first blueprint built from cardboard boxes! A big box upside down with its flaps spread out, a tall box on top, and a small box inside that pokes out like a lookout. All you need is 3 boxes from the recycling bin.",
    inspired_by: "",
    fun_fact:
      "Cardboard boxes are strong because of the wavy layer hidden inside the cardboard. The waves work like lots of tiny arches holding up the weight!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: {
      need: "3 cardboard boxes: one big, one tall, and one small enough to fit inside the tall one",
      photos: ["/photos/box-tower-back.webp"],
      boxes: [
        {
          label: "The Base",
          size: "A big box",
          w: 18,
          d: 14,
          h: 9,
          x: 0,
          y: 0,
          z: 0,
          flaps: "floor",
          tape: true,
          note: "Turn the biggest box upside down. Open its 4 flaps and spread them flat on the floor, like a skirt. That keeps the tower steady!",
        },
        {
          label: "The Tower Box",
          size: "A tall box",
          w: 8,
          d: 8,
          h: 10,
          x: 5,
          y: 3,
          z: 9,
          flaps: "up",
          note: "Stand a tall box on top of the big box, right in the middle. Open its top flaps so they stick up.",
        },
        {
          label: "The Lookout",
          size: "A small box that fits inside the tall box",
          w: 7,
          d: 7,
          h: 14,
          x: 5.5,
          y: 3.5,
          z: 9,
          flaps: "up",
          inside: true,
          note: "Stand a smaller box inside the tall box so it pokes out the top. Open its flaps too. Now it's a lookout!",
        },
      ],
    },
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 1,
    price_cents: 200,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/box-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 10,
  },
  {
    id: "seed-dice-wall",
    slug: "dice-wall",
    number: 11,
    name: "Dice Wall",
    tagline: "A little wall of 8 dice. Add up the dots to find its secret number!",
    description:
      "Sawyer's smallest blueprint yet, and the first one with math built in! Two rows of colorful dice, with every number facing out on purpose. Add up all the dots to find the wall's secret number.",
    inspired_by: "",
    fun_fact:
      "On every regular die, the dots on opposite sides add up to 7: 1 is across from 6, 2 from 5, and 3 from 4. Check your dice!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: {
      need: "8 dice: 2 red, 2 yellow, 2 blue and 2 green (any colors work)",
      steps: [
        {
          label: "The Bottom Row",
          note: "Line up 4 dice side by side. Turn each one so the right number faces you: 5, 5, 5 and 4.",
          dice: [
            { x: 0, y: 0, z: 0, color: "red", front: 5, top: 1 },
            { x: 1, y: 0, z: 0, color: "blue", front: 5, top: 1 },
            { x: 2, y: 0, z: 0, color: "blue", front: 5, top: 1 },
            { x: 3, y: 0, z: 0, color: "green", front: 4, top: 1 },
          ],
        },
        {
          label: "The Top Row",
          note: "Stack 4 more dice right on top: red on red, yellow on the blue ones, green on green. Turn them so 1, 6, 5 and 1 face you.",
          dice: [
            { x: 0, y: 0, z: 1, color: "red", front: 1, top: 2 },
            { x: 1, y: 0, z: 1, color: "yellow", front: 6, top: 3 },
            { x: 2, y: 0, z: 1, color: "yellow", front: 5, top: 1 },
            { x: 3, y: 0, z: 1, color: "green", front: 1, top: 5 },
          ],
        },
      ],
    },
    paper: null,
    cubes: null,
    difficulty: 1,
    price_cents: 200,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/dice-wall.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 11,
  },
  {
    id: "seed-cardboard-snake",
    slug: "cardboard-snake",
    number: 12,
    name: "Cardboard Snake",
    tagline: "A giant floor snake made from the packing paper that came in a box.",
    description:
      "Sawyer's first blueprint made from packing paper! He saved the crinkly paper that came stuffed in a delivery box, scrunched it into one long rope, and turned it into a snake: a curly tail, a long wiggly body, a big U-turn, and a crumpled-up head.",
    inspired_by: "",
    fun_fact:
      "The longest snakes in the world, reticulated pythons, can grow more than 20 feet long. That's about as long as this paper snake!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: {
      sheets: 1,
      face: true,
      need: "Packing paper from a delivery box, about 21 feet of it (one long strip, or a few pieces twisted together)",
      steps: [
        {
          label: "The Curly Tail",
          note: "Start at the dot in the middle. Wind the rope around and around like a snail shell, then let it come out at the bottom.",
          path: [[2.5, 7.1], [2.2, 7.4], [1.8, 7.0], [1.7, 6.3], [1.9, 5.9], [2.3, 6.1], [2.7, 6.2], [3.1, 6.5], [3.4, 7.0], [3.3, 7.5], [2.9, 8.1], [2.6, 8.3], [2.0, 8.5], [1.5, 7.9], [1.3, 7.0], [1.3, 6.2]],
        },
        {
          label: "The Long Wiggle",
          note: "Swoop down past the tail toward you, with a gentle wiggle.",
          path: [[1.4, 5.5], [1.6, 5.1], [1.9, 4.6], [2.3, 4.0], [2.4, 3.4], [2.5, 2.4], [2.6, 1.3]],
        },
        {
          label: "The Big U-Turn",
          note: "Curve all the way around in a big U, so the snake heads back the other way.",
          path: [[2.5, 0.5], [2.3, 0.1], [1.8, 0.0], [1.5, 0.3], [1.3, 1.2]],
        },
        {
          label: "Neck & Head",
          note: "Run back up beside the body, then bend to the left. Leave the end big and crumpled up: that's the head!",
          path: [[1.2, 2.4], [1.1, 3.8], [0.8, 4.7], [0.5, 4.9], [0.1, 4.9]],
        },
      ],
    },
    cubes: null,
    difficulty: 1,
    price_cents: 200,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/cardboard-snake.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 12,
  },
  {
    id: "seed-high-skateboard-tower",
    slug: "high-skateboard-tower",
    number: 13,
    name: "High Skateboard Tower",
    tagline: "A super-tall tower with two skateboard ramps way up high!",
    description:
      "Ashton's fourth blueprint, and his tallest yet! It starts just like Sawyer's James Tower, with the rainbow trunk, the lookout eye and the propeller. Then Ashton kept going: a long green skate deck with a curved ramp on each end, and a lookout stack on top.",
    inspired_by: "",
    fun_fact:
      "Skateboarding was invented by surfers in California in the 1950s, who wanted to surf on the sidewalk. A curved ramp like these is called a quarter pipe, because it's shaped like a quarter of a pipe!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: {
      need: "83 DUPLO-size pieces, including five thin 2×4 plates and two curved ramps",
      photos: ["/photos/high-skateboard-tower-back.webp"],
      steps: [
        {
          label: "The Rainbow Base",
          note: "Every layer has a back row and a front row. Long bricks fill a whole row. On the maps, the front row is at the bottom.",
          bricks: [
            { x: 0, y: 0, z: 0, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 0, z: 0, w: 2, d: 2, h: 3, color: "green" },
            { x: 0, y: 2, z: 0, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 2, z: 0, w: 2, d: 2, h: 3, color: "green" },
            { x: 0, y: 0, z: 3, w: 4, d: 2, h: 3, color: "lime" },
            { x: 0, y: 2, z: 3, w: 4, d: 2, h: 3, color: "orange" },
            { x: 0, y: 0, z: 6, w: 4, d: 2, h: 3, color: "sky" },
            { x: 0, y: 2, z: 6, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 2, y: 2, z: 6, w: 2, d: 2, h: 3, color: "lime" },
            { x: 0, y: 0, z: 9, w: 2, d: 2, h: 3, color: "orange" },
            { x: 2, y: 0, z: 9, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 2, z: 9, w: 2, d: 2, h: 3, color: "blue" },
            { x: 2, y: 2, z: 9, w: 2, d: 2, h: 3, color: "lime" },
            { x: 0, y: 0, z: 12, w: 2, d: 2, h: 3, color: "green" },
            { x: 2, y: 0, z: 12, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 2, z: 12, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 2, z: 12, w: 2, d: 2, h: 3, color: "orange" },
          ],
        },
        {
          label: "The Middle",
          note: "Keep stacking, back row then front row. Press each layer down hard so the tower stays straight.",
          bricks: [
            { x: 0, y: 0, z: 15, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 0, z: 15, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 2, z: 15, w: 2, d: 2, h: 3, color: "lime" },
            { x: 2, y: 2, z: 15, w: 2, d: 2, h: 3, color: "lime" },
            { x: 0, y: 0, z: 18, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 0, z: 18, w: 2, d: 2, h: 3, color: "blue" },
            { x: 0, y: 2, z: 18, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 2, z: 18, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 0, z: 21, w: 2, d: 2, h: 3, color: "orange" },
            { x: 2, y: 0, z: 21, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 2, z: 21, w: 2, d: 2, h: 3, color: "blue" },
            { x: 2, y: 2, z: 21, w: 2, d: 2, h: 3, color: "blue" },
            { x: 0, y: 0, z: 24, w: 4, d: 2, h: 3, color: "blue" },
            { x: 0, y: 2, z: 24, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 2, z: 24, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 0, z: 27, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 0, z: 27, w: 2, d: 2, h: 3, color: "lime" },
            { x: 0, y: 2, z: 27, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 2, z: 27, w: 2, d: 2, h: 3, color: "yellow" },
          ],
        },
        {
          label: "The Top of the Tower",
          note: "Look for the green brick with an eye and turn it to look out the front! The last layer is two long bricks.",
          bricks: [
            { x: 0, y: 0, z: 30, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 0, z: 30, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 2, z: 30, w: 2, d: 2, h: 3, color: "blue" },
            { x: 2, y: 2, z: 30, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 0, y: 0, z: 33, w: 2, d: 2, h: 3, color: "green" },
            { x: 2, y: 0, z: 33, w: 2, d: 2, h: 3, color: "orange" },
            { x: 0, y: 2, z: 33, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 2, y: 2, z: 33, w: 2, d: 2, h: 3, color: "green" },
            { x: 0, y: 0, z: 36, w: 2, d: 2, h: 3, color: "red" },
            { x: 2, y: 0, z: 36, w: 2, d: 2, h: 3, color: "red" },
            { x: 0, y: 2, z: 36, w: 2, d: 2, h: 3, color: "lime" },
            { x: 2, y: 2, z: 36, w: 2, d: 2, h: 3, color: "orange" },
            { x: 0, y: 0, z: 39, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 2, y: 0, z: 39, w: 2, d: 2, h: 3, color: "green" },
            { x: 0, y: 2, z: 39, w: 2, d: 2, h: 3, color: "green" },
            { x: 2, y: 2, z: 39, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 0, z: 42, w: 4, d: 2, h: 3, color: "green" },
            { x: 0, y: 2, z: 42, w: 4, d: 2, h: 3, color: "blue" },
          ],
        },
        {
          label: "The Hat",
          note: "Four small bricks right on top. Then a row of three across the middle: the side bricks stick out one stud, and the green one starts the neck.",
          bricks: [
            { x: 0, y: 2, z: 45, w: 2, d: 2, h: 3, color: "orange" },
            { x: 2, y: 2, z: 45, w: 2, d: 2, h: 3, color: "sky" },
            { x: 0, y: 0, z: 45, w: 2, d: 2, h: 3, color: "sky" },
            { x: 2, y: 0, z: 45, w: 2, d: 2, h: 3, color: "blue" },
            { x: -1, y: 1, z: 48, w: 2, d: 2, h: 3, color: "sky" },
            { x: 1, y: 1, z: 48, w: 2, d: 2, h: 3, color: "green" },
            { x: 3, y: 1, z: 48, w: 2, d: 2, h: 3, color: "blue" },
          ],
        },
        {
          label: "The Neck",
          note: "Four small bricks straight up on the green one. The yellow brick has an eye, so turn it to look out the front!",
          bricks: [
            { x: 1, y: 1, z: 51, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 1, y: 1, z: 54, w: 2, d: 2, h: 3, color: "orange" },
            { x: 1, y: 1, z: 57, w: 2, d: 2, h: 3, color: "blue" },
            { x: 1, y: 1, z: 60, w: 2, d: 2, h: 3, color: "lime" },
          ],
        },
        {
          label: "The Propeller",
          note: "A long blue brick on the neck. Then the yellow brick in the middle, with a thin plate on each side sticking way out.",
          bricks: [
            { x: 0, y: 1, z: 63, w: 4, d: 2, h: 3, color: "blue" },
            { x: -3, y: 1, z: 66, w: 4, d: 2, h: 1, color: "sky" },
            { x: 1, y: 1, z: 66, w: 2, d: 2, h: 3, color: "yellow" },
            { x: 3, y: 1, z: 66, w: 4, d: 2, h: 1, color: "orange" },
          ],
        },
        {
          label: "Up the Middle",
          note: "A green brick on the yellow one. Then an orange brick and a blue brick side by side, each sticking out one stud.",
          bricks: [
            { x: 1, y: 1, z: 69, w: 2, d: 2, h: 3, color: "green" },
            { x: 0, y: 1, z: 72, w: 2, d: 2, h: 3, color: "orange" },
            { x: 2, y: 1, z: 72, w: 2, d: 2, h: 3, color: "blue" },
          ],
        },
        {
          label: "The Skate Deck",
          note: "Two thin green plates end to end make a long deck. Put the orange brick right in the middle.",
          bricks: [
            { x: -2, y: 1, z: 75, w: 4, d: 2, h: 1, color: "green" },
            { x: 2, y: 1, z: 75, w: 4, d: 2, h: 1, color: "green" },
            { x: 1, y: 1, z: 76, w: 2, d: 2, h: 3, color: "orange" },
          ],
        },
        {
          label: "The Skateboard Ramps",
          note: "Press a curved ramp onto each end of the deck, tall side in, so the curves swoop out like skate ramps!",
          bricks: [
            { x: -4, y: 1, z: 76, w: 3, d: 2, h: 6, color: "blue", ramp: "left" },
            { x: 5, y: 1, z: 76, w: 3, d: 2, h: 6, color: "blue", ramp: "right" },
          ],
        },
        {
          label: "The Lookout Top",
          note: "A thin yellow plate, then light blue and dark blue bricks straight up. Two lime bricks side by side, and a green brick on top!",
          bricks: [
            { x: 0, y: 1, z: 79, w: 4, d: 2, h: 1, color: "yellow" },
            { x: 1, y: 1, z: 80, w: 2, d: 2, h: 3, color: "sky" },
            { x: 1, y: 1, z: 83, w: 2, d: 2, h: 3, color: "blue" },
            { x: 0, y: 1, z: 86, w: 2, d: 2, h: 3, color: "lime" },
            { x: 2, y: 1, z: 86, w: 2, d: 2, h: 3, color: "lime" },
            { x: 1, y: 1, z: 89, w: 2, d: 2, h: 3, color: "green" },
          ],
        },
      ],
    },
    boxes: null,
    dice: null,
    paper: null,
    cubes: null,
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/high-skateboard-tower.webp",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 13,
  },
  {
    id: "seed-flying-ant-tower",
    slug: "flying-ant-tower",
    number: 14,
    name: "The Flying Ant Tower",
    tagline: "A giant flying ant with long arms, a big head, and a propeller on top!",
    description:
      "Sawyer's biggest blueprint ever, and the first one at Ultra Expert level! A huge ant made of 415 magnetic blocks: a wide body, long arms that reach way out, a collar, a big head, and a propeller on top so it can fly. Winner of the Best Design award!",
    inspired_by: "",
    fun_fact:
      "Some ants really can fly! Young queen ants and male ants grow wings and fly off to start new colonies. Ants are super strong too: they can carry things many times heavier than they are.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "415 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/flying-ant-tower-side.webp"],
      steps: [
        {
          label: "The Body: Bottom Half",
          note: "Make a wall of blocks 9 wide and 3 deep. Build the same layer 5 times.",
          boxes: [{ x: 3, y: 0, z: 0, w: 9, d: 3, h: 5 }],
        },
        {
          label: "The Body: Top Half",
          note: "Five more layers just like the first ones. Now the body is 10 blocks tall!",
          boxes: [{ x: 3, y: 0, z: 5, w: 9, d: 3, h: 5 }],
        },
        {
          label: "The Long Arms",
          note: "One long layer, 15 blocks wide. The arms hang out 3 blocks past each side of the body, so hold them while the magnets click.",
          boxes: [{ x: 0, y: 0, z: 10, w: 15, d: 3, h: 1 }],
        },
        {
          label: "The Chest",
          note: "A 3 × 3 tower right in the middle, 3 layers tall.",
          boxes: [{ x: 6, y: 0, z: 11, w: 3, d: 3, h: 3 }],
        },
        {
          label: "The Collar",
          note: "A 5 × 5 layer that sticks out one block on every side, like a collar.",
          boxes: [{ x: 5, y: -1, z: 14, w: 5, d: 5, h: 1 }],
        },
        {
          label: "The Head",
          note: "Back to 3 × 3, for 4 layers.",
          boxes: [{ x: 6, y: 0, z: 15, w: 3, d: 3, h: 4 }],
        },
        {
          label: "The Neck",
          note: "Three single blocks straight up from the middle of the head.",
          boxes: [{ x: 7, y: 1, z: 19, w: 1, d: 1, h: 3 }],
        },
        {
          label: "The Propeller",
          note: "A plus sign on top: one block in the middle, with 2 more sticking out each way. Now it can fly!",
          boxes: [{ x: 5, y: 1, z: 22, w: 5, d: 1, h: 1 }, { x: 7, y: -1, z: 22, w: 1, d: 5, h: 1 }],
        },
      ],
    },
    difficulty: 4,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/flying-ant-tower.webp",
    designer: "",
    award: "Best Design",
    original_pages: 0,
    preview_url: null,
    sort_order: 14,
  },
  {
    id: "seed-house-of-hess",
    slug: "house-of-hess",
    number: 15,
    name: "The House of Hess",
    tagline: "A cozy block house with a doorway, windows, and a super tall chimney!",
    description:
      "Ashton's house made of magnetic blocks! It has a flat floor, a front door, walls all around, a tower with windows you can see right through, and a really tall chimney that reaches up to the sky.",
    inspired_by: "",
    fun_fact:
      "Chimneys are built tall so smoke goes high above the roof. Some factory chimneys are taller than 300 meters!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "87 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/house-of-hess-side.webp"],
      steps: [
        {
          label: "The Floor",
          note: "Lay a flat floor of blocks, 5 long and 3 wide.",
          boxes: [{ x: 0, y: 0, z: 0, w: 5, d: 3, h: 1 }],
        },
        {
          label: "The Front Wall",
          note: "Two short walls with a doorway gap between them, 2 layers tall. Then a block across the top of the doorway.",
          boxes: [{ x: 0, y: 0, z: 1, w: 2, d: 1, h: 2 }, { x: 3, y: 0, z: 1, w: 2, d: 1, h: 2 }, { x: 0, y: 0, z: 3, w: 5, d: 1, h: 1 }],
        },
        {
          label: "The Back and Side Walls",
          note: "Build the back wall 5 long and 3 tall, then one block in each end to close the room.",
          boxes: [{ x: 0, y: 2, z: 1, w: 5, d: 1, h: 3 }, { x: 0, y: 1, z: 1, w: 1, d: 1, h: 3 }, { x: 4, y: 1, z: 1, w: 1, d: 1, h: 3 }],
        },
        {
          label: "The Tower Base",
          note: "Build a tower on the roof, 2 wide and 3 deep, 2 layers tall.",
          boxes: [{ x: 2, y: 0, z: 4, w: 2, d: 3, h: 2 }],
        },
        {
          label: "The Windows",
          note: "Leave a hole in the middle so you can see right through. Build a wall at the front and a wall at the back, 2 layers tall.",
          boxes: [{ x: 2, y: 0, z: 6, w: 2, d: 1, h: 2 }, { x: 2, y: 2, z: 6, w: 2, d: 1, h: 2 }],
        },
        {
          label: "The Tower Top",
          note: "Fill the middle back in, with 2 more layers.",
          boxes: [{ x: 2, y: 0, z: 8, w: 2, d: 3, h: 2 }],
        },
        {
          label: "The Tall Chimney",
          note: "One block wide and 6 blocks tall, right in the middle. Build it slowly and don't let it wobble!",
          boxes: [{ x: 2, y: 1, z: 10, w: 1, d: 1, h: 6 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/house-of-hess.webp",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 15,
  },
  {
    id: "seed-toothbrush-tower",
    slug: "toothbrush-tower",
    number: 16,
    name: "Toothbrush Tower",
    tagline: "A giant toothbrush and a tube of toothpaste, built out of blocks!",
    description:
      "Two buildings in one blueprint! A super tall toothbrush with a long handle, a skinny neck, and a brush head, and a short tube of toothpaste with a pink cap standing beside it. The wooden block at the end of the brush is the toothpaste that got squeezed on.",
    inspired_by: "",
    fun_fact:
      "Long ago, people cleaned their teeth with chewing sticks. The first toothbrush with bristles was made in China more than 500 years ago!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "178 magnetic cube blocks (any pictures or colors), and one wooden block",
      photos: ["/photos/toothbrush-tower-side.webp"],
      steps: [
        {
          label: "The Handle: Bottom Half",
          note: "Make a tall tower 3 blocks wide and 2 deep. Build the same layer 10 times. This is the handle of the toothbrush!",
          boxes: [{ x: 0, y: 0, z: 0, w: 3, d: 2, h: 10 }],
        },
        {
          label: "The Handle: Top Half",
          note: "Ten more layers just like the first ones. Now the handle is 20 blocks tall!",
          boxes: [{ x: 0, y: 0, z: 10, w: 3, d: 2, h: 10 }],
        },
        {
          label: "The Skinny Neck",
          note: "One block wide and 13 blocks tall, standing in the middle of the handle. Go slowly so it doesn't wobble!",
          boxes: [{ x: 1, y: 0, z: 20, w: 1, d: 1, h: 13 }],
        },
        {
          label: "The Brush Head",
          note: "The head sticks out sideways like a toothbrush. Lay 5 blocks in a row, with the last one sitting on top of the neck. Then 3 more blocks on top of them.",
          boxes: [{ x: -3, y: 0, z: 33, w: 5, d: 1, h: 1 }, { x: -2, y: 0, z: 34, w: 3, d: 1, h: 1 }],
        },
        {
          label: "The Squeezed-on Toothpaste",
          note: "Put one wooden block right on top of the neck end. That's the toothpaste that got squeezed onto the brush!",
          boxes: [{ x: 1, y: 0, z: 34, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Toothpaste Tube",
          note: "A second building, standing next to the toothbrush. Make a tower 2 wide and 2 deep, 8 layers tall.",
          boxes: [{ x: -5, y: 0, z: 0, w: 2, d: 2, h: 8 }],
        },
        {
          label: "The Pink Cap",
          note: "Finish the tube with a flat 2 × 2 cap of pink blocks on top.",
          boxes: [{ x: -5, y: 0, z: 8, w: 2, d: 2, h: 1 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/toothbrush-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 16,
  },
  {
    id: "seed-the-monster",
    slug: "the-monster",
    number: 17,
    name: "The Monster",
    tagline: "A big blocky monster with long arms stretched out wide!",
    description:
      "Ashton's monster, built from 75 magnetic blocks! It has a skinny body, super long arms that reach out to each side, wide shoulders, a square head, and a green hat on top.",
    inspired_by: "",
    fun_fact:
      "Video game characters are often built with their arms stretched straight out, just like this monster. It's called a T-pose, and it helps artists get ready to make them move!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "75 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/the-monster-side.webp"],
      steps: [
        {
          label: "The Legs and Body",
          note: "Build a skinny tower 2 blocks wide and 2 deep. Build the same layer 9 times.",
          boxes: [{ x: 4, y: 0, z: 0, w: 2, d: 2, h: 9 }],
        },
        {
          label: "The Long Arms",
          note: "One long layer. Lay 10 blocks in a row, with the body in the middle so each arm sticks out 4 blocks. Put 2 more blocks behind the body.",
          boxes: [{ x: 0, y: 0, z: 9, w: 10, d: 1, h: 1 }, { x: 4, y: 1, z: 9, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Chest",
          note: "Four more layers of 2 × 2 on top of the arms.",
          boxes: [{ x: 4, y: 0, z: 10, w: 2, d: 2, h: 4 }],
        },
        {
          label: "The Shoulders",
          note: "A wider layer: 4 blocks in a row, so one block sticks out on each side, and 2 more blocks behind.",
          boxes: [{ x: 3, y: 0, z: 14, w: 4, d: 1, h: 1 }, { x: 4, y: 1, z: 14, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Head",
          note: "Back to 2 × 2 for the monster's big square head.",
          boxes: [{ x: 4, y: 0, z: 15, w: 2, d: 2, h: 1 }],
        },
        {
          label: "The Hat",
          note: "Finish with one green block on top!",
          boxes: [{ x: 4, y: 1, z: 16, w: 1, d: 1, h: 1 }],
        },
      ],
    },
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/the-monster.webp",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 17,
  },
  {
    id: "seed-north-tower",
    slug: "north-tower",
    number: 18,
    name: "The North Tower",
    tagline: "A super tall skinny tower that reaches way up high!",
    description:
      "Sawyer's North Tower! A wide, sturdy base 20 blocks tall holds up a long skinny stem that stretches way up into the sky, with a green block on top. It's 137 magnetic blocks tall and tricky to balance!",
    inspired_by: "",
    fun_fact:
      "A compass needle is a tiny magnet. It points north because the whole Earth acts like a giant magnet!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "137 magnetic cube blocks (any pictures or colors)",
      steps: [
        {
          label: "The Base: Bottom Half",
          note: "Make a tall, skinny tower 3 blocks wide and 2 deep. Build the same layer 10 times.",
          boxes: [{ x: 0, y: 0, z: 0, w: 3, d: 2, h: 10 }],
        },
        {
          label: "The Base: Top Half",
          note: "Ten more layers just like the first ones. Now the base is 20 blocks tall!",
          boxes: [{ x: 0, y: 0, z: 10, w: 3, d: 2, h: 10 }],
        },
        {
          label: "The Skinny Stem",
          note: "One block wide and 17 blocks tall, standing on top of the base. Go slowly so it doesn't wobble!",
          boxes: [{ x: 1, y: 0, z: 20, w: 1, d: 1, h: 17 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/north-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 18,
  },
  {
    id: "seed-steve-tower",
    slug: "steve-tower",
    number: 19,
    name: "Steve Tower",
    tagline: "Minecraft's Steve, made of magnetic blocks, with a face you can see!",
    description:
      "The Steve Tower, from Minecraft! A skinny body holds up a big square head made of 5 × 5 × 5 blocks. Look at the front of the head: some blocks are pushed in, so you can see Steve's eyes and nose.",
    inspired_by: "Minecraft",
    fun_fact:
      "In the game Minecraft, the whole world is made of blocks, and so is Steve, the main character!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "248 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/steve-tower-side.webp"],
      steps: [
        {
          label: "The Body",
          note: "Build a tower 3 blocks wide and 3 deep. Build the same layer 14 times. This is Steve's body!",
          boxes: [{ x: 1, y: 1, z: 0, w: 3, d: 3, h: 14 }],
        },
        {
          label: "The Head: Chin and Nose",
          note: "Now the big square head, 5 blocks wide and 5 deep. Start with one full 5 × 5 layer. Then another layer with a gap in the front for the nose: leave out the middle block on the front row.",
          boxes: [{ x: 0, y: 0, z: 14, w: 5, d: 5, h: 1 }, { x: 0, y: 0, z: 15, w: 2, d: 1, h: 1 }, { x: 3, y: 0, z: 15, w: 2, d: 1, h: 1 }, { x: 0, y: 1, z: 15, w: 5, d: 4, h: 1 }],
        },
        {
          label: "The Head: Eyes",
          note: "Another 5 × 5 layer with two gaps in the front row for Steve's eyes. Leave out the 2nd and 4th blocks on the front row.",
          boxes: [{ x: 0, y: 0, z: 16, w: 1, d: 1, h: 1 }, { x: 2, y: 0, z: 16, w: 1, d: 1, h: 1 }, { x: 4, y: 0, z: 16, w: 1, d: 1, h: 1 }, { x: 0, y: 1, z: 16, w: 5, d: 4, h: 1 }],
        },
        {
          label: "The Head: Hair",
          note: "Finish the head with two more full 5 × 5 layers on top.",
          boxes: [{ x: 0, y: 0, z: 17, w: 5, d: 5, h: 2 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/steve-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 19,
  },
  {
    id: "seed-trophy-tower",
    slug: "trophy-tower",
    number: 20,
    name: "The Trophy Tower",
    tagline: "A tall, flat trophy with two big handles, a crown, and a spire on top!",
    description:
      "Ashton's trophy! It has a strong 3-block-wide base, a window you can see right through, two big handles on the sides, a crown bar across the top, and a tall spire in the middle. It's a flat build, only one block thick, and the handles make it tricky to balance.",
    inspired_by: "",
    fun_fact:
      "Olympic gold medals aren't made of solid gold. They're mostly silver, with a thin layer of gold on the outside!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "64 magnetic cube blocks (any pictures or colors)",
      steps: [
        {
          label: "The Legs",
          note: "Build a wall 3 blocks wide and 5 layers tall. This is the strong bottom of the trophy.",
          boxes: [{ x: 2, y: 0, z: 0, w: 3, d: 1, h: 5 }],
        },
        {
          label: "The Window",
          note: "Now build two skinny posts, one on the left and one on the right, 3 layers tall. Leave the middle empty so you can see right through!",
          boxes: [{ x: 2, y: 0, z: 5, w: 1, d: 1, h: 3 }, { x: 4, y: 0, z: 5, w: 1, d: 1, h: 3 }],
        },
        {
          label: "The First Handle Bars",
          note: "Add a bar of 3 blocks sticking out to the left, and another sticking out to the right. Check that your handles are the same height!",
          boxes: [{ x: 0, y: 0, z: 8, w: 3, d: 1, h: 1 }, { x: 4, y: 0, z: 8, w: 3, d: 1, h: 1 }],
        },
        {
          label: "The Handle Posts",
          note: "Four single blocks on top of the bars: one at each end and one on each of the middle posts.",
          boxes: [{ x: 0, y: 0, z: 9, w: 1, d: 1, h: 1 }, { x: 2, y: 0, z: 9, w: 1, d: 1, h: 1 }, { x: 4, y: 0, z: 9, w: 1, d: 1, h: 1 }, { x: 6, y: 0, z: 9, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Second Handle Bars",
          note: "Two more bars of 3 blocks, left and right, just like the first ones.",
          boxes: [{ x: 0, y: 0, z: 10, w: 3, d: 1, h: 1 }, { x: 4, y: 0, z: 10, w: 3, d: 1, h: 1 }],
        },
        {
          label: "The Tall Posts",
          note: "Build the four posts up 2 more layers. Then add one block in the middle, between the two inner posts, to bridge them together.",
          boxes: [{ x: 0, y: 0, z: 11, w: 1, d: 1, h: 2 }, { x: 2, y: 0, z: 11, w: 1, d: 1, h: 2 }, { x: 4, y: 0, z: 11, w: 1, d: 1, h: 2 }, { x: 6, y: 0, z: 11, w: 1, d: 1, h: 2 }, { x: 3, y: 0, z: 12, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Crown Posts",
          note: "Three single blocks: one on each outer post and one in the middle.",
          boxes: [{ x: 0, y: 0, z: 13, w: 1, d: 1, h: 1 }, { x: 3, y: 0, z: 13, w: 1, d: 1, h: 1 }, { x: 6, y: 0, z: 13, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Crown Bar",
          note: "A long bar of 7 blocks across the very top of the handles.",
          boxes: [{ x: 0, y: 0, z: 14, w: 7, d: 1, h: 1 }],
        },
        {
          label: "The Horns and the Spire",
          note: "Two short horns, 2 blocks tall, on each side. Then the tall spire in the middle: 4 blocks tall!",
          boxes: [{ x: 1, y: 0, z: 15, w: 1, d: 1, h: 2 }, { x: 5, y: 0, z: 15, w: 1, d: 1, h: 2 }, { x: 3, y: 0, z: 15, w: 1, d: 1, h: 4 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/trophy-tower.webp",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 20,
  },
  {
    id: "seed-stairs-tower",
    slug: "stairs-tower",
    number: 21,
    name: "Stairs Tower",
    tagline: "A giant staircase of magnetic blocks, 13 steps tall!",
    description:
      "Sawyer's Stairs Tower! It's a staircase that goes up one block at a time, from a tiny 1-block step all the way up to a 13-block-tall wall. It's wide and sturdy, so it's easy to build but it takes a LOT of blocks.",
    inspired_by: "",
    fun_fact:
      "The Great Pyramid of Giza has about 200 layers of stone blocks, stacked up like giant steps. When it was new, it was nearly 150 meters tall!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "273 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/stairs-tower-side.webp"],
      steps: [
        {
          label: "The Low Steps",
          note: "Build 4 walls side by side, each 3 blocks wide (that's the width of the stairs). The first wall is 1 block tall, then 2, then 3, then 4 blocks tall.",
          boxes: [{ x: 0, y: 0, z: 0, w: 1, d: 3, h: 1 }, { x: 1, y: 0, z: 0, w: 1, d: 3, h: 2 }, { x: 2, y: 0, z: 0, w: 1, d: 3, h: 3 }, { x: 3, y: 0, z: 0, w: 1, d: 3, h: 4 }],
        },
        {
          label: "The Middle Steps",
          note: "Keep going! Build 5 more walls: 5, 6, 7, 8 and 9 blocks tall. Each wall is 1 block taller than the last one.",
          boxes: [{ x: 4, y: 0, z: 0, w: 1, d: 3, h: 5 }, { x: 5, y: 0, z: 0, w: 1, d: 3, h: 6 }, { x: 6, y: 0, z: 0, w: 1, d: 3, h: 7 }, { x: 7, y: 0, z: 0, w: 1, d: 3, h: 8 }, { x: 8, y: 0, z: 0, w: 1, d: 3, h: 9 }],
        },
        {
          label: "The High Steps",
          note: "Finish with 4 tall walls: 10, 11, 12 and 13 blocks tall. Now you've built a giant staircase!",
          boxes: [{ x: 9, y: 0, z: 0, w: 1, d: 3, h: 10 }, { x: 10, y: 0, z: 0, w: 1, d: 3, h: 11 }, { x: 11, y: 0, z: 0, w: 1, d: 3, h: 12 }, { x: 12, y: 0, z: 0, w: 1, d: 3, h: 13 }],
        },
      ],
    },
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/stairs-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 21,
  },
  {
    id: "seed-stop-sign-tower",
    slug: "stop-sign-tower",
    number: 22,
    name: "Stop Sign Tower",
    tagline: "A STOP sign made of blocks, with a tall tower where the O goes!",
    description:
      "Sawyer's Stop Sign Tower! It's a big flat frame lying on the floor with the letters S, T and P built inside, and a tall tower standing right where the O should be. The tower has a skinny stem sticking way up, so it's like a stop sign that's also a skyscraper.",
    inspired_by: "",
    fun_fact:
      "The first stop signs, in the 1920s, were yellow with black letters. Red stop signs didn't start until the 1950s!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "260 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/stop-sign-tower-side.webp"],
      steps: [
        {
          label: "The Frame",
          note: "Lay the sign flat on the floor. Make a long rectangle, one block thick: 25 blocks along the front and back, and 8 blocks on each end.",
          boxes: [{ x: 0, y: 0, z: 0, w: 25, d: 1, h: 1 }, { x: 0, y: 7, z: 0, w: 25, d: 1, h: 1 }, { x: 0, y: 1, z: 0, w: 1, d: 6, h: 1 }, { x: 24, y: 1, z: 0, w: 1, d: 6, h: 1 }],
        },
        {
          label: "The Letter S",
          note: "Inside the frame, 2 blocks in from the left, build a big S that's 3 blocks wide and 5 blocks tall. It goes: top row of 3, one block down on the left, a middle row of 3, one block down on the right, and a bottom row of 3.",
          boxes: [{ x: 2, y: 5, z: 0, w: 3, d: 1, h: 1 }, { x: 2, y: 4, z: 0, w: 1, d: 1, h: 1 }, { x: 2, y: 3, z: 0, w: 3, d: 1, h: 1 }, { x: 4, y: 2, z: 0, w: 1, d: 1, h: 1 }, { x: 2, y: 1, z: 0, w: 3, d: 1, h: 1 }],
        },
        {
          label: "The Letter T",
          note: "Leave a gap, then build a T. The top bar is 5 blocks wide, and the stem goes down 4 blocks from the middle.",
          boxes: [{ x: 6, y: 5, z: 0, w: 5, d: 1, h: 1 }, { x: 8, y: 1, z: 0, w: 1, d: 4, h: 1 }],
        },
        {
          label: "The Letter P",
          note: "Leave a bigger gap for the tower. Then build a P on the right: a tall line of 5 blocks, a top bar, one block on the right, and a middle bar to make the loop.",
          boxes: [{ x: 18, y: 1, z: 0, w: 1, d: 5, h: 1 }, { x: 19, y: 5, z: 0, w: 2, d: 1, h: 1 }, { x: 20, y: 4, z: 0, w: 1, d: 1, h: 1 }, { x: 19, y: 3, z: 0, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Tower Where the O Goes",
          note: "In the gap between the T and the P, build a big tower. It's 5 blocks wide and 4 blocks deep, and 8 layers tall. This is the 'O' in STOP.",
          boxes: [{ x: 12, y: 1, z: 0, w: 5, d: 4, h: 8 }],
        },
        {
          label: "The Skinny Stem",
          note: "Stand a stem of 8 blocks, one on top of another, right on top of the tower. It's the tallest part, so go slowly. Now your STOP sign has a tower in the middle!",
          boxes: [{ x: 14, y: 2, z: 8, w: 1, d: 1, h: 8 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/stop-sign-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 22,
  },
  {
    id: "seed-glasses-tower",
    slug: "glasses-tower",
    number: 23,
    name: "Glasses Tower",
    tagline: "A big pair of glasses with two see-through lenses and a floating arch on top!",
    description:
      "Ashton's Glasses Tower! It's a giant pair of glasses made from two big square lenses that you can see right through, joined in the middle by a bridge. On top there's a floating arch with little sparks on each side, like fireworks.",
    inspired_by: "",
    fun_fact:
      "The first eyeglasses were made in Italy around 700 years ago. They were held up on your nose with no arms to go over your ears!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "56 magnetic cube blocks (any pictures or colors)",
      steps: [
        {
          label: "The Left Lens",
          note: "Build a rectangle frame, one block thick, standing up. It's 6 blocks wide and 6 blocks tall, with an empty hole in the middle. This is the left lens of the glasses!",
          boxes: [{ x: 0, y: 0, z: 0, w: 6, d: 1, h: 1 }, { x: 0, y: 0, z: 5, w: 6, d: 1, h: 1 }, { x: 0, y: 0, z: 1, w: 1, d: 1, h: 4 }, { x: 5, y: 0, z: 1, w: 1, d: 1, h: 4 }],
        },
        {
          label: "The Right Lens",
          note: "Build a second frame just like the first, with a 2-block gap between them. This is the right lens.",
          boxes: [{ x: 8, y: 0, z: 0, w: 6, d: 1, h: 1 }, { x: 8, y: 0, z: 5, w: 6, d: 1, h: 1 }, { x: 8, y: 0, z: 1, w: 1, d: 1, h: 4 }, { x: 13, y: 0, z: 1, w: 1, d: 1, h: 4 }],
        },
        {
          label: "The Bridge",
          note: "Connect the two lenses in the middle. Put a 2-block bar across the top, and another 2-block bar lower down, like the part of glasses that sits on your nose.",
          boxes: [{ x: 6, y: 0, z: 5, w: 2, d: 1, h: 1 }, { x: 6, y: 0, z: 3, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Two Posts",
          note: "Stand a post of 3 blocks on top, on each side of the middle. Hold them while the magnets click, because they're tall and skinny!",
          boxes: [{ x: 5, y: 0, z: 6, w: 1, d: 1, h: 3 }, { x: 9, y: 0, z: 6, w: 1, d: 1, h: 3 }],
        },
        {
          label: "The Floating Arch",
          note: "Now the fun part: build an arch. Put a block up high and to the inside of each post. Then one block in the very middle, on top, to be the keystone. The arch looks like it's floating!",
          boxes: [{ x: 6, y: 0, z: 9, w: 1, d: 1, h: 1 }, { x: 8, y: 0, z: 9, w: 1, d: 1, h: 1 }, { x: 7, y: 0, z: 10, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Little Sparks",
          note: "Finish with three blocks sticking out like little sparks: two lava blocks, one on each side, and one brown block up high on the right.",
          boxes: [{ x: 4, y: 0, z: 9, w: 1, d: 1, h: 1 }, { x: 10, y: 0, z: 9, w: 1, d: 1, h: 1 }, { x: 10, y: 0, z: 10, w: 1, d: 1, h: 1 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/glasses-tower.webp",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 23,
  },
  {
    id: "seed-pyramid-and-tsunami",
    slug: "pyramid-and-tsunami",
    number: 24,
    name: "The Pyramid and the Tsunami",
    tagline: "Two huge builds in one: a stepped pyramid with a sky-high stem, and a crashing tsunami wave!",
    description:
      "Ashton's Pyramid and Tsunami! It's two buildings in one blueprint. First, a big stepped pyramid with a super tall, skinny stem that reaches way up into the sky, with little arms and a crown at the top. Then, a tsunami: a thick wave with a tall tower on one end and a curl that looks like it's about to crash. It's an Ultra Expert build, so take your time!",
    inspired_by: "",
    fun_fact:
      "A tsunami can travel across the ocean as fast as a jet plane! Out at sea it's barely noticeable, but near the shore it slows down and grows into a giant wave.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "351 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/pyramid-and-tsunami-side.webp"],
      steps: [
        {
          label: "The Pyramid Floor",
          note: "Lay a big flat floor of blocks, 8 blocks wide and 11 blocks long. This is the bottom of the pyramid.",
          boxes: [{ x: 0, y: 0, z: 0, w: 8, d: 11, h: 1 }],
        },
        {
          label: "The Pyramid Steps",
          note: "Now build the steps. Make a smaller floor on top: 6 wide and 9 long, leaving one block of room all the way around the edge. Then 4 wide and 7 long. Then 2 wide and 5 long. It looks like a staircase up all four sides!",
          boxes: [{ x: 1, y: 1, z: 1, w: 6, d: 9, h: 1 }, { x: 2, y: 2, z: 2, w: 4, d: 7, h: 1 }, { x: 3, y: 3, z: 3, w: 2, d: 5, h: 1 }],
        },
        {
          label: "The Super Tall Stem",
          note: "On the very top step, stand one block on another. Build it 20 blocks tall, one block wide. This is the hardest part of the whole build, so go slowly and hold it steady!",
          boxes: [{ x: 3, y: 5, z: 4, w: 1, d: 1, h: 20 }],
        },
        {
          label: "The Stem's Arms",
          note: "Add two small arms that stick out of the stem, one at 8 blocks up and one at 14 blocks up. Each arm is one block on each side.",
          boxes: [{ x: 2, y: 5, z: 12, w: 1, d: 1, h: 1 }, { x: 4, y: 5, z: 12, w: 1, d: 1, h: 1 }, { x: 2, y: 5, z: 18, w: 1, d: 1, h: 1 }, { x: 4, y: 5, z: 18, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Crown",
          note: "At the very top, build a little crown: a bar of 3 blocks, with 3 blocks standing on top.",
          boxes: [{ x: 2, y: 5, z: 24, w: 3, d: 1, h: 1 }, { x: 2, y: 5, z: 25, w: 1, d: 1, h: 1 }, { x: 3, y: 5, z: 25, w: 1, d: 1, h: 1 }, { x: 4, y: 5, z: 25, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Tsunami Base",
          note: "Now the second building: the tsunami! Leave a gap, then build a thick wall on the floor, 8 blocks long and 3 deep, 2 layers tall.",
          boxes: [{ x: 10, y: 0, z: 0, w: 8, d: 3, h: 2 }],
        },
        {
          label: "The Tsunami Wall",
          note: "On top, build the wall of the wave: 8 blocks long, 2 deep, and 3 layers tall.",
          boxes: [{ x: 10, y: 0, z: 2, w: 8, d: 2, h: 3 }],
        },
        {
          label: "The Wave Tower",
          note: "At one end of the wave, build a tall tower: 2 blocks wide, 2 deep, and 6 layers tall.",
          boxes: [{ x: 10, y: 0, z: 5, w: 2, d: 2, h: 6 }],
        },
        {
          label: "The Curl",
          note: "The wave curls over! Build a curl next to the tower: 3 wide, 2 deep and 3 layers tall. Then one single block on top of the curl, like the tip of a wave.",
          boxes: [{ x: 12, y: 0, z: 5, w: 3, d: 2, h: 3 }, { x: 14, y: 0, z: 8, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Spray",
          note: "Add 2 blocks sticking out in front of the wave at the bottom, like water splashing out.",
          boxes: [{ x: 8, y: 0, z: 0, w: 2, d: 1, h: 1 }],
        },
      ],
    },
    difficulty: 4,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/pyramid-and-tsunami.webp",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 24,
  },
  {
    id: "seed-glass-house-2",
    slug: "glass-house-2",
    number: 25,
    name: "Glass House 2",
    tagline: "Two big windows, a glass roof, and a super tall stem that sticks way up!",
    description:
      "Ashton's Glass House 2! It's a house made of windows: two big square frames you can see right through, joined together, with a smaller window across the roof. A skinny stem stands on top and reaches way up high, with a lava block at the very top. It's the sequel to the Glasses Tower, only taller.",
    inspired_by: "",
    fun_fact:
      "Glass is made from sand! When sand is heated to about 1,700 degrees Celsius, it melts, and when it cools down, it turns into clear glass.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "131 magnetic cube blocks (any pictures or colors)",
      steps: [
        {
          label: "The Left Window",
          note: "Build a big square frame standing up: 6 blocks wide and 6 blocks tall, and 2 blocks thick. It has a hole in the middle, like a window.",
          boxes: [{ x: 0, y: 0, z: 0, w: 6, d: 2, h: 1 }, { x: 0, y: 0, z: 5, w: 6, d: 2, h: 1 }, { x: 0, y: 0, z: 1, w: 1, d: 2, h: 4 }, { x: 5, y: 0, z: 1, w: 1, d: 2, h: 4 }],
        },
        {
          label: "The Right Window",
          note: "Build a second frame just like the first, with a 2-block gap in between. These are the two windows of the glass house.",
          boxes: [{ x: 8, y: 0, z: 0, w: 6, d: 2, h: 1 }, { x: 8, y: 0, z: 5, w: 6, d: 2, h: 1 }, { x: 8, y: 0, z: 1, w: 1, d: 2, h: 4 }, { x: 13, y: 0, z: 1, w: 1, d: 2, h: 4 }],
        },
        {
          label: "The Middle Bridges",
          note: "Join the two windows together with two short bars in the middle, 2 blocks wide and 2 thick. One goes across the top and one goes lower down.",
          boxes: [{ x: 6, y: 0, z: 5, w: 2, d: 2, h: 1 }, { x: 6, y: 0, z: 3, w: 2, d: 2, h: 1 }],
        },
        {
          label: "The Glass Roof",
          note: "On top, build a third, smaller frame that sits across the middle: 6 blocks wide, 3 blocks tall and 2 blocks thick, with a hole in the middle. This is the roof window!",
          boxes: [{ x: 4, y: 0, z: 6, w: 6, d: 2, h: 1 }, { x: 4, y: 0, z: 8, w: 6, d: 2, h: 1 }, { x: 4, y: 0, z: 7, w: 1, d: 2, h: 1 }, { x: 9, y: 0, z: 7, w: 1, d: 2, h: 1 }],
        },
        {
          label: "The Tall Stem",
          note: "Stand a skinny stem right in the middle of the roof, 9 blocks tall and one block wide. Go slowly and hold it steady while the magnets click.",
          boxes: [{ x: 7, y: 0, z: 9, w: 1, d: 1, h: 9 }],
        },
        {
          label: "The Side Blocks",
          note: "Put one block sticking out to the right, about halfway up. Then, near the top, step the stem over to the left by one block.",
          boxes: [{ x: 8, y: 0, z: 12, w: 1, d: 1, h: 1 }, { x: 6, y: 0, z: 18, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Top of the Stem",
          note: "Finish by building the stem 4 blocks higher, with a red lava block on the very top!",
          boxes: [{ x: 6, y: 0, z: 19, w: 1, d: 1, h: 4 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/glass-house-2.webp",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 25,
  },
  {
    id: "seed-cemetery-pyramid",
    slug: "cemetery-pyramid",
    number: 26,
    name: "Cemetery Pyramid",
    tagline: "A giant stepped pyramid with a field of tombs lying all around it!",
    description:
      "Ashton's Cemetery Pyramid! It's a huge stepped pyramid that climbs up in 6 big steps to a spire at the top. And all around it, behind it, there are tombs: 132 of them, each one made of two blocks lying flat on the floor, laid out like a spooky graveyard. It's the biggest build on the site, so get lots of blocks ready!",
    inspired_by: "",
    fun_fact:
      "The ancient Egyptians built pyramids as tombs for their pharaohs. The Great Pyramid of Giza was the tallest building in the world for almost 4,000 years!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "519 magnetic cube blocks (any pictures or colors)",
      steps: [
        {
          label: "The Two Low Steps",
          note: "Build the pyramid from the front. It's 12 blocks wide. The first wall is 1 block tall and 1 block deep. Right behind it, build a second wall 2 blocks tall.",
          boxes: [{ x: 0, y: 0, z: 0, w: 12, d: 1, h: 1 }, { x: 0, y: 1, z: 0, w: 12, d: 1, h: 2 }],
        },
        {
          label: "The Middle Steps",
          note: "Keep going backward. Build the next two walls, each one block taller than the last: 3 blocks tall, then 4 blocks tall.",
          boxes: [{ x: 0, y: 2, z: 0, w: 12, d: 1, h: 3 }, { x: 0, y: 3, z: 0, w: 12, d: 1, h: 4 }],
        },
        {
          label: "The High Steps",
          note: "Build the last two walls: 5 blocks tall, then 6 blocks tall. Now the pyramid looks like a giant staircase going up toward the back!",
          boxes: [{ x: 0, y: 4, z: 0, w: 12, d: 1, h: 5 }, { x: 0, y: 5, z: 0, w: 12, d: 1, h: 6 }],
        },
        {
          label: "The Spire",
          note: "On the very top, in the middle of the back wall, stand 3 blocks tall. That's the point of the pyramid.",
          boxes: [{ x: 5, y: 5, z: 6, w: 1, d: 1, h: 3 }],
        },
        {
          label: "The Tombs: Part 1",
          note: "Outside the pyramid, lay down tombs. A tomb is 2 blocks stuck together, lying flat on the floor. Put them in 2 rows behind the pyramid, with a gap between each one so they're not touching. Make 22 tombs in this step.",
          boxes: [{ x: 0, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 8, z: 0, w: 2, d: 1, h: 1 }, { x: 0, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 10, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 10, z: 0, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Tombs: Part 2",
          note: "Outside the pyramid, lay down tombs. A tomb is 2 blocks stuck together, lying flat on the floor. Put them in 2 rows behind the pyramid, with a gap between each one so they're not touching. Make 22 tombs in this step.",
          boxes: [{ x: 0, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 12, z: 0, w: 2, d: 1, h: 1 }, { x: 0, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 14, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 14, z: 0, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Tombs: Part 3",
          note: "Outside the pyramid, lay down tombs. A tomb is 2 blocks stuck together, lying flat on the floor. Put them in 2 rows behind the pyramid, with a gap between each one so they're not touching. Make 22 tombs in this step.",
          boxes: [{ x: 0, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 16, z: 0, w: 2, d: 1, h: 1 }, { x: 0, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 18, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 18, z: 0, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Tombs: Part 4",
          note: "Outside the pyramid, lay down tombs. A tomb is 2 blocks stuck together, lying flat on the floor. Put them in 2 rows behind the pyramid, with a gap between each one so they're not touching. Make 22 tombs in this step.",
          boxes: [{ x: 0, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 20, z: 0, w: 2, d: 1, h: 1 }, { x: 0, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 22, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 22, z: 0, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Tombs: Part 5",
          note: "Outside the pyramid, lay down tombs. A tomb is 2 blocks stuck together, lying flat on the floor. Put them in 2 rows behind the pyramid, with a gap between each one so they're not touching. Make 22 tombs in this step.",
          boxes: [{ x: 0, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 24, z: 0, w: 2, d: 1, h: 1 }, { x: 0, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 26, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 26, z: 0, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Tombs: Part 6",
          note: "Outside the pyramid, lay down tombs. A tomb is 2 blocks stuck together, lying flat on the floor. Put them in 2 rows behind the pyramid, with a gap between each one so they're not touching. Make 22 tombs in this step.",
          boxes: [{ x: 0, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 28, z: 0, w: 2, d: 1, h: 1 }, { x: 0, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 3, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 6, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 9, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 15, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 18, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 21, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 24, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 27, y: 30, z: 0, w: 2, d: 1, h: 1 }, { x: 30, y: 30, z: 0, w: 2, d: 1, h: 1 }],
        },
      ],
    },
    difficulty: 4,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/cemetery-pyramid.webp",
    designer: "Ashton (age 5)",
    original_pages: 0,
    preview_url: null,
    sort_order: 26,
  },
  {
    id: "seed-menorah-tower",
    slug: "menorah-tower",
    number: 27,
    name: "Menorah Tower",
    tagline: "A candle-topped tower on a staircase base, built for the festival of lights!",
    description:
      "Sawyer's Menorah Tower! A wide, stepped base climbs up toward the back, then a thick tower rises from it and turns into a super skinny stem with little branches. At the very top, three candle holders and a flame stand high above everything, like a menorah.",
    inspired_by: "",
    fun_fact:
      "A menorah is a special candle holder used during Hanukkah, the Jewish festival of lights. It has nine branches: eight for the eight nights and one helper candle to light the others!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "204 magnetic cube blocks (any pictures or colors)",
      steps: [
        {
          label: "The Low Steps",
          note: "Build the base from the front. It's 12 blocks wide. The first two walls are 1 block tall: build one, then another right behind it.",
          boxes: [{ x: 0, y: 0, z: 0, w: 12, d: 1, h: 1 }, { x: 0, y: 1, z: 0, w: 12, d: 1, h: 1 }],
        },
        {
          label: "The Higher Steps",
          note: "Behind those, build two walls that are 2 blocks tall, and then two more that are 3 blocks tall. The base goes up like a staircase toward the back!",
          boxes: [{ x: 0, y: 2, z: 0, w: 12, d: 1, h: 2 }, { x: 0, y: 3, z: 0, w: 12, d: 1, h: 2 }, { x: 0, y: 4, z: 0, w: 12, d: 1, h: 3 }, { x: 0, y: 5, z: 0, w: 12, d: 1, h: 3 }],
        },
        {
          label: "The Tower",
          note: "In the middle of the back, build a tower 3 blocks wide, 2 blocks deep and 6 blocks tall. It sits on the base.",
          boxes: [{ x: 4, y: 4, z: 3, w: 3, d: 2, h: 6 }],
        },
        {
          label: "The Tall Stem",
          note: "Stand one block on another on top of the tower, right in the middle, to make a stem 11 blocks tall. Hold it steady while the magnets click!",
          boxes: [{ x: 5, y: 4, z: 9, w: 1, d: 1, h: 11 }],
        },
        {
          label: "The Branches",
          note: "Add 4 little branches that stick out of the stem, 2 on the left and 2 on the right. Put one pair about 5 blocks up from the tower, and the other pair 2 blocks higher.",
          boxes: [{ x: 4, y: 4, z: 14, w: 1, d: 1, h: 1 }, { x: 6, y: 4, z: 14, w: 1, d: 1, h: 1 }, { x: 4, y: 4, z: 16, w: 1, d: 1, h: 1 }, { x: 6, y: 4, z: 16, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Candle Holders",
          note: "At the top of the stem, put one block on the left and one on the right, with a gap in the middle. Then build a row of 3 blocks on top of them, like the base of a menorah.",
          boxes: [{ x: 4, y: 4, z: 20, w: 1, d: 1, h: 1 }, { x: 6, y: 4, z: 20, w: 1, d: 1, h: 1 }, { x: 4, y: 4, z: 21, w: 3, d: 1, h: 1 }],
        },
        {
          label: "The Flame",
          note: "In the middle, stack one block on top. Then put a block on the left and a block on the right, with a hole in the middle. Finish with one block on the very top, like a flame!",
          boxes: [{ x: 5, y: 4, z: 22, w: 1, d: 1, h: 1 }, { x: 4, y: 4, z: 23, w: 1, d: 1, h: 1 }, { x: 6, y: 4, z: 23, w: 1, d: 1, h: 1 }, { x: 5, y: 4, z: 24, w: 1, d: 1, h: 1 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/menorah-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 27,
  },
  {
    id: "seed-crosses-tower",
    slug: "crosses-tower",
    number: 28,
    name: "Crosses Tower",
    tagline: "A tall stem with two cross-shaped layers and a skinny tip!",
    description:
      "Ashton's Crosses Tower! It starts with a hollow box that has a tall corner, then two skinny stems rise up from it. Near the top, blocks stick out to the sides to make two crosses, one on top of the other, and a skinny tower of five blocks finishes it off.",
    inspired_by: "",
    fun_fact:
      "A cross with arms that are all the same length is called a plus sign. The flag of Switzerland has one, and it's one of the only square flags in the world!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "123 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/crosses-tower-side.webp"],
      steps: [
        {
          label: "The Floor",
          note: "Start with a solid block of cubes on the floor: 4 wide, 3 deep and 3 tall.",
          boxes: [{ x: 0, y: 0, z: 0, w: 4, d: 3, h: 3 }],
        },
        {
          label: "The Hollow Walls",
          note: "Build a hollow box on top, 4 layers tall. Make the front and back walls 4 blocks wide, and close each end with 1 block. The middle stays empty!",
          boxes: [{ x: 0, y: 0, z: 3, w: 4, d: 1, h: 4 }, { x: 0, y: 2, z: 3, w: 4, d: 1, h: 4 }, { x: 0, y: 1, z: 3, w: 1, d: 1, h: 4 }, { x: 3, y: 1, z: 3, w: 1, d: 1, h: 4 }],
        },
        {
          label: "The Roof",
          note: "Cover the hollow box with a solid roof, 4 wide and 3 deep, 1 block tall.",
          boxes: [{ x: 0, y: 0, z: 7, w: 4, d: 3, h: 1 }],
        },
        {
          label: "The Tall Corner",
          note: "On the left half of the roof, build a block 2 wide, 3 deep and 2 tall. This is the tallest part of the base.",
          boxes: [{ x: 0, y: 0, z: 8, w: 2, d: 3, h: 2 }],
        },
        {
          label: "The Two Stems",
          note: "Stand two skinny stems on the tall corner, side by side, each 5 blocks tall. The one in front is the main stem. The other one stands right behind it.",
          boxes: [{ x: 1, y: 1, z: 10, w: 1, d: 1, h: 5 }, { x: 1, y: 2, z: 10, w: 1, d: 1, h: 5 }],
        },
        {
          label: "The First Cross",
          note: "Put 1 block on top of the main stem, then stick one block to each side of it. That makes the first cross, like a plus sign.",
          boxes: [{ x: 1, y: 1, z: 15, w: 1, d: 1, h: 1 }, { x: 0, y: 1, z: 15, w: 1, d: 1, h: 1 }, { x: 2, y: 1, z: 15, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Second Cross",
          note: "Build a second cross right on top. Put 1 block in the middle, and stick one block to the left, right, front and back.",
          boxes: [{ x: 1, y: 1, z: 16, w: 1, d: 1, h: 1 }, { x: 0, y: 1, z: 16, w: 1, d: 1, h: 1 }, { x: 2, y: 1, z: 16, w: 1, d: 1, h: 1 }, { x: 1, y: 0, z: 16, w: 1, d: 1, h: 1 }, { x: 1, y: 2, z: 16, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Crown",
          note: "Finish with a skinny tower of 5 blocks standing on the middle of the second cross.",
          boxes: [{ x: 1, y: 1, z: 17, w: 1, d: 1, h: 5 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/crosses-tower.webp",
    designer: "Ashton",
    original_pages: 0,
    preview_url: null,
    sort_order: 28,
  },
  {
    id: "seed-face-castle",
    slug: "face-castle",
    number: 29,
    name: "The Face Castle",
    tagline: "A castle wall with a smiling face inside and four towers standing guard!",
    description:
      "Sawyer's Face Castle! A square wall lies flat on the floor with a face inside it: two eyes and a water-block smile. A little gate in the middle of each side leads out to a tower, and each of the four towers is a different height with a skinny stem sticking up from the top. It takes lots of blocks, but the flat face is easy to build.",
    inspired_by: "",
    fun_fact:
      "Many real castles had a wall around the outside with tall towers, so the guards could see enemies coming from far away.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "474 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/face-castle-top.jpg"],
      steps: [
        {
          label: "The Square Frame",
          note: "Lay a square on the floor for the castle wall: 12 blocks wide and 12 blocks long, with one layer of blocks all the way around. The middle stays empty for now.",
          boxes: [{ x: 0, y: 0, z: 0, w: 12, d: 1, h: 1 }, { x: 0, y: 11, z: 0, w: 12, d: 1, h: 1 }, { x: 0, y: 1, z: 0, w: 1, d: 10, h: 1 }, { x: 11, y: 1, z: 0, w: 1, d: 10, h: 1 }],
        },
        {
          label: "The Two Eyes",
          note: "Inside the frame, near the top, lay two flat squares side by side, each 4 blocks wide and 4 long. Sawyer used dark purple blocks for the left eye and red lava blocks for the right eye, with a lighter L-shaped pupil in the middle of each.",
          boxes: [{ x: 2, y: 2, z: 0, w: 4, d: 4, h: 1 }, { x: 6, y: 2, z: 0, w: 4, d: 4, h: 1 }],
        },
        {
          label: "The Smile",
          note: "Below the eyes, lay a row of 6 water blocks. Then add 1 water block above each end of the row, so the ends curl up like a smile.",
          boxes: [{ x: 3, y: 8, z: 0, w: 6, d: 1, h: 1 }, { x: 3, y: 7, z: 0, w: 1, d: 1, h: 1 }, { x: 8, y: 7, z: 0, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Four Bridges",
          note: "From the middle of each side of the wall, lay a line of 2 blocks pointing straight out. These are the gates that lead to the four towers.",
          boxes: [{ x: 5, y: -2, z: 0, w: 1, d: 2, h: 1 }, { x: 5, y: 12, z: 0, w: 1, d: 2, h: 1 }, { x: -2, y: 5, z: 0, w: 2, d: 1, h: 1 }, { x: 12, y: 5, z: 0, w: 2, d: 1, h: 1 }],
        },
        {
          label: "The Short Tower",
          note: "At the end of the left bridge, build a tower that is 3 blocks wide, 3 long and 8 tall. Put a skinny stem of 4 blocks on top, in the middle.",
          boxes: [{ x: -5, y: 4, z: 0, w: 3, d: 3, h: 8 }, { x: -4, y: 5, z: 8, w: 1, d: 1, h: 4 }],
        },
        {
          label: "The Front Tower",
          note: "At the end of the bottom bridge, build a tower 3 wide, 3 long and 9 tall. Put a skinny stem of 5 blocks on top, in the middle.",
          boxes: [{ x: 4, y: 14, z: 0, w: 3, d: 3, h: 9 }, { x: 5, y: 15, z: 9, w: 1, d: 1, h: 5 }],
        },
        {
          label: "The Tall Tower",
          note: "At the end of the top bridge, build a tower 3 wide, 3 long and 11 tall. Put a skinny stem of 6 blocks on top, in the middle.",
          boxes: [{ x: 4, y: -5, z: 0, w: 3, d: 3, h: 11 }, { x: 5, y: -4, z: 11, w: 1, d: 1, h: 6 }],
        },
        {
          label: "The Tallest Tower",
          note: "At the end of the right bridge, build the biggest tower: 3 wide, 3 long and 12 tall. Put a skinny stem of 7 blocks on top, in the middle.",
          boxes: [{ x: 14, y: 4, z: 0, w: 3, d: 3, h: 12 }, { x: 15, y: 5, z: 12, w: 1, d: 1, h: 7 }],
        },
      ],
    },
    difficulty: 4,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/face-castle.jpg",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 29,
  },
  {
    id: "seed-shooting-head-tower",
    slug: "shooting-head-tower",
    number: 30,
    name: "Shooting Head Tower",
    tagline: "A chunky tower with funny faces on the front and a head on top!",
    description:
      "Ashton's Shooting Head Tower! It starts narrow at the bottom, bulges out wide in the middle, then narrows again into a skinny stem with a dark head block on the very top. Look closely at the front: there's a ghost face and a boy in a cap hiding in the blocks.",
    inspired_by: "",
    fun_fact:
      "Most skyscrapers are widest at the bottom so they stay steady. This tower bulges out in the middle instead, and the magnets inside the blocks help hold it all together!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "108 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/shooting-head-tower-side.webp"],
      steps: [
        {
          label: "The Narrow Base",
          note: "Start with a solid block of cubes that is 3 blocks wide, 3 long and 3 tall.",
          boxes: [{ x: 1, y: 0, z: 0, w: 3, d: 3, h: 3 }],
        },
        {
          label: "The Wide Middle",
          note: "Now build wider! Make a block that is 5 blocks wide, 3 long and 4 tall, and put it right on top of the base. It sticks out 1 block on each side.",
          boxes: [{ x: 0, y: 0, z: 3, w: 5, d: 3, h: 4 }],
        },
        {
          label: "The Shoulders",
          note: "Go narrow again. Build a block 3 wide, 3 long and 2 tall in the middle of the wide part.",
          boxes: [{ x: 1, y: 0, z: 7, w: 3, d: 3, h: 2 }],
        },
        {
          label: "The Head Stem",
          note: "Finish with a skinny stem of 3 blocks standing in the middle. Put the dark head block on the very top!",
          boxes: [{ x: 2, y: 1, z: 9, w: 1, d: 1, h: 3 }],
        },
      ],
    },
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/shooting-head-tower.webp",
    designer: "Ashton",
    original_pages: 0,
    preview_url: null,
    sort_order: 30,
  },
  {
    id: "seed-side-to-side-tower",
    slug: "side-to-side-tower",
    number: 31,
    name: "Side to Side Tower",
    tagline: "A long, wide base with a super tall tower and a skinny pillar side by side!",
    description:
      "Arden's Side to Side Tower! A long, wide base stretches out side to side, with a skinny pillar on one end and a super tall tower rising from the other side. Arden is our neighbor, and this is the very first blueprint from a guest architect outside the family!",
    inspired_by: "",
    fun_fact:
      "The tallest buildings in the world stand on very wide foundations that spread their weight out, just like this tower's long, wide base.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "137 magnetic cube blocks (any pictures or colors)",
      steps: [
        {
          label: "The Long Base",
          note: "Build a long, solid base on the floor: 5 blocks wide, 2 blocks deep and 7 tall.",
          boxes: [{ x: 0, y: 0, z: 0, w: 5, d: 2, h: 7 }],
        },
        {
          label: "The Raised Side",
          note: "On the right 3 columns of the base, build up 3 more blocks. The right side is now 10 blocks tall, and the left 2 columns stay lower.",
          boxes: [{ x: 2, y: 0, z: 7, w: 3, d: 2, h: 3 }],
        },
        {
          label: "The Skinny Pillar",
          note: "On the lowest left corner, stand a skinny pillar 5 blocks tall, 1 block wide and 1 block deep.",
          boxes: [{ x: 0, y: 0, z: 7, w: 1, d: 1, h: 5 }],
        },
        {
          label: "The Tall Tower",
          note: "Now the big finish! On the raised side, build a tower 2 blocks wide, 2 deep and 11 tall. It's the tallest part by far.",
          boxes: [{ x: 2, y: 0, z: 10, w: 2, d: 2, h: 11 }],
        },
      ],
    },
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/side-to-side-tower.webp",
    designer: "Arden",
    original_pages: 0,
    preview_url: null,
    sort_order: 31,
  },
  {
    id: "seed-guard-tower",
    slug: "guard-tower",
    number: 32,
    name: "Guard Tower",
    tagline: "A super tall guard with arms and a head, standing at the end of a long bridge!",
    description:
      "Sawyer's Guard Tower! A super tall, skinny tower stands guard at one end of a long line of blocks, with a flat platform at the other end. The tower has two arms sticking out near the top and a square head, just like a real guard. Two round toy eyes peek out from the front of the platform.",
    inspired_by: "",
    fun_fact:
      "Real guard towers are built very tall so the guard on top can see far in every direction.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "334 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/guard-tower-side.webp"],
      steps: [
        {
          label: "The Platform",
          note: "Build a flat platform 9 blocks wide, 6 deep and 3 tall. In the bottom row of the front wall, leave two gaps. Sawyer tucked two round toy eyes into them, but you can leave them empty.",
          boxes: [{ x: 0, y: 1, z: 0, w: 9, d: 5, h: 1 }, { x: 0, y: 0, z: 0, w: 2, d: 1, h: 1 }, { x: 4, y: 0, z: 0, w: 1, d: 1, h: 1 }, { x: 7, y: 0, z: 0, w: 2, d: 1, h: 1 }, { x: 0, y: 0, z: 1, w: 9, d: 6, h: 2 }],
        },
        {
          label: "The Long Bridge",
          note: "From the middle of the platform's left side, lay a line of 7 blocks, one block wide and one block tall, pointing straight out.",
          boxes: [{ x: -7, y: 2, z: 0, w: 7, d: 1, h: 1 }],
        },
        {
          label: "The Guard Shaft",
          note: "At the end of the bridge, build a very tall tower: 3 blocks wide, 3 long and 17 tall. The bridge touches the middle of its side.",
          boxes: [{ x: -10, y: 1, z: 0, w: 3, d: 3, h: 17 }],
        },
        {
          label: "The Two Arms",
          note: "Near the top, stick one block out from the front of the tower on the left side and one on the right side. They are the guard's arms, and they stick out toward the platform.",
          boxes: [{ x: -7, y: 1, z: 14, w: 1, d: 1, h: 1 }, { x: -7, y: 3, z: 14, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Neck",
          note: "On top of the tower, stack 2 blocks in the middle for the neck.",
          boxes: [{ x: -9, y: 2, z: 17, w: 1, d: 1, h: 2 }],
        },
        {
          label: "The Head",
          note: "Finish with the head: a block of cubes 2 wide, 3 long and 2 tall, sitting on top of the neck.",
          boxes: [{ x: -10, y: 1, z: 19, w: 2, d: 3, h: 2 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/guard-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 32,
  },
  {
    id: "seed-guard-tower-police-station",
    slug: "guard-tower-police-station",
    number: 33,
    name: "Guard Tower Police Station",
    tagline: "A tall guard tower and a little police station, joined by a long bridge!",
    description:
      "Sawyer's Guard Tower Police Station! Two chunky buildings stand at the two ends of a long line of blocks. The tall one is the guard tower and the shorter one is the police station, and each one has a square head on top.",
    inspired_by: "",
    fun_fact:
      "Many towns keep their police station close to a tall lookout so help is never far away.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "186 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/guard-tower-police-station-side.webp"],
      steps: [
        {
          label: "The Guard Tower",
          note: "Build the big building: 4 blocks wide, 3 long and 9 tall. It's the tall one on the left.",
          boxes: [{ x: 0, y: 0, z: 0, w: 4, d: 3, h: 9 }],
        },
        {
          label: "The Guard's Head",
          note: "Stand 1 block in the middle of the roof for a neck. Then put the head on top: a block 3 wide, 2 long and 2 tall.",
          boxes: [{ x: 1, y: 1, z: 9, w: 1, d: 1, h: 1 }, { x: 0, y: 0, z: 10, w: 3, d: 2, h: 2 }],
        },
        {
          label: "The Long Bridge",
          note: "From the middle of the guard tower's right side, lay a line of 7 blocks on the floor, one block wide and one tall, pointing straight out.",
          boxes: [{ x: 4, y: 1, z: 0, w: 7, d: 1, h: 1 }],
        },
        {
          label: "The Police Station",
          note: "At the end of the bridge, build the smaller building: 3 blocks wide, 3 long and 5 tall.",
          boxes: [{ x: 11, y: 0, z: 0, w: 3, d: 3, h: 5 }],
        },
        {
          label: "The Station's Head",
          note: "Stand 1 block in the middle of its roof for a neck. Then put the head on top: a block 3 wide, 2 long and 2 tall.",
          boxes: [{ x: 12, y: 1, z: 5, w: 1, d: 1, h: 1 }, { x: 11, y: 0, z: 6, w: 3, d: 2, h: 2 }],
        },
      ],
    },
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/guard-tower-police-station.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 33,
  },
  {
    id: "seed-huggy-twin-towers",
    slug: "huggy-twin-towers",
    number: 34,
    name: "Huggy Twin Towers",
    tagline: "Two tall twin towers holding hands across a bridge, with a little leg in the middle!",
    description:
      "Sawyer's Huggy Twin Towers! Two tall towers stand side by side like twins, each with a skinny chimney on top. A bridge joins them near the bottom, like they are holding hands for a big hug, and a short leg in the middle holds the bridge up.",
    inspired_by: "",
    fun_fact:
      "Some real skyscrapers come in pairs, joined by a bridge high in the air. The Petronas Towers in Malaysia have a sky bridge between them.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "274 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/huggy-twin-towers-side.webp"],
      steps: [
        {
          label: "The Left Tower",
          note: "Build the first tower: a solid block 3 wide, 3 long and 13 tall.",
          boxes: [{ x: 0, y: 0, z: 0, w: 3, d: 3, h: 13 }],
        },
        {
          label: "The Right Tower",
          note: "Build its twin about 5 blocks to the right: another solid block, also 3 wide, 3 long and 13 tall. Leave a gap of 5 blocks between the two towers.",
          boxes: [{ x: 8, y: 0, z: 0, w: 3, d: 3, h: 13 }],
        },
        {
          label: "The Hug",
          note: "Now the towers hold hands! Lay a bridge between them, 5 blocks long, 2 deep and 2 tall, starting 3 blocks up from the floor on the front side.",
          boxes: [{ x: 3, y: 0, z: 3, w: 5, d: 2, h: 2 }],
        },
        {
          label: "The Middle Leg",
          note: "Under the middle of the bridge, build a short leg 2 wide, 2 deep and 3 tall, standing on the floor and holding the bridge up.",
          boxes: [{ x: 4, y: 0, z: 0, w: 2, d: 2, h: 3 }],
        },
        {
          label: "The Two Chimneys",
          note: "Finish by standing a skinny stem of 4 blocks in the middle of each tower's roof.",
          boxes: [{ x: 1, y: 1, z: 13, w: 1, d: 1, h: 4 }, { x: 9, y: 1, z: 13, w: 1, d: 1, h: 4 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/huggy-twin-towers.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 34,
  },
  {
    id: "seed-broadway-arrow-trail",
    slug: "broadway-arrow-trail",
    number: 35,
    name: "Broadway Arrow Trail",
    tagline: "A giant trail of arrows that loops around the room, from start all the way to finish!",
    description:
      "Sawyer's Broadway Arrow Trail! It's not a tower, it's a whole trail that loops around the room. It starts with the word start, then little arrows lead up the left side and across the top. A super long line of 40 blocks runs down the right side, and four big arrows bring you back along the bottom to the number 3 and finish, right near where you began. It takes a LOT of floor space!",
    inspired_by: "",
    fun_fact:
      "Arrows on the ground are used to show people which way to go. Big buildings and parks often paint arrows on the floor to lead visitors to the exit!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "320 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/broadway-arrow-trail-line.jpg"],
      steps: [
        {
          label: "Start",
          note: "Lay the word start flat on the floor in the bottom left corner, in 3-block-wide letters with 1 block between them. This is where the trail begins.",
          boxes: [{ x: -30, y: -27, z: 0, w: 1, d: 1, h: 1 }, { x: -30, y: -30, z: 0, w: 3, d: 1, h: 1 }, { x: -30, y: -28, z: 0, w: 3, d: 1, h: 1 }, { x: -30, y: -26, z: 0, w: 3, d: 1, h: 1 }, { x: -28, y: -29, z: 0, w: 1, d: 1, h: 1 }, { x: -26, y: -26, z: 0, w: 3, d: 1, h: 1 }, { x: -25, y: -30, z: 0, w: 1, d: 4, h: 1 }, { x: -22, y: -30, z: 0, w: 1, d: 2, h: 1 }, { x: -22, y: -27, z: 0, w: 1, d: 1, h: 1 }, { x: -22, y: -28, z: 0, w: 3, d: 1, h: 1 }, { x: -22, y: -26, z: 0, w: 3, d: 1, h: 1 }, { x: -20, y: -30, z: 0, w: 1, d: 2, h: 1 }, { x: -20, y: -27, z: 0, w: 1, d: 1, h: 1 }, { x: -18, y: -30, z: 0, w: 1, d: 2, h: 1 }, { x: -18, y: -27, z: 0, w: 1, d: 1, h: 1 }, { x: -18, y: -28, z: 0, w: 2, d: 1, h: 1 }, { x: -18, y: -26, z: 0, w: 2, d: 1, h: 1 }, { x: -16, y: -30, z: 0, w: 1, d: 2, h: 1 }, { x: -16, y: -27, z: 0, w: 1, d: 1, h: 1 }, { x: -14, y: -26, z: 0, w: 3, d: 1, h: 1 }, { x: -13, y: -30, z: 0, w: 1, d: 4, h: 1 }],
        },
        {
          label: "Up the Left Side",
          note: "From START, lay 7 little arrows going straight up the left side. Each arrow is a line of 5 blocks, with a block on each side of the last one and 1 block at the very tip. Leave 1 empty block between arrows.",
          boxes: [{ x: -26, y: -22, z: 0, w: 1, d: 5, h: 1 }, { x: -27, y: -18, z: 0, w: 3, d: 1, h: 1 }, { x: -26, y: -17, z: 0, w: 1, d: 1, h: 1 }, { x: -26, y: -15, z: 0, w: 1, d: 5, h: 1 }, { x: -27, y: -11, z: 0, w: 3, d: 1, h: 1 }, { x: -26, y: -10, z: 0, w: 1, d: 1, h: 1 }, { x: -26, y: -8, z: 0, w: 1, d: 5, h: 1 }, { x: -27, y: -4, z: 0, w: 3, d: 1, h: 1 }, { x: -26, y: -3, z: 0, w: 1, d: 1, h: 1 }, { x: -26, y: -1, z: 0, w: 1, d: 5, h: 1 }, { x: -27, y: 3, z: 0, w: 3, d: 1, h: 1 }, { x: -26, y: 4, z: 0, w: 1, d: 1, h: 1 }, { x: -26, y: 6, z: 0, w: 1, d: 5, h: 1 }, { x: -27, y: 10, z: 0, w: 3, d: 1, h: 1 }, { x: -26, y: 11, z: 0, w: 1, d: 1, h: 1 }, { x: -26, y: 13, z: 0, w: 1, d: 5, h: 1 }, { x: -27, y: 17, z: 0, w: 3, d: 1, h: 1 }, { x: -26, y: 18, z: 0, w: 1, d: 1, h: 1 }, { x: -26, y: 20, z: 0, w: 1, d: 5, h: 1 }, { x: -27, y: 24, z: 0, w: 3, d: 1, h: 1 }, { x: -26, y: 25, z: 0, w: 1, d: 1, h: 1 }],
        },
        {
          label: "Across the Top",
          note: "Now the trail turns right! Lay 7 more little arrows across the top, all pointing right.",
          boxes: [{ x: -22, y: 28, z: 0, w: 5, d: 1, h: 1 }, { x: -18, y: 27, z: 0, w: 1, d: 3, h: 1 }, { x: -17, y: 28, z: 0, w: 1, d: 1, h: 1 }, { x: -15, y: 28, z: 0, w: 5, d: 1, h: 1 }, { x: -11, y: 27, z: 0, w: 1, d: 3, h: 1 }, { x: -10, y: 28, z: 0, w: 1, d: 1, h: 1 }, { x: -8, y: 28, z: 0, w: 5, d: 1, h: 1 }, { x: -4, y: 27, z: 0, w: 1, d: 3, h: 1 }, { x: -3, y: 28, z: 0, w: 1, d: 1, h: 1 }, { x: -1, y: 28, z: 0, w: 5, d: 1, h: 1 }, { x: 3, y: 27, z: 0, w: 1, d: 3, h: 1 }, { x: 4, y: 28, z: 0, w: 1, d: 1, h: 1 }, { x: 6, y: 28, z: 0, w: 5, d: 1, h: 1 }, { x: 10, y: 27, z: 0, w: 1, d: 3, h: 1 }, { x: 11, y: 28, z: 0, w: 1, d: 1, h: 1 }, { x: 13, y: 28, z: 0, w: 5, d: 1, h: 1 }, { x: 17, y: 27, z: 0, w: 1, d: 3, h: 1 }, { x: 18, y: 28, z: 0, w: 1, d: 1, h: 1 }, { x: 20, y: 28, z: 0, w: 5, d: 1, h: 1 }, { x: 24, y: 27, z: 0, w: 1, d: 3, h: 1 }, { x: 25, y: 28, z: 0, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Long Line",
          note: "Here comes the longest part. Down the right side, lay a super long line of 40 blocks heading back toward the floor. Put a block on each side of the last block, and 1 more block at the tip, to make an arrow.",
          boxes: [{ x: 28, y: -15, z: 0, w: 1, d: 30, h: 1 }, { x: 28, y: 15, z: 0, w: 1, d: 10, h: 1 }, { x: 27, y: -15, z: 0, w: 3, d: 1, h: 1 }, { x: 28, y: -16, z: 0, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Tall Arrows",
          note: "The trail turns left and loops back along the bottom. Lay 4 big arrows pointing left. Each one is a line of 9 blocks, with a block on each side of the last one and 1 block at the tip.",
          boxes: [{ x: 16, y: -20, z: 0, w: 9, d: 1, h: 1 }, { x: 16, y: -21, z: 0, w: 1, d: 3, h: 1 }, { x: 15, y: -20, z: 0, w: 1, d: 1, h: 1 }, { x: 5, y: -20, z: 0, w: 9, d: 1, h: 1 }, { x: 5, y: -21, z: 0, w: 1, d: 3, h: 1 }, { x: 4, y: -20, z: 0, w: 1, d: 1, h: 1 }, { x: -6, y: -20, z: 0, w: 9, d: 1, h: 1 }, { x: -6, y: -21, z: 0, w: 1, d: 3, h: 1 }, { x: -7, y: -20, z: 0, w: 1, d: 1, h: 1 }, { x: -17, y: -20, z: 0, w: 9, d: 1, h: 1 }, { x: -17, y: -21, z: 0, w: 1, d: 3, h: 1 }, { x: -18, y: -20, z: 0, w: 1, d: 1, h: 1 }],
        },
        {
          label: "The Number 3",
          note: "Inside the loop, near where you started, build the number 3 on the floor, standing 5 blocks tall.",
          boxes: [{ x: -12, y: -19, z: 0, w: 3, d: 1, h: 1 }, { x: -12, y: -15, z: 0, w: 3, d: 1, h: 1 }, { x: -11, y: -17, z: 0, w: 2, d: 1, h: 1 }, { x: -10, y: -18, z: 0, w: 1, d: 1, h: 1 }, { x: -10, y: -16, z: 0, w: 1, d: 1, h: 1 }],
        },
        {
          label: "Finish, part 1",
          note: "Right above the 3, start spelling finish: F, I and N.",
          boxes: [{ x: -22, y: -10, z: 0, w: 1, d: 2, h: 1 }, { x: -22, y: -7, z: 0, w: 1, d: 1, h: 1 }, { x: -22, y: -8, z: 0, w: 2, d: 1, h: 1 }, { x: -22, y: -6, z: 0, w: 3, d: 1, h: 1 }, { x: -18, y: -10, z: 0, w: 3, d: 1, h: 1 }, { x: -18, y: -6, z: 0, w: 3, d: 1, h: 1 }, { x: -17, y: -9, z: 0, w: 1, d: 3, h: 1 }, { x: -14, y: -10, z: 0, w: 1, d: 2, h: 1 }, { x: -14, y: -6, z: 0, w: 1, d: 1, h: 1 }, { x: -14, y: -8, z: 0, w: 3, d: 2, h: 1 }, { x: -12, y: -10, z: 0, w: 1, d: 2, h: 1 }, { x: -12, y: -6, z: 0, w: 1, d: 1, h: 1 }],
        },
        {
          label: "Finish, part 2",
          note: "Finish the word: I, S and H. You made it all the way around the loop!",
          boxes: [{ x: -10, y: -10, z: 0, w: 3, d: 1, h: 1 }, { x: -10, y: -6, z: 0, w: 3, d: 1, h: 1 }, { x: -9, y: -9, z: 0, w: 1, d: 3, h: 1 }, { x: -6, y: -7, z: 0, w: 1, d: 1, h: 1 }, { x: -6, y: -10, z: 0, w: 3, d: 1, h: 1 }, { x: -6, y: -8, z: 0, w: 3, d: 1, h: 1 }, { x: -6, y: -6, z: 0, w: 3, d: 1, h: 1 }, { x: -4, y: -9, z: 0, w: 1, d: 1, h: 1 }, { x: -2, y: -10, z: 0, w: 1, d: 2, h: 1 }, { x: -2, y: -7, z: 0, w: 1, d: 2, h: 1 }, { x: -2, y: -8, z: 0, w: 3, d: 1, h: 1 }, { x: 0, y: -10, z: 0, w: 1, d: 2, h: 1 }, { x: 0, y: -7, z: 0, w: 1, d: 2, h: 1 }],
        },
      ],
    },
    difficulty: 5,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/broadway-arrow-trail.jpg",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 35,
  },
  {
    id: "seed-ball-drop-tower",
    slug: "ball-drop-tower",
    number: 36,
    name: "Ball Drop Tower",
    tagline: "A tall tower with a ball balanced on top, ready to drop!",
    description:
      "Sawyer's Ball Drop Tower! A flat base plate holds a tall, chunky shaft, and a skinny pole stands on top with a ball balanced at the very end. It's just like the big ball that drops at midnight on New Year's Eve!",
    inspired_by: "",
    fun_fact:
      "Every New Year's Eve, a giant glittering ball slides down a tall pole in Times Square in New York City at midnight. The very first ball drop there was in 1907!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "125 magnetic cube blocks (any pictures or colors), plus 1 light ball for the top",
      photos: ["/photos/ball-drop-tower-side.webp"],
      steps: [
        {
          label: "The Base Plate",
          note: "Start with a flat, solid base plate: 5 blocks wide, 4 deep and 2 tall.",
          boxes: [{ x: 0, y: 0, z: 0, w: 5, d: 4, h: 2 }],
        },
        {
          label: "The Tall Shaft",
          note: "Build the tall shaft in the middle of the plate: 3 blocks wide, 3 long and 9 tall. Leave 1 row of the plate sticking out in front.",
          boxes: [{ x: 1, y: 1, z: 2, w: 3, d: 3, h: 9 }],
        },
        {
          label: "The Ball Pole",
          note: "Stand a skinny pole of 4 blocks on the middle of the shaft's roof. Then balance a light ball on top. Sawyer used a toy golf ball, like the ball that drops on New Year's Eve!",
          boxes: [{ x: 2, y: 2, z: 11, w: 1, d: 1, h: 4 }],
        },
      ],
    },
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/ball-drop-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 36,
  },
  {
    id: "seed-tv-tower",
    slug: "tv-tower",
    number: 37,
    name: "TV Tower",
    tagline: "A big TV screen with a tall antenna sticking up from the top!",
    description:
      "Sawyer's TV Tower! It's a big, wide TV made of lots of colorful pictures, with a tall antenna tower rising from the top and a skinny tip at the very end. Look closely at the screen and you'll spot all sorts of different block pictures.",
    inspired_by: "",
    fun_fact:
      "Before cable and the internet, TVs got their shows through a tall antenna on the roof. Some TV towers in the world are taller than 600 meters!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "189 magnetic cube blocks (any pictures or colors)",
      steps: [
        {
          label: "The TV",
          note: "Build the TV: a wide, solid wall 11 blocks wide, 2 deep and 7 tall. Sawyer made the screen area out of lots of different pictures.",
          boxes: [{ x: 0, y: 0, z: 0, w: 11, d: 2, h: 7 }],
        },
        {
          label: "The Antenna Tower",
          note: "On top of the TV, a little to the left of the middle, build a tower 2 blocks wide, 2 deep and 8 tall.",
          boxes: [{ x: 4, y: 0, z: 7, w: 2, d: 2, h: 8 }],
        },
        {
          label: "The Antenna Tip",
          note: "Finish with a skinny stem of 3 blocks standing on top of the tower. That's the antenna!",
          boxes: [{ x: 4, y: 0, z: 15, w: 1, d: 1, h: 3 }],
        },
      ],
    },
    difficulty: 2,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/tv-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 37,
  },
  {
    id: "seed-stabilized-tower",
    slug: "stabilized-tower",
    number: 38,
    name: "Stabilized Tower",
    tagline: "A tall tower that stands on three legs so it never tips over!",
    description:
      "Sawyer's Stabilized Tower! A big, tall body stands on a strong center leg, with two arms sticking out to the sides. A skinny stabilizer leg holds up the end of each arm, so the whole tower stays balanced on three legs.",
    inspired_by: "",
    fun_fact:
      "A tripod is a stand with three legs. Three legs are the smallest number that can hold something steady on any floor, even a bumpy one!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "134 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/stabilized-tower-side.webp"],
      steps: [
        {
          label: "The Center Leg",
          note: "Start with the middle leg: a block 1 wide, 2 deep and 8 tall, standing on the floor.",
          boxes: [{ x: 4, y: 0, z: 0, w: 1, d: 2, h: 8 }],
        },
        {
          label: "The Body",
          note: "On top of the leg, build the big body: 4 blocks wide, 2 deep and 12 tall. The center leg is under the middle of the body.",
          boxes: [{ x: 3, y: 0, z: 8, w: 4, d: 2, h: 12 }],
        },
        {
          label: "The Arms",
          note: "Stick out one arm on each side of the body at the bottom: 3 blocks to the left and 3 blocks to the right.",
          boxes: [{ x: 0, y: 0, z: 8, w: 3, d: 1, h: 1 }, { x: 7, y: 0, z: 8, w: 3, d: 1, h: 1 }],
        },
        {
          label: "The Stabilizers",
          note: "Stand a skinny leg under the end of each arm, 1 block wide and 8 tall. These stabilizers keep the tower from tipping over!",
          boxes: [{ x: 0, y: 0, z: 0, w: 1, d: 1, h: 8 }, { x: 9, y: 0, z: 0, w: 1, d: 1, h: 8 }],
        },
      ],
    },
    difficulty: 3,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/stabilized-tower.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 38,
  },
  {
    id: "seed-stairs-to-heaven",
    slug: "stairs-to-heaven",
    number: 39,
    name: "Stairs to Heaven",
    tagline: "A giant floating cube you can see right through, with stairs climbing up to it!",
    description:
      "Sawyer's Stairs to Heaven! A huge, flat floor holds a tall hollow cube, with a window that goes all the way through. A staircase climbs up the side, one step higher each time, right up to the roof. It takes a LOT of blocks, so go slowly and count the layers!",
    inspired_by: "",
    fun_fact:
      "The Great Pyramid in Egypt has about 200 layers of stone steps, so tall that some early kings believed it was a staircase to the sky!",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "561 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/stairs-to-heaven-side.webp"],
      steps: [
        {
          label: "The Floor",
          note: "Start with a big, flat floor: 12 blocks wide, 10 deep and 1 tall. The whole tower stands on it.",
          boxes: [{ x: 0, y: 0, z: 0, w: 12, d: 10, h: 1 }],
        },
        {
          label: "The Two Walls",
          note: "Along the left side, build two tall walls, each 2 blocks wide, 7 deep and 7 tall. Leave a gap of 3 blocks between them. You'll be able to see right through the gap!",
          boxes: [{ x: 0, y: 3, z: 1, w: 2, d: 7, h: 7 }, { x: 5, y: 3, z: 1, w: 2, d: 7, h: 7 }],
        },
        {
          label: "The Back Wall",
          note: "Close the back with a wall between the two walls: 3 blocks wide, 2 deep and 7 tall. Now there's an open window at the front.",
          boxes: [{ x: 2, y: 8, z: 1, w: 3, d: 2, h: 7 }],
        },
        {
          label: "The Roof",
          note: "Cover everything with a big roof: 7 blocks wide, 7 deep and 2 tall. It looks like a hollow cube!",
          boxes: [{ x: 0, y: 3, z: 8, w: 7, d: 7, h: 2 }],
        },
        {
          label: "The Stairs to Heaven",
          note: "Build the stairs along the right side of the walls. Each step is 1 block wide and 7 deep. The first one is 5 blocks tall, then 4, 3, 2 and 1.",
          boxes: [{ x: 7, y: 3, z: 1, w: 1, d: 7, h: 5 }, { x: 8, y: 3, z: 1, w: 1, d: 7, h: 4 }, { x: 9, y: 3, z: 1, w: 1, d: 7, h: 3 }, { x: 10, y: 3, z: 1, w: 1, d: 7, h: 2 }, { x: 11, y: 3, z: 1, w: 1, d: 7, h: 1 }],
        },
      ],
    },
    difficulty: 4,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/stairs-to-heaven.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 39,
  },
  {
    id: "seed-angel-queen-palace",
    slug: "angel-queen-palace",
    number: 40,
    name: "Angel Queen Palace",
    tagline: "A grand palace with four columns inside and two tall towers guarding it!",
    description:
      "Sawyer's Angel Queen Palace! A grand palace sits in the middle of a big floor, with a doorway at the front and four tall columns standing inside. Two tall towers guard the back corners, each with a skinny stem on top, and little steps climb up along the side.",
    inspired_by: "",
    fun_fact:
      "Many real palaces have rows of tall columns inside. In ancient Greece and Rome, columns held up the roof of big buildings like temples and palaces.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "684 magnetic cube blocks (any pictures or colors)",
      steps: [
        {
          label: "The Big Floor",
          note: "Start with a big, flat floor: 16 blocks wide, 12 deep and 1 tall. The whole palace stands on it.",
          boxes: [{ x: 0, y: 0, z: 0, w: 16, d: 12, h: 1 }],
        },
        {
          label: "The Left Tower",
          note: "Near the back left corner, build a tall tower: 3 blocks wide, 3 long and 15 tall. Stand a skinny stem of 5 blocks in the middle of its roof.",
          boxes: [{ x: 1, y: 1, z: 1, w: 3, d: 3, h: 15 }, { x: 2, y: 2, z: 16, w: 1, d: 1, h: 5 }],
        },
        {
          label: "The Right Tower",
          note: "Near the back right corner, build the second tower: 3 wide, 3 long and 13 tall. It has a skinny stem of 4 blocks on top.",
          boxes: [{ x: 12, y: 1, z: 1, w: 3, d: 3, h: 13 }, { x: 13, y: 2, z: 14, w: 1, d: 1, h: 4 }],
        },
        {
          label: "The Palace Walls",
          note: "In the middle, build the palace walls, 1 block thick and 7 tall: a left wall 6 long, a right wall 6 long, and a back wall 5 wide. The front has two short walls with a doorway, 2 blocks wide, in between.",
          boxes: [{ x: 5, y: 4, z: 1, w: 1, d: 6, h: 7 }, { x: 11, y: 4, z: 1, w: 1, d: 6, h: 7 }, { x: 6, y: 4, z: 1, w: 5, d: 1, h: 7 }, { x: 6, y: 9, z: 1, w: 2, d: 1, h: 7 }, { x: 9, y: 9, z: 1, w: 2, d: 1, h: 7 }],
        },
        {
          label: "The Columns",
          note: "Inside the palace, stand 4 tall columns on the floor, 1 block wide, 1 long and 6 tall. Put them in a square, with 1 empty block between them.",
          boxes: [{ x: 7, y: 5, z: 1, w: 1, d: 1, h: 6 }, { x: 9, y: 5, z: 1, w: 1, d: 1, h: 6 }, { x: 7, y: 7, z: 1, w: 1, d: 1, h: 6 }, { x: 9, y: 7, z: 1, w: 1, d: 1, h: 6 }],
        },
        {
          label: "The Roof",
          note: "Cover the palace with a flat roof: 7 blocks wide, 6 long and 1 tall. It rests on the walls and on the four columns.",
          boxes: [{ x: 5, y: 4, z: 8, w: 7, d: 6, h: 1 }],
        },
        {
          label: "The Steps",
          note: "Along the left side of the palace, build 2 steps: the first is 1 block wide, 6 long and 1 tall, and the second is 1 wide, 6 long and 2 tall, right next to the wall.",
          boxes: [{ x: 3, y: 4, z: 1, w: 1, d: 6, h: 1 }, { x: 4, y: 4, z: 1, w: 1, d: 6, h: 2 }],
        },
      ],
    },
    difficulty: 4,
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/angel-queen-palace.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 40,
  },
  {
    id: "seed-queen-of-heaven-palace",
    slug: "queen-of-heaven-palace",
    number: 41,
    name: "Queen of Heaven Palace",
    tagline: "Sawyer's biggest palace ever: two sky-high towers, a columned palace and four stair mounds!",
    description:
      "Sawyer's Queen of Heaven Palace! A huge floor holds a grand palace with four tall columns inside it and a doorway at the front. Two super tall towers rise behind it, each with a skinny stem reaching toward the sky, and stepped mounds fill the front corners. It's the biggest blueprint on the site, and the winner of the Best Design award!",
    inspired_by: "",
    fun_fact:
      "The tallest towers in the world have tall, thin tops called spires. Spires reach up high so they can be seen from far away, just like the stems on top of these towers.",
    sections: [{ w: 1, d: 1, count: 1 }],
    structure: null,
    tiles: null,
    bricks: null,
    boxes: null,
    dice: null,
    paper: null,
    cubes: {
      need: "939 magnetic cube blocks (any pictures or colors)",
      photos: ["/photos/queen-of-heaven-palace-side.webp"],
      steps: [
        {
          label: "The Big Floor",
          note: "Start with a huge, flat floor: 20 blocks wide, 12 deep and 1 tall. The whole palace stands on it.",
          boxes: [{ x: 0, y: 0, z: 0, w: 20, d: 12, h: 1 }],
        },
        {
          label: "The Tall Left Tower",
          note: "Near the back left, build the tallest tower: 3 blocks wide, 3 long and 20 tall. Stand a skinny stem of 6 blocks on the middle of its roof.",
          boxes: [{ x: 2, y: 6, z: 1, w: 3, d: 3, h: 20 }, { x: 3, y: 7, z: 21, w: 1, d: 1, h: 6 }],
        },
        {
          label: "The Right Tower",
          note: "Near the back right, build the second tower: 3 wide, 3 long and 17 tall, with a skinny stem of 5 blocks on top.",
          boxes: [{ x: 15, y: 6, z: 1, w: 3, d: 3, h: 17 }, { x: 16, y: 7, z: 18, w: 1, d: 1, h: 5 }],
        },
        {
          label: "The Palace Walls",
          note: "In the middle, build the palace walls, 1 block thick and 7 tall: a left wall and a right wall, each 6 long, a back wall 5 wide, and two short walls at the front with a 1-block doorway between them.",
          boxes: [{ x: 7, y: 3, z: 1, w: 1, d: 6, h: 7 }, { x: 13, y: 3, z: 1, w: 1, d: 6, h: 7 }, { x: 8, y: 3, z: 1, w: 5, d: 1, h: 7 }, { x: 8, y: 8, z: 1, w: 2, d: 1, h: 7 }, { x: 11, y: 8, z: 1, w: 2, d: 1, h: 7 }],
        },
        {
          label: "The Columns Inside",
          note: "Inside the palace, stand 4 tall columns on the floor, each 1 block wide, 1 long and 7 tall. Put them in a square with 1 empty block between them.",
          boxes: [{ x: 9, y: 5, z: 1, w: 1, d: 1, h: 7 }, { x: 11, y: 5, z: 1, w: 1, d: 1, h: 7 }, { x: 9, y: 7, z: 1, w: 1, d: 1, h: 7 }, { x: 11, y: 7, z: 1, w: 1, d: 1, h: 7 }],
        },
        {
          label: "The Palace Roof",
          note: "Cover the palace with a flat roof: 7 blocks wide, 6 long and 1 tall. It rests on the walls and on the four columns.",
          boxes: [{ x: 7, y: 3, z: 8, w: 7, d: 6, h: 1 }],
        },
        {
          label: "The Palace Steps",
          note: "Along the left side of the palace, build 3 steps, each 1 block wide and 6 long: the first is 1 tall, the second 2 tall and the third 3 tall, right next to the wall.",
          boxes: [{ x: 4, y: 3, z: 1, w: 1, d: 6, h: 1 }, { x: 5, y: 3, z: 1, w: 1, d: 6, h: 2 }, { x: 6, y: 3, z: 1, w: 1, d: 6, h: 3 }],
        },
        {
          label: "The Left Mound",
          note: "In the front left corner, build a mound that goes up like steps: 5 wide and 5 deep for the first layer, then 4 by 4, then 3 by 3, each 1 tall. Finish with a skinny column of 3 blocks on the corner.",
          boxes: [{ x: 0, y: 0, z: 1, w: 5, d: 5, h: 1 }, { x: 0, y: 0, z: 2, w: 4, d: 4, h: 1 }, { x: 0, y: 0, z: 3, w: 3, d: 3, h: 1 }, { x: 0, y: 0, z: 4, w: 1, d: 1, h: 3 }],
        },
        {
          label: "The Right Mound",
          note: "In the front right corner, build a matching mound: 5 wide and 5 deep, then 4 by 4, then 3 by 3, each 1 tall. Finish with a skinny column of 4 blocks.",
          boxes: [{ x: 15, y: 0, z: 1, w: 5, d: 5, h: 1 }, { x: 16, y: 0, z: 2, w: 4, d: 4, h: 1 }, { x: 17, y: 0, z: 3, w: 3, d: 3, h: 1 }, { x: 18, y: 1, z: 4, w: 1, d: 1, h: 4 }],
        },
      ],
    },
    difficulty: 5,
    award: "Best Design",
    price_cents: 500,
    checkout_url: null,
    status: "live",
    photo_url: "/photos/queen-of-heaven-palace.webp",
    designer: "",
    original_pages: 0,
    preview_url: null,
    sort_order: 41,
  },
];

// Old web addresses of renamed blueprints, so links people already have keep working.
// Pages only redirect when the old address no longer finds a blueprint, so the
// database can be renamed before or after a deploy.
export const RENAMED_SLUGS: Record<string, string> = {
  // The Dragon Tower was briefly "ring-tower"; that address now belongs to Sawyer's
  // Ring Tower, so only print links with a Dragon Tower key end up forwarded.
  "ring-tower": "dragon-tower",
  "snaking-pillar-structure": "snake-rope",
};

export const DEFAULT_ARCHITECT_NOTE =
  "Hi! I'm Sawyer and I'm 7. I love building really tall towers with magnetic blocks. I design every tower myself, test it to make sure it stands up, and then turn it into a blueprint so you can build it too. My first one is the Jeddah Tower. It has 327 blocks! Built your own tower? Send it to me and I can make it a blueprint too.";

function normalize(row: Record<string, unknown>): Blueprint {
  return {
    ...(row as unknown as Blueprint),
    sections: cleanSections(row.sections),
    structure: cleanStructure(row.structure),
    tiles: cleanTiles(row.tiles),
    bricks: cleanBricks(row.bricks),
    boxes: cleanBoxes(row.boxes),
    dice: cleanDice(row.dice),
    paper: cleanPaper(row.paper),
    cubes: cleanCubes(row.cubes),
  };
}

export async function getBlueprints(): Promise<Blueprint[]> {
  const sb = db();
  if (!sb) return SEED_BLUEPRINTS;
  const { data, error } = await sb
    .from("blueprints")
    .select("*")
    .neq("status", "draft")
    .order("sort_order")
    .order("number");
  if (error) {
    console.error("getBlueprints", error.message);
    return SEED_BLUEPRINTS;
  }
  return (data ?? []).map(normalize);
}

export async function getBlueprint(slug: string): Promise<Blueprint | null> {
  const sb = db();
  if (!sb) return SEED_BLUEPRINTS.find((b) => b.slug === slug) ?? null;
  const { data, error } = await sb
    .from("blueprints")
    .select("*")
    .eq("slug", slug)
    .neq("status", "draft")
    .maybeSingle();
  if (error) {
    console.error("getBlueprint", error.message);
    return SEED_BLUEPRINTS.find((b) => b.slug === slug) ?? null;
  }
  return data ? normalize(data) : null;
}

export async function getPrint(slug: string, key: string): Promise<Blueprint | null> {
  const sb = db();
  if (!sb || !key) return null;
  const { data, error } = await sb.rpc("get_print", { p_slug: slug, p_key: key });
  if (error) {
    console.error("getPrint", error.message);
    return null;
  }
  const row = Array.isArray(data) ? data[0] : null;
  return row ? normalize(row) : null;
}

export const DEFAULT_CUSTOM_PRICE_CENTS = 1000;

export async function getSettings(): Promise<SiteSettings> {
  const defaults: SiteSettings = {
    architectNote: DEFAULT_ARCHITECT_NOTE,
    customPriceCents: DEFAULT_CUSTOM_PRICE_CENTS,
    customOpen: true,
  };
  const sb = db();
  if (!sb) return defaults;
  const { data, error } = await sb.from("site_settings").select("key, value");
  if (error || !data) return defaults;
  const map = Object.fromEntries(data.map((r) => [r.key, String(r.value ?? "")]));
  const price = Number(map.custom_price_cents);
  return {
    architectNote: map.architect_note?.trim() || defaults.architectNote,
    customPriceCents: map.custom_price_cents && Number.isFinite(price) ? price : defaults.customPriceCents,
    customOpen: map.custom_open !== "false",
  };
}

export async function getOriginals(slug: string, key: string): Promise<OriginalFile[]> {
  const sb = db();
  if (!sb || !key) return [];
  const { data, error } = await sb.rpc("get_originals", { p_slug: slug, p_key: key });
  if (error) {
    console.error("getOriginals", error.message);
    return [];
  }
  return (data ?? []) as OriginalFile[];
}

export type WallEntry = {
  id: number;
  first_name: string;
  age: number | null;
  state: string;
  tower_name: string;
  blurb: string;
};

// Approved Builder Wall entries (no email, no photo data; photos load from /api/wall-photo).
export async function getWallEntries(): Promise<WallEntry[]> {
  const sb = db();
  if (!sb) return [];
  const { data, error } = await sb.rpc("wall_entries");
  if (error) {
    console.error("getWallEntries", error.message);
    return [];
  }
  return Array.isArray(data) ? (data as WallEntry[]) : [];
}
