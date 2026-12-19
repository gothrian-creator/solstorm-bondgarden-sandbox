// v8.5.0: Full-scale Bondgården pets — guard dog (54px) + ambient roaming tabby cat (36px, v2 walk strip)
// Uses A* obstacle avoidance around buildings + charming "cat in the way" behavior near active stations.
import { assets } from "./assets";
import { tileToWorld } from "./sliceData";
import { findCatInTheWaySpot, findWorldPath } from "./pathfinding";
import type { FarmTerrain, HeroObjectId, PlacedObject, Vec2 } from "./types";

const L = "assets/animations/life/";

export const PET_STRIPS = {
  dogIdle: L + "dog-guard-idle-strip.webp",
  dogCombat: L + "dog-guard-combat-strip.webp",
  dogAttack: L + "dog-guard-attack-strip.webp",
  catIdle: L + "cat-tabby-idle-strip.webp",
  catRoam: L + "cat-tabby-roam-strip.webp",
  catComfort: L + "cat-tabby-comfort-strip.webp",
} as const;

export const PET_PRELOAD_PATHS: string[] = Object.values(PET_STRIPS);

export const DOG_SIZE = 54;
export const CAT_SIZE = 36;

export type DogState = "idle" | "combat" | "attack";
export type CatState = "roam" | "idle" | "comfort";

export interface DogPet {
  x: number;
  y: number;
  state: DogState;
  t: number;
  facingLeft: boolean;
  autoAttack: boolean;
  combatHold: number;
}

export interface CatPet {
  x: number;
  y: number;
  state: CatState;
  t: number;
  animTime: number;
  facingLeft: boolean;
  target: Vec2 | null;
  waypoints: Vec2[];
  lastSpot: number;
  comfortHold: number;
  /** When set, cat is heading to sit charmingly in the way beside this active station. */
  inTheWayOf: HeroObjectId | null;
  /** v8.5.1: station the cat has ARRIVED at and is sitting in the way of (null while walking there). */
  sittingAt: HeroObjectId | null;
}

export interface PetsState {
  dog: DogPet;
  cat: CatPet;
}

// Open walkable courtyard & meadow tiles on the 12x12 full-scale farm
const CAT_SPOTS: [number, number][] = [
  [4, 8],
  [5, 6],
  [6, 7],
  [8, 6],
  [5, 9],
  [3, 7],
  [8, 8],
  [6, 4],
  [3, 6],
];

// Matches ~1 cat body length per 1-second 8-fps cycle at CAT_SIZE = 36px (zero paw skating!)
const CAT_SPEED = 24;

function spot(i: number): Vec2 {
  const [gx, gy] = CAT_SPOTS[i];
  return tileToWorld(gx, gy);
}

export function createPets(): PetsState {
  const dogPos = tileToWorld(8, 7);
  const catStart = spot(0);
  return {
    dog: {
      x: dogPos.x + 4,
      y: dogPos.y + 4,
      state: "idle",
      t: 0,
      facingLeft: true,
      autoAttack: false,
      combatHold: 0,
    },
    cat: {
      x: catStart.x,
      y: catStart.y,
      state: "roam",
      t: 0,
      animTime: 0,
      facingLeft: false,
      target: spot(1),
      waypoints: [spot(1)],
      lastSpot: 1,
      comfortHold: 0,
      inTheWayOf: null,
      sittingAt: null,
    },
  };
}

function setDog(dog: DogPet, s: DogState) {
  dog.state = s;
  dog.t = 0;
}

export function cycleDog(dog: DogPet): string {
  dog.autoAttack = false;
  if (dog.state === "idle") {
    setDog(dog, "combat");
    return "🐕 Gårdshunden går i stridsställning.";
  }
  if (dog.state === "combat") {
    setDog(dog, "attack");
    return "🐕 Gårdshunden gör ett bett-utfall!";
  }
  setDog(dog, "idle");
  return "🐕 Gårdshunden slappnar av och vilar.";
}

export function toggleCatComfort(cat: CatPet): string {
  if (cat.state === "comfort") {
    cat.state = "roam";
    cat.t = 0;
    cat.comfortHold = 0;
    cat.target = null;
    cat.waypoints = [];
    cat.inTheWayOf = null;
    cat.sittingAt = null;
    return "🐈 Bondkatten reser sig och strövar vidare.";
  }
  cat.state = "comfort";
  cat.t = 0;
  cat.comfortHold = 7;
  cat.target = null;
  cat.waypoints = [];
  cat.inTheWayOf = null;
  return "🐈 Bondkatten sätter sig och spinner — mysigt!";
}

/**
 * Classic cat "in the way" behavior: meanders via A* right up beside the active station's entry
 * and curls up to watch the worker (purely ambient, non-blocking).
 */
export function sendCatInTheWay(
  cat: CatPet,
  station: PlacedObject,
  objects: PlacedObject[],
  terrain: FarmTerrain
) {
  const dest = findCatInTheWaySpot(station, objects, terrain);
  const path = findWorldPath({ x: cat.x, y: cat.y }, dest, objects, terrain);
  cat.state = "roam";
  cat.t = 0;
  cat.comfortHold = 0;
  cat.inTheWayOf = station.id;
  cat.sittingAt = null;
  cat.waypoints = path;
  cat.target = path[0] ?? dest;
}

export function updatePets(
  pets: PetsState,
  dt: number,
  objects: PlacedObject[],
  terrain: FarmTerrain
) {
  const dog = pets.dog;
  dog.t += dt;
  if (dog.state === "attack" && dog.t >= 1.5) {
    if (dog.autoAttack) {
      dog.autoAttack = false;
      setDog(dog, "idle");
    } else {
      setDog(dog, "combat");
      dog.combatHold = 2.6;
    }
  } else if (dog.state === "combat") {
    if (dog.combatHold > 0) {
      dog.combatHold -= dt;
      if (dog.combatHold <= 0) setDog(dog, "idle");
    } else if (dog.t >= 7) {
      setDog(dog, "attack");
      dog.autoAttack = true;
    }
  } else if (dog.state === "idle" && dog.t >= 16) {
    setDog(dog, "combat");
  }

  const cat = pets.cat;
  cat.t += dt;
  cat.animTime += dt;

  if (cat.state === "comfort") {
    if (cat.comfortHold > 0) {
      cat.comfortHold -= dt;
      if (cat.comfortHold <= 0) {
        cat.state = "roam";
        cat.t = 0;
        cat.inTheWayOf = null;
        cat.sittingAt = null;
      }
    } else if (cat.t >= 5.5) {
      cat.state = "roam";
      cat.t = 0;
      cat.inTheWayOf = null;
      cat.sittingAt = null;
    }
    return;
  }

  if (cat.state === "idle") {
    if (cat.t >= 2.4) {
      cat.state = "roam";
      cat.t = 0;
    }
    return;
  }

  // roam along A* waypoints
  if (!cat.target && cat.waypoints.length === 0) {
    let n = Math.floor(Math.random() * CAT_SPOTS.length);
    if (n === cat.lastSpot) n = (n + 1) % CAT_SPOTS.length;
    const cand = spot(n);
    if (Math.hypot(cand.x - dog.x, cand.y - dog.y) < 85) n = (n + 2) % CAT_SPOTS.length;
    cat.lastSpot = n;
    const dest = spot(n);
    cat.waypoints = findWorldPath({ x: cat.x, y: cat.y }, dest, objects, terrain);
    cat.target = cat.waypoints[0] ?? dest;
  }

  if (!cat.target && cat.waypoints.length > 0) {
    cat.target = cat.waypoints[0];
  }
  if (!cat.target) return;

  const dx = cat.target.x - cat.x;
  const dy = cat.target.y - cat.y;
  const dist = Math.hypot(dx, dy);
  const step = CAT_SPEED * dt;

  if (dist <= step + 1.5) {
    cat.x = cat.target.x;
    cat.y = cat.target.y;
    cat.waypoints.shift();
    if (cat.waypoints.length > 0) {
      cat.target = cat.waypoints[0];
      return;
    }
    cat.target = null;
    cat.t = 0;
    if (cat.inTheWayOf) {
      // Arrived beside the active station -> curl up right in the way!
      cat.state = "comfort";
      cat.comfortHold = 8.5;
      cat.sittingAt = cat.inTheWayOf;
      cat.inTheWayOf = null;
    } else if (Math.random() < 0.35) {
      cat.state = "comfort";
      cat.comfortHold = 0;
    } else {
      cat.state = "idle";
    }
    return;
  }

  cat.x += (dx / dist) * step;
  cat.y += (dy / dist) * step;
  if (Math.abs(dx) > 0.5) cat.facingLeft = dx < 0;
}

function drawPetShadow(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y + 1, 1, x, y + 1, rx);
  g.addColorStop(0, "rgba(12, 9, 6, 0.38)");
  g.addColorStop(0.6, "rgba(12, 9, 6, 0.15)");
  g.addColorStop(1, "rgba(12, 9, 6, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(x, y + 1, rx, rx * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStrip(
  ctx: CanvasRenderingContext2D,
  path: string,
  t: number,
  fps: number,
  x: number,
  y: number,
  size: number,
  facingLeft: boolean
) {
  const strip = assets.getImage(path);
  if (!strip) return;
  const frames = Math.max(1, Math.floor(strip.naturalWidth / 256));
  const f = Math.floor(t * fps) % frames;
  ctx.save();
  ctx.translate(x, y);
  if (facingLeft) ctx.scale(-1, 1);
  ctx.drawImage(strip, f * 256, 0, 256, 256, -size * 0.5, -size * 0.92, size, size);
  ctx.restore();
}

export function drawDog(ctx: CanvasRenderingContext2D, dog: DogPet) {
  drawPetShadow(ctx, dog.x, dog.y, DOG_SIZE * 0.30);
  const path =
    dog.state === "attack"
      ? PET_STRIPS.dogAttack
      : dog.state === "combat"
        ? PET_STRIPS.dogCombat
        : PET_STRIPS.dogIdle;
  const fps = dog.state === "attack" ? 8 : dog.state === "combat" ? 6 : 4;
  drawStrip(ctx, path, dog.t, fps, dog.x, dog.y, DOG_SIZE, dog.facingLeft);
}

export function drawCat(ctx: CanvasRenderingContext2D, cat: CatPet) {
  drawPetShadow(ctx, cat.x, cat.y, CAT_SIZE * 0.32);
  const path =
    cat.state === "roam"
      ? PET_STRIPS.catRoam
      : cat.state === "comfort"
        ? PET_STRIPS.catComfort
        : PET_STRIPS.catIdle;
  const fps = cat.state === "roam" ? 8 : cat.state === "comfort" ? 3.5 : 4;
  drawStrip(ctx, path, cat.animTime, fps, cat.x, cat.y, CAT_SIZE, cat.facingLeft);
}

export function hitPet(wx: number, wy: number, px: number, py: number, size: number): boolean {
  const r = Math.max(24, size * 0.65);
  return Math.hypot(wx - px, wy - (py - size * 0.36)) <= r;
}

/** v8.5.1: true when the cat sits in the way beside the given station. */
export function catIsSittingAt(cat: CatPet, stationId: HeroObjectId): boolean {
  return cat.state === "comfort" && cat.sittingAt === stationId;
}

/** v8.5.1: station stopped being used -> cat gets up and wanders off again. */
export function releaseCatFromStation(cat: CatPet, stationId: HeroObjectId) {
  if (cat.inTheWayOf === stationId) {
    cat.inTheWayOf = null;
    cat.waypoints = [];
    cat.target = null;
  }
  if (cat.sittingAt === stationId) {
    cat.sittingAt = null;
    cat.state = "roam";
    cat.t = 0;
    cat.comfortHold = 0;
    cat.waypoints = [];
    cat.target = null;
  }
}
