import React, { useEffect, useRef, useState } from "react";
import { assets } from "./assets";
import {
  BASE_SCENE_CONFIGS,
  CHARACTER_FOOT_RATIO,
  findScenePath,
  isPointWalkableInScene,
  pointInPolygon,
  TEST_PROP_MAP,
  TEST_PROP_TEMPLATES,
  type PlacedTestProp,
  type SceneKey,
} from "./baseScenes";
import {
  APT_25D_PRELOAD_PATHS,
  APT_25D_ZONES_BY_SCENE,
  getSceneMaxTier,
  makeAllAptTiers,
  makeInitialAptTiersMap,
  makeMixAptTiers,
  type ApartmentTier,
  type ApartmentTierState,
  type ApartmentZoneId,
  type AptSceneKey,
} from "./apartmentZones";

function isAptSceneKey(key: SceneKey): key is AptSceneKey {
  return key !== "farm-indoor";
}
import { WATERCOLOR_NPC_STRIPS, WATERCOLOR_NPC_STRIP_PATHS } from "./farmNpcs";
import type { NpcId } from "./npcDialogue";
import type { TimeOfDay, Vec2 } from "./types";

interface BaseExplorerCanvasProps {
  sceneKey: SceneKey;
  timeOfDay: TimeOfDay;
  screenshotMode: boolean;
  furnitureMode: boolean;
  showZoneOutlines?: boolean;
  showScaleInfo: boolean;
  zoom: number;
  onZoomChange: (z: number) => void;
  resetToken: number;
  onStatusChange: (msg: string) => void;
  onOpenNpcDialogue: (npcId: NpcId) => void;
}

interface LiveSceneNpc {
  id: NpcId;
  name: string;
  x: number;
  y: number;
  facingLeft: boolean;
  mode: "idle" | "walk" | "activity";
  modeTimer: number;
  animTime: number;
  phaseOffset: number;
  allowActivity: boolean;
  preferredNodes: string[];
  waypoints: Vec2[];
  nextAfterIdle: "walk" | "activity";
}

interface ScenePlayer {
  x: number;
  y: number;
  facingLeft: boolean;
  moving: boolean;
  waypoints: Vec2[];
  animTime: number;
}

interface ViewXform {
  scale: number;
  offsetX: number;
  offsetY: number;
}

const MIN_ZOOM = 0.85;
const MAX_ZOOM = 3.2;

function clampZoom(z: number): number {
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z));
}

function computeView(cw: number, ch: number, iw: number, ih: number, zoom: number, pan: Vec2): ViewXform {
  const fit = Math.min(cw / iw, ch / ih) * 0.96;
  const scale = fit * zoom;
  const offsetX = (cw - iw * scale) * 0.5 + pan.x;
  const offsetY = (ch - ih * scale) * 0.5 + pan.y;
  return { scale, offsetX, offsetY };
}

function screenToImage(sx: number, sy: number, v: ViewXform): Vec2 {
  return {
    x: (sx - v.offsetX) / v.scale,
    y: (sy - v.offsetY) / v.scale,
  };
}

function clampPan(pan: Vec2, zoom: number, w: number, h: number): Vec2 {
  const maxX = Math.max(120, w * 0.65 * Math.max(0.5, zoom - 0.5));
  const maxY = Math.max(120, h * 0.65 * Math.max(0.5, zoom - 0.5));
  return {
    x: Math.max(-maxX, Math.min(maxX, pan.x)),
    y: Math.max(-maxY, Math.min(maxY, pan.y)),
  };
}

function drawContactShadow(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, alpha = 0.34) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, rx * 0.1, x, y, rx);
  g.addColorStop(0, `rgba(16, 11, 7, ${alpha})`);
  g.addColorStop(0.65, `rgba(16, 11, 7, ${alpha * 0.45})`);
  g.addColorStop(1, "rgba(16, 11, 7, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCharacterStrip(
  ctx: CanvasRenderingContext2D,
  strip: HTMLImageElement | null,
  x: number,
  y: number,
  drawSize: number,
  facingLeft: boolean,
  fps: number,
  animTime: number,
  phaseOffset: number
) {
  if (!strip || strip.naturalHeight === 0) return;
  const frameSize = strip.naturalHeight;
  const frameCount = Math.max(1, Math.floor(strip.naturalWidth / frameSize));
  const frameIdx = Math.floor((animTime + phaseOffset) * fps) % frameCount;
  const sx = frameIdx * frameSize;

  drawContactShadow(ctx, x, y + drawSize * 0.015, drawSize * 0.21, drawSize * 0.075, 0.34);

  const footY = drawSize * CHARACTER_FOOT_RATIO;
  ctx.save();
  ctx.translate(x, y);
  if (facingLeft) ctx.scale(-1, 1);
  ctx.drawImage(
    strip,
    sx,
    0,
    frameSize,
    frameSize,
    -drawSize * 0.5,
    -footY,
    drawSize,
    drawSize
  );
  ctx.restore();
}

export default function BaseExplorerCanvas({
  sceneKey,
  timeOfDay,
  screenshotMode,
  furnitureMode,
  showZoneOutlines = false,
  showScaleInfo,
  zoom,
  onZoomChange,
  resetToken,
  onStatusChange,
  onOpenNpcDialogue,
}: BaseExplorerCanvasProps) {
  const scene = BASE_SCENE_CONFIGS[sceneKey];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imgReady, setImgReady] = useState(false);

  const panRef = useRef<Vec2>({ ...scene.defaultPan });
  const zoomRef = useRef<number>(zoom);
  zoomRef.current = zoom;

  const playerRef = useRef<ScenePlayer>({
    x: scene.playerSpawn.x,
    y: scene.playerSpawn.y,
    facingLeft: false,
    moving: false,
    waypoints: [],
    animTime: 0,
  });

  const npcsRef = useRef<LiveSceneNpc[]>([]);
  const tapMarkerRef = useRef<{ x: number; y: number; ttl: number } | null>(null);

  // Per-scene placed test furniture props
  const [propsByScene, setPropsByScene] = useState<Record<string, PlacedTestProp[]>>({});
  const [selectedPropUid, setSelectedPropUid] = useState<string | null>(null);
  const placedProps = propsByScene[sceneKey] ?? [];
  const placedPropsRef = useRef<PlacedTestProp[]>(placedProps);
  placedPropsRef.current = placedProps;
  const selectedPropUidRef = useRef<string | null>(selectedPropUid);
  selectedPropUidRef.current = selectedPropUid;

  // Per-apartment fixed-zone upgrade state (Bas=0, T1=1, T2=2), each initialized to Mix
  const [aptTiersByScene, setAptTiersByScene] = useState<Record<AptSceneKey, ApartmentTierState>>(makeInitialAptTiersMap);
  const aptTiersBySceneRef = useRef<Record<AptSceneKey, ApartmentTierState>>(aptTiersByScene);
  aptTiersBySceneRef.current = aptTiersByScene;
  const [activeAptZone, setActiveAptZone] = useState<ApartmentZoneId | null>(null);
  const activeAptZoneRef = useRef<ApartmentZoneId | null>(activeAptZone);
  activeAptZoneRef.current = activeAptZone;

  const showZoneOutlinesRef = useRef(showZoneOutlines);
  showZoneOutlinesRef.current = showZoneOutlines;
  const screenshotModeRef = useRef(screenshotMode);
  screenshotModeRef.current = screenshotMode;
  const timeOfDayRef = useRef(timeOfDay);
  timeOfDayRef.current = timeOfDay;

  // Pointer & drag state
  const pointersRef = useRef<Map<number, Vec2>>(new Map());
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    draggingPropUid: string | null;
    propGrabOffset: Vec2;
    startClient: Vec2;
    startPan: Vec2;
    pinchStartDist: number;
    pinchStartZoom: number;
  }>({
    active: false,
    moved: false,
    draggingPropUid: null,
    propGrabOffset: { x: 0, y: 0 },
    startClient: { x: 0, y: 0 },
    startPan: { x: 0, y: 0 },
    pinchStartDist: 0,
    pinchStartZoom: 1.15,
  });

  // Preload scene background, character strips, and test furniture sprites
  useEffect(() => {
    let alive = true;
    setImgReady(false);
    const paths = [
      scene.imagePath,
      ...WATERCOLOR_NPC_STRIP_PATHS,
      ...(isAptSceneKey(scene.key)
        ? APT_25D_PRELOAD_PATHS[scene.key]
        : TEST_PROP_TEMPLATES.map((t) => t.path)),
    ];
    assets.preload(paths).then(() => {
      if (alive) setImgReady(true);
    });
    return () => {
      alive = false;
    };
  }, [scene.imagePath]);

  // Reset player, NPCs, and camera whenever sceneKey or resetToken changes
  useEffect(() => {
    panRef.current = { ...scene.defaultPan };
    const initZoom =
      typeof window !== "undefined" && window.innerWidth <= 600 && scene.mobileDefaultZoom
        ? scene.mobileDefaultZoom
        : scene.defaultZoom;
    onZoomChange(initZoom);
    playerRef.current = {
      x: scene.playerSpawn.x,
      y: scene.playerSpawn.y,
      facingLeft: false,
      moving: false,
      waypoints: [],
      animTime: 0,
    };
    npcsRef.current = scene.npcs.map((seed, idx) => ({
      id: seed.id,
      name: seed.name,
      x: seed.x,
      y: seed.y,
      facingLeft: Boolean(seed.facingLeft),
      mode: seed.allowActivity && idx % 2 === 1 ? "activity" : "idle",
      modeTimer: 2.2 + idx * 1.15,
      animTime: 0,
      phaseOffset: idx * 0.43,
      allowActivity: seed.allowActivity,
      preferredNodes: seed.preferredNodes,
      waypoints: [],
      nextAfterIdle: idx % 2 === 0 ? "walk" : "activity",
    }));
    tapMarkerRef.current = null;
    setSelectedPropUid(null);
    setActiveAptZone(null);
    onStatusChange(
      isAptSceneKey(scene.key)
        ? `${scene.title} — tryck på ett rum/zon för att växla Bas / T1 / T2, eller på golvet för att gå.`
        : `${scene.title} — tryck på golvet för att gå, eller på en karaktär för att prata.`
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneKey, resetToken]);

  // Wheel zoom
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      const next = Number(clampZoom(zoomRef.current * factor).toFixed(2));
      zoomRef.current = next;
      onZoomChange(next);
    };
    canvas.addEventListener("wheel", onWheel, { passive: false });
    return () => canvas.removeEventListener("wheel", onWheel);
  }, [onZoomChange]);

  // Animation & rendering loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // 1) Update player movement
      const pl = playerRef.current;
      pl.animTime += dt;
      if (pl.waypoints.length > 0) {
        pl.moving = true;
        const target = pl.waypoints[0];
        const dx = target.x - pl.x;
        const dy = target.y - pl.y;
        const dist = Math.hypot(dx, dy);
        const stepDist = scene.walkSpeed * dt;
        if (Math.abs(dx) > 1.5) pl.facingLeft = dx < 0;
        if (dist <= stepDist + 2) {
          pl.x = target.x;
          pl.y = target.y;
          pl.waypoints.shift();
          if (pl.waypoints.length === 0) pl.moving = false;
        } else {
          pl.x += (dx / dist) * stepDist;
          pl.y += (dy / dist) * stepDist;
        }
      } else {
        pl.moving = false;
      }

      if (tapMarkerRef.current) {
        tapMarkerRef.current.ttl -= dt;
        if (tapMarkerRef.current.ttl <= 0) tapMarkerRef.current = null;
      }

      // 2) Update NPCs (room-aware stroll + idle + indoor/outdoor activity)
      const npcSpeed = scene.walkSpeed * 0.44;
      const nodeMap = new Map(scene.waypoints.map((n) => [n.id, n]));
      for (let i = 0; i < npcsRef.current.length; i++) {
        const npc = npcsRef.current[i];
        npc.animTime += dt;

        if (npc.mode === "walk") {
          if (npc.waypoints.length > 0) {
            const target = npc.waypoints[0];
            const dx = target.x - npc.x;
            const dy = target.y - npc.y;
            const dist = Math.hypot(dx, dy);
            const stepDist = npcSpeed * dt;
            if (Math.abs(dx) > 1.5) npc.facingLeft = dx < 0;
            if (dist <= stepDist + 2) {
              npc.x = target.x;
              npc.y = target.y;
              npc.waypoints.shift();
            } else {
              npc.x += (dx / dist) * stepDist;
              npc.y += (dy / dist) * stepDist;
            }
          } else {
            npc.mode = npc.allowActivity ? "activity" : "idle";
            npc.modeTimer = 3.2 + ((i * 1.1) % 2.4);
            npc.nextAfterIdle = "walk";
          }
        } else {
          npc.modeTimer -= dt;
          if (npc.modeTimer <= 0) {
            if (npc.mode === "idle" && npc.nextAfterIdle === "activity" && npc.allowActivity) {
              npc.mode = "activity";
              npc.modeTimer = 3.6 + ((i * 0.9) % 2.0);
              npc.nextAfterIdle = "walk";
            } else if (npc.mode === "activity") {
              npc.mode = "idle";
              npc.modeTimer = 2.4 + ((i * 0.8) % 1.8);
              npc.nextAfterIdle = "walk";
            } else {
              // Pick a waypoint from preferredNodes (or any node)
              const pool = npc.preferredNodes
                .map((id) => nodeMap.get(id))
                .filter((n): n is NonNullable<typeof n> => Boolean(n));
              const candidates = pool.length > 0 ? pool : scene.waypoints;
              const far = candidates.filter((n) => Math.hypot(n.x - npc.x, n.y - npc.y) > 28);
              const pickList = far.length > 0 ? far : candidates;
              if (pickList.length > 0) {
                const pick = pickList[Math.floor((now * 0.001 + i * 3.7) % pickList.length)];
                const jitterX = (((i * 37 + Math.floor(now / 1000)) % 25) - 12);
                const jitterY = (((i * 23 + Math.floor(now / 1000)) % 19) - 9);
                const dest = { x: pick.x + jitterX, y: pick.y + jitterY };
                npc.waypoints = findScenePath({ x: npc.x, y: npc.y }, dest, scene);
                npc.mode = "walk";
              } else {
                npc.mode = "idle";
                npc.modeTimer = 3.0;
              }
            }
          }
        }
      }

      // 3) Render canvas
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const bw = Math.max(1, Math.round(rect.width * dpr));
        const bh = Math.max(1, Math.round(rect.height * dpr));
        if (canvas.width !== bw || canvas.height !== bh) {
          canvas.width = bw;
          canvas.height = bh;
        }
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          const cw = rect.width;
          const ch = rect.height;

          // Rich warm background behind cutout floorplan
          ctx.fillStyle = timeOfDayRef.current === "night" ? "#0d1115" : "#151915";
          ctx.fillRect(0, 0, cw, ch);

          const v = computeView(cw, ch, scene.width, scene.height, zoomRef.current, panRef.current);

          ctx.save();
          ctx.translate(v.offsetX, v.offsetY);
          ctx.scale(v.scale, v.scale);

          const bgImg = assets.getImage(scene.imagePath);
          if (bgImg) {
            ctx.drawImage(bgImg, 0, 0, scene.width, scene.height);
          }

          // Bas 1 Lägenheten (2.5D full-tile: L-form, Central hall) — seamlessly merged whole-room patches
          if (isAptSceneKey(scene.key)) {
            const tiers = aptTiersBySceneRef.current[scene.key];
            const zoneList = APT_25D_ZONES_BY_SCENE[scene.key];
            for (const zone of zoneList) {
              const t = tiers[zone.id] ?? 0;
              if (t === 0) continue;
              const patch = t === 1 ? zone.t1Patch : t === 2 ? zone.t2Patch : zone.t3Patch;
              if (!patch) continue;
              const pImg = assets.getImage(patch.path);
              if (pImg) {
                ctx.drawImage(pImg, patch.x, patch.y, patch.w, patch.h);
              }
            }
          }

          // Subtle tap destination ring
          if (tapMarkerRef.current && !screenshotModeRef.current) {
            const tm = tapMarkerRef.current;
            const alpha = Math.max(0, Math.min(1, tm.ttl / 0.7));
            const r = 10 + (1 - alpha) * 18;
            ctx.save();
            ctx.strokeStyle = `rgba(245, 205, 118, ${alpha * 0.85})`;
            ctx.lineWidth = 2.5 / Math.max(0.5, v.scale);
            ctx.beginPath();
            ctx.ellipse(tm.x, tm.y, r, r * 0.56, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Depth-sorted render list: placed furniture props + NPCs + Player
          type DrawEntry = { y: number; draw: () => void };
          const entries: DrawEntry[] = [];

          for (const prop of placedPropsRef.current) {
            const tpl = TEST_PROP_MAP.get(prop.templateId);
            if (!tpl) continue;
            entries.push({
              y: prop.y,
              draw: () => {
                const img = assets.getImage(tpl.path);
                if (!img) return;
                const drawSize = scene.charDrawSize * tpl.scaleVsChar * prop.scaleMult;
                const footY = drawSize * tpl.footRatio;
                drawContactShadow(ctx, prop.x, prop.y + drawSize * 0.02, drawSize * 0.34, drawSize * 0.14, 0.28);
                ctx.drawImage(img, prop.x - drawSize * 0.5, prop.y - footY, drawSize, drawSize);
                if (selectedPropUidRef.current === prop.uid && !screenshotModeRef.current) {
                  ctx.save();
                  ctx.strokeStyle = "rgba(245, 200, 106, 0.9)";
                  ctx.lineWidth = 2.5 / Math.max(0.5, v.scale);
                  ctx.setLineDash([6, 4]);
                  ctx.beginPath();
                  ctx.ellipse(prop.x, prop.y, drawSize * 0.36, drawSize * 0.16, 0, 0, Math.PI * 2);
                  ctx.stroke();
                  ctx.restore();
                }
              },
            });
          }

          for (const npc of npcsRef.current) {
            const spec = WATERCOLOR_NPC_STRIPS[npc.id];
            const stripSpec =
              npc.mode === "walk"
                ? spec.walk
                : npc.mode === "activity" && npc.allowActivity
                  ? spec.activity
                  : spec.idle;
            entries.push({
              y: npc.y,
              draw: () => {
                const strip = assets.getImage(stripSpec.path);
                drawCharacterStrip(
                  ctx,
                  strip,
                  npc.x,
                  npc.y,
                  scene.charDrawSize,
                  npc.facingLeft,
                  stripSpec.fps,
                  npc.animTime,
                  npc.phaseOffset
                );
              },
            });
          }

          entries.push({
            y: pl.y,
            draw: () => {
              const pSpec = pl.moving
                ? WATERCOLOR_NPC_STRIPS.player.walk
                : WATERCOLOR_NPC_STRIPS.player.idle;
              const strip = assets.getImage(pSpec.path);
              drawCharacterStrip(
                ctx,
                strip,
                pl.x,
                pl.y,
                scene.charDrawSize,
                pl.facingLeft,
                pSpec.fps,
                pl.animTime,
                0
              );
            },
          });

          entries.sort((a, b) => a.y - b.y);
          for (const e of entries) e.draw();

          // Optional subtle architectural zone outlines & labels for Lägenheten (Zoner toggle)
          if (isAptSceneKey(scene.key) && showZoneOutlinesRef.current && !screenshotModeRef.current) {
            const tiers = aptTiersBySceneRef.current[scene.key];
            const drawZoneOverlay = (
              id: ApartmentZoneId,
              poly: Vec2[],
              labelPos: Vec2,
              shortLabel: string,
              tier: ApartmentTier
            ) => {
              const isSelected = activeAptZoneRef.current === id;
              ctx.save();
              ctx.beginPath();
              poly.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
              ctx.closePath();
              ctx.fillStyle = isSelected
                ? "rgba(245, 198, 98, 0.22)"
                : tier === 3
                  ? "rgba(104, 198, 232, 0.14)"
                  : tier === 2
                    ? "rgba(116, 196, 132, 0.12)"
                    : tier === 1
                      ? "rgba(245, 198, 98, 0.11)"
                      : "rgba(220, 210, 190, 0.08)";
              ctx.fill();
              ctx.strokeStyle = isSelected
                ? "rgba(255, 224, 138, 0.95)"
                : tier === 3
                  ? "rgba(128, 216, 245, 0.85)"
                  : tier === 2
                    ? "rgba(138, 218, 152, 0.8)"
                    : "rgba(245, 205, 118, 0.78)";
              ctx.lineWidth = (isSelected ? 2.8 : 1.8) / Math.max(0.5, v.scale);
              ctx.setLineDash([7 / Math.max(0.5, v.scale), 5 / Math.max(0.5, v.scale)]);
              ctx.stroke();
              ctx.setLineDash([]);

              // Compact warm pill label
              const tag = tier === 0 ? "Bas" : `T${tier}`;
              const text = `${shortLabel} · ${tag}`;
              const fontSize = Math.round(13 / Math.max(0.65, Math.min(1.2, v.scale)));
              ctx.font = `600 ${fontSize}px system-ui, -apple-system, sans-serif`;
              const tw = ctx.measureText(text).width;
              const padX = 8;
              const padY = 4;
              const bw = tw + padX * 2;
              const bh = fontSize + padY * 2;
              ctx.fillStyle = "rgba(24, 20, 16, 0.84)";
              ctx.beginPath();
              ctx.roundRect(labelPos.x - bw * 0.5, labelPos.y - bh * 0.5, bw, bh, 6);
              ctx.fill();
              ctx.strokeStyle = tier === 3 ? "rgba(128, 216, 245, 0.8)" : tier === 2 ? "rgba(138, 218, 152, 0.75)" : "rgba(245, 205, 118, 0.7)";
              ctx.lineWidth = 1.2 / Math.max(0.5, v.scale);
              ctx.stroke();
              ctx.fillStyle = "#f9f1de";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText(text, labelPos.x, labelPos.y + 0.5);
              ctx.restore();
            };

            for (const z of APT_25D_ZONES_BY_SCENE[scene.key]) {
              drawZoneOverlay(z.id, z.polygon, z.labelPos, z.shortLabel, tiers[z.id]);
            }
          }

          // Warm evening tint when Natt is toggled
          if (timeOfDayRef.current === "night") {
            ctx.save();
            ctx.fillStyle = "rgba(14, 24, 48, 0.34)";
            ctx.fillRect(0, 0, scene.width, scene.height);
            // Warm cozy lantern pool around player
            const lg = ctx.createRadialGradient(
              pl.x,
              pl.y - scene.charDrawSize * 0.4,
              10,
              pl.x,
              pl.y - scene.charDrawSize * 0.4,
              scene.charDrawSize * 2.1
            );
            lg.addColorStop(0, "rgba(255, 200, 110, 0.24)");
            lg.addColorStop(1, "rgba(255, 200, 110, 0)");
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(pl.x, pl.y - scene.charDrawSize * 0.4, scene.charDrawSize * 2.1, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          ctx.restore();
        }
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [scene]);

  const getPointerImageCoords = (clientX: number, clientY: number): Vec2 | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const v = computeView(rect.width, rect.height, scene.width, scene.height, zoomRef.current, panRef.current);
    return screenToImage(sx, sy, v);
  };

  const hitPlacedProp = (imgPt: Vec2): PlacedTestProp | null => {
    const list = [...placedPropsRef.current].sort((a, b) => b.y - a.y);
    for (const p of list) {
      const tpl = TEST_PROP_MAP.get(p.templateId);
      if (!tpl) continue;
      const drawSize = scene.charDrawSize * tpl.scaleVsChar * p.scaleMult;
      const footY = drawSize * tpl.footRatio;
      if (
        Math.abs(imgPt.x - p.x) <= drawSize * 0.36 &&
        imgPt.y >= p.y - footY * 0.9 &&
        imgPt.y <= p.y + drawSize * 0.08
      ) {
        return p;
      }
    }
    return null;
  };

  const hitNpc = (imgPt: Vec2): LiveSceneNpc | null => {
    const list = [...npcsRef.current].sort((a, b) => b.y - a.y);
    const hitW = scene.charDrawSize * 0.28;
    const hitH = scene.charDrawSize * 0.92;
    for (const npc of list) {
      if (
        Math.abs(imgPt.x - npc.x) <= hitW &&
        imgPt.y >= npc.y - hitH &&
        imgPt.y <= npc.y + scene.charDrawSize * 0.08
      ) {
        return npc;
      }
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pts = pointersRef.current;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pts.size === 1) {
      const imgPt = getPointerImageCoords(e.clientX, e.clientY);
      const hitProp = imgPt && furnitureMode ? hitPlacedProp(imgPt) : null;
      if (hitProp && imgPt) {
        setSelectedPropUid(hitProp.uid);
        dragRef.current = {
          active: true,
          moved: false,
          draggingPropUid: hitProp.uid,
          propGrabOffset: { x: hitProp.x - imgPt.x, y: hitProp.y - imgPt.y },
          startClient: { x: e.clientX, y: e.clientY },
          startPan: { ...panRef.current },
          pinchStartDist: 0,
          pinchStartZoom: zoomRef.current,
        };
      } else {
        dragRef.current = {
          active: true,
          moved: false,
          draggingPropUid: null,
          propGrabOffset: { x: 0, y: 0 },
          startClient: { x: e.clientX, y: e.clientY },
          startPan: { ...panRef.current },
          pinchStartDist: 0,
          pinchStartZoom: zoomRef.current,
        };
      }
    } else if (pts.size === 2) {
      const [a, b] = Array.from(pts.values());
      dragRef.current.draggingPropUid = null;
      dragRef.current.pinchStartDist = Math.hypot(b.x - a.x, b.y - a.y);
      dragRef.current.pinchStartZoom = zoomRef.current;
      dragRef.current.moved = true;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pts = pointersRef.current;
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pts.size === 2) {
      const [a, b] = Array.from(pts.values());
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      if (dragRef.current.pinchStartDist > 10) {
        const next = Number(
          clampZoom(dragRef.current.pinchStartZoom * (dist / dragRef.current.pinchStartDist)).toFixed(2)
        );
        zoomRef.current = next;
        onZoomChange(next);
      }
      return;
    }

    if (pts.size === 1 && dragRef.current.active) {
      const dx = e.clientX - dragRef.current.startClient.x;
      const dy = e.clientY - dragRef.current.startClient.y;
      if (Math.hypot(dx, dy) > 6) dragRef.current.moved = true;

      if (dragRef.current.draggingPropUid) {
        const imgPt = getPointerImageCoords(e.clientX, e.clientY);
        if (imgPt) {
          const uid = dragRef.current.draggingPropUid;
          const nx = Math.max(40, Math.min(scene.width - 40, imgPt.x + dragRef.current.propGrabOffset.x));
          const ny = Math.max(40, Math.min(scene.height - 40, imgPt.y + dragRef.current.propGrabOffset.y));
          setPropsByScene((prev) => ({
            ...prev,
            [sceneKey]: (prev[sceneKey] ?? []).map((p) => (p.uid === uid ? { ...p, x: nx, y: ny } : p)),
          }));
        }
      } else if (dragRef.current.moved) {
        const canvas = canvasRef.current;
        const w = canvas?.clientWidth ?? 800;
        const h = canvas?.clientHeight ?? 800;
        panRef.current = clampPan(
          {
            x: dragRef.current.startPan.x + dx,
            y: dragRef.current.startPan.y + dy,
          },
          zoomRef.current,
          w,
          h
        );
      }
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pts = pointersRef.current;
    const wasMoved = dragRef.current.moved;
    const wasDraggingProp = dragRef.current.draggingPropUid;
    const countBefore = pts.size;
    pts.delete(e.pointerId);

    if (pts.size === 0) {
      dragRef.current.active = false;
      dragRef.current.draggingPropUid = null;
      if (countBefore === 1 && !wasMoved && !wasDraggingProp) {
        const imgPt = getPointerImageCoords(e.clientX, e.clientY);
        if (imgPt) {
          // 1) Check NPC tap first (opens v8.5.8 dialogue card)
          const npc = hitNpc(imgPt);
          if (npc) {
            onOpenNpcDialogue(npc.id);
            onStatusChange(`💬 Pratar med ${npc.name} (${scene.title}).`);
            return;
          }
          // 2) Bas 1 Lägenheten (2.5D full-tile) — click directly on a room/balcony zone to step Base -> T1 -> T2
          if (isAptSceneKey(scene.key)) {
            const hitZone = findAptZoneAt(imgPt);
            if (hitZone && (showZoneOutlines || !isPointWalkableInScene(imgPt, scene))) {
              cycleAptZone(hitZone);
              return;
            }
          }
          // 2b) Other bases (Bondgården indoor) — check prop selection in furniture mode
          if (scene.baseId !== "apt" && scene.baseId !== "house" && furnitureMode) {
            const prop = hitPlacedProp(imgPt);
            if (prop) {
              setSelectedPropUid(prop.uid);
              return;
            }
          }
          // 3) Walk player along room-aware path
          const path = findScenePath(
            { x: playerRef.current.x, y: playerRef.current.y },
            imgPt,
            scene
          );
          playerRef.current.waypoints = path;
          const dest = path[path.length - 1] ?? imgPt;
          tapMarkerRef.current = { x: dest.x, y: dest.y, ttl: 0.7 };
        }
      }
    } else if (pts.size === 1) {
      const [rem] = Array.from(pts.values());
      dragRef.current.startClient = { ...rem };
      dragRef.current.startPan = { ...panRef.current };
      dragRef.current.moved = true;
    }
  };

  const findAptZoneAt = (imgPt: Vec2): ApartmentZoneId | null => {
    if (isAptSceneKey(scene.key)) {
      for (const z of APT_25D_ZONES_BY_SCENE[scene.key]) {
        if (pointInPolygon(imgPt, z.polygon)) return z.id;
      }
    }
    return null;
  };

  const getAptZoneMeta = (key: AptSceneKey, zoneId: ApartmentZoneId) => {
    return APT_25D_ZONES_BY_SCENE[key].find((z) => z.id === zoneId)!;
  };

  const cycleAptZone = (zoneId: ApartmentZoneId) => {
    if (!isAptSceneKey(scene.key)) return;
    const aptKey = scene.key;
    setActiveAptZone(zoneId);
    setAptTiersByScene((prev) => {
      const cur = prev[aptKey];
      const meta = getAptZoneMeta(aptKey, zoneId);
      const maxTier = meta.maxTier ?? 2;
      const nextTier = (((cur[zoneId] ?? 0) + 1) % (maxTier + 1)) as ApartmentTier;
      const tierTag = nextTier === 0 ? "Bas" : `Tier ${nextTier}`;
      onStatusChange(`${meta.icon} ${meta.label}: ${tierTag} — ${meta.tierNames[nextTier] ?? tierTag}`);
      return {
        ...prev,
        [aptKey]: { ...cur, [zoneId]: nextTier },
      };
    });
  };

  const applyAptMix = () => {
    if (!isAptSceneKey(scene.key)) return;
    const aptKey = scene.key;
    setAptTiersByScene((prev) => ({ ...prev, [aptKey]: makeMixAptTiers(aptKey) }));
    setActiveAptZone(null);
    const maxT = getSceneMaxTier(aptKey);
    onStatusChange(
      maxT >= 3
        ? `🌾 ${scene.title} — Mix: Bas, T1, T2 och T3 samtidigt.`
        : `🏠 ${scene.title} — Mix: Bas (bröte), T1 och T2 samtidigt.`
    );
  };

  const applyAptPreset = (tier: ApartmentTier) => {
    if (!isAptSceneKey(scene.key)) return;
    const aptKey = scene.key;
    setAptTiersByScene((prev) => ({ ...prev, [aptKey]: makeAllAptTiers(tier, aptKey) }));
    setActiveAptZone(null);
    const maxT = getSceneMaxTier(aptKey);
    const label =
      tier === 0
        ? "Bas"
        : tier === 1
          ? "Tier 1 (grundutbyggd)"
          : tier === 2
            ? maxT >= 3
              ? "Tier 2 (utbyggd)"
              : "Tier 2 (fullt utbyggd)"
            : "Tier 3 (fullt utbyggd)";
    onStatusChange(`${maxT >= 3 ? "🌾" : "🏠"} ${scene.title} satt till ${label}.`);
  };

  const addProp = (templateId: string) => {
    const tpl = TEST_PROP_MAP.get(templateId);
    if (!tpl) return;
    const uid = `${templateId}-${Date.now()}-${Math.floor(Math.random() * 999)}`;
    const pl = playerRef.current;
    const offset = ((placedProps.length % 4) - 1.5) * 32;
    const nextProp: PlacedTestProp = {
      uid,
      templateId,
      x: Math.max(80, Math.min(scene.width - 80, pl.x + 55 + offset)),
      y: Math.max(80, Math.min(scene.height - 80, pl.y + 18)),
      scaleMult: 1.0,
    };
    setPropsByScene((prev) => ({
      ...prev,
      [sceneKey]: [...(prev[sceneKey] ?? []), nextProp],
    }));
    setSelectedPropUid(uid);
    onStatusChange(`🪑 Placerade ${tpl.label} — dra den på golvet för att testa skala & skugga.`);
  };

  const adjustSelectedScale = (delta: number) => {
    if (!selectedPropUid) return;
    setPropsByScene((prev) => ({
      ...prev,
      [sceneKey]: (prev[sceneKey] ?? []).map((p) =>
        p.uid === selectedPropUid
          ? { ...p, scaleMult: Math.max(0.5, Math.min(1.8, Number((p.scaleMult + delta).toFixed(2)))) }
          : p
      ),
    }));
  };

  const removeSelectedProp = () => {
    if (!selectedPropUid) return;
    setPropsByScene((prev) => ({
      ...prev,
      [sceneKey]: (prev[sceneKey] ?? []).filter((p) => p.uid !== selectedPropUid),
    }));
    setSelectedPropUid(null);
  };

  const clearSceneProps = () => {
    setPropsByScene((prev) => ({ ...prev, [sceneKey]: [] }));
    setSelectedPropUid(null);
    onStatusChange("Rensade testmöblerna i rummet.");
  };

  const ratioPct = Math.round((scene.playerVisiblePx / scene.doorwayPx) * 100);
  const selectedProp = placedProps.find((p) => p.uid === selectedPropUid) ?? null;

  return (
    <div className="explorer-wrap">
      <canvas
        ref={canvasRef}
        className="stage-canvas"
        style={{ touchAction: "none" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        data-testid="explorer-canvas"
      />

      {!imgReady && <div className="loading-badge">Laddar {scene.title}…</div>}

      {showScaleInfo && !screenshotMode && (
        <div className="scale-badge" data-testid="scale-badge">
          📏 Dörr {scene.doorwayPx} px · Spelare {scene.playerVisiblePx} px ({ratioPct}%)
        </div>
      )}

      {isAptSceneKey(scene.key) && !screenshotMode && (() => {
        const aptKey = scene.key;
        const zoneList = APT_25D_ZONES_BY_SCENE[aptKey];
        const tiers = aptTiersByScene[aptKey];
        const mixTiers = makeMixAptTiers(aptKey);
        const sceneMaxTier = getSceneMaxTier(aptKey);
        const presetTiers: ApartmentTier[] = sceneMaxTier >= 3 ? [0, 1, 2, 3] : [0, 1, 2];
        return (
          <div className="apt-zones-dock" data-testid="apt-zones-dock">
            <div className="apt-zones-row">
              <div className="apt-preset-group" role="group" aria-label="Uppgraderingsnivå">
                {presetTiers.map((t) => {
                  const allMatch = zoneList.every((z) => tiers[z.id] === Math.min(t, z.maxTier ?? 2));
                  return (
                    <button
                      key={t}
                      type="button"
                      className={`apt-preset-btn ${allMatch ? "apt-preset-btn-active" : ""}`}
                      onClick={() => applyAptPreset(t)}
                      data-testid={`apt-preset-t${t}`}
                    >
                      {t === 0 ? "Bas" : `T${t}`}
                    </button>
                  );
                })}
                <button
                  type="button"
                  className={`apt-preset-btn ${zoneList.every((z) => tiers[z.id] === mixTiers[z.id]) ? "apt-preset-btn-active" : ""}`}
                  onClick={applyAptMix}
                  data-testid="apt-preset-mix"
                >
                  Mix
                </button>
              </div>
              <span className="apt-dock-sep" aria-hidden="true" />
              {zoneList.map((z) => {
                const t = tiers[z.id];
                return (
                  <button
                    key={z.id}
                    type="button"
                    className={`apt-zone-pill ${activeAptZone === z.id ? "apt-zone-pill-selected" : ""}`}
                    onClick={() => cycleAptZone(z.id)}
                    title={`${z.label}: ${z.tierNames[t]} (tryck för att byta nivå)`}
                    data-testid={`apt-zone-${z.id}`}
                  >
                    <span className="apt-zone-icon">{z.icon}</span>
                    <span className="apt-zone-name">{z.shortLabel}</span>
                    <span className={`apt-tier-badge apt-tier-${t}`}>{t === 0 ? "Bas" : `T${t}`}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })()}

      {!isAptSceneKey(scene.key) && furnitureMode && !screenshotMode && (
        <div className="furniture-dock" data-testid="furniture-dock">
          {selectedProp && (
            <div className="furniture-selected-bar">
              <span>
                Vald: <strong>{TEST_PROP_MAP.get(selectedProp.templateId)?.label}</strong> ({Math.round(selectedProp.scaleMult * 100)}%)
              </span>
              <div className="furniture-selected-actions">
                <button type="button" className="mini-chip" onClick={() => adjustSelectedScale(-0.08)}>
                  −
                </button>
                <button type="button" className="mini-chip" onClick={() => adjustSelectedScale(0.08)}>
                  +
                </button>
                <button type="button" className="mini-chip mini-chip-danger" onClick={removeSelectedProp}>
                  ✕
                </button>
              </div>
            </div>
          )}
          <div className="furniture-row">
            {TEST_PROP_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                className="dock-btn"
                onClick={() => addProp(tpl.id)}
                data-testid={`add-prop-${tpl.id}`}
              >
                <span className="dock-icon">{tpl.icon}</span>
                <span>{tpl.label}</span>
              </button>
            ))}
            {placedProps.length > 0 && (
              <button
                type="button"
                className="dock-btn dock-btn-subtle"
                onClick={clearSceneProps}
                data-testid="clear-props-btn"
              >
                <span className="dock-icon">🗑️</span>
                <span>Rensa ({placedProps.length})</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
