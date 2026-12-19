import type { FarmTerrain, IsoGridConfig, PlacedObject, Vec2 } from "./types";

export const WORLD_SIZE = 2560;
/** v8.5.0: Ground-truth human ruler (~1.75 m = 86px sprite box / ~80px visible) matching the ~90px farmhouse doorway. */
export const HUMAN_DRAW_SIZE = 86;

/** v8.5.3: Fast, logisk elverksplats direkt intill mangårdsbyggnadens gavel (gäller alla husdesigner). */
export const GENERATOR_FIXED_SLOT = { gx: 7, gy: 3 } as const;

/** v8.5.3: Mangårdsbyggnadens ytterdörr / förstukvist för inomhusmatlagning på vedspisen. */
export const FARMHOUSE_DOOR_WORLD: Vec2 = { x: 1368, y: 1228 };
export const FARMHOUSE_EXIT_WORLD: Vec2 = { x: 1335, y: 1278 };

export const FARM_GRID: IsoGridConfig = {
  cols: 12,
  rows: 12,
  origin: { x: 1280, y: 536 },
  stepX: { x: 86.67, y: 69.33 },
  stepY: { x: -86.67, y: 69.33 },
  // Exclude farmhouse footprint + perimeter birch/pine treeline
  blocked: new Set([
    "0,0", "1,0", "2,0", "3,0", "4,0", "5,0", "6,0", "7,0", "8,0", "9,0", "10,0", "11,0",
    "0,1", "1,1", "2,1", "3,1", "4,1", "5,1", "6,1", "10,1", "11,1",
    "0,2", "1,2", "2,2", "3,2", "4,2", "5,2", "11,2",
    "0,3", "1,3", "2,3", "3,3", "4,3",
    "0,4", "1,4",
    "0,5",
    "0,11", "1,11",
  ]),
  // Stream along the SW edge when Bäck is active
  streamBlocked: new Set([
    "0,11", "1,11", "2,11", "3,11", "4,11", "5,11", "6,11", "7,11", "8,11", "9,11", "10,11", "11,11",
  ]),
};

export function tileKey(gx: number, gy: number): string {
  return `${gx},${gy}`;
}

export function tileToWorld(gx: number, gy: number): Vec2 {
  return {
    x: FARM_GRID.origin.x + (gx + 0.5) * FARM_GRID.stepX.x + (gy + 0.5) * FARM_GRID.stepY.x,
    y: FARM_GRID.origin.y + (gx + 0.5) * FARM_GRID.stepX.y + (gy + 0.5) * FARM_GRID.stepY.y,
  };
}

export function tileCorners(gx: number, gy: number): [Vec2, Vec2, Vec2, Vec2] {
  const { origin, stepX, stepY } = FARM_GRID;
  const pt = (ix: number, iy: number): Vec2 => ({
    x: origin.x + ix * stepX.x + iy * stepY.x,
    y: origin.y + ix * stepX.y + iy * stepY.y,
  });
  return [pt(gx, gy), pt(gx + 1, gy), pt(gx + 1, gy + 1), pt(gx, gy + 1)];
}

export function worldToTile(wx: number, wy: number): { gx: number; gy: number } | null {
  const dx = wx - FARM_GRID.origin.x;
  const dy = wy - FARM_GRID.origin.y;
  const det = FARM_GRID.stepX.x * FARM_GRID.stepY.y - FARM_GRID.stepX.y * FARM_GRID.stepY.x;
  if (Math.abs(det) < 1e-6) return null;
  const fx = (dx * FARM_GRID.stepY.y - dy * FARM_GRID.stepY.x) / det;
  const fy = (FARM_GRID.stepX.x * dy - FARM_GRID.stepX.y * dx) / det;
  const gx = Math.floor(fx);
  const gy = Math.floor(fy);
  if (gx < 0 || gx >= FARM_GRID.cols || gy < 0 || gy >= FARM_GRID.rows) return null;
  return { gx, gy };
}

export function isTileBuildable(gx: number, gy: number, terrain: FarmTerrain): boolean {
  if (gx < 0 || gx >= FARM_GRID.cols || gy < 0 || gy >= FARM_GRID.rows) return false;
  const k = tileKey(gx, gy);
  if (FARM_GRID.blocked.has(k)) return false;
  if (terrain === "stream" && FARM_GRID.streamBlocked.has(k)) return false;
  return true;
}

const B = "assets/buildings/";
const S = "assets/animations/stations/";
const L = "assets/animations/life/";

// v8.5.3: Full-scale 1:1 Bondgården layout — outdoor cooking stove removed (moved indoors to Farmhouse wood stove),
// generator anchored on its fixed utility build pad next to the farmhouse with invisible power distribution.
export const INITIAL_OBJECTS: PlacedObject[] = [
  {
    id: "bed",
    name: "Träsäng",
    shortName: "Säng",
    icon: "🛏️",
    spriteId: "sleep-t3-wooden-bed",
    gx: 2,
    gy: 5,
    scale: 0.22,
    actionLabel: "Sova",
    activeLabel: "Sover under täcket",
    interactionType: "sleep",
    multiLayer: {
      backPath: B + "sleep-t3-wooden-bed-back.webp",
      frontPath: B + "sleep-t3-wooden-bed-front.webp",
      charStripPath: L + "player-lying-bed-char-strip.webp",
      fps: 2.2,
      cx: 256,
      cy: 256,
      cscale: 1,
      fullFrameChar: true,
    },
  },
  {
    id: "shower",
    name: "Utedusch",
    shortName: "Dusch",
    icon: "🚿",
    spriteId: "wash-t2-privacy-outdoor-shower",
    gx: 2,
    gy: 4,
    scale: 0.32,
    actionLabel: "Duscha",
    activeLabel: "Duschar i uteduschen",
    interactionType: "wash",
    multiLayer: {
      backPath: B + "wash-t2-privacy-outdoor-shower-back.webp",
      frontPath: B + "wash-t2-privacy-outdoor-shower-front.webp",
      fxPath: B + "wash-t2-privacy-outdoor-shower-fx-strip.webp",
      charStripPath: S + "player-wash-shower-strip.webp",
      fps: 6,
      cx: 296,
      cy: 378,
      cscale: 0.72,
      flip: false,
    },
  },
  {
    id: "workbench",
    name: "Arbetsbänk",
    shortName: "Bänk",
    icon: "🔨",
    spriteId: "workshop-t2-covered-workbench",
    gx: 7,
    gy: 5,
    scale: 0.33,
    actionLabel: "Snickra",
    activeLabel: "Snickrar vid bänken",
    interactionType: "craft",
    multiLayer: {
      backPath: B + "workshop-t2-covered-workbench-back.webp",
      frontPath: B + "workshop-t2-covered-workbench-front.webp",
      fxPath: B + "workshop-t2-covered-workbench-fx-strip.webp",
      charStripPath: S + "player-workshop-craft-strip.webp",
      fps: 6,
      cx: 315,
      cy: 382,
      cscale: 0.72,
      flip: true,
    },
  },
  {
    id: "generator",
    name: "Elgenerator",
    shortName: "Elverk",
    icon: "⚡",
    spriteId: "power-generator",
    gx: GENERATOR_FIXED_SLOT.gx,
    gy: GENERATOR_FIXED_SLOT.gy,
    scale: 0.13,
    actionLabel: "Kolla elverket",
    activeLabel: "Kontrollerar elverket",
    interactionType: "power",
    fixedSlot: true,
  },
  {
    id: "well",
    name: "Brunn & torn",
    shortName: "Brunn",
    icon: "💧",
    spriteId: "water-t3-water-tower-well",
    gx: 9,
    gy: 8,
    scale: 0.46,
    actionLabel: "Hämta vatten",
    activeLabel: "Hämtar vatten vid brunnen",
    interactionType: "water",
    multiLayer: {
      backPath: B + "water-t3-water-tower-well-back.webp",
      frontPath: B + "water-t3-water-tower-well-front.webp",
      fxPath: B + "water-t3-water-tower-well-fx-strip.webp",
      charStripPath: S + "player-water-fetch-strip.webp",
      fps: 6,
      cx: 360,
      cy: 395,
      cscale: 0.62,
      flip: true,
    },
  },
  {
    id: "storage",
    name: "Förrådsbod",
    shortName: "Förråd",
    icon: "📦",
    spriteId: "storage-t2-reinforced-supply-shed",
    gx: 2,
    gy: 8,
    scale: 0.46,
    actionLabel: "Sortera",
    activeLabel: "Sorterar i förrådsboden",
    interactionType: "storage",
    multiLayer: {
      backPath: B + "storage-t2-reinforced-supply-shed-back.webp",
      frontPath: B + "storage-t2-reinforced-supply-shed-front.webp",
      fxPath: B + "storage-t2-reinforced-supply-shed-fx-strip.webp",
      charStripPath: S + "player-storage-sort-strip.webp",
      fps: 6,
      cx: 196,
      cy: 352,
      cscale: 0.62,
      flip: true,
    },
  },
  {
    id: "chickens",
    name: "Hönsgård",
    shortName: "Höns",
    icon: "🐔",
    spriteId: "chickens-t2-reinforced-chicken-yard",
    gx: 6,
    gy: 9,
    scale: 0.56,
    actionLabel: "Mata höns",
    activeLabel: "Sköter hönsen i hagen",
    interactionType: "chickens",
    multiLayer: {
      backPath: B + "chickens-t2-reinforced-chicken-yard-back.webp",
      frontPath: B + "chickens-t2-reinforced-chicken-yard-front.webp",
      fxPath: B + "chickens-t2-reinforced-chicken-yard-fx-strip.webp",
      charStripPath: S + "player-tend-chickens-strip.webp",
      fps: 6,
      cx: 282,
      cy: 352,
      cscale: 0.58,
      flip: false,
    },
    yardAnim: {
      backStripPath: B + "chickens-t2-reinforced-chicken-yard-back-anim-strip.webp",
      frontPath: B + "chickens-t2-reinforced-chicken-yard-front-clean.webp",
      femaleWorkPath: S + "player-tend-chickens-strip.webp",
      maleWorkPath: L + "npc-male-erik-tend-chickens-strip.webp",
      fps: 6,
      frames: 8,
      workFps: 5,
      workX: 280,
      workY: 400,
    },
  },
];

export const PRELOAD_PATHS = [
  "assets/bases/base-farm-plot-overview.webp",
  "assets/bases/base-farm-plot-overview-stream.webp",
  B + "power-generator.webp",
  L + "player-idle-strip.webp",
  L + "player-walk-strip.webp",
  L + "npc-male-erik-idle-strip.webp",
  L + "npc-male-erik-walk-strip.webp",
  ...INITIAL_OBJECTS.flatMap((o) => {
    const arr = [B + o.spriteId + ".webp"];
    if (o.yardAnim) {
      arr.push(o.yardAnim.backStripPath, o.yardAnim.frontPath, o.yardAnim.femaleWorkPath, o.yardAnim.maleWorkPath);
    }
    if (o.multiLayer) {
      arr.push(o.multiLayer.backPath, o.multiLayer.frontPath, o.multiLayer.charStripPath);
      if (o.multiLayer.fxPath) arr.push(o.multiLayer.fxPath);
    }
    return arr;
  }),
];
