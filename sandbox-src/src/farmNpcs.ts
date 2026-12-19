// v8.6.0: Live Swedish storybook watercolor NPC movement & yard-interaction routines
// Strips: 6 frames × 256×256 (1536×256), lossless RGBA WebP, locked foot_y = 237.

import { findWorldPath } from "./pathfinding";
import { FARM_GRID, isTileBuildable, tileToWorld, worldToTile } from "./sliceData";
import { NPC_PROFILES, STATIC_NPC_IDS, type NpcId } from "./npcDialogue";
import type { CharacterState, FarmTerrain, PlacedObject, Vec2 } from "./types";

const L = "assets/animations/life/";

export interface StripSpec {
  path: string;
  fps: number;
}

export const WATERCOLOR_NPC_STRIPS = {
  player: {
    idle: { path: L + "player-idle-strip.webp", fps: 4.5 },
    walk: { path: L + "player-walk-strip.webp", fps: 8.0 },
  },
  erik: {
    idle: { path: L + "erik-idle-strip.webp", fps: 4.5 },
    walk: { path: L + "erik-walk-strip.webp", fps: 8.0 },
    activity: { path: L + "erik-chop-wood-strip.webp", fps: 7.0 },
  },
  jonas: {
    idle: { path: L + "jonas-idle-strip.webp", fps: 4.0 },
    walk: { path: L + "jonas-walk-strip.webp", fps: 7.5 },
    activity: { path: L + "jonas-repair-talk-strip.webp", fps: 5.5 },
  },
  maja: {
    idle: { path: L + "maja-idle-strip.webp", fps: 4.5 },
    walk: { path: L + "maja-walk-strip.webp", fps: 8.0 },
    activity: { path: L + "maja-carry-basket-strip.webp", fps: 5.5 },
  },
  elin: {
    idle: { path: L + "elin-idle-strip.webp", fps: 4.0 },
    walk: { path: L + "elin-walk-strip.webp", fps: 7.5 },
    activity: { path: L + "elin-talk-gesture-strip.webp", fps: 5.5 },
  },
} as const;

export const WATERCOLOR_NPC_STRIP_PATHS: string[] = [
  WATERCOLOR_NPC_STRIPS.player.idle.path,
  WATERCOLOR_NPC_STRIPS.player.walk.path,
  WATERCOLOR_NPC_STRIPS.erik.idle.path,
  WATERCOLOR_NPC_STRIPS.erik.walk.path,
  WATERCOLOR_NPC_STRIPS.erik.activity.path,
  WATERCOLOR_NPC_STRIPS.jonas.idle.path,
  WATERCOLOR_NPC_STRIPS.jonas.walk.path,
  WATERCOLOR_NPC_STRIPS.jonas.activity.path,
  WATERCOLOR_NPC_STRIPS.maja.idle.path,
  WATERCOLOR_NPC_STRIPS.maja.walk.path,
  WATERCOLOR_NPC_STRIPS.maja.activity.path,
  WATERCOLOR_NPC_STRIPS.elin.idle.path,
  WATERCOLOR_NPC_STRIPS.elin.walk.path,
  WATERCOLOR_NPC_STRIPS.elin.activity.path,
];

export type FarmNpcMode = "idle" | "walk" | "activity";

export interface LiveFarmNpc {
  id: Exclude<NpcId, "erik">;
  name: string;
  x: number;
  y: number;
  facingLeft: boolean;
  mode: FarmNpcMode;
  modeTimer: number;
  animTime: number;
  phaseOffset: number;
  homeGx: number;
  homeGy: number;
  waypoints: Vec2[];
  nextAfterIdle: "walk" | "activity";
}

export interface ErikYardRoutine {
  mode: FarmNpcMode;
  modeTimer: number;
  nextAfterIdle: "walk" | "activity";
}

export interface FarmNpcRenderItem {
  id: NpcId;
  name: string;
  x: number;
  y: number;
  facingLeft: boolean;
  stripPath: string;
  fps: number;
  animTime: number;
  phaseOffset: number;
}

const NPC_STROLL_SPEED = 74;

function isTileClearForNpc(
  gx: number,
  gy: number,
  objects: PlacedObject[],
  terrain: FarmTerrain,
  occupiedTiles: Set<string>
): boolean {
  if (gx < 1 || gx >= FARM_GRID.cols - 1 || gy < 1 || gy >= FARM_GRID.rows - 1) return false;
  if (!isTileBuildable(gx, gy, terrain)) return false;
  const key = `${gx},${gy}`;
  if (occupiedTiles.has(key)) return false;
  for (const o of objects) {
    if (o.gx === gx && o.gy === gy) return false;
  }
  return true;
}

function findNearestClearTile(
  startGx: number,
  startGy: number,
  objects: PlacedObject[],
  terrain: FarmTerrain,
  occupiedTiles: Set<string>
): { gx: number; gy: number } {
  if (isTileClearForNpc(startGx, startGy, objects, terrain, occupiedTiles)) {
    return { gx: startGx, gy: startGy };
  }
  for (let r = 1; r <= 5; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const nx = startGx + dx;
        const ny = startGy + dy;
        if (isTileClearForNpc(nx, ny, objects, terrain, occupiedTiles)) {
          return { gx: nx, gy: ny };
        }
      }
    }
  }
  return { gx: startGx, gy: startGy };
}

function pickNearbyStrollTile(
  homeGx: number,
  homeGy: number,
  curX: number,
  curY: number,
  objects: PlacedObject[],
  terrain: FarmTerrain,
  occupiedTiles: Set<string>,
  seed: number
): { gx: number; gy: number } | null {
  const curTile = worldToTile(curX, curY);
  const candidates: { gx: number; gy: number }[] = [];
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      if (dx === 0 && dy === 0) continue;
      if (Math.abs(dx) + Math.abs(dy) > 3) continue;
      const gx = homeGx + dx;
      const gy = homeGy + dy;
      if (curTile && curTile.gx === gx && curTile.gy === gy) continue;
      if (isTileClearForNpc(gx, gy, objects, terrain, occupiedTiles)) {
        candidates.push({ gx, gy });
      }
    }
  }
  if (candidates.length === 0) return null;
  const idx = Math.abs(Math.floor(seed * 997)) % candidates.length;
  return candidates[idx];
}

export function createLiveFarmNpcs(
  objects: PlacedObject[],
  terrain: FarmTerrain
): LiveFarmNpc[] {
  const occupied = new Set<string>(objects.map((o) => `${o.gx},${o.gy}`));
  const initialTimers: Record<Exclude<NpcId, "erik">, number> = {
    jonas: 7.0,
    maja: 8.5,
    elin: 6.0,
  };
  const phaseOffsets: Record<Exclude<NpcId, "erik">, number> = {
    jonas: 0.7,
    maja: 1.9,
    elin: 3.1,
  };

  const result: LiveFarmNpc[] = [];
  for (const id of STATIC_NPC_IDS) {
    if (id === "erik") continue;
    const profile = NPC_PROFILES[id];
    const clear = findNearestClearTile(profile.homeTile.gx, profile.homeTile.gy, objects, terrain, occupied);
    occupied.add(`${clear.gx},${clear.gy}`);
    const wp = tileToWorld(clear.gx, clear.gy);
    result.push({
      id,
      name: profile.name,
      x: wp.x,
      y: wp.y,
      facingLeft: profile.facingLeft,
      mode: "activity",
      modeTimer: initialTimers[id],
      animTime: 0,
      phaseOffset: phaseOffsets[id],
      homeGx: profile.homeTile.gx,
      homeGy: profile.homeTile.gy,
      waypoints: [],
      nextAfterIdle: "walk",
    });
  }
  return result;
}

export function createErikYardRoutine(): ErikYardRoutine {
  return {
    mode: "activity",
    modeTimer: 8.0,
    nextAfterIdle: "walk",
  };
}

export function updateLiveFarmNpcs(
  npcs: LiveFarmNpc[],
  dt: number,
  objects: PlacedObject[],
  terrain: FarmTerrain,
  activeDialogueNpcId: NpcId | null
): void {
  const occupied = new Set<string>(objects.map((o) => `${o.gx},${o.gy}`));

  for (let i = 0; i < npcs.length; i++) {
    const npc = npcs[i];
    npc.animTime += dt;

    // If a building was placed onto this NPC's current tile, nudge to nearest clear tile
    const curTile = worldToTile(npc.x, npc.y);
    if (curTile && occupied.has(`${curTile.gx},${curTile.gy}`)) {
      const clear = findNearestClearTile(curTile.gx, curTile.gy, objects, terrain, occupied);
      const wp = tileToWorld(clear.gx, clear.gy);
      npc.x = wp.x;
      npc.y = wp.y;
      npc.waypoints = [];
      npc.mode = "idle";
      npc.modeTimer = 2.0;
    }

    // Pause walking while player is talking to this villager
    if (activeDialogueNpcId === npc.id) {
      if (npc.mode === "walk") {
        npc.waypoints = [];
        npc.mode = npc.id === "jonas" || npc.id === "elin" ? "activity" : "idle";
        npc.modeTimer = 4.0;
      }
      continue;
    }

    if (npc.mode === "walk") {
      if (npc.waypoints.length === 0) {
        npc.mode = "activity";
        npc.modeTimer = 6.5 + (i % 3) * 1.4;
        continue;
      }
      const target = npc.waypoints[0];
      const dx = target.x - npc.x;
      const dy = target.y - npc.y;
      const dist = Math.hypot(dx, dy);
      const step = NPC_STROLL_SPEED * dt;
      if (dist <= step + 2) {
        npc.x = target.x;
        npc.y = target.y;
        npc.waypoints.shift();
        if (npc.waypoints.length === 0) {
          npc.mode = "activity";
          npc.modeTimer = 6.5 + (i % 3) * 1.4;
        }
      } else {
        npc.x += (dx / dist) * step;
        npc.y += (dy / dist) * step;
        if (Math.abs(dx) > 0.6) npc.facingLeft = dx < 0;
      }
      continue;
    }

    npc.modeTimer -= dt;
    if (npc.modeTimer <= 0) {
      if (npc.mode === "activity") {
        npc.mode = "idle";
        npc.modeTimer = 3.5 + (i % 2) * 1.2;
        npc.nextAfterIdle = "walk";
      } else {
        // idle -> walk or activity
        if (npc.nextAfterIdle === "walk") {
          const destTile = pickNearbyStrollTile(
            npc.homeGx,
            npc.homeGy,
            npc.x,
            npc.y,
            objects,
            terrain,
            occupied,
            npc.animTime + i * 1.7
          );
          if (destTile) {
            const dest = tileToWorld(destTile.gx, destTile.gy);
            const path = findWorldPath({ x: npc.x, y: npc.y }, dest, objects, terrain);
            if (path.length > 0) {
              npc.waypoints = path;
              npc.mode = "walk";
              if (Math.abs(path[0].x - npc.x) > 0.6) {
                npc.facingLeft = path[0].x < npc.x;
              }
              continue;
            }
          }
        }
        npc.mode = "activity";
        npc.modeTimer = 7.0 + (i % 3) * 1.2;
        npc.nextAfterIdle = "walk";
      }
    }
  }
}

export function updateErikYardRoutine(
  male: CharacterState,
  routine: ErikYardRoutine,
  dt: number,
  objects: PlacedObject[],
  terrain: FarmTerrain,
  homeTile: { gx: number; gy: number },
  activeDialogueNpcId: NpcId | null
): void {
  // Yield completely when Erik is assigned to the chicken yard
  if (male.targetObjectId === "chickens" && male.phase !== "idle") {
    routine.mode = "idle";
    routine.modeTimer = 4.0;
    return;
  }

  // Pause walking when talking to Erik
  if (activeDialogueNpcId === "erik") {
    if (male.phase === "walking_free") {
      male.phase = "idle";
      male.waypoints = [];
    }
    routine.mode = "idle";
    routine.modeTimer = 3.0;
    return;
  }

  if (male.phase === "walking_free") {
    routine.mode = "walk";
    return;
  }

  if (male.phase !== "idle") return;

  routine.modeTimer -= dt;
  if (routine.modeTimer <= 0) {
    if (routine.mode === "activity") {
      routine.mode = "idle";
      routine.modeTimer = 4.0;
      routine.nextAfterIdle = "walk";
    } else if (routine.mode === "walk") {
      routine.mode = "activity";
      routine.modeTimer = 8.0;
      routine.nextAfterIdle = "walk";
    } else {
      if (routine.nextAfterIdle === "walk") {
        const occupied = new Set<string>(objects.map((o) => `${o.gx},${o.gy}`));
        const destTile = pickNearbyStrollTile(
          homeTile.gx,
          homeTile.gy,
          male.x,
          male.y,
          objects,
          terrain,
          occupied,
          male.animTime + 2.3
        );
        if (destTile) {
          const dest = tileToWorld(destTile.gx, destTile.gy);
          const path = findWorldPath({ x: male.x, y: male.y }, dest, objects, terrain);
          if (path.length > 0) {
            male.startX = male.x;
            male.startY = male.y;
            male.waypoints = path;
            male.targetX = path[0].x;
            male.targetY = path[0].y;
            male.facingLeft = path[0].x < male.x;
            male.phase = "walking_free";
            male.phaseTime = 0;
            routine.mode = "walk";
            routine.modeTimer = 6.0;
            return;
          }
        }
      }
      routine.mode = "activity";
      routine.modeTimer = 8.0;
      routine.nextAfterIdle = "walk";
    }
  }
}

export function buildFarmNpcRenderList(npcs: LiveFarmNpc[]): FarmNpcRenderItem[] {
  return npcs.map((npc) => {
    const specs = WATERCOLOR_NPC_STRIPS[npc.id];
    const spec =
      npc.mode === "walk" ? specs.walk : npc.mode === "activity" ? specs.activity : specs.idle;
    return {
      id: npc.id,
      name: npc.name,
      x: npc.x,
      y: npc.y,
      facingLeft: npc.facingLeft,
      stripPath: spec.path,
      fps: spec.fps,
      animTime: npc.animTime,
      phaseOffset: npc.phaseOffset,
    };
  });
}
