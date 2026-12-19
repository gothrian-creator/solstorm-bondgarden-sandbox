import { assets } from "./assets";
import {
  FARM_GRID,
  isTileBuildable,
  tileCorners,
  tileToWorld,
  WORLD_SIZE,
} from "./sliceData";
import { isInYardLayer, yardPose } from "./yardPose";
import { catIsSittingAt, drawCat, drawDog, type PetsState } from "./pets";
import { drawGeneratorFixedPad } from "./powerCables";
import { WATERCOLOR_SPRITES, type NpcId, type StaticNpcWorldPos } from "./npcDialogue";
import { WATERCOLOR_NPC_STRIPS, type FarmNpcMode, type FarmNpcRenderItem } from "./farmNpcs";
import type {
  BuildingPowerState,
  CharacterState,
  FarmTerrain,
  HeroObjectId,
  InteractiveTargetId,
  ManifestBuilding,
  PlacedObject,
  TimeOfDay,
  Vec2,
  YardOccupant,
} from "./types";

/** v8.5.1: byggnadsdrivna aktiva animationer (figuren försvinner, byggnaden animeras). */
export const BUILDING_ANIM = {
  farmhouse: "assets/buildings/mangardsbyggnad-occupied-anim-strip.webp",
  generator: "assets/buildings/power-generator-running-anim-strip.webp",
  bed: "assets/buildings/sleep-t3-wooden-bed-occupied-anim-strip.webp",
  workbenchCat: "assets/buildings/workbench-cat-in-the-way-strip.webp",
} as const;
export const BUILDING_ANIM_PATHS: string[] = Object.values(BUILDING_ANIM);

/** Mangårdsbyggnaden är inbakad i bakgrundsbilden (1280 px) som ritas utsträckt till 2560. */
const FARMHOUSE_DRAW = { x: 1040, y: 440, size: 1024 };

function drawStripFrame(
  ctx: CanvasRenderingContext2D,
  path: string,
  t: number,
  fps: number,
  dx: number,
  dy: number,
  w: number,
  h: number,
  frames = 8
): boolean {
  const strip = assets.getImage(path);
  if (!strip || !strip.naturalWidth) return false;
  const n = Math.max(1, Math.min(frames, Math.floor(strip.naturalWidth / 512)));
  const idx = Math.floor(t * fps) % n;
  ctx.drawImage(strip, idx * 512, 0, 512, 512, dx, dy, w, h);
  return true;
}

export interface RenderState {
  terrain: FarmTerrain;
  timeOfDay: TimeOfDay;
  powerOn: boolean;
  buildingPower: BuildingPowerState;
  hasLantern: boolean;
  indoorCooking: boolean;
  gridMode: boolean;
  movingObjectId: HeroObjectId | null;
  selectedObjectId: InteractiveTargetId | null;
  hoverTile: { gx: number; gy: number } | null;
  objects: PlacedObject[];
  character: CharacterState;
  /** Killen (manlig NPC, Erik) som står bredvid tjejen på gården. */
  npcMale?: CharacterState;
  timeSec: number;
  /** v8.4.0: gårdshunden och bondkatten. */
  pets?: PetsState;
  /** v8.5.4: watercolor farmstead NPCs (Jonas, Maja, Elin). */
  staticNpcs?: StaticNpcWorldPos[];
  /** v8.6.0: live animated watercolor farm NPCs (Jonas, Maja, Elin). */
  farmNpcs?: FarmNpcRenderItem[];
  /** v8.6.0: Erik's autonomous yard routine mode when not in chicken yard. */
  erikRoutineMode?: FarmNpcMode;
  /** v8.5.4: currently active dialogue NPC id for highlight. */
  activeDialogueNpcId?: NpcId | null;
}

export interface ViewportTransform {
  scale: number;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
}

/**
 * Computes a crisp framing transform that keeps the entire farm island
 * cleanly inside the viewport with comfortable horizontal padding
 * on both 390x844 mobile portrait and 768x1024 tablet.
 */
export function computeViewport(
  canvasWidth: number,
  canvasHeight: number,
  zoom = 1,
  panX = 0,
  panY = 0
): ViewportTransform {
  const artW = 2360;
  const artH = 2160;
  const padX = Math.max(10, canvasWidth * 0.025);
  const padY = Math.max(12, canvasHeight * 0.03);
  const availW = Math.max(120, canvasWidth - padX * 2);
  const availH = Math.max(120, canvasHeight - padY * 2);

  const baseScale = Math.min(availW / artW, availH / artH);
  const scale = baseScale * zoom;

  const worldCenterX = WORLD_SIZE * 0.5;
  const worldCenterY = 1270;

  const offsetX = canvasWidth * 0.5 - worldCenterX * scale + panX;
  const offsetY = canvasHeight * 0.5 - worldCenterY * scale + panY;

  return { scale, offsetX, offsetY, width: canvasWidth, height: canvasHeight };
}

export function screenToWorld(sx: number, sy: number, vp: ViewportTransform): Vec2 {
  return {
    x: (sx - vp.offsetX) / vp.scale,
    y: (sy - vp.offsetY) / vp.scale,
  };
}

export function worldToScreen(wx: number, wy: number, vp: ViewportTransform): Vec2 {
  return {
    x: wx * vp.scale + vp.offsetX,
    y: wy * vp.scale + vp.offsetY,
  };
}

function drawPolygon(ctx: CanvasRenderingContext2D, pts: Vec2[]) {
  if (pts.length === 0) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.closePath();
}

/**
 * Layer 2: Dynamic terrain feathering directly under building/furniture footprint.
 * ZERO automatic footpaths — strictly local ground blending under each object.
 */
function drawTerrainFeather(
  ctx: CanvasRenderingContext2D,
  wx: number,
  wy: number,
  scale: number,
  meta: ManifestBuilding | undefined
) {
  const halfW = (meta?.footprint.halfW ?? 180) * scale;
  const halfH = (meta?.footprint.halfH ?? 120) * scale;
  const mode = meta?.terrainBlend?.outdoor?.mode ?? "grass-tuck";
  const rScale = meta?.terrainBlend?.outdoor?.radiusScale ?? 1.06;

  const rx = halfW * rScale * 1.12;
  const ry = halfH * rScale * 0.78;

  ctx.save();
  ctx.translate(wx, wy + 4 * scale);
  ctx.scale(1, ry / Math.max(1, rx));

  const grad = ctx.createRadialGradient(0, 0, rx * 0.18, 0, 0, rx);
  if (mode === "gravel") {
    grad.addColorStop(0, "rgba(128, 108, 82, 0.44)");
    grad.addColorStop(0.55, "rgba(116, 98, 72, 0.28)");
    grad.addColorStop(0.85, "rgba(104, 92, 62, 0.10)");
    grad.addColorStop(1, "rgba(104, 92, 62, 0)");
  } else {
    grad.addColorStop(0, "rgba(92, 82, 48, 0.36)");
    grad.addColorStop(0.55, "rgba(86, 84, 44, 0.20)");
    grad.addColorStop(0.85, "rgba(78, 82, 42, 0.08)");
    grad.addColorStop(1, "rgba(78, 82, 42, 0)");
  }

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Layer 3: Dual contact shadows using manifest.json anchor, footprint & contactPoints.
 * 1) Soft isometric footprint ground shadow
 * 2) Darker leg-AO contact ellipses at each manifest contactPoint
 */
function drawDualContactShadow(
  ctx: CanvasRenderingContext2D,
  wx: number,
  wy: number,
  scale: number,
  meta: ManifestBuilding | undefined
) {
  const anchorX = meta?.anchor.x ?? 256;
  const anchorY = meta?.anchor.y ?? 300;
  const halfW = (meta?.footprint.halfW ?? 180) * scale;
  const halfH = (meta?.footprint.halfH ?? 120) * scale;

  ctx.save();
  ctx.translate(wx, wy + 5 * scale);
  ctx.scale(1, (halfH * 0.68) / Math.max(1, halfW * 0.96));
  const rx = halfW * 0.96;
  const grad = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
  grad.addColorStop(0, "rgba(16, 12, 8, 0.30)");
  grad.addColorStop(0.65, "rgba(16, 12, 8, 0.16)");
  grad.addColorStop(1, "rgba(16, 12, 8, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const cps = meta?.footprint.contactPoints;
  if (cps && cps.length > 0) {
    ctx.save();
    for (const cp of cps) {
      const cx = wx + (cp.x - anchorX) * scale;
      const cy = wy + (cp.y - anchorY) * scale;
      const crx = Math.max(4, cp.r * scale * 1.45);
      const cry = Math.max(2.5, crx * 0.56);
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, crx);
      g.addColorStop(0, "rgba(10, 7, 4, 0.48)");
      g.addColorStop(0.65, "rgba(10, 7, 4, 0.22)");
      g.addColorStop(1, "rgba(10, 7, 4, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, cy, crx, cry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawAnchoredSprite(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  wx: number,
  wy: number,
  scale: number,
  meta: ManifestBuilding | undefined
) {
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  const ax = (meta?.anchor.x ?? img.naturalWidth * 0.5) * scale;
  const ay = (meta?.anchor.y ?? img.naturalHeight * 0.62) * scale;
  ctx.drawImage(img, wx - ax, wy - ay, w, h);
}

/**
 * Draws the 3-part RimWorld/Stardew sleep bed split:
 *   1) sleep-t3-wooden-bed-back.webp
 *   2) player-lying-bed-char-strip.webp (4-frame breathing loop)
 *   3) sleep-t3-wooden-bed-front.webp (blanket tucked over character)
 * ZERO duplicate bed!
 */
function drawMultiLayerInteraction(
  ctx: CanvasRenderingContext2D,
  obj: PlacedObject,
  wx: number,
  wy: number,
  scale: number,
  meta: ManifestBuilding | undefined,
  animTime: number
) {
  const ml = obj.multiLayer;
  if (!ml) return;

  const backImg = assets.getImage(ml.backPath);
  const frontImg = assets.getImage(ml.frontPath);
  const charStrip = assets.getImage(ml.charStripPath);
  const fxStrip = ml.fxPath ? assets.getImage(ml.fxPath) : null;

  const w = 512 * scale;
  const h = 512 * scale;
  const ax = (meta?.anchor.x ?? 256) * scale;
  const ay = (meta?.anchor.y ?? 315) * scale;
  const dx = wx - ax;
  const dy = wy - ay;

  // 1) Building back layer
  if (backImg) ctx.drawImage(backImg, dx, dy, w, h);

  // 2) Character strip positioned inside building coordinate space
  if (charStrip) {
    const frames = Math.max(1, Math.floor(charStrip.naturalWidth / 256));
    const frameIdx = Math.floor(animTime * ml.fps) % frames;
    if (ml.fullFrameChar) {
      const breathY = Math.sin(animTime * 2.4) * 1.1 * scale;
      ctx.drawImage(charStrip, frameIdx * 256, 0, 256, 256, dx, dy + breathY, w, h);
    } else {
      const cw = 256 * ml.cscale * scale;
      const ch = 256 * ml.cscale * scale;
      const footX = dx + ml.cx * scale;
      const footY = dy + ml.cy * scale;
      ctx.save();
      ctx.translate(footX, footY);
      if (ml.flip) ctx.scale(-1, 1);
      ctx.drawImage(charStrip, frameIdx * 256, 0, 256, 256, -cw * 0.5, -ch * 0.92, cw, ch);
      ctx.restore();
    }
  }

  // 3) Building front occlusion layer (curtains, fence, stool, bucket, doorway eave, blanket)
  if (frontImg) ctx.drawImage(frontImg, dx, dy, w, h);

  // 4) Building animated FX overlay strip (water, steam, fire/smoke, wood chips, lantern glow, feed grains)
  if (fxStrip) {
    const fxFrames = Math.max(1, Math.floor(fxStrip.naturalWidth / 512));
    const fxIdx = Math.floor(animTime * ml.fps) % fxFrames;
    ctx.drawImage(fxStrip, fxIdx * 512, 0, 512, 512, dx, dy, w, h);
  }
}

/**
 * v8.3.2 hönsgården i tre lager:
 *   1) bakgrundsloop (hönshus, mark, bakre staket, rörliga höns) – spelas alltid
 *   2) den riktiga figuren (tjejen eller killen) som går in, arbetar och går ut
 *   3) främre staketet framför figurens ben
 */
function drawYardState(
  ctx: CanvasRenderingContext2D,
  obj: PlacedObject,
  wx: number,
  wy: number,
  scale: number,
  meta: ManifestBuilding | undefined,
  occupant: CharacterState | null,
  occupantKind: YardOccupant,
  timeSec: number
) {
  const ya = obj.yardAnim;
  if (!ya) return;
  const w = 512 * scale;
  const h = 512 * scale;
  const ax = (meta?.anchor.x ?? 256) * scale;
  const ay = (meta?.anchor.y ?? 262) * scale;
  const dx = wx - ax;
  const dy = wy - ay;

  // 1) Bakgrund med rörliga höns
  const strip = assets.getImage(ya.backStripPath);
  if (strip) {
    const frames = Math.max(1, Math.min(ya.frames, Math.floor(strip.naturalWidth / 512)));
    const idx = Math.floor(timeSec * ya.fps) % frames;
    ctx.drawImage(strip, idx * 512, 0, 512, 512, dx, dy, w, h);
  } else {
    const img = assets.getImage("assets/buildings/" + obj.spriteId + ".webp");
    if (img) drawAnchoredSprite(ctx, img, wx, wy, scale, meta);
  }

  // 2) Riktig figur (v8.6.0 watercolor animated strips)
  if (occupant && occupantKind) {
    const pose = yardPose(occupant, obj);
    if (pose.walking) {
      const strip = occupantKind === "male" ? WATERCOLOR_NPC_STRIPS.erik.walk : WATERCOLOR_NPC_STRIPS.player.walk;
      drawWatercolorStripHuman(
        ctx,
        strip.path,
        strip.fps,
        pose.x,
        pose.y,
        pose.facingLeft,
        occupant.animTime,
        occupantKind === "male" ? 1.4 : 0.2
      );
    } else {
      const spritePath = occupantKind === "male" ? WATERCOLOR_SPRITES.erikWork : WATERCOLOR_SPRITES.playerWork;
      drawWatercolorHuman(
        ctx,
        spritePath,
        pose.x,
        pose.y,
        pose.facingLeft,
        "work",
        pose.workTime,
        occupantKind === "male" ? 1.4 : 0.2
      );
    }
  }

  // 3) Främre staketet
  const front = assets.getImage(ya.frontPath);
  if (front) ctx.drawImage(front, dx, dy, w, h);
}

/** v8.5.4: Full-body watercolor sprite height (~96px matching ~90px farmhouse doorway). */
const WATERCOLOR_HUMAN_H = 96;

function drawWatercolorHuman(
  ctx: CanvasRenderingContext2D,
  spritePath: string,
  x: number,
  y: number,
  facingLeft: boolean,
  mode: "idle" | "walk" | "work",
  timeSec: number,
  phaseOffset: number,
  npcBadge?: { label: string; active: boolean }
) {
  // Soft ground contact shadow
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(x, y + 2, 2, x, y + 2, 20);
  shadowGrad.addColorStop(0, "rgba(18, 13, 8, 0.44)");
  shadowGrad.addColorStop(0.62, "rgba(18, 13, 8, 0.18)");
  shadowGrad.addColorStop(1, "rgba(18, 13, 8, 0)");
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 20, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (npcBadge?.active) {
    ctx.strokeStyle = "rgba(245, 206, 122, 0.92)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 24, 11.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  const img = assets.getImage(spritePath);
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const drawH = WATERCOLOR_HUMAN_H;
    const drawW = drawH * (img.naturalWidth / img.naturalHeight);

    let bobY = 0;
    let tilt = 0;
    let scaleX = 1;
    let scaleY = 1;

    if (mode === "walk") {
      bobY = -Math.abs(Math.sin(timeSec * 9.5)) * 5.2;
      tilt = Math.sin(timeSec * 9.5) * 0.048;
    } else if (mode === "work") {
      bobY = -Math.abs(Math.sin(timeSec * 5.8)) * 2.4;
      tilt = Math.sin(timeSec * 5.8) * 0.042;
    } else {
      const breath = Math.sin(timeSec * 2.2 + phaseOffset);
      scaleY = 1 + breath * 0.015;
      scaleX = 1 - breath * 0.008;
    }

    ctx.save();
    ctx.translate(x, y + bobY);
    if (tilt !== 0) ctx.rotate(tilt);
    ctx.scale(facingLeft ? -scaleX : scaleX, scaleY);
    ctx.drawImage(img, -drawW * 0.5, -drawH * 0.96, drawW, drawH);
    ctx.restore();
  }

  if (npcBadge) {
    ctx.save();
    ctx.font = "600 13px system-ui, -apple-system, sans-serif";
    const text = npcBadge.active ? `💬 ${npcBadge.label}` : npcBadge.label;
    const tw = ctx.measureText(text).width;
    const pw = tw + 16;
    const ph = 22;
    const px = x - pw * 0.5;
    const py = y + 8;
    ctx.fillStyle = npcBadge.active ? "rgba(247, 236, 210, 0.96)" : "rgba(244, 234, 212, 0.84)";
    ctx.strokeStyle = npcBadge.active ? "rgba(184, 128, 48, 0.95)" : "rgba(120, 92, 60, 0.55)";
    ctx.lineWidth = npcBadge.active ? 1.8 : 1.1;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#2f2216";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, py + ph * 0.5 + 0.5);
    ctx.restore();
  }
}

/** v8.6.0: 256×256 storybook watercolor strip draw box (~94px visible character, locked foot_y = 237). */
const WATERCOLOR_STRIP_SIZE = 106;
const WATERCOLOR_FOOT_ANCHOR_Y = 237 / 256;

function drawWatercolorStripHuman(
  ctx: CanvasRenderingContext2D,
  stripPath: string,
  fps: number,
  x: number,
  y: number,
  facingLeft: boolean,
  timeSec: number,
  phaseOffset: number,
  npcBadge?: { label: string; active: boolean }
) {
  // Soft ground contact shadow anchored right under foot_y = 237
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(x, y + 2, 2, x, y + 2, 20);
  shadowGrad.addColorStop(0, "rgba(18, 13, 8, 0.44)");
  shadowGrad.addColorStop(0.62, "rgba(18, 13, 8, 0.18)");
  shadowGrad.addColorStop(1, "rgba(18, 13, 8, 0)");
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 20, 9.5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (npcBadge?.active) {
    ctx.strokeStyle = "rgba(245, 206, 122, 0.92)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(x, y + 2, 24, 11.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  const img = assets.getImage(stripPath);
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const frameH = img.naturalHeight;
    const frameW = frameH;
    const frames = Math.max(1, Math.round(img.naturalWidth / frameW));
    const frame = Math.floor(Math.max(0, timeSec + phaseOffset) * fps) % frames;
    const drawSize = WATERCOLOR_STRIP_SIZE;

    ctx.save();
    ctx.translate(x, y);
    if (facingLeft) ctx.scale(-1, 1);
    ctx.drawImage(
      img,
      frame * frameW,
      0,
      frameW,
      frameH,
      -drawSize * 0.5,
      -drawSize * WATERCOLOR_FOOT_ANCHOR_Y,
      drawSize,
      drawSize
    );
    ctx.restore();
  }

  if (npcBadge) {
    ctx.save();
    ctx.font = "600 13px system-ui, -apple-system, sans-serif";
    const text = npcBadge.active ? `💬 ${npcBadge.label}` : npcBadge.label;
    const tw = ctx.measureText(text).width;
    const pw = tw + 16;
    const ph = 22;
    const px = x - pw * 0.5;
    const py = y + 8;
    ctx.fillStyle = npcBadge.active ? "rgba(247, 236, 210, 0.96)" : "rgba(244, 234, 212, 0.84)";
    ctx.strokeStyle = npcBadge.active ? "rgba(184, 128, 48, 0.95)" : "rgba(120, 92, 60, 0.55)";
    ctx.lineWidth = npcBadge.active ? 1.8 : 1.1;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 11);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#2f2216";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, py + ph * 0.5 + 0.5);
    ctx.restore();
  }
}

function drawMaleNpc(
  ctx: CanvasRenderingContext2D,
  ch: CharacterState,
  active: boolean,
  routineMode: FarmNpcMode
) {
  const walking =
    ch.phase === "walking_to_object" || ch.phase === "stepping_back" || ch.phase === "walking_free";
  const spec = walking
    ? WATERCOLOR_NPC_STRIPS.erik.walk
    : routineMode === "activity" && !active
      ? WATERCOLOR_NPC_STRIPS.erik.activity
      : WATERCOLOR_NPC_STRIPS.erik.idle;

  drawWatercolorStripHuman(
    ctx,
    spec.path,
    spec.fps,
    ch.x,
    ch.y,
    ch.facingLeft,
    ch.animTime,
    1.1,
    { label: "Erik", active }
  );
}

function drawCharacter(ctx: CanvasRenderingContext2D, ch: CharacterState) {
  const walking =
    ch.phase === "walking_to_object" || ch.phase === "stepping_back" || ch.phase === "walking_free";
  const working =
    ch.phase === "interacting" && (ch.targetObjectId === "workbench" || ch.targetObjectId === "generator");

  if (working) {
    drawWatercolorHuman(
      ctx,
      WATERCOLOR_SPRITES.playerWork,
      ch.x,
      ch.y,
      ch.facingLeft,
      "work",
      ch.animTime,
      0.2
    );
    return;
  }

  const spec = walking ? WATERCOLOR_NPC_STRIPS.player.walk : WATERCOLOR_NPC_STRIPS.player.idle;
  drawWatercolorStripHuman(
    ctx,
    spec.path,
    spec.fps,
    ch.x,
    ch.y,
    ch.facingLeft,
    ch.animTime,
    0.2
  );
}

function drawForegroundGrassTufts(
  ctx: CanvasRenderingContext2D,
  wx: number,
  wy: number,
  scale: number,
  meta: ManifestBuilding | undefined,
  seed: number
) {
  const halfW = (meta?.footprint.halfW ?? 170) * scale;
  const halfH = (meta?.footprint.halfH ?? 110) * scale;

  ctx.save();
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";

  const tufts = [
    { ox: -halfW * 0.62, oy: halfH * 0.24 },
    { ox: -halfW * 0.18, oy: halfH * 0.42 },
    { ox: halfW * 0.34, oy: halfH * 0.32 },
    { ox: halfW * 0.66, oy: halfH * 0.12 },
  ];

  for (let i = 0; i < tufts.length; i++) {
    const t = tufts[i];
    const tx = wx + t.ox;
    const ty = wy + t.oy;
    ctx.strokeStyle = i % 2 === 0 ? "rgba(116, 126, 62, 0.72)" : "rgba(148, 134, 72, 0.68)";
    for (let b = -1; b <= 1; b++) {
      const lean = b * 3.5 + Math.sin(seed + i * 2.1) * 1.4;
      const h = 6 + ((i + b + 3) % 3) * 2;
      ctx.beginPath();
      ctx.moveTo(tx + b * 2, ty);
      ctx.quadraticCurveTo(tx + lean * 0.5, ty - h * 0.6, tx + lean, ty - h);
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function renderScene(
  ctx: CanvasRenderingContext2D,
  vp: ViewportTransform,
  state: RenderState
) {
  ctx.save();
  ctx.clearRect(0, 0, vp.width, vp.height);

  const bg = ctx.createRadialGradient(
    vp.width * 0.5,
    vp.height * 0.45,
    40,
    vp.width * 0.5,
    vp.height * 0.5,
    Math.max(vp.width, vp.height) * 0.85
  );
  bg.addColorStop(0, state.timeOfDay === "night" ? "#111829" : "#242c24");
  bg.addColorStop(1, state.timeOfDay === "night" ? "#090d17" : "#141914");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, vp.width, vp.height);

  ctx.save();
  ctx.translate(vp.offsetX, vp.offsetY);
  ctx.scale(vp.scale, vp.scale);

  // LAYER 1: Base Map + Crisp Isometric Build Grid
  const basePath =
    state.terrain === "stream"
      ? "assets/bases/base-farm-plot-overview-stream.webp"
      : "assets/bases/base-farm-plot-overview.webp";
  const baseImg = assets.getImage(basePath);
  if (baseImg) {
    ctx.drawImage(baseImg, 0, 0, WORLD_SIZE, WORLD_SIZE);
  }

  // v8.5.3: Mangårdsbyggnadens aktiva animation (varma fönster + skorstensrök):
  // - På natten: tänds om spelaren har en lykta i förrådet (eller om huset har el på).
  // - Vid inomhusmatlagning på vedspisen: tänder skorstensrök och varm härd även dagtid.
  const housePowered = state.powerOn && state.buildingPower.farmhouse;
  const workbenchPowered = state.powerOn && state.buildingPower.workbench;
  const houseNightLit = state.timeOfDay === "night" && (state.hasLantern || housePowered);
  const playFarmhouseAnim = state.indoorCooking || houseNightLit;

  if (playFarmhouseAnim) {
    drawStripFrame(
      ctx,
      BUILDING_ANIM.farmhouse,
      state.timeSec,
      6,
      FARMHOUSE_DRAW.x,
      FARMHOUSE_DRAW.y,
      FARMHOUSE_DRAW.size,
      FARMHOUSE_DRAW.size
    );
  }

  const occupiedMap = new Map<string, PlacedObject>();
  for (const obj of state.objects) {
    occupiedMap.set(`${obj.gx},${obj.gy}`, obj);
  }

  for (let gx = 0; gx < FARM_GRID.cols; gx++) {
    for (let gy = 0; gy < FARM_GRID.rows; gy++) {
      const buildable = isTileBuildable(gx, gy, state.terrain);
      if (!buildable && !state.gridMode) continue;

      const corners = tileCorners(gx, gy);
      const occupant = occupiedMap.get(`${gx},${gy}`);
      const isHovered = state.hoverTile?.gx === gx && state.hoverTile?.gy === gy;
      const isMovingSrc = occupant && occupant.id === state.movingObjectId;

      if (state.gridMode) {
        drawPolygon(ctx, corners);
        if (!buildable) {
          ctx.fillStyle = "rgba(180, 70, 58, 0.11)";
          ctx.strokeStyle = "rgba(210, 95, 80, 0.22)";
          ctx.lineWidth = 1;
        } else if (isMovingSrc) {
          ctx.fillStyle = "rgba(245, 190, 80, 0.34)";
          ctx.strokeStyle = "rgba(255, 215, 120, 0.92)";
          ctx.lineWidth = 2.4;
        } else if (isHovered && !occupant) {
          ctx.fillStyle = "rgba(116, 224, 148, 0.36)";
          ctx.strokeStyle = "rgba(166, 255, 190, 0.95)";
          ctx.lineWidth = 2.6;
        } else if (occupant) {
          ctx.fillStyle = "rgba(242, 196, 108, 0.18)";
          ctx.strokeStyle = "rgba(242, 196, 108, 0.52)";
          ctx.lineWidth = 1.4;
        } else {
          ctx.fillStyle = "rgba(116, 208, 138, 0.14)";
          ctx.strokeStyle = "rgba(168, 240, 184, 0.42)";
          ctx.lineWidth = 1.2;
        }
        ctx.fill();
        ctx.stroke();
      } else if (isHovered && buildable) {
        drawPolygon(ctx, corners);
        ctx.fillStyle = "rgba(255, 244, 214, 0.10)";
        ctx.strokeStyle = "rgba(255, 244, 214, 0.32)";
        ctx.lineWidth = 1.4;
        ctx.fill();
        ctx.stroke();
      }
    }
  }

  // LAYER 2: Dynamic Terrain Feathering under each object footprint
  for (const obj of state.objects) {
    const pos = tileToWorld(obj.gx, obj.gy);
    const meta = assets.getBuildingMeta(obj.spriteId);
    drawTerrainFeather(ctx, pos.x, pos.y, obj.scale, meta);
  }

  // LAYER 3: Dual Contact Shadows (footprint + leg-AO contactPoints)
  for (const obj of state.objects) {
    const pos = tileToWorld(obj.gx, obj.gy);
    const meta = assets.getBuildingMeta(obj.spriteId);
    drawDualContactShadow(ctx, pos.x, pos.y, obj.scale, meta);
  }

  // LAYER 4: v8.5.3 fast, logisk elverksplats direkt intill mangårdsbyggnaden (inga synliga kablar).
  drawGeneratorFixedPad(ctx, state.powerOn, state.gridMode);

  // LAYER 5: Y-Sorted Entities
  const yardObj = state.objects.find((o) => !!o.yardAnim) ?? null;
  const femaleInYard = !!yardObj && isInYardLayer(state.character, yardObj.id);
  const male = state.npcMale;
  const maleInYard = !!yardObj && !!male && isInYardLayer(male, yardObj.id);
  const yardOccupant: YardOccupant = femaleInYard ? "female" : maleInYard ? "male" : null;
  const yardOccupantChar: CharacterState | null = femaleInYard ? state.character : maleInYard && male ? male : null;

  const activeMultiLayerObj =
    state.character.phase === "interacting" && !femaleInYard
      ? state.objects.find((o) => o.id === state.character.targetObjectId && !!o.multiLayer) ?? null
      : null;

  // v8.5.1: Träsängen — figuren försvinner under täcket, sängen själv andas.
  const bedOccupied = !!activeMultiLayerObj && activeMultiLayerObj.id === "bed";
  // v8.5.1: Arbetsbänken + katt i vägen — bänkens egen remsa innehåller både snickaren och katten.
  const catInWayWorkbench =
    state.character.phase === "interacting" &&
    state.character.targetObjectId === "workbench" &&
    !!state.pets &&
    catIsSittingAt(state.pets.cat, "workbench");

  interface DrawItem {
    sortY: number;
    draw: () => void;
  }
  const drawList: DrawItem[] = [];

  // v8.5.3: osynlig strömfördelning från husets fasta elverksplats — inga kablar på gården.

  for (const obj of state.objects) {
    const pos = tileToWorld(obj.gx, obj.gy);
    const meta = assets.getBuildingMeta(obj.spriteId);

    drawList.push({
      sortY: pos.y,
      draw: () => {
        if (state.selectedObjectId === obj.id && state.gridMode) {
          ctx.save();
          ctx.strokeStyle = "rgba(255, 218, 128, 0.85)";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(pos.x, pos.y + 4, 58, 32, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        const anchoredFrame = (path: string, fps: number, t: number) => {
          const ax = (meta?.anchor.x ?? 256) * obj.scale;
          const ay = (meta?.anchor.y ?? 300) * obj.scale;
          return drawStripFrame(ctx, path, t, fps, pos.x - ax, pos.y - ay, 512 * obj.scale, 512 * obj.scale);
        };
        if (obj.yardAnim) {
          drawYardState(ctx, obj, pos.x, pos.y, obj.scale, meta, yardOccupantChar, yardOccupant, state.timeSec);
        } else if (obj.id === "workbench" && catInWayWorkbench) {
          if (!anchoredFrame(BUILDING_ANIM.workbenchCat, 5.5, state.timeSec)) {
            const img = assets.getImage("assets/buildings/" + obj.spriteId + ".webp");
            if (img) drawAnchoredSprite(ctx, img, pos.x, pos.y, obj.scale, meta);
          }
        } else if (obj.id === "bed" && bedOccupied) {
          if (!anchoredFrame(BUILDING_ANIM.bed, 3, state.timeSec)) {
            const img = assets.getImage("assets/buildings/" + obj.spriteId + ".webp");
            if (img) drawAnchoredSprite(ctx, img, pos.x, pos.y, obj.scale, meta);
          }
        } else if (obj.id === "generator" && state.powerOn) {
          if (!anchoredFrame(BUILDING_ANIM.generator, 8, state.timeSec)) {
            const img = assets.getImage("assets/buildings/" + obj.spriteId + ".webp");
            if (img) drawAnchoredSprite(ctx, img, pos.x, pos.y, obj.scale, meta);
          }
        } else if (activeMultiLayerObj && activeMultiLayerObj.id === obj.id) {
          drawMultiLayerInteraction(ctx, obj, pos.x, pos.y, obj.scale, meta, state.character.animTime);
        } else {
          const img = assets.getImage(`assets/buildings/${obj.spriteId}.webp`);
          if (img) {
            if (obj.id === "workbench" && !workbenchPowered) {
              ctx.save();
              ctx.filter = "saturate(0.55) brightness(0.82)";
              drawAnchoredSprite(ctx, img, pos.x, pos.y, obj.scale, meta);
              ctx.restore();
            } else {
              drawAnchoredSprite(ctx, img, pos.x, pos.y, obj.scale, meta);
            }
          }
        }

        // Tydlig liten AV-markering om arbetsbänken är strömlös
        if (obj.id === "workbench" && !workbenchPowered) {
          ctx.save();
          ctx.font = "600 18px system-ui, -apple-system, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = "rgba(22, 26, 24, 0.78)";
          ctx.beginPath();
          ctx.roundRect(pos.x - 36, pos.y - 98, 72, 26, 13);
          ctx.fill();
          ctx.fillStyle = "#d4cbb8";
          ctx.fillText("⚡ AV", pos.x, pos.y - 85);
          ctx.restore();
        }
      },
    });
  }

  if (!activeMultiLayerObj && !femaleInYard && !catInWayWorkbench && !state.indoorCooking) {
    drawList.push({
      sortY: state.character.y,
      draw: () => drawCharacter(ctx, state.character),
    });
  }

  if (male && !maleInYard) {
    drawList.push({
      sortY: male.y,
      draw: () =>
        drawMaleNpc(ctx, male, state.activeDialogueNpcId === "erik", state.erikRoutineMode ?? "idle"),
    });
  }

  if (state.farmNpcs) {
    for (let i = 0; i < state.farmNpcs.length; i++) {
      const npc = state.farmNpcs[i];
      drawList.push({
        sortY: npc.y,
        draw: () =>
          drawWatercolorStripHuman(
            ctx,
            npc.stripPath,
            npc.fps,
            npc.x,
            npc.y,
            npc.facingLeft,
            npc.animTime,
            npc.phaseOffset,
            { label: npc.name, active: state.activeDialogueNpcId === npc.id }
          ),
      });
    }
  } else if (state.staticNpcs) {
    for (let i = 0; i < state.staticNpcs.length; i++) {
      const npc = state.staticNpcs[i];
      drawList.push({
        sortY: npc.y,
        draw: () =>
          drawWatercolorHuman(
            ctx,
            npc.spritePath,
            npc.x,
            npc.y,
            npc.facingLeft,
            "idle",
            state.timeSec,
            2.1 + i * 1.35,
            { label: npc.name, active: state.activeDialogueNpcId === npc.id }
          ),
      });
    }
  }

  if (state.pets) {
    const { dog, cat } = state.pets;
    drawList.push({
      sortY: dog.y,
      draw: () => drawDog(ctx, dog),
    });
    if (!catInWayWorkbench) {
      drawList.push({
        sortY: cat.y,
        draw: () => drawCat(ctx, cat),
      });
    }
  }

  drawList.sort((a, b) => a.sortY - b.sortY);
  for (const item of drawList) {
    item.draw();
  }

  // LAYER 6: Foreground Grass Tufts
  for (let i = 0; i < state.objects.length; i++) {
    const obj = state.objects[i];
    const pos = tileToWorld(obj.gx, obj.gy);
    const meta = assets.getBuildingMeta(obj.spriteId);
    drawForegroundGrassTufts(ctx, pos.x, pos.y, obj.scale, meta, i * 1.7 + 0.5);
  }

  // v8.5.3: Stämningsfullt nattljus + varmt lyktsken / vedspissken från mangårdsbyggnaden
  if (state.timeOfDay === "night") {
    ctx.save();
    ctx.fillStyle = "rgba(12, 20, 44, 0.48)";
    ctx.fillRect(0, 0, WORLD_SIZE, WORLD_SIZE);

    if (playFarmhouseAnim) {
      // Låt husets varma fönster och skorstensrök lysa igenom nattmörkret
      ctx.globalAlpha = 0.62;
      drawStripFrame(
        ctx,
        BUILDING_ANIM.farmhouse,
        state.timeSec,
        6,
        FARMHOUSE_DRAW.x,
        FARMHOUSE_DRAW.y,
        FARMHOUSE_DRAW.size,
        FARMHOUSE_DRAW.size
      );
      ctx.globalAlpha = 1;

      ctx.globalCompositeOperation = "screen";
      const glowCenters = [
        { x: 1385, y: 1030, r: 210 },
        { x: 1560, y: 1045, r: 190 },
      ];
      for (const g of glowCenters) {
        const pulse = 0.94 + Math.sin(state.timeSec * 3.1 + g.x) * 0.06;
        const grad = ctx.createRadialGradient(g.x, g.y, 12, g.x, g.y, g.r * pulse);
        grad.addColorStop(0, "rgba(255, 202, 110, 0.36)");
        grad.addColorStop(0.55, "rgba(255, 168, 76, 0.14)");
        grad.addColorStop(1, "rgba(255, 168, 76, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r * pulse, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  ctx.restore();
  ctx.restore();
}
