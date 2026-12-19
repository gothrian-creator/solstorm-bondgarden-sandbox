import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { assets } from "./assets";
import { ANIM_GROUPS, ANIMATIONS, groupLabel, type AnimEntry } from "./animationCatalog";

type Speed = 0.5 | 1 | 1.5;
const SPEEDS: Speed[] = [0.5, 1, 1.5];

/** Räknar ut rutstorlek och antal rutor från bildens riktiga mått. */
export function measureStrip(img: HTMLImageElement): { frameW: number; frameH: number; frames: number } {
  const frameH = img.naturalHeight;
  // Remsorna har kvadratiska rutor (t.ex. 1024×256 = 4 × 256×256).
  const frameW = frameH;
  const frames = Math.max(1, Math.round(img.naturalWidth / frameW));
  return { frameW, frameH, frames };
}

interface Props {
  onClose: () => void;
}

export default function AnimationShowcase({ onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<Speed>(1);
  const [withFurniture, setWithFurniture] = useState(true);
  const [frameUI, setFrameUI] = useState(0);
  const [framesUI, setFramesUI] = useState(4);
  const [loadedTick, setLoadedTick] = useState(0);

  const entry: AnimEntry = ANIMATIONS[index];
  const total = ANIMATIONS.length;

  const playRef = useRef({ playing, speed, frame: 0, acc: 0, index, withFurniture });
  playRef.current.playing = playing;
  playRef.current.speed = speed;
  playRef.current.index = index;
  playRef.current.withFurniture = withFurniture;

  // Ladda alla remsor + möbellager en gång
  useEffect(() => {
    const paths: string[] = [];
    for (const a of ANIMATIONS) {
      paths.push(a.path);
      if (a.sleep) {
        paths.push(a.sleep.furniture.back, a.sleep.furniture.front);
      }
      if (a.yard) {
        paths.push(a.yard.back, a.yard.front, a.yard.female, a.yard.male);
      }
      if (a.building) {
        paths.push(a.building.back, a.building.front, a.building.fx);
      }
    }
    let active = true;
    assets.preload(paths).then(() => {
      if (active) setLoadedTick((t) => t + 1);
    });
    return () => {
      active = false;
    };
  }, []);

  const goTo = useCallback((next: number) => {
    const n = ANIMATIONS.length;
    const i = ((next % n) + n) % n;
    setIndex(i);
    playRef.current.frame = 0;
    playRef.current.acc = 0;
    setFrameUI(0);
    setWithFurniture(true);
  }, []);

  const stepFrame = useCallback((dir: 1 | -1) => {
    setPlaying(false);
    const img = assets.getImage(ANIMATIONS[playRef.current.index].path);
    const frames = img ? measureStrip(img).frames : 4;
    const f = (playRef.current.frame + dir + frames) % frames;
    playRef.current.frame = f;
    playRef.current.acc = 0;
    setFrameUI(f);
  }, []);

  // Renderloop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let lastReportedFrame = -1;
    let lastReportedFrames = -1;

    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const st = playRef.current;
      const a = ANIMATIONS[st.index];
      const img = assets.getImage(a.path);
      const m = img ? measureStrip(img) : { frameW: 256, frameH: 256, frames: 4 };

      if (st.playing && img) {
        st.acc += dt * a.fps * st.speed;
        while (st.acc >= 1) {
          st.acc -= 1;
          st.frame = (st.frame + 1) % m.frames;
        }
      }
      if (st.frame >= m.frames) st.frame = 0;
      if (st.frame !== lastReportedFrame) {
        lastReportedFrame = st.frame;
        setFrameUI(st.frame);
      }
      if (m.frames !== lastReportedFrames && img) {
        lastReportedFrames = m.frames;
        setFramesUI(m.frames);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const rect = canvas.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const h = Math.max(1, Math.round(rect.height));
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          drawPreview(ctx, w, h, a, st.frame, st.withFurniture);
          canvas.dataset.animId = a.id;
          canvas.dataset.frame = String(st.frame);
          canvas.dataset.frames = String(m.frames);
          canvas.dataset.loaded = img ? "1" : "0";
          canvas.dataset.naturalWidth = String(img?.naturalWidth ?? 0);
          canvas.dataset.playing = st.playing ? "1" : "0";
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [loadedTick]);

  const hasLayers = !!entry.sleep || !!entry.building;
  const layerLabel = entry.building ? `🏠 Med ${entry.building.label} (+FX)` : "🛏️ Med möbel";
  const group = groupLabel(entry.group);

  const grouped = useMemo(
    () => ANIM_GROUPS.map((g) => ({ ...g, items: ANIMATIONS.map((a, i) => ({ a, i })).filter((x) => x.a.group === g.id) })),
    []
  );

  return (
    <div className="anim-view" data-testid="anim-view">
      <header className="top-bar anim-top">
        <button type="button" className="chip anim-back" onClick={onClose} data-testid="anim-back">
          ← Bondgården
        </button>
        <div className="anim-title">Alla Animationer</div>
        <div className="anim-counter" data-testid="anim-counter">
          {index + 1} / {total}
        </div>
      </header>

      <div className="anim-stage">
        <canvas ref={canvasRef} className="anim-canvas" data-testid="anim-canvas" />
        <div className="anim-caption">
          <div className="anim-name" data-testid="anim-name">
            {entry.name}
          </div>
          <div className="anim-meta">
            {group} · Ruta {frameUI + 1} av {framesUI}
            {playing ? "" : " · Pausad"}
          </div>
        </div>
      </div>

      <div className="anim-controls">
        <div className="anim-row">
          <button type="button" className="abtn" onClick={() => goTo(index - 1)} data-testid="anim-prev">
            ◀ Föregående
          </button>
          <button
            type="button"
            className={`abtn abtn-play ${playing ? "" : "abtn-on"}`}
            onClick={() => setPlaying((p) => !p)}
            data-testid="anim-play"
          >
            {playing ? "❚❚ Pausa" : "▶ Spela"}
          </button>
          <button type="button" className="abtn" onClick={() => goTo(index + 1)} data-testid="anim-next">
            Nästa ▶
          </button>
        </div>

        <div className="anim-row">
          <button type="button" className="abtn" onClick={() => stepFrame(-1)} data-testid="anim-frame-prev">
            ◀ Ruta
          </button>
          <button type="button" className="abtn" onClick={() => stepFrame(1)} data-testid="anim-frame-next">
            Ruta ▶
          </button>
          <div className="anim-speed" role="group" aria-label="Hastighet">
            <span className="anim-speed-label">Hastighet</span>
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                className={`abtn abtn-speed ${speed === s ? "abtn-on" : ""}`}
                onClick={() => setSpeed(s)}
                data-testid={`anim-speed-${String(s).replace(".", "_")}`}
              >
                {String(s).replace(".", ",")}×
              </button>
            ))}
          </div>
        </div>

        {hasLayers && (
          <div className="anim-row anim-row-toggle">
            <button
              type="button"
              className={`abtn ${withFurniture ? "abtn-on" : ""}`}
              onClick={() => setWithFurniture(true)}
              data-testid="anim-with-furniture"
            >
              {layerLabel}
            </button>
            <button
              type="button"
              className={`abtn ${!withFurniture ? "abtn-on" : ""}`}
              onClick={() => setWithFurniture(false)}
              data-testid="anim-char-only"
            >
              🧍 Bara karaktär
            </button>
          </div>
        )}
      </div>

      <div className="anim-picker" data-testid="anim-picker">
        {grouped.map((g) => (
          <div className="anim-group" key={g.id}>
            <div className="anim-group-label">
              {g.icon} {g.label}
            </div>
            <div className="anim-chips">
              {g.items.map(({ a, i }) => (
                <button
                  key={a.id}
                  type="button"
                  className={`anim-chip ${i === index ? "anim-chip-on" : ""}`}
                  onClick={() => goTo(i)}
                  data-testid={`anim-chip-${a.id}`}
                  data-anim-index={i}
                >
                  {a.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function drawNeutralGround(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#b9b3a6");
  g.addColorStop(1, "#9d978a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Lugn, neutral markplatta (isometrisk romb) så fötter och skuggor syns tydligt
  const cx = w * 0.5;
  const cy = h * 0.8;
  const rx = Math.min(w * 0.42, h * 0.62);
  const ry = rx * 0.42;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx, cy - ry);
  ctx.lineTo(cx + rx, cy);
  ctx.lineTo(cx, cy + ry);
  ctx.lineTo(cx - rx, cy);
  ctx.closePath();
  ctx.fillStyle = "#cfc8b8";
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "rgba(70, 62, 50, 0.35)";
  ctx.stroke();
  ctx.restore();
}

function drawContactShadow(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number) {
  ctx.save();
  const grad = ctx.createRadialGradient(x, y, 1, x, y, rx);
  grad.addColorStop(0, "rgba(20, 14, 8, 0.42)");
  grad.addColorStop(0.6, "rgba(20, 14, 8, 0.2)");
  grad.addColorStop(1, "rgba(20, 14, 8, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, rx * 0.38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPreview(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  a: AnimEntry,
  frame: number,
  withFurniture: boolean
) {
  drawNeutralGround(ctx, w, h);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  const cx = w * 0.5;
  const groundY = h * 0.8;

  if (a.sleep) {
    const furn = a.sleep.furniture;
    // Möbeln är 512×512; karaktärslagret är ritat i samma koordinater (256-ruta uppskalad ×2).
    const size = Math.min(w * 0.94, h * 0.94);
    const dx = cx - size / 2;
    const dy = h * 0.5 - size / 2;

    let charEntry: AnimEntry | undefined;
    if (a.sleep.kind === "furniture") charEntry = a;
    else if (!withFurniture && a.sleep.charOnlyId) charEntry = ANIMATIONS.find((x) => x.id === a.sleep!.charOnlyId);

    if (a.sleep.kind === "baked" && withFurniture) {
      const img = assets.getImage(a.path);
      if (!img) return;
      const m = measureStrip(img);
      drawContactShadow(ctx, cx, dy + size * 0.8, size * 0.42);
      ctx.drawImage(img, (frame % m.frames) * m.frameW, 0, m.frameW, m.frameH, dx, dy, size, size);
      return;
    }

    const showFurniture = withFurniture;
    const back = assets.getImage(furn.back);
    const front = assets.getImage(furn.front);
    const charImg = charEntry ? assets.getImage(charEntry.path) : null;

    if (showFurniture) drawContactShadow(ctx, cx, dy + size * 0.8, size * 0.42);
    if (showFurniture && back) ctx.drawImage(back, dx, dy, size, size);
    if (charImg) {
      const m = measureStrip(charImg);
      // Samma ruta som i spelet: karaktärslagret följer animationens egen ruta.
      const f = frame % m.frames;
      ctx.drawImage(charImg, f * m.frameW, 0, m.frameW, m.frameH, dx, dy, size, size);
    }
    if (showFurniture && front) ctx.drawImage(front, dx, dy, size, size);
    return;
  }

  if (a.yard && withFurniture) {
    const size = Math.min(w * 0.94, h * 0.94);
    const scale = size / 512;
    const dx = cx - size / 2;
    const dy = h * 0.5 - size / 2;
    // v8.3.2: bakgrundsloop med rörliga höns + riktig figur som sköter hönsen + främre staketet.
    const back = assets.getImage(a.yard.back);
    const front = assets.getImage(a.yard.front);
    const fem = assets.getImage(a.yard.female);
    drawContactShadow(ctx, cx, dy + size * 0.8, size * 0.42);
    if (back) {
      const n = Math.max(1, Math.floor(back.naturalWidth / 512));
      const f = Math.floor(frame * (6 / Math.max(1, a.fps))) % n;
      ctx.drawImage(back, f * 512, 0, 512, 512, dx, dy, size, size);
    }
    if (fem) {
      const n = Math.max(1, Math.floor(fem.naturalWidth / 256));
      const f = frame % n;
      const csize = 112 * (scale / 0.42);
      const fx = dx + 280 * scale;
      const fy = dy + 400 * scale;
      ctx.drawImage(fem, f * 256, 0, 256, 256, fx - csize * 0.5, fy - csize * 0.92, csize, csize);
    }
    if (front) ctx.drawImage(front, dx, dy, size, size);
    return;
  }

  if (a.building && withFurniture) {
    const b = a.building;
    const size = Math.min(w * 0.94, h * 0.94);
    const scale = size / 512;
    const dx = cx - size / 2;
    const dy = h * 0.5 - size / 2;

    const back = assets.getImage(b.back);
    const front = assets.getImage(b.front);
    const fx = assets.getImage(b.fx);
    const charImg = assets.getImage(a.path);

    drawContactShadow(ctx, cx, dy + size * 0.8, size * 0.42);
    if (back) ctx.drawImage(back, dx, dy, size, size);
    if (charImg) {
      const m = measureStrip(charImg);
      const f = frame % m.frames;
      const cw = 256 * b.cscale * scale;
      const ch = 256 * b.cscale * scale;
      const footX = dx + b.cx * scale;
      const footY = dy + b.cy * scale;
      ctx.save();
      ctx.translate(footX, footY);
      if (b.flip) ctx.scale(-1, 1);
      ctx.drawImage(charImg, f * m.frameW, 0, m.frameW, m.frameH, -cw * 0.5, -ch * 0.92, cw, ch);
      ctx.restore();
    }
    if (front) ctx.drawImage(front, dx, dy, size, size);
    if (fx) {
      const fxFrames = Math.max(1, Math.floor(fx.naturalWidth / 512));
      const fxf = frame % fxFrames;
      ctx.drawImage(fx, fxf * 512, 0, 512, 512, dx, dy, size, size);
    }
    return;
  }

  const img = assets.getImage(a.path);
  if (!img) return;
  const m = measureStrip(img);
  // Stående karaktär: fötterna ligger på ca 96 % av rutans höjd.
  const size = Math.min(h * 0.86, w * 0.9);
  const footFrac = 0.955;
  const dx = cx - size / 2;
  const dy = groundY - size * footFrac;
  drawContactShadow(ctx, cx, groundY + 1, size * 0.24);
  ctx.drawImage(img, (frame % m.frames) * m.frameW, 0, m.frameW, m.frameH, dx, dy, size, size);
}
