// v8.5.3: Osynlig strömfördelning via huset + fast, naturlig elverksplats direkt intill
// mangårdsbyggnadens gavel. Inga synliga kablar eller vägglådor ritas på gården.

import { GENERATOR_FIXED_SLOT, tileToWorld } from "./sliceData";
import type { Vec2 } from "./types";

/** Mangårdsbyggnadens synliga klickyta / markyta. */
export const HOUSE_HIT_POLY: Vec2[] = [
  { x: 1398, y: 540 }, { x: 1560, y: 600 }, { x: 1700, y: 690 }, { x: 1775, y: 846 },
  { x: 1772, y: 920 }, { x: 1762, y: 1112 }, { x: 1500, y: 1252 }, { x: 1440, y: 1224 },
  { x: 1396, y: 1214 }, { x: 1300, y: 1212 }, { x: 1232, y: 1200 }, { x: 1190, y: 1140 },
  { x: 1190, y: 1042 }, { x: 1148, y: 962 }, { x: 1142, y: 846 }, { x: 1148, y: 780 },
  { x: 1222, y: 660 },
];

export function isPointOnFarmhouse(p: Vec2): boolean {
  let inside = false;
  for (let i = 0, j = HOUSE_HIT_POLY.length - 1; i < HOUSE_HIT_POLY.length; j = i++) {
    const a = HOUSE_HIT_POLY[i];
    const b = HOUSE_HIT_POLY[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) {
      inside = !inside;
    }
  }
  return inside;
}

/**
 * Ritar en diskret, mjukt målad grus- och stenplatta för den fasta elverksplatsen
 * direkt intill mangårdsbyggnaden (Stil E — inga hårda svarta konturer).
 */
export function drawGeneratorFixedPad(ctx: CanvasRenderingContext2D, powerOn: boolean, gridMode: boolean) {
  const pos = tileToWorld(GENERATOR_FIXED_SLOT.gx, GENERATOR_FIXED_SLOT.gy);
  ctx.save();
  ctx.translate(pos.x, pos.y + 8);

  // Mjuk grusbädd som smälter in i gårdsplanen
  const gravel = ctx.createRadialGradient(0, 0, 12, 0, 0, 58);
  gravel.addColorStop(0, "rgba(154, 144, 126, 0.52)");
  gravel.addColorStop(0.65, "rgba(140, 131, 114, 0.30)");
  gravel.addColorStop(1, "rgba(140, 131, 114, 0)");
  ctx.fillStyle = gravel;
  ctx.beginPath();
  ctx.ellipse(0, 0, 58, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Låg, mjukt målad betong-/stenplatta i isometrisk vinkel
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.lineTo(42, 0);
  ctx.lineTo(0, 24);
  ctx.lineTo(-42, 0);
  ctx.closePath();
  ctx.fillStyle = "rgba(164, 156, 143, 0.58)";
  ctx.fill();

  // Varm målad skugga längs plattans framkant (ingen hård linje)
  ctx.beginPath();
  ctx.moveTo(-42, 0);
  ctx.lineTo(0, 24);
  ctx.lineTo(42, 0);
  ctx.lineTo(42, 4.5);
  ctx.lineTo(0, 28.5);
  ctx.lineTo(-42, 4.5);
  ctx.closePath();
  ctx.fillStyle = "rgba(86, 78, 66, 0.42)";
  ctx.fill();

  // Diskret varm markering i Flytta-läge så spelaren ser att platsen är fast elverksplats
  if (gridMode) {
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.lineTo(45, 0);
    ctx.lineTo(0, 26);
    ctx.lineTo(-45, 0);
    ctx.closePath();
    ctx.strokeStyle = powerOn ? "rgba(235, 186, 98, 0.72)" : "rgba(196, 188, 174, 0.55)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.stroke();
  }

  ctx.restore();
}
