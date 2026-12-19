import type { CharacterState, PlacedObject, YardOccupant, Vec2 } from "./types";
import { tileToWorld } from "./sliceData";
import { assets } from "./assets";

/** v8.3.2 hönsgård: tider för mjuk in-/utgång (sekunder). */
export const YARD_ENTER_SEC = 0; // v8.4.1: noll sekunders delay – arbetsanimationen startar direkt
export const YARD_LEAVE_SEC = 0.22;

export interface YardPose {
  x: number;
  y: number;
  /** true medan figuren går in eller ut (gå-animation), false när den arbetar. */
  walking: boolean;
  facingLeft: boolean;
  /** tid in i arbetsloopen */
  workTime: number;
}

function ease(t: number): number {
  if (Number.isNaN(t)) return 1;
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
}

/** Byggnadens övre vänstra hörn i världskoordinater. */
export function yardOrigin(obj: PlacedObject): Vec2 {
  const base = tileToWorld(obj.gx, obj.gy);
  const meta = assets.getBuildingMeta(obj.spriteId);
  return {
    x: base.x - (meta?.anchor.x ?? 256) * obj.scale,
    y: base.y - (meta?.anchor.y ?? 262) * obj.scale,
  };
}

export function yardWorkPoint(obj: PlacedObject): Vec2 {
  const o = yardOrigin(obj);
  const ya = obj.yardAnim!;
  return { x: o.x + ya.workX * obj.scale, y: o.y + ya.workY * obj.scale };
}

/** Grinden/ingången: samma punkt som figuren går till innan den kliver in. */
export function yardGatePoint(obj: PlacedObject): Vec2 {
  const base = tileToWorld(obj.gx, obj.gy);
  const meta = assets.getBuildingMeta(obj.spriteId);
  const off = meta?.interaction?.approachOffset ?? { x: 12, y: 56 };
  const k = Math.max(0.85, obj.scale * 2.2);
  return { x: base.x + off.x * k, y: base.y + off.y * k };
}

export function isInYardLayer(ch: CharacterState, yardId: string): boolean {
  return ch.targetObjectId === yardId && (ch.phase === "interacting" || ch.phase === "leaving_yard");
}

/**
 * Var figuren inne i hönsgården ska ritas just nu.
 * Går in: från grinden till arbetsplatsen. Arbetar: står på arbetsplatsen.
 * Går ut: från där den var tillbaka till grinden.
 */
export function yardPose(ch: CharacterState, obj: PlacedObject): YardPose {
  const gate = yardGatePoint(obj);
  const work = yardWorkPoint(obj);
  if (ch.phase === "leaving_yard") {
    const from = { x: ch.yardFromX ?? work.x, y: ch.yardFromY ?? work.y };
    const u = ease(ch.phaseTime / YARD_LEAVE_SEC);
    const x = from.x + (gate.x - from.x) * u;
    const y = from.y + (gate.y - from.y) * u;
    return { x, y, walking: true, facingLeft: gate.x < from.x, workTime: 0 };
  }
  const u = ease(ch.phaseTime / YARD_ENTER_SEC);
  const x = gate.x + (work.x - gate.x) * u;
  const y = gate.y + (work.y - gate.y) * u;
  const walking = ch.phaseTime < YARD_ENTER_SEC;
  return {
    x,
    y,
    walking,
    facingLeft: walking ? work.x < gate.x : false,
    workTime: Math.max(0, ch.phaseTime - YARD_ENTER_SEC),
  };
}

/** Hur långt in (0..1) figuren är, används om man trycker "ut" innan den hunnit fram. */
export function yardProgress(ch: CharacterState): number {
  if (ch.phase === "leaving_yard") return 0;
  return ease(ch.phaseTime / YARD_ENTER_SEC);
}

export function occupantOf(ch: CharacterState, male: CharacterState | undefined, yardId: string): YardOccupant {
  if (isInYardLayer(ch, yardId)) return "female";
  if (male && isInYardLayer(male, yardId)) return "male";
  return null;
}
