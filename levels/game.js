import * as THREE from "three";

// Viewport sync (Galaxy Tab / Brave visualViewport fix)
function syncViewportHeight() {
  const h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  document.documentElement.style.setProperty("--vvh", Math.floor(h) + "px");
}
syncViewportHeight();
window.addEventListener("resize", syncViewportHeight);
window.addEventListener("orientationchange", () => setTimeout(syncViewportHeight, 120));
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", syncViewportHeight);
  window.visualViewport.addEventListener("scroll", syncViewportHeight);
}

// Persistent Progress State (Fixed Hand Unlocks & Upgrades — NO deck drawing)
const STORAGE_KEY = "solstorm_levels_v4";
const BASE_HAND_IDS = [
  "adv", "sneak", "retreat", "hunker", "melee", "ranged", "distract", "bandage", "rest",
];

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p.run === "number") {
        return {
          run: p.run || 1,
          unlocked: Array.isArray(p.unlocked) ? p.unlocked : [],
          maxStaminaBonus: p.maxStaminaBonus || 0,
          regenBonus: p.regenBonus || 0,
          maxHpBonus: p.maxHpBonus || 0,
        };
      }
    }
  } catch {}
  return { run: 1, unlocked: [], maxStaminaBonus: 0, regenBonus: 0, maxHpBonus: 0 };
}

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saveState)); } catch {}
}

let saveState = loadSave();

// Action Card Catalog (Stamina-based, always available & auto-refreshes every turn)
const CARD_DEFS = {
  adv:       { id: "adv",       cost: 2, name: "Advance",    meta: "1-2 → · Fast",     kind: "move",     speed: 8.8, noise: 9,  vis: 1.35, anim: "walk",   cls: "" },
  sneak:     { id: "sneak",     cost: 1, name: "Sneak",      meta: "1 step · Quiet",   kind: "move",     speed: 5.0, noise: 0,  vis: 0.48, anim: "sneak",  cls: "" },
  retreat:   { id: "retreat",   cost: 1, name: "Retreat",    meta: "Back/Row · Safe",  kind: "move",     speed: 6.6, noise: 3,  vis: 0.72, anim: "walk",   cls: "" },
  hunker:    { id: "hunker",    cost: 0, name: "Hunker",     meta: "Cover · +1 ⚡",     kind: "hunker",   speed: 5.5, noise: 0,  vis: 0.2,  anim: "crouch", cls: "util", oncePerTurn: true },
  melee:     { id: "melee",     cost: 2, name: "Melee",      meta: "1 node · 2 dmg",   kind: "combat",   range: 1, dmg: 2, noise: 6, anim: "melee", cls: "combat" },
  ranged:    { id: "ranged",    cost: 1, name: "Ranged",     meta: "2 nodes · 1 dmg",  kind: "combat",   range: 2, dmg: 1, noise: 8, anim: "melee", cls: "combat" },
  distract:  { id: "distract",  cost: 1, name: "Distract",   meta: "Throw can · Lure", kind: "distract", range: 3, cls: "util" },
  bandage:   { id: "bandage",   cost: 1, name: "Bandage",    meta: "Heal +1 ♥",        kind: "heal",     heal: 1, cls: "util" },
  rest:      { id: "rest",      cost: 0, name: "Rest",       meta: "+3 ⚡ Stamina",     kind: "rest",     restore: 3, cls: "rest", oncePerTurn: true },
  // Unlockable action cards
  quietstep: { id: "quietstep", cost: 1, name: "Quiet Step", meta: "1-2 → · Silent",   kind: "move",     speed: 6.2, noise: 0,  vis: 0.35, anim: "sneak",  cls: "" },
  sprint:    { id: "sprint",    cost: 2, name: "Sprint",     meta: "Up to 3 → Burst",  kind: "move",     speed: 10.5, noise: 11, vis: 1.5, anim: "walk",   cls: "" },
};

function getFixedHandIds() {
  return [...BASE_HAND_IDS, ...saveState.unlocked.filter(id => CARD_DEFS[id])];
}
function getMaxStamina() { return 6 + (saveState.maxStaminaBonus || 0); }
function getCompanionMaxStamina() { return 5 + (saveState.maxStaminaBonus || 0); }
function getMaxHp() { return 3 + (saveState.maxHpBonus || 0); }
function getBaseRegen() { return 2 + (saveState.regenBonus || 0); }

// Level Grid (9 cols x 3 rows, left -> right)
const COLS = 9;
const ROWS = 3;
const COL_X = [-24.0, -18.0, -12.0, -6.0, 0.0, 6.0, 12.0, 18.0, 24.0];
const ROW_Z = [-2.2, 1.4, 5.0];
const BLOCKED_NODES = new Set(["1,2", "4,1"]); // 3D Car blocks (1,2), 3D Overturned Shelf blocks (4,1)

const NODES = [];
const NODE_MAP = new Map();
for (let c = 0; c < COLS; c++) {
  for (let r = 0; r < ROWS; r++) {
    const key = c + "," + r;
    const node = {
      col: c, row: r, key, x: COL_X[c], z: ROW_Z[r],
      blocked: BLOCKED_NODES.has(key),
      isExit: c === COLS - 1 && r === 1,
      cover: 0, // 0 none, 1 half cover, 2 full cover
      zone: c <= 1 ? "Car Park" : c <= 6 ? "Lindqvists Matmarknad" : "Loading Dock",
    };
    NODES.push(node);
    NODE_MAP.set(key, node);
  }
}
const getNode = (c, r) => NODE_MAP.get(c + "," + r) || null;
const isPassable = (c, r) => { const n = getNode(c, r); return Boolean(n && !n.blocked); };

// 3D Props (real 3D meshes with P&F watercolor textures + dark sepia ink edges)
// cover: 1 = half cover (low), 2 = full cover (tall)
const PROPS = [
  { id: "car",        kind: "car",        x: -18.0, z:  5.0, w: 3.3, d: 1.8, h: 1.55, cover: 2, blocksLos: true },
  { id: "trolley",    kind: "trolley",    x: -10.2, z:  1.4, w: 1.4, d: 0.95, h: 1.15, cover: 1, blocksLos: false },
  { id: "shelf-nw",   kind: "shelf",      x:  -9.2, z: -2.2, w: 2.1, d: 0.95, h: 2.15, cover: 2, blocksLos: true },
  { id: "shelf-mid",  kind: "shelf",      x:  -3.2, z:  1.6, w: 2.1, d: 0.95, h: 2.15, cover: 2, blocksLos: true },
  { id: "overturned", kind: "overturned", x:   0.0, z:  1.4, w: 2.4, d: 1.5, h: 1.15, cover: 2, blocksLos: true },
  { id: "shelf-ne",   kind: "shelf",      x:   3.0, z: -2.2, w: 2.1, d: 0.95, h: 2.15, cover: 2, blocksLos: true },
  { id: "freezer",    kind: "freezer",    x:   3.0, z:  5.0, w: 2.4, d: 1.2, h: 1.08, cover: 1, blocksLos: false },
  { id: "checkout",   kind: "checkout",   x:   8.8, z:  1.6, w: 2.4, d: 1.25, h: 1.22, cover: 1, blocksLos: true },
  { id: "crates-ne",  kind: "crates",     x:  16.6, z: -2.0, w: 1.9, d: 1.4, h: 1.55, cover: 2, blocksLos: true },
  { id: "crates-se",  kind: "crates",     x:  17.8, z:  5.0, w: 1.9, d: 1.4, h: 1.55, cover: 2, blocksLos: true },
];

for (const n of NODES) {
  if (n.blocked) continue;
  let best = 0;
  for (const p of PROPS) {
    const dist = Math.hypot(n.x - p.x, n.z - p.z);
    if (dist <= 3.65) best = Math.max(best, p.cover);
  }
  n.cover = best;
}

// Pickups
const INITIAL_PICKUPS = [
  { id: "food",     col: 1, row: 0, emoji: "🥫", name: "Canned Food",  effect: "food" },
  { id: "bandage",  col: 2, row: 2, emoji: "🩹", name: "Bandage",      effect: "heal" },
  { id: "scrap",    col: 3, row: 0, emoji: "⚙",  name: "Scrap",        effect: "scrap" },
  { id: "battery",  col: 5, row: 2, emoji: "🔋", name: "Batteries",    effect: "stamina" },
  { id: "coffee",   col: 6, row: 0, emoji: "☕", name: "Thermos",      effect: "stamina" },
];

const MARTA_BARKS = [
  "Keep low behind the shelves and checkouts — the patrol sweeps the middle aisle!",
  "Toss a Distract can to pull the militia guard off the aisle.",
  "Watch your Stamina! Use Rest or hold still a turn to catch your breath.",
  "Lindqvist left a thermos and batteries near the chest freezer.",
];

const COMPANION_SPECS = [
  { startRow: 2, name: "Torsten", role: "Scout",  tint: 0xf0e4ce },
  { startRow: 0, name: "Signe",   role: "Medic",  tint: 0xd9ecdf },
  { startRow: 0, name: "Birk",    role: "Guard",  tint: 0xdde5f2 },
  { startRow: 2, name: "Runa",    role: "Ranged", tint: 0xf2d8d8 },
];

const SPRITE_BASE = "./sprites/npc-sprites/";
const ENV_BASE = "./assets/env/";
const texLoader = new THREE.TextureLoader();
const texCache = new Map();

const stripWaiters = new Map();
function loadStrip(relPath) {
  if (texCache.has(relPath)) return texCache.get(relPath);
  const t = texLoader.load(SPRITE_BASE + relPath + "?v=4", (loaded) => {
    const waiters = stripWaiters.get(relPath);
    if (waiters) {
      for (const c of waiters) {
        c.image = loaded.image;
        c.needsUpdate = true;
      }
      stripWaiters.delete(relPath);
    }
  });
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.repeat.set(0.25, 1);
  texCache.set(relPath, t);
  return t;
}
function cloneStrip(relPath) {
  const base = loadStrip(relPath);
  const c = base.clone();
  c.repeat.set(0.25, 1);
  c.offset.set(0, 0);
  if (base.image && base.image.width > 0) {
    c.image = base.image;
    c.needsUpdate = true;
  } else {
    if (!stripWaiters.has(relPath)) stripWaiters.set(relPath, []);
    stripWaiters.get(relPath).push(c);
  }
  return c;
}

function loadTex(url, rx = 1, ry = 1) {
  const key = url + ":" + rx + ":" + ry;
  if (texCache.has(key)) return texCache.get(key);
  const t = texLoader.load(url + "?v=4");
  t.colorSpace = THREE.SRGBColorSpace;
  if (rx !== 1 || ry !== 1) {
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  }
  texCache.set(key, t);
  return t;
}

const STRIPS = {
  guard: {
    idle_e: "enemies/hog/vakt-milis/vakt-milis_idle_e.webp",
    walk_e: "enemies/hog/vakt-milis/vakt-milis_walk_e.webp",
    walk_s: "enemies/hog/vakt-milis/vakt-milis_walk_s.webp",
    walk_n: "enemies/hog/vakt-milis/vakt-milis_walk_n.webp",
    suspicious_e: "enemies/hog/vakt-milis/vakt-milis_suspicious_e.webp",
    alarmed_e: "enemies/hog/vakt-milis/vakt-milis_alarmed_e.webp",
    icon: "icons/vakt-milis_icon.webp",
  },
  villager: {
    idle_e: "neutral/byborna/bybo-smabyn/bybo-smabyn_idle_e.webp",
    walk_e: "neutral/byborna/bybo-smabyn/bybo-smabyn_walk_e.webp",
    walk_s: "neutral/byborna/bybo-smabyn/bybo-smabyn_walk_s.webp",
    walk_n: "neutral/byborna/bybo-smabyn/bybo-smabyn_walk_n.webp",
    talk_e: "neutral/byborna/bybo-smabyn/bybo-smabyn_talk_e.webp",
    icon: "icons/bybo-smabyn_icon.webp",
  },
  survivor: {
    idle_e: "friendly/overlevare/overlevare_idle_e.webp",
    walk_e: "friendly/overlevare/overlevare_walk_e.webp",
    walk_s: "friendly/overlevare/overlevare_walk_s.webp",
    walk_n: "friendly/overlevare/overlevare_walk_n.webp",
    sneak_e: "friendly/overlevare/overlevare_sneak_e.webp",
    crouch_e: "friendly/overlevare/overlevare_crouch_e.webp",
    melee_e: "friendly/overlevare/overlevare_melee_e.webp",
    icon: "icons/overlevare_icon.webp",
  },
};

Object.values(STRIPS).forEach(set => {
  Object.entries(set).forEach(([k, p]) => {
    if (k === "icon") loadTex(SPRITE_BASE + p);
    else loadStrip(p);
  });
});

// Renderer, Scene & Lighting (warm Scandinavian picture-book sunlight + soft shadows)
const viewportEl = document.getElementById("viewport");
const canvasEl = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe5d8bf);
scene.fog = new THREE.Fog(0xe5d8bf, 48, 105);

const camera = new THREE.PerspectiveCamera(35, 1, 0.5, 160);
scene.add(new THREE.HemisphereLight(0xfff7e4, 0x8a7558, 1.05));
const sunLight = new THREE.DirectionalLight(0xfff1d6, 0.92);
sunLight.position.set(-14, 28, 16);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.left = -36;
sunLight.shadow.camera.right = 36;
sunLight.shadow.camera.top = 18;
sunLight.shadow.camera.bottom = -18;
sunLight.shadow.camera.near = 4;
sunLight.shadow.camera.far = 75;
sunLight.shadow.bias = -0.001;
scene.add(sunLight);

// =========================================================================
// Procedural Pettson & Findus Watercolor + Ink Texture Helpers for 3D Meshes
// =========================================================================
const INK_MAT = new THREE.LineBasicMaterial({ color: 0x3b2718, transparent: true, opacity: 0.72 });

function makeWatercolorTex(baseHex, washHex, style = "wood", label = "") {
  const key = "wc:" + baseHex + ":" + washHex + ":" + style + ":" + label;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Soft watercolor washes
  for (let i = 0; i < 16; i++) {
    const x = (i * 53) % 256, y = (i * 79) % 256, r = 36 + (i % 4) * 24;
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, washHex);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  }
  ctx.globalAlpha = 1;

  // Paper grain & sketchy sepia lines
  ctx.strokeStyle = "rgba(59, 39, 24, 0.34)";
  ctx.lineWidth = 2;
  if (style === "wood" || style === "falun") {
    const step = style === "falun" ? 32 : 42;
    for (let x = step; x < 256; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + ((x % 3) - 1) * 1.5, 0);
      ctx.lineTo(x + (((x + 7) % 3) - 1) * 1.5, 256);
      ctx.stroke();
    }
  } else if (style === "crate") {
    for (let y = 44; y < 256; y += 44) {
      ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(248, y + (y % 5) - 2); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(59, 39, 24, 0.5)";
    ctx.lineWidth = 5;
    ctx.strokeRect(8, 8, 240, 240);
  } else if (style === "freezer") {
    ctx.fillStyle = "rgba(182, 212, 224, 0.45)";
    ctx.fillRect(14, 14, 228, 120);
    ctx.strokeRect(14, 14, 228, 120);
    ctx.fillStyle = "rgba(150, 90, 56, 0.28)";
    ctx.fillRect(0, 218, 256, 38);
  } else if (style === "car") {
    // Rusty wheel-well speckles & subtle paint wear
    ctx.fillStyle = "rgba(138, 78, 44, 0.25)";
    for (let i = 0; i < 18; i++) {
      ctx.beginPath(); ctx.arc((i * 41) % 256, 180 + (i * 19) % 72, 6 + (i % 7), 0, Math.PI * 2); ctx.fill();
    }
  } else if (style === "sign") {
    ctx.fillStyle = "#efe3c4";
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#5b3f26";
    ctx.lineWidth = 10;
    ctx.strokeRect(8, 8, 240, 240);
  }

  if (label) {
    ctx.fillStyle = "#3a2515";
    ctx.font = "bold 36px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const lines = label.split("\n");
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, 128, 128 + (idx - (lines.length - 1) / 2) * 44);
    });
  }

  // Hand-drawn paper grain dots
  ctx.fillStyle = "rgba(62, 44, 26, 0.08)";
  for (let i = 0; i < 90; i++) {
    ctx.fillRect((i * 37) % 256, (i * 61) % 256, 2, 2);
  }

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, t);
  return t;
}

function addBox(parent, w, h, d, x, y, z, mat, opts = {}) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  if (opts.rx) mesh.rotation.x = opts.rx;
  if (opts.ry) mesh.rotation.y = opts.ry;
  if (opts.rz) mesh.rotation.z = opts.rz;
  mesh.castShadow = opts.castShadow !== false;
  mesh.receiveShadow = opts.receiveShadow !== false;
  if (opts.ink !== false) {
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), INK_MAT);
    mesh.add(edges);
  }
  parent.add(mesh);
  return mesh;
}

function addCyl(parent, rt, rb, h, segs, x, y, z, mat, opts = {}) {
  const geo = new THREE.CylinderGeometry(rt, rb, h, segs);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  if (opts.rx) mesh.rotation.x = opts.rx;
  if (opts.ry) mesh.rotation.y = opts.ry;
  if (opts.rz) mesh.rotation.z = opts.rz;
  mesh.castShadow = opts.castShadow !== false;
  mesh.receiveShadow = opts.receiveShadow !== false;
  if (opts.ink) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), INK_MAT));
  parent.add(mesh);
  return mesh;
}

const MAT = {
  falun:    new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#9e3e33", "#6e251e", "falun") }),
  sage:     new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#7c9172", "#55694e", "wood") }),
  wood:     new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#b0895c", "#7d5b36", "wood") }),
  woodDark: new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#7a5a3a", "#4f3822", "wood") }),
  crate:    new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#c49d6b", "#8a683e", "crate") }),
  crateF:   new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#c49d6b", "#8a683e", "crate", "FRUKT") }),
  crateM:   new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#c7a676", "#8c6d43", "crate", "MJÖLK") }),
  carTeal:  new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#698c8a", "#466362", "car") }),
  glass:    new THREE.MeshLambertMaterial({ color: 0xc9dce0, transparent: true, opacity: 0.78 }),
  tire:     new THREE.MeshLambertMaterial({ color: 0x38322c }),
  hubcap:   new THREE.MeshLambertMaterial({ color: 0xb08a62 }),
  metal:    new THREE.MeshLambertMaterial({ color: 0x8d8980 }),
  redTrim:  new THREE.MeshLambertMaterial({ color: 0xb04538 }),
  freezer:  new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#efe8d8", "#c9bea6", "freezer") }),
  belt:     new THREE.MeshLambertMaterial({ color: 0x3d3834 }),
  cream:    new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#ede2c9", "#cbb995", "wood") }),
  brick:    new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#a6634b", "#78412f", "crate") }),
  foliage:  new THREE.MeshLambertMaterial({ color: 0x6f8f54 }),
  foliage2: new THREE.MeshLambertMaterial({ color: 0x88a45c }),
  birch:    new THREE.MeshLambertMaterial({ color: 0xe8e0cf }),
  signStore:new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#efe3c4", "#d9c59a", "sign", "LINDQVISTS\nMATMARKNAD") }),
  jarColors: [0xc45843, 0xd9a441, 0x6c945c, 0x5c859e, 0xc27c44, 0x9e5d75].map(c => new THREE.MeshLambertMaterial({ color: c })),
};

// =========================================================================
// Build Real 3D Supermarket Architecture & Cover Props
// =========================================================================
function buildSupermarket3D() {
  // Softened Stil E painted floors (receiving soft 3D shadows)
  const addFloor = (url, w, d, x, rx, ry) => {
    const mat = new THREE.MeshLambertMaterial({ map: loadTex(ENV_BASE + url, rx, ry) });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0, 1.8);
    mesh.receiveShadow = true;
    scene.add(mesh);
  };
  addFloor("ground-carpark.webp", 20.0, 22.0, -24.8, 4, 4, 0x9b8c76);
  addFloor("ground-store.webp",   29.8, 22.0,   0.1, 6, 5, 0xd9c79c);
  addFloor("ground-dock.webp",    20.0, 22.0,  25.0, 4, 4, 0xb8a68e);

  // Low cutaway back walls along z = -5.3 (3.4 tall so they frame the 55° top-down view cleanly)
  const arch = new THREE.Group();
  scene.add(arch);

  // Car Park back fence + birch trees + red shed edge
  addBox(arch, 16.0, 1.25, 0.3, -24.0, 0.62, -5.3, MAT.falun);
  for (let bx = -30; bx <= -15; bx += 5) {
    addBox(arch, 0.28, 1.55, 0.36, bx, 0.77, -5.3, MAT.woodDark);
  }
  // Birch trees flanking the car park
  [[-28.5, -5.0], [-14.2, -4.9], [-28.8, 7.6]].forEach(([tx, tz]) => {
    addCyl(arch, 0.22, 0.3, 3.8, 8, tx, 1.9, tz, MAT.birch, { ink: true });
    addBox(arch, 2.2, 1.5, 2.0, tx, 3.9, tz, MAT.foliage, { ry: 0.3 });
    addBox(arch, 1.5, 1.2, 1.5, tx + 0.5, 4.5, tz - 0.3, MAT.foliage2, { ry: -0.2 });
  });

  // Store back cutaway wall (with P&F watercolor wall-store texture on inner face)
  const wallStoreFace = new THREE.MeshLambertMaterial({ map: loadTex(ENV_BASE + "wall-store.webp") });
  addBox(arch, 24.4, 3.4, 0.55, 0.0, 1.7, -5.4, [MAT.cream, MAT.cream, MAT.woodDark, MAT.cream, wallStoreFace, MAT.falun]);
  // Top timber cap along cutaway wall
  addBox(arch, 24.8, 0.22, 0.72, 0.0, 3.46, -5.4, MAT.sage);

  // Loading Dock back cutaway wall (brick + roll-up shutter frame)
  const wallDockFace = new THREE.MeshLambertMaterial({ map: loadTex(ENV_BASE + "wall-dock.webp") });
  addBox(arch, 19.0, 3.4, 0.55, 21.7, 1.7, -5.4, [MAT.brick, MAT.brick, MAT.woodDark, MAT.brick, wallDockFace, MAT.brick]);
  addBox(arch, 19.4, 0.22, 0.72, 21.7, 3.46, -5.4, MAT.woodDark);
  // Loading dock platform edge strip on right exit
  addBox(arch, 1.4, 0.22, 11.5, 26.8, 0.11, 1.4, MAT.wood);

  // Store Entrance Dividing Cutaway Wall at x = -14.8 (cleanly between col 1 & col 2, open doorway at row 1!)
  addBox(arch, 0.6, 2.8, 4.3, -14.8, 1.4, -3.15, MAT.falun);
  addBox(arch, 0.6, 2.8, 4.3, -14.8, 1.4,  5.95, MAT.falun);
  addBox(arch, 0.72, 0.22, 4.4, -14.8, 2.88, -3.15, MAT.sage);
  addBox(arch, 0.72, 0.22, 4.4, -14.8, 2.88,  5.95, MAT.sage);
  // Doorway header & LINDQVISTS MATMARKNAD wooden sign
  addBox(arch, 0.68, 0.48, 4.8, -14.8, 2.95, 1.4, MAT.sage);
  addBox(arch, 0.22, 1.05, 3.8, -15.18, 3.25, 1.4, [MAT.wood, MAT.signStore, MAT.wood, MAT.wood, MAT.wood, MAT.wood], { rz: -0.22 });
  // Potted plants flanking the store entrance
  [-1.0, 3.8].forEach(pz => {
    addCyl(arch, 0.38, 0.28, 0.52, 8, -15.55, 0.26, pz, MAT.brick, { ink: true });
    addBox(arch, 0.76, 0.62, 0.76, -15.55, 0.76, pz, MAT.foliage, { ry: 0.4 });
  });

  // Store -> Loading Dock Dividing Cutaway Wall at x = 15.0 (cleanly between col 6 & col 7!)
  addBox(arch, 0.55, 2.7, 4.2, 15.0, 1.35, -3.2, MAT.cream);
  addBox(arch, 0.55, 2.7, 4.2, 15.0, 1.35,  6.0, MAT.cream);
  addBox(arch, 0.68, 0.2, 4.3, 15.0, 2.78, -3.2, MAT.woodDark);
  addBox(arch, 0.68, 0.2, 4.3, 15.0, 2.78,  6.0, MAT.woodDark);

  // Build every 3D Cover Prop
  for (const p of PROPS) {
    const g = new THREE.Group();
    g.position.set(p.x, 0, p.z);
    scene.add(g);

    if (p.kind === "car") {
      // Mulle Meck / Pettson dusty-teal Swedish car with roof-rack luggage & birdhouse mirror
      addBox(g, 3.25, 0.76, 1.72, 0, 0.64, 0, MAT.carTeal);
      addBox(g, 1.85, 0.68, 1.56, -0.15, 1.32, 0, MAT.carTeal);
      // Windows
      addBox(g, 1.92, 0.48, 1.32, -0.15, 1.34, 0, MAT.glass, { ink: false });
      addBox(g, 1.45, 0.48, 1.61, -0.15, 1.34, 0, MAT.glass, { ink: false });
      // Bumpers & headlights
      addBox(g, 0.16, 0.18, 1.76,  1.66, 0.42, 0, MAT.metal);
      addBox(g, 0.16, 0.18, 1.76, -1.66, 0.42, 0, MAT.metal);
      addCyl(g, 0.14, 0.14, 0.1, 8, 1.64, 0.72, -0.56, MAT.cream, { rz: Math.PI / 2 });
      addCyl(g, 0.14, 0.14, 0.1, 8, 1.64, 0.72,  0.56, MAT.cream, { rz: Math.PI / 2 });
      // 4 wheels
      [[-1.02, -0.84], [-1.02, 0.84], [1.02, -0.84], [1.02, 0.84]].forEach(([wx, wz]) => {
        addCyl(g, 0.36, 0.36, 0.24, 12, wx, 0.36, wz, MAT.tire, { rx: Math.PI / 2, ink: true });
        addCyl(g, 0.17, 0.17, 0.26, 8,  wx, 0.36, wz, MAT.hubcap, { rx: Math.PI / 2 });
      });
      // Roof rack + strapped suitcases + tiny birdhouse side mirror
      addBox(g, 1.5, 0.08, 1.25, -0.15, 1.72, 0, MAT.woodDark);
      addBox(g, 0.75, 0.42, 0.92, -0.45, 1.98, 0.06, MAT.crate, { ry: 0.08 });
      addBox(g, 0.58, 0.36, 0.78,  0.22, 1.95, -0.05, MAT.falun, { ry: -0.1 });
      addBox(g, 0.22, 0.28, 0.22,  0.88, 1.15, 0.94, MAT.wood); // birdhouse mirror!
    } else if (p.kind === "shelf") {
      // Tall 3D wooden grocery shelf with 4 tiers + colorful 3D jars/boxes
      addBox(g, 0.12, 2.15, 0.92, -1.0, 1.075, 0, MAT.sage);
      addBox(g, 0.12, 2.15, 0.92,  1.0, 1.075, 0, MAT.sage);
      addBox(g, 2.08, 2.15, 0.1,   0.0, 1.075, -0.42, MAT.sage);
      [0.24, 0.84, 1.44, 2.04].forEach((sy, tier) => {
        addBox(g, 2.04, 0.1, 0.9, 0, sy, 0, MAT.wood);
        if (tier < 3) {
          for (let j = 0; j < 5; j++) {
            const jx = -0.74 + j * 0.37;
            const mat = MAT.jarColors[(j + tier * 2) % MAT.jarColors.length];
            if ((j + tier) % 2 === 0) {
              addCyl(g, 0.11, 0.12, 0.34, 8, jx, sy + 0.22, 0.12, mat, { ink: true });
            } else {
              addBox(g, 0.24, 0.36, 0.24, jx, sy + 0.23, 0.1, mat);
            }
          }
        }
      });
    } else if (p.kind === "overturned") {
      // Toppled 3D shelf lying diagonally on its side + spilled jars
      const top = new THREE.Group();
      top.position.set(0, 0.48, 0);
      top.rotation.set(0.08, 0.28, Math.PI / 2 - 0.1);
      g.add(top);
      addBox(top, 0.12, 2.1, 0.92, -0.95, 0, 0, MAT.sage);
      addBox(top, 0.12, 2.1, 0.92,  0.95, 0, 0, MAT.sage);
      addBox(top, 1.98, 2.1, 0.1,   0.0,  0, -0.42, MAT.sage);
      [-0.75, -0.15, 0.45, 0.95].forEach(sy => addBox(top, 1.94, 0.1, 0.88, 0, sy, 0, MAT.wood));
      // Spilled 3D cans & jars around the overturned shelf
      [[-1.1, 0.55, 0], [0.95, 0.65, 1], [0.25, -0.7, 2], [-0.55, -0.62, 3], [1.15, -0.2, 4]].forEach(([sx, sz, ci]) => {
        addCyl(g, 0.12, 0.12, 0.32, 8, sx, 0.14, sz, MAT.jarColors[ci], { rx: Math.PI / 2, ry: ci * 0.7, ink: true });
      });
    } else if (p.kind === "trolley") {
      // 3D Shopping Trolley with wire basket, push handle, wheels & grocery bags + leek
      addBox(g, 1.26, 0.08, 0.84, 0, 0.26, 0, MAT.metal);
      addBox(g, 1.24, 0.58, 0.84, 0.06, 0.76, 0, new THREE.MeshLambertMaterial({ color: 0x9aa09c, transparent: true, opacity: 0.42 }));
      // Push handle
      addBox(g, 0.08, 0.48, 0.08, -0.58, 0.86, -0.38, MAT.metal);
      addBox(g, 0.08, 0.48, 0.08, -0.58, 0.86,  0.38, MAT.metal);
      addBox(g, 0.1,  0.1,  0.86, -0.58, 1.12,  0.0,  MAT.redTrim);
      // 4 caster wheels
      [[-0.48, -0.34], [-0.48, 0.34], [0.48, -0.34], [0.48, 0.34]].forEach(([wx, wz]) => {
        addCyl(g, 0.12, 0.12, 0.08, 8, wx, 0.12, wz, MAT.tire, { rx: Math.PI / 2 });
      });
      // Groceries inside basket (paper bags, baguette, leek)
      addBox(g, 0.44, 0.48, 0.42, -0.1, 0.88, -0.12, MAT.crate, { ry: 0.12 });
      addBox(g, 0.42, 0.42, 0.38,  0.28, 0.84,  0.14, MAT.wood, { ry: -0.18 });
      addCyl(g, 0.07, 0.06, 0.65, 6, 0.15, 1.18, -0.05, MAT.foliage2, { rz: -0.35, ink: true }); // leek!
    } else if (p.kind === "checkout") {
      // 3D L-shaped supermarket checkout counter + conveyor belt + vintage cash register
      addBox(g, 2.35, 1.02, 1.15, 0, 0.51, 0, MAT.wood);
      addBox(g, 1.55, 0.08, 0.68, -0.3, 1.05, 0.05, MAT.belt);
      // Cash register
      addBox(g, 0.62, 0.46, 0.58, 0.72, 1.25, -0.12, MAT.cream);
      addBox(g, 0.54, 0.18, 0.42, 0.72, 1.52, -0.22, MAT.sage);
      // Candy rack on side
      addBox(g, 0.95, 0.42, 0.24, -0.35, 1.2, -0.46, MAT.redTrim);
    } else if (p.kind === "freezer") {
      // 3D Chest Freezer with pale-blue sliding lid & frozen packages
      addBox(g, 2.35, 0.96, 1.16, 0, 0.48, 0, MAT.freezer);
      addBox(g, 2.42, 0.12, 1.22, 0, 1.02, 0, MAT.redTrim);
      addBox(g, 2.1,  0.05, 0.96, 0, 1.09, 0, MAT.glass);
    } else if (p.kind === "crates") {
      // 3D Wooden Pallet + stacked slightly wonky crates
      addBox(g, 1.85, 0.18, 1.35, 0, 0.09, 0, MAT.woodDark);
      addBox(g, 0.84, 0.74, 0.84, -0.44, 0.55, -0.16, MAT.crateF, { ry: 0.06 });
      addBox(g, 0.84, 0.74, 0.84,  0.46, 0.55,  0.14, MAT.crateM, { ry: -0.09 });
      addBox(g, 0.80, 0.72, 0.80, -0.02, 1.28, -0.02, MAT.crate,  { ry: 0.15 });
    }
  }
}
buildSupermarket3D();

// =========================================================================
// High-Contrast Node Discs, Connecting Paths, Cover Shields & Pickups
// =========================================================================
const nodeMeshes = new Map();
const pathLineMat = new THREE.LineBasicMaterial({ color: 0x3b2c1d, transparent: true, opacity: 0.42 });

for (const n of NODES) {
  if (n.blocked) continue;
  for (const [dc, dr] of [[1, 0], [0, 1]]) {
    const nb = getNode(n.col + dc, n.row + dr);
    if (nb && !nb.blocked) {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(n.x, 0.03, n.z),
        new THREE.Vector3(nb.x, 0.03, nb.z),
      ]);
      scene.add(new THREE.Line(geo, pathLineMat));
    }
  }
}

function makeBadgeTexture(drawFn, size = 128) {
  const c = document.createElement("canvas");
  c.width = size; c.height = size;
  drawFn(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const SHIELD_TEX_1 = makeBadgeTexture((ctx, s) => {
  ctx.beginPath(); ctx.arc(s/2, s/2, 52, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(251, 246, 235, 0.96)"; ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = "#2b6b61"; ctx.stroke();
  ctx.font = "bold 54px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("🛡", s/2, s/2 + 4);
});
const SHIELD_TEX_2 = makeBadgeTexture((ctx, s) => {
  ctx.beginPath(); ctx.arc(s/2, s/2, 52, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(240, 250, 244, 0.98)"; ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = "#1d5c48"; ctx.stroke();
  ctx.font = "bold 40px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("🛡🛡", s/2, s/2 + 3);
});

for (const n of NODES) {
  if (n.blocked) continue;
  const g = new THREE.Group();
  g.position.set(n.x, 0.04, n.z);

  const inkRim = new THREE.Mesh(
    new THREE.RingGeometry(1.06, 1.24, 32),
    new THREE.MeshBasicMaterial({ color: 0x2b2016, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
  );
  inkRim.rotation.x = -Math.PI / 2;
  g.add(inkRim);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.84, 1.07, 32),
    new THREE.MeshBasicMaterial({ color: n.isExit ? 0x2f8a57 : 0x5c4732, transparent: true, opacity: 0.88, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  g.add(ring);

  const fill = new THREE.Mesh(
    new THREE.CircleGeometry(0.85, 32),
    new THREE.MeshBasicMaterial({ color: n.isExit ? 0x52c47f : 0xf4ead3, transparent: true, opacity: n.isExit ? 0.56 : 0.3, side: THREE.DoubleSide })
  );
  fill.rotation.x = -Math.PI / 2;
  fill.userData.node = n;
  g.add(fill);

  if (n.cover > 0) {
    const sh = new THREE.Sprite(new THREE.SpriteMaterial({
      map: n.cover === 2 ? SHIELD_TEX_2 : SHIELD_TEX_1, transparent: true, depthTest: false,
    }));
    sh.scale.set(0.76, 0.76, 1);
    sh.position.set(-1.12, 0.52, 0.65);
    sh.renderOrder = 4;
    g.add(sh);
  }

  scene.add(g);
  nodeMeshes.set(n.key, { group: g, inkRim, ring, fill });
}

// Pickup sprites
const pickupSprites = new Map();
function buildPickups() {
  for (const s of pickupSprites.values()) scene.remove(s);
  pickupSprites.clear();
  for (const item of INITIAL_PICKUPS) {
    const n = getNode(item.col, item.row);
    if (!n) continue;
    const tex = makeBadgeTexture((ctx, sz) => {
      ctx.beginPath(); ctx.arc(sz/2, sz/2, 50, 0, Math.PI * 2);
      ctx.fillStyle = "#fff9e8"; ctx.fill();
      ctx.lineWidth = 8; ctx.strokeStyle = "#c98524"; ctx.stroke();
      ctx.save(); ctx.translate(sz/2, sz/2);
      if (item.id === "food") {
        ctx.fillStyle = "#c4543d"; ctx.strokeStyle = "#3b2718"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(-20, -24, 40, 48, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#f2cf66"; ctx.fillRect(-18, -8, 36, 18);
      } else if (item.id === "bandage") {
        ctx.fillStyle = "#f5efe0"; ctx.strokeStyle = "#3b2718"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(-26, -18, 52, 36, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#b83c30"; ctx.fillRect(-6, -12, 12, 24); ctx.fillRect(-14, -5, 28, 10);
      } else if (item.id === "scrap") {
        ctx.fillStyle = "#7a7d78"; ctx.strokeStyle = "#3b2718"; ctx.lineWidth = 4;
        for (let i = 0; i < 6; i++) {
          ctx.save(); ctx.rotate(i * Math.PI / 3);
          ctx.fillRect(-7, -28, 14, 56); ctx.restore();
        }
        ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fff9e8"; ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (item.id === "battery") {
        ctx.fillStyle = "#4d8a55"; ctx.strokeStyle = "#3b2718"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(-18, -22, 36, 46, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#d99226"; ctx.fillRect(-9, -29, 18, 8);
        ctx.fillStyle = "#fff4c2"; ctx.font = "bold 28px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("⚡", 0, 2);
      } else {
        ctx.fillStyle = "#9c4034"; ctx.strokeStyle = "#3b2718"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(-14, -22, 28, 46, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#d4c3a3"; ctx.fillRect(-12, -30, 24, 10);
      }
      ctx.restore();
    });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(0.95, 0.95, 1);
    sp.position.set(n.x, 1.05, n.z);
    sp.renderOrder = 7;
    scene.add(sp);
    pickupSprites.set(item.id, sp);
  }
}

// =========================================================================
// 2.5D Character Sprites ("2.5D gnomes running around in a 3D world")
// + Floating Nameplate + Companion Stamina Bar
// =========================================================================
function makeNameAndStaminaBadge(text, bg, stamina = null, maxStamina = null) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = stamina !== null ? 72 : 52;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.roundRect(14, 4, 228, stamina !== null ? 62 : 42, 16); ctx.fill();
  ctx.strokeStyle = "#f2e5c6"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#fff9eb";
  ctx.font = "700 23px Georgia, serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, 128, stamina !== null ? 24 : 26);

  if (stamina !== null && maxStamina) {
    const bx = 36, by = 43, bw = 184, bh = 12;
    ctx.fillStyle = "#20160e";
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 6); ctx.fill();
    const frac = Math.max(0, Math.min(1, stamina / maxStamina));
    ctx.fillStyle = frac <= 0.25 ? "#d45b3b" : frac <= 0.55 ? "#e6b83e" : "#75b858";
    if (frac > 0) {
      ctx.beginPath(); ctx.roundRect(bx + 1, by + 1, Math.max(6, (bw - 2) * frac), bh - 2, 5); ctx.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makePopupBadge(text, color = "#2e6b62") {
  const c = document.createElement("canvas");
  c.width = 300; c.height = 68;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath(); ctx.roundRect(6, 6, 288, 56, 16); ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = "#2b2118";
  ctx.font = "700 24px Georgia, serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, 150, 35);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const popups = [];
function spawnPopup(x, z, text, color = "#2e6b62") {
  const tex = makePopupBadge(text, color);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(2.5, 0.56, 1);
  sp.position.set(x, 3.2, z);
  sp.renderOrder = 10;
  scene.add(sp);
  popups.push({ sprite: sp, tex, age: 0, dur: 1.55 });
}

function createActor({ id, role, stripSet, col, row, label, tint = 0xffffff, height = 2.6, hp = 3, showStamina = false, maxStamina = 5 }) {
  const n = getNode(col, row) || getNode(0, 1);
  const group = new THREE.Group();
  group.position.set(n.x, 0, n.z);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.66, 20),
    new THREE.MeshBasicMaterial({ color: 0x221910, transparent: true, opacity: 0.34 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.045;
  group.add(shadow);

  const spriteMat = new THREE.MeshBasicMaterial({
    map: cloneStrip(stripSet.idle_e),
    transparent: true, alphaTest: 0.08, side: THREE.DoubleSide, color: tint,
  });
  spriteMat.map.needsUpdate = true;
  const spriteMesh = new THREE.Mesh(new THREE.PlaneGeometry(height, height), spriteMat);
  // Tilted gently toward the 54° top-down camera so 2.5D sprites read cleanly like tabletop standees!
  spriteMesh.rotation.x = -0.34;
  spriteMesh.position.y = height * 0.44;
  group.add(spriteMesh);

  const iconMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 1.65),
    new THREE.MeshBasicMaterial({ map: loadTex(SPRITE_BASE + stripSet.icon), transparent: true, alphaTest: 0.08 })
  );
  iconMesh.rotation.x = -Math.PI / 2;
  iconMesh.position.y = 0.14;
  iconMesh.visible = false;
  group.add(iconMesh);

  const bg = role === "guard" ? "rgba(145, 42, 34, 0.92)"
           : role === "villager" ? "rgba(116, 86, 48, 0.92)"
           : "rgba(38, 30, 22, 0.88)";
  const badgeTex = makeNameAndStaminaBadge(label, bg, showStamina ? maxStamina : null, showStamina ? maxStamina : null);
  const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTex, transparent: true, depthTest: false }));
  badge.scale.set(2.05, showStamina ? 0.58 : 0.42, 1);
  badge.position.y = height + 0.25;
  badge.renderOrder = 8;
  group.add(badge);

  scene.add(group);
  const actor = {
    id, role, label, bg, stripSet, group, spriteMesh, spriteMat, iconMesh, badge,
    col: n.col, row: n.row, x: n.x, z: n.z, targetX: n.x, targetZ: n.z,
    facing: 1, animKey: "idle_e", frame: 0, frameTimer: 0, speed: 6.5, moving: false,
    hp, maxHp: hp, alive: true, hunkered: false,
    showStamina, stamina: maxStamina, maxStamina,
    updateBadge() {
      const old = this.badge.material.map;
      this.badge.material.map = makeNameAndStaminaBadge(
        this.label, this.bg, this.showStamina ? this.stamina : null, this.showStamina ? this.maxStamina : null
      );
      this.badge.material.needsUpdate = true;
      if (old) old.dispose();
    },
  };
  return actor;
}

function setActorAnim(actor, key) {
  const path = actor.stripSet[key] || actor.stripSet.idle_e;
  if (actor.animKey === key) return;
  actor.animKey = key;
  actor.frame = 0;
  const cloned = cloneStrip(path);
  actor.spriteMat.map = cloned;
  actor.spriteMat.needsUpdate = true;
}

function stepActorAnim(actor, dt, fps = 6) {
  actor.frameTimer += dt;
  const step = 1 / fps;
  if (actor.frameTimer >= step) {
    actor.frameTimer -= step;
    actor.frame = (actor.frame + 1) % 4;
    if (actor.spriteMat.map) actor.spriteMat.map.offset.x = actor.frame * 0.25;
  }
  actor.spriteMesh.scale.x = actor.facing < 0 ? -1 : 1;
}

// =========================================================================
// Line-of-Sight & Guard View Cones (clipped by 3D cover props)
// =========================================================================
function segmentHitsProp(ax, az, bx, bz, p) {
  if (!p.blocksLos) return false;
  const hw = p.w * 0.45, hd = p.d * 0.45;
  const minX = p.x - hw, maxX = p.x + hw, minZ = p.z - hd, maxZ = p.z + hd;
  let t0 = 0, t1 = 1;
  const dx = bx - ax, dz = bz - az;
  for (const [pe, q] of [[-dx, ax - minX], [dx, maxX - ax], [-dz, az - minZ], [dz, maxZ - az]]) {
    if (Math.abs(pe) < 1e-6) { if (q < 0) return false; }
    else {
      const r = q / pe;
      if (pe < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
      else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
  }
  return t0 <= t1;
}

function hasLineOfSight(ax, az, bx, bz) {
  for (const p of PROPS) if (segmentHitsProp(ax, az, bx, bz, p)) return false;
  return true;
}

function createViewCone() {
  const segs = 20;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array((segs + 2) * 3);
  const idx = [];
  for (let i = 1; i <= segs; i++) idx.push(0, i, i + 1);
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xe6b84c, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.065;
  scene.add(mesh);
  return { mesh, geo, mat, segs };
}

function updateViewCone(cone, gx, gz, angle, range, halfAngle, state) {
  const pos = cone.geo.attributes.position.array;
  pos[0] = gx; pos[1] = 0; pos[2] = gz;
  for (let i = 0; i <= cone.segs; i++) {
    const a = angle - halfAngle + (2 * halfAngle * i) / cone.segs;
    let dist = range;
    for (let s = 1; s <= 12; s++) {
      const d = (range * s) / 12;
      if (!hasLineOfSight(gx, gz, gx + Math.cos(a) * d, gz + Math.sin(a) * d)) {
        dist = Math.max(0.5, (range * (s - 1)) / 12); break;
      }
    }
    const k = (i + 1) * 3;
    pos[k] = gx + Math.cos(a) * dist; pos[k + 1] = 0; pos[k + 2] = gz + Math.sin(a) * dist;
  }
  cone.geo.attributes.position.needsUpdate = true;
  if (state === "alarmed")         { cone.mat.color.setHex(0xc93b2e); cone.mat.opacity = 0.44; }
  else if (state === "suspicious") { cone.mat.color.setHex(0xe07b26); cone.mat.opacity = 0.38; }
  else                             { cone.mat.color.setHex(0xe6b84c); cone.mat.opacity = 0.28; }
}

// =========================================================================
// Game State — Fixed Auto-Refreshing Hand + Stamina
// =========================================================================
let partySize = 2, tacticalMode = false, gameOver = false, turnNumber = 1, phase = "player";
let stamina = getMaxStamina();
let playerHp = getMaxHp();
let movedThisTurn = false;
let usedOnceThisTurn = new Set();
let inventory = [], panOffsetX = 0;
let selectedCardId = "adv", hoveredNode = null, dragState = null;
let player = null, marta = null, barkIdx = 0;
let companions = [], guards = [], activePickups = new Map();

const runBadge = document.getElementById("run-badge");
const hpBadge = document.getElementById("hp-badge");
const invBadge = document.getElementById("inv-badge");
const staminaFill = document.getElementById("stamina-fill");
const staminaNum = document.getElementById("stamina-num");
const hintStrip = document.getElementById("hint-strip");
const endTurnBtn = document.getElementById("btn-end-turn");
const cardBar = document.getElementById("card-bar");
const turnBanner = document.getElementById("turn-banner");
const barkBox = document.getElementById("bark-box");
const barkLine = document.getElementById("bark-line");
const rewardModal = document.getElementById("reward-modal");
const rewardTitle = document.getElementById("reward-title");
const rewardChoicesEl = document.getElementById("reward-choices");
const defeatModal = document.getElementById("defeat-modal");
const dragGhost = document.getElementById("drag-ghost");
const ghostCost = document.getElementById("ghost-cost");
const ghostName = document.getElementById("ghost-name");
const ghostMeta = document.getElementById("ghost-meta");

function setHint(t) { hintStrip.textContent = t; }
let bannerTimer = null;
function showBanner(text, ms = 1350) {
  turnBanner.textContent = text;
  turnBanner.classList.remove("hidden");
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => turnBanner.classList.add("hidden"), ms);
}
function showBark(text) {
  barkLine.textContent = text;
  barkBox.classList.remove("hidden");
  setActorAnim(marta, "talk_e");
}

function syncHud() {
  const maxStam = getMaxStamina();
  const maxHp = getMaxHp();
  runBadge.textContent = "Run " + saveState.run;
  hpBadge.textContent = "♥ " + playerHp + "/" + maxHp;
  invBadge.textContent = inventory.length ? ("🎒 " + inventory.map(i => i.emoji).join("")) : "🎒 0";

  staminaNum.textContent = stamina + "/" + maxStam;
  const frac = Math.max(0, Math.min(1, stamina / maxStam));
  staminaFill.style.width = Math.round(frac * 100) + "%";
  staminaFill.className = "stamina-fill" + (frac <= 0.25 ? " low" : frac <= 0.55 ? " mid" : "");

  const nextRegen = getBaseRegen() + (movedThisTurn ? 0 : 1);
  endTurnBtn.textContent = "End Turn (+" + nextRegen + "⚡) →";
  endTurnBtn.disabled = phase !== "player" || gameOver;
}

function renderCardBar() {
  cardBar.innerHTML = "";
  const ids = getFixedHandIds();
  if (!ids.includes(selectedCardId)) selectedCardId = ids[0];

  ids.forEach((cid) => {
    const def = CARD_DEFS[cid];
    const btn = document.createElement("button");
    const used = Boolean(def.oncePerTurn && usedOnceThisTurn.has(cid));
    const unaffordable = def.cost > stamina || used || phase !== "player" || gameOver;
    btn.type = "button";
    btn.className = "card-btn" + (def.cls ? " " + def.cls : "")
      + (cid === selectedCardId ? " selected" : "")
      + (used ? " used-turn" : "")
      + (unaffordable ? " unaffordable" : "");
    btn.dataset.cardId = cid;
    btn.innerHTML =
      '<span class="card-cost">' + def.cost + '</span>' +
      '<span class="card-name">' + def.name + '</span>' +
      '<span class="card-meta">' + (used ? "Refreshes next turn" : def.meta) + '</span>';

    btn.addEventListener("pointerdown", (e) => {
      if (gameOver || phase !== "player") return;
      selectedCardId = cid;
      renderCardBar();
      refreshNodeHighlights();
      if (def.cost > stamina) {
        setHint("Not enough Stamina (" + stamina + "/" + getMaxStamina() + ") — use Rest or End Turn!");
        return;
      }
      if (used) {
        setHint(def.name + " auto-refreshes next turn.");
        return;
      }
      startCardDrag(e, cid, btn);
    });
    cardBar.appendChild(btn);
  });
  syncHud();
}

// =========================================================================
// Valid Targets & Node Highlights
// =========================================================================
function isNodeInGuardCone(node) {
  for (const g of guards) {
    if (!g.alive) continue;
    const dx = node.x - g.x, dz = node.z - g.z;
    const dist = Math.hypot(dx, dz);
    if (dist > g.viewRange) continue;
    let diff = Math.atan2(dz, dx) - g.viewAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    if (Math.abs(diff) <= g.halfAngle && hasLineOfSight(g.x, g.z, node.x, node.z)) return true;
  }
  return false;
}

function getValidNodesForCard(cardId) {
  const valid = new Set();
  if (!cardId || !player || gameOver || phase !== "player") return valid;
  const card = CARD_DEFS[cardId];
  if (!card || card.cost > stamina) return valid;
  if (card.oncePerTurn && usedOnceThisTurn.has(cardId)) return valid;

  const pc = player.col, pr = player.row;
  if (card.kind === "hunker" || card.kind === "heal" || card.kind === "rest") {
    valid.add(pc + "," + pr);
    return valid;
  }
  if (card.kind === "move") {
    const maxStep = card.id === "sprint" ? 3 : (card.id === "adv" || card.id === "quietstep") ? 2 : 1;
    for (const n of NODES) {
      if (n.blocked) continue;
      const dc = n.col - pc, dr = Math.abs(n.row - pr);
      if (dc === 0 && dr === 0) continue;
      if (card.id === "retreat") {
        if ((dc === -1 && dr <= 1) || (dc === 0 && dr === 1)) valid.add(n.key);
      } else if (card.id === "sneak") {
        if (Math.abs(dc) <= 1 && dr <= 1 && dc >= -1) valid.add(n.key);
      } else {
        if (dc >= 0 && dc <= maxStep && dr <= 1 && dc + dr >= 1 && dc + dr <= maxStep) valid.add(n.key);
      }
    }
    return valid;
  }
  if (card.kind === "combat") {
    for (const g of guards) {
      if (!g.alive) continue;
      const dist = Math.abs(g.col - pc) + Math.abs(g.row - pr);
      if (dist <= card.range) valid.add(g.col + "," + g.row);
    }
    return valid;
  }
  if (card.kind === "distract") {
    for (const n of NODES) {
      if (n.blocked) continue;
      const dist = Math.abs(n.col - pc) + Math.abs(n.row - pr);
      if (dist >= 1 && dist <= card.range) valid.add(n.key);
    }
    return valid;
  }
  return valid;
}

function refreshNodeHighlights(pulse = 0) {
  const activeId = dragState ? dragState.cardId : selectedCardId;
  const valid = getValidNodesForCard(activeId);

  for (const n of NODES) {
    const m = nodeMeshes.get(n.key);
    if (!m) continue;
    const isPlayerHere = player && n.col === player.col && n.row === player.row;
    const isValid = valid.has(n.key);
    const isHover = hoveredNode && hoveredNode.key === n.key && isValid;
    const inCone = isNodeInGuardCone(n);

    if (isHover) {
      m.ring.material.color.setHex(0xffe066); m.ring.material.opacity = 1.0;
      m.fill.material.color.setHex(0xffd24d); m.fill.material.opacity = 0.72;
      m.group.scale.setScalar(1.13);
    } else if (isValid) {
      m.ring.material.color.setHex(0xf2be38); m.ring.material.opacity = 0.96;
      m.fill.material.color.setHex(inCone ? 0xe07b42 : 0xf4cf6b);
      m.fill.material.opacity = 0.42 + 0.14 * Math.sin(pulse * 5);
      m.group.scale.setScalar(1.03 + 0.03 * Math.sin(pulse * 5));
    } else if (n.isExit) {
      m.ring.material.color.setHex(0x2d8a55); m.ring.material.opacity = 0.92;
      m.fill.material.color.setHex(0x52c47f); m.fill.material.opacity = 0.5;
      m.group.scale.setScalar(1.0);
    } else if (isPlayerHere) {
      m.ring.material.color.setHex(0x2e6b62); m.ring.material.opacity = 0.95;
      m.fill.material.color.setHex(0x4ba89b); m.fill.material.opacity = 0.42;
      m.group.scale.setScalar(1.0);
    } else if (inCone) {
      m.ring.material.color.setHex(0xb83c30); m.ring.material.opacity = 0.85;
      m.fill.material.color.setHex(0xd95843); m.fill.material.opacity = 0.34;
      m.group.scale.setScalar(1.0);
    } else {
      m.ring.material.color.setHex(0x5c4732); m.ring.material.opacity = 0.58;
      m.fill.material.color.setHex(0xf4ead3); m.fill.material.opacity = 0.2;
      m.group.scale.setScalar(1.0);
    }
  }
}

// =========================================================================
// Play Card (Spends Stamina — No Discard!)
// =========================================================================
function checkPickupAt(col, row) {
  for (const [id, item] of activePickups.entries()) {
    if (item.col === col && item.row === row) {
      activePickups.delete(id);
      const sp = pickupSprites.get(id);
      if (sp) { scene.remove(sp); pickupSprites.delete(id); }
      inventory.push(item);
      if (item.effect === "heal") {
        playerHp = Math.min(getMaxHp(), playerHp + 1);
        spawnPopup(player.x, player.z, "🩹 +1 HP!", "#2f8a57");
      } else if (item.effect === "stamina") {
        stamina = Math.min(getMaxStamina(), stamina + 2);
        spawnPopup(player.x, player.z, item.emoji + " +2 ⚡ Stamina!", "#b87c2a");
      } else {
        spawnPopup(player.x, player.z, item.emoji + " " + item.name, "#b87c2a");
      }
      syncHud();
    }
  }
}

function playCardOnNode(cardId, node) {
  if (gameOver || phase !== "player" || !node) return false;
  const card = CARD_DEFS[cardId];
  if (!card || card.cost > stamina) return false;
  if (card.oncePerTurn && usedOnceThisTurn.has(cardId)) return false;
  const valid = getValidNodesForCard(cardId);
  if (!valid.has(node.key)) return false;

  stamina -= card.cost;
  if (card.oncePerTurn) usedOnceThisTurn.add(cardId);

  if (card.kind === "move") {
    movedThisTurn = true;
    player.hunkered = false;
    player.col = node.col; player.row = node.row;
    player.targetX = node.x; player.targetZ = node.z;
    player.speed = card.speed;
    player.facing = node.x >= player.x ? 1 : -1;
    player.moving = true;
    setActorAnim(player, card.anim === "sneak" ? "sneak_e" : "walk_e");
    checkPickupAt(node.col, node.row);

    if (marta && Math.abs(node.col - marta.col) + Math.abs(node.row - marta.row) <= 1) {
      showBark(MARTA_BARKS[barkIdx++ % MARTA_BARKS.length]);
    }
    if (card.noise > 0) alertGuardsByNoise(node.x, node.z, card.noise);
    setHint("Astrid: " + card.name + " (-" + card.cost + "⚡) -> " + node.zone);
    if (node.isExit) setTimeout(() => openRewardScreen(), 420);
  } else if (card.kind === "hunker") {
    player.hunkered = true;
    stamina = Math.min(getMaxStamina(), stamina + 1);
    setActorAnim(player, "crouch_e");
    spawnPopup(player.x, player.z, "🛡 Hunker +1⚡", "#b87c2a");
    setHint("Astrid hunkers in cover (+1 Stamina, low visibility).");
  } else if (card.kind === "rest") {
    const before = stamina;
    stamina = Math.min(getMaxStamina(), stamina + card.restore);
    const gained = stamina - before;
    setActorAnim(player, "crouch_e");
    spawnPopup(player.x, player.z, "☕ Rest +" + gained + "⚡", "#4f7d44");
    setHint("Astrid catches her breath (+" + gained + " Stamina).");
  } else if (card.kind === "heal") {
    playerHp = Math.min(getMaxHp(), playerHp + card.heal);
    spawnPopup(player.x, player.z, "🩹 +1 HP", "#2f8a57");
    setHint("Astrid patches up (+1 HP).");
  } else if (card.kind === "distract") {
    spawnPopup(node.x, node.z, "🥫 *CLANK!*", "#b87c2a");
    let lured = 0;
    for (const g of guards) {
      if (!g.alive) continue;
      if (Math.hypot(g.x - node.x, g.z - node.z) <= 18) {
        g.lureNode = node; g.state = "suspicious";
        g.viewAngle = Math.atan2(node.z - g.z, node.x - g.x);
        setActorAnim(g, "suspicious_e");
        lured++;
      }
    }
    setHint(lured ? "Clank! Guard investigates the thrown can." : "Can clattered — no guard nearby.");
  } else if (card.kind === "combat") {
    const target = guards.find(g => g.alive && g.col === node.col && g.row === node.row);
    if (target) {
      setActorAnim(player, "melee_e");
      player.facing = target.x >= player.x ? 1 : -1;
      target.hp -= card.dmg;
      spawnPopup(target.x, target.z, "💥 -" + card.dmg + " HP", "#a63d32");
      if (target.hp <= 0) {
        target.alive = false; target.group.visible = false; target.cone.mesh.visible = false;
        spawnPopup(target.x, target.z, "Guard Down!", "#2e6b62");
        setHint("Militia guard neutralized!");
      } else {
        target.state = "alarmed";
        setActorAnim(target, "alarmed_e");
        setHint(card.name + " hits for " + card.dmg + " dmg!");
      }
      setTimeout(() => { if (!player.moving) setActorAnim(player, "idle_e"); }, 450);
    }
  }

  renderCardBar();
  refreshNodeHighlights();
  return true;
}

function alertGuardsByNoise(nx, nz, radius) {
  for (const g of guards) {
    if (!g.alive) continue;
    if (Math.hypot(g.x - nx, g.z - nz) <= radius && g.state === "patrol") {
      g.state = "suspicious";
      g.viewAngle = Math.atan2(nz - g.z, nx - g.x);
      setActorAnim(g, "suspicious_e");
    }
  }
}

// =========================================================================
// End Turn -> Companions (with Stamina!) -> Guards -> Stamina Regen + Refresh
// =========================================================================
async function runEndTurn() {
  if (gameOver || phase !== "player") return;
  phase = "companions";
  syncHud();
  renderCardBar();
  showBanner("Allies acting...", 900);

  // Companions auto-play cards spending their own Stamina (or Rest if low!)
  for (let i = 0; i < companions.length; i++) {
    const c = companions[i];
    c.hunkered = false;
    const nearGuard = guards.find(g => g.alive && Math.abs(g.col - c.col) + Math.abs(g.row - c.row) <= 2);

    if (c.stamina <= 1) {
      c.stamina = Math.min(c.maxStamina, c.stamina + 3);
      c.updateBadge();
      setActorAnim(c, "crouch_e");
      spawnPopup(c.x, c.z, "☕ Rest +3⚡", "#4f7d44");
      continue;
    }

    if (nearGuard && c.stamina >= 1 && Math.random() < 0.55) {
      c.stamina -= 1;
      c.updateBadge();
      nearGuard.hp -= 1;
      setActorAnim(c, "melee_e");
      spawnPopup(c.x, c.z, "🎯 Ranged (-1⚡)", "#a63d32");
      if (nearGuard.hp <= 0) {
        nearGuard.alive = false; nearGuard.group.visible = false; nearGuard.cone.mesh.visible = false;
        spawnPopup(nearGuard.x, nearGuard.z, "Guard Down!", "#2e6b62");
      }
      continue;
    }

    const desiredCol = Math.max(0, Math.min(COLS - 1, player.col - (i % 2 === 0 ? 1 : 0)));
    const desiredRow = (player.row + (i % 2 === 0 ? 1 : 2)) % ROWS;
    let stepC = c.col + Math.sign(desiredCol - c.col);
    let stepR = c.row + Math.sign(desiredRow - c.row);
    if (!isPassable(stepC, stepR)) {
      if (isPassable(stepC, c.row)) stepR = c.row;
      else if (isPassable(c.col, stepR)) stepC = c.col;
      else { stepC = c.col; stepR = c.row; }
    }
    const dest = getNode(stepC, stepR);
    if (dest && (dest.col !== c.col || dest.row !== c.row) && c.stamina >= 1) {
      const fast = Math.abs(player.col - c.col) >= 2 && c.stamina >= 2;
      const cost = fast ? 2 : 1;
      c.stamina -= cost;
      c.updateBadge();
      c.col = dest.col; c.row = dest.row;
      c.targetX = dest.x; c.targetZ = dest.z;
      c.facing = dest.x >= c.x ? 1 : -1;
      c.moving = true; c.speed = fast ? 7.4 : 5.4;
      setActorAnim(c, fast ? "walk_e" : "sneak_e");
      spawnPopup(c.x, c.z, (fast ? "▶ Advance (-2⚡)" : "👣 Sneak (-1⚡)"), "#2e6b62");
    } else {
      c.hunkered = true;
      c.stamina = Math.min(c.maxStamina, c.stamina + 1);
      c.updateBadge();
      setActorAnim(c, "crouch_e");
      spawnPopup(c.x, c.z, "🛡 Hunker (+1⚡)", "#b87c2a");
    }
  }
  await new Promise(r => setTimeout(r, 560));

  // Guards turn
  phase = "guards";
  showBanner("Militia patrolling...", 850);
  for (const g of guards) {
    if (!g.alive) continue;
    let nextNode = null;
    if (g.lureNode) {
      const dc = Math.sign(g.lureNode.col - g.col), dr = Math.sign(g.lureNode.row - g.row);
      if (isPassable(g.col + dc, g.row + dr)) nextNode = getNode(g.col + dc, g.row + dr);
      else if (isPassable(g.col + dc, g.row)) nextNode = getNode(g.col + dc, g.row);
      if (!nextNode || (nextNode.col === g.lureNode.col && nextNode.row === g.lureNode.row)) g.lureNode = null;
    } else {
      g.patrolIdx = (g.patrolIdx + 1) % g.patrol.length;
      const [pc, pr] = g.patrol[g.patrolIdx];
      if (isPassable(pc, pr)) nextNode = getNode(pc, pr);
    }
    if (nextNode) {
      const dx = nextNode.x - g.x, dz = nextNode.z - g.z;
      g.col = nextNode.col; g.row = nextNode.row;
      g.targetX = nextNode.x; g.targetZ = nextNode.z;
      g.viewAngle = Math.atan2(dz, dx);
      g.facing = dx >= 0 ? 1 : -1;
      g.moving = true; g.speed = 5.4;
      setActorAnim(g, g.state === "alarmed" ? "alarmed_e" : "walk_e");
    }
  }
  await new Promise(r => setTimeout(r, 620));

  // Guard detection & damage check (reduced by 3D cover shields & Hunker!)
  const pNode = getNode(player.col, player.row);
  for (const g of guards) {
    if (!g.alive) continue;
    const dx = player.x - g.x, dz = player.z - g.z;
    const dist = Math.hypot(dx, dz);
    let diff = Math.atan2(dz, dx) - g.viewAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const coverMult = pNode.cover === 2 ? 0.45 : pNode.cover === 1 ? 0.72 : 1.0;
    const hunkerMult = player.hunkered ? 0.4 : 1.0;
    const effRange = g.viewRange * coverMult * hunkerMult;
    if (dist <= effRange && Math.abs(diff) <= g.halfAngle && hasLineOfSight(g.x, g.z, player.x, player.z)) {
      g.state = "alarmed";
      setActorAnim(g, "alarmed_e");
      playerHp -= 1;
      spawnPopup(player.x, player.z, "⚠ Spotted! -1 HP", "#a63d32");
      if (playerHp <= 0) {
        gameOver = true;
        defeatModal.classList.remove("hidden");
        syncHud();
        return;
      }
    }
  }

  // Start Next Turn: Auto-refresh fixed hand + Stamina recharge!
  turnNumber++;
  const regen = getBaseRegen() + (movedThisTurn ? 0 : 1);
  stamina = Math.min(getMaxStamina(), stamina + regen);
  for (const c of companions) {
    c.stamina = Math.min(c.maxStamina, c.stamina + 2);
    c.updateBadge();
  }
  movedThisTurn = false;
  usedOnceThisTurn.clear();
  phase = "player";
  showBanner("Turn " + turnNumber + " · +" + regen + "⚡ Stamina", 1200);
  setHint("Turn " + turnNumber + " · Cards auto-refreshed · Stamina " + stamina + "/" + getMaxStamina());
  renderCardBar();
  refreshNodeHighlights();
}

// =========================================================================
// Exit Reward Screen — Permanent Upgrades & Unlocked Action Cards
// =========================================================================
function buildRewardOptions() {
  const opts = [];
  if (!saveState.unlocked.includes("quietstep")) {
    opts.push({
      badge: "Unlock Card · 1⚡",
      name: "Quiet Step",
      meta: "Adds Quiet Step (1-2 nodes silently) to your fixed hand.",
      apply: () => saveState.unlocked.push("quietstep"),
    });
  }
  if (!saveState.unlocked.includes("sprint")) {
    opts.push({
      badge: "Unlock Card · 2⚡",
      name: "Sprint",
      meta: "Adds Sprint (burst up to 3 nodes) to your fixed hand.",
      apply: () => saveState.unlocked.push("sprint"),
    });
  }
  opts.push({
    badge: "Upgrade",
    name: "+1 Max Stamina",
    meta: "Permanently raises Max Stamina for Astrid & all companions.",
    apply: () => { saveState.maxStaminaBonus = (saveState.maxStaminaBonus || 0) + 1; },
  });
  if (opts.length < 3) {
    opts.push({
      badge: "Upgrade",
      name: "Second Wind",
      meta: "+1 passive Stamina recharge at the start of every turn.",
      apply: () => { saveState.regenBonus = (saveState.regenBonus || 0) + 1; },
    });
  }
  if (opts.length < 3) {
    opts.push({
      badge: "Upgrade",
      name: "Thick Coat",
      meta: "+1 Max HP for Astrid on all future runs.",
      apply: () => { saveState.maxHpBonus = (saveState.maxHpBonus || 0) + 1; },
    });
  }
  return opts.slice(0, 3);
}

function openRewardScreen() {
  if (gameOver) return;
  gameOver = true;
  rewardTitle.textContent = "Run " + saveState.run + " Cleared — Loading Dock!";
  rewardChoicesEl.innerHTML = "";
  const choices = buildRewardOptions();
  choices.forEach((ch) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "reward-option";
    btn.innerHTML =
      '<span class="reward-badge">' + ch.badge + '</span>' +
      '<span class="reward-name">' + ch.name + '</span>' +
      '<span class="reward-meta">' + ch.meta + '</span>';
    btn.addEventListener("click", () => {
      ch.apply();
      saveState.run += 1;
      saveProgress();
      rewardModal.classList.add("hidden");
      initRun();
      showBanner("Run " + saveState.run + " · " + ch.name + "!", 1700);
    });
    rewardChoicesEl.appendChild(btn);
  });
  rewardModal.classList.remove("hidden");
  syncHud();
}

// =========================================================================
// Initialize / Reset Run
// =========================================================================
function clearActors() {
  if (player) scene.remove(player.group);
  if (marta) scene.remove(marta.group);
  for (const c of companions) scene.remove(c.group);
  for (const g of guards) { scene.remove(g.group); scene.remove(g.cone.mesh); }
  companions = []; guards = [];
}

function initRun() {
  clearActors();
  gameOver = false; turnNumber = 1; phase = "player";
  stamina = getMaxStamina();
  playerHp = getMaxHp();
  movedThisTurn = false;
  usedOnceThisTurn.clear();
  inventory = []; panOffsetX = 0;
  rewardModal.classList.add("hidden");
  defeatModal.classList.add("hidden");
  barkBox.classList.add("hidden");

  activePickups = new Map(INITIAL_PICKUPS.map(it => [it.id, { ...it }]));
  buildPickups();

  player = createActor({ id: "astrid", role: "player", stripSet: STRIPS.survivor, col: 0, row: 1, label: "Astrid (You)", height: 2.7, hp: playerHp });
  marta  = createActor({ id: "marta",  role: "villager", stripSet: STRIPS.villager, col: 1, row: 0, label: "Märta", height: 2.45, hp: 2 });

  const compMaxStam = getCompanionMaxStamina();
  for (let i = 0; i < partySize; i++) {
    const sp = COMPANION_SPECS[i];
    const c = createActor({
      id: "comp-" + i, role: "companion", stripSet: STRIPS.survivor,
      col: 0, row: sp.startRow, label: sp.name, tint: sp.tint, height: 2.55,
      showStamina: true, maxStamina: compMaxStam,
    });
    companions.push(c);
  }

  const g1 = createActor({ id: "guard-1", role: "guard", stripSet: STRIPS.guard, col: 3, row: 1, label: "Militia Guard", height: 2.7, hp: 2 });
  g1.patrol = [[3, 1], [3, 2], [4, 2], [5, 2], [5, 1], [4, 0], [3, 0]];
  g1.patrolIdx = 0; g1.viewRange = 7.6; g1.halfAngle = 0.44; g1.viewAngle = Math.PI; g1.state = "patrol"; g1.cone = createViewCone();

  const g2 = createActor({ id: "guard-2", role: "guard", stripSet: STRIPS.guard, col: 7, row: 1, label: "Dock Guard", height: 2.7, hp: 2 });
  g2.patrol = [[7, 1], [7, 0], [6, 0], [6, 1], [6, 2], [7, 2]];
  g2.patrolIdx = 0; g2.viewRange = 7.8; g2.halfAngle = 0.46; g2.viewAngle = Math.PI; g2.state = "patrol"; g2.cone = createViewCone();
  guards.push(g1, g2);

  applyTacticalVisibility();
  renderCardBar();
  refreshNodeHighlights();
  showBanner("Run " + saveState.run + " · Turn 1 · ⚡ " + stamina + "/" + getMaxStamina(), 1450);
  setHint("Turn 1 · Drag a card onto a gold node · Rest to recharge Stamina");
}

function applyTacticalVisibility() {
  const all = [player, marta, ...companions, ...guards].filter(Boolean);
  for (const a of all) {
    a.spriteMesh.visible = !tacticalMode;
    a.iconMesh.visible = tacticalMode;
  }
}

// =========================================================================
// Raycasting, Drag-and-Drop Cards & Tap Fallback
// =========================================================================
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();

function pickNodeAtClient(cx, cy) {
  const rect = canvasEl.getBoundingClientRect();
  if (cx < rect.left || cx > rect.right || cy < rect.top || cy > rect.bottom) return null;
  ndc.x = ((cx - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((cy - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
  const fills = [...nodeMeshes.values()].map(m => m.fill);
  const hits = raycaster.intersectObjects(fills, false);
  if (hits.length) return hits[0].object.userData.node;
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const pt = new THREE.Vector3();
  if (raycaster.ray.intersectPlane(plane, pt)) {
    let best = null, bestD = 2.6;
    for (const n of NODES) {
      if (n.blocked) continue;
      const d = Math.hypot(n.x - pt.x, n.z - pt.z);
      if (d < bestD) { bestD = d; best = n; }
    }
    return best;
  }
  return null;
}

function startCardDrag(ev, cardId, btnEl) {
  const def = CARD_DEFS[cardId];
  dragState = { cardId, btnEl, startX: ev.clientX, startY: ev.clientY, moved: false };
  ghostCost.textContent = def.cost;
  ghostName.textContent = def.name;
  ghostMeta.textContent = def.meta;
  dragGhost.className = "drag-ghost" + (def.cls ? " " + def.cls : "");
  dragGhost.style.left = ev.clientX + "px";
  dragGhost.style.top = ev.clientY + "px";
  btnEl.classList.add("dragging");
}

window.addEventListener("pointermove", (ev) => {
  if (!dragState) return;
  if (Math.hypot(ev.clientX - dragState.startX, ev.clientY - dragState.startY) > 10) {
    dragState.moved = true;
    dragGhost.classList.remove("hidden");
  }
  dragGhost.style.left = ev.clientX + "px";
  dragGhost.style.top = ev.clientY + "px";
  hoveredNode = pickNodeAtClient(ev.clientX, ev.clientY);
  refreshNodeHighlights();
});

window.addEventListener("pointerup", (ev) => {
  if (!dragState) return;
  const ds = dragState;
  dragState = null;
  dragGhost.classList.add("hidden");
  ds.btnEl.classList.remove("dragging");
  const target = pickNodeAtClient(ev.clientX, ev.clientY);
  hoveredNode = null;
  if (ds.moved && target) {
    playCardOnNode(ds.cardId, target);
  } else if (!ds.moved) {
    const def = CARD_DEFS[ds.cardId];
    if (def && (def.kind === "hunker" || def.kind === "heal" || def.kind === "rest")) {
      playCardOnNode(ds.cardId, getNode(player.col, player.row));
    }
  }
  refreshNodeHighlights();
});

// Tap-to-play fallback + horizontal camera pan on canvas
let panDrag = null;
canvasEl.addEventListener("pointerdown", (e) => {
  panDrag = { x: e.clientX, startPan: panOffsetX, moved: false };
});
canvasEl.addEventListener("pointermove", (e) => {
  if (!panDrag) return;
  const dx = e.clientX - panDrag.x;
  if (Math.abs(dx) > 8) panDrag.moved = true;
  if (panDrag.moved) panOffsetX = Math.max(-22, Math.min(22, panDrag.startPan - dx * 0.045));
});
canvasEl.addEventListener("pointerup", (e) => {
  if (!panDrag) return;
  const wasMove = panDrag.moved;
  panDrag = null;
  if (!wasMove && !dragState) {
    const node = pickNodeAtClient(e.clientX, e.clientY);
    if (node) playCardOnNode(selectedCardId, node);
  }
});

// Controls
document.querySelectorAll(".seg-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    partySize = Number(btn.dataset.party);
    document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b === btn));
    initRun();
  });
});
document.getElementById("btn-tactical").addEventListener("click", (e) => {
  tacticalMode = !tacticalMode;
  e.currentTarget.classList.toggle("active", tacticalMode);
  e.currentTarget.setAttribute("aria-pressed", String(tacticalMode));
  applyTacticalVisibility();
});
document.getElementById("btn-reset").addEventListener("click", () => initRun());
document.getElementById("btn-retry").addEventListener("click", () => initRun());
document.getElementById("btn-skip-reward").addEventListener("click", () => {
  saveState.run += 1; saveProgress();
  rewardModal.classList.add("hidden");
  initRun();
});
document.getElementById("btn-wipe-run").addEventListener("click", () => {
  saveState = { run: 1, unlocked: [], maxStaminaBonus: 0, regenBonus: 0, maxHpBonus: 0 };
  saveProgress();
  rewardModal.classList.add("hidden");
  initRun();
});
document.getElementById("bark-close").addEventListener("click", () => barkBox.classList.add("hidden"));
endTurnBtn.addEventListener("click", () => runEndTurn());

// =========================================================================
// Resize & Animation Loop (~54° Top-Down Tactical Camera!)
// =========================================================================
function resize() {
  const w = Math.max(1, viewportEl.clientWidth);
  const h = Math.max(1, viewportEl.clientHeight);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w < h ? 41 : 34;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(viewportEl);
resize();

let camX = -17.0, clockPrev = performance.now(), elapsed = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - clockPrev) / 1000);
  clockPrev = now;
  elapsed += dt;

  const all = [player, marta, ...companions, ...guards].filter(Boolean);
  for (const a of all) {
    if (!a.alive) continue;
    if (a.moving) {
      const dx = a.targetX - a.x, dz = a.targetZ - a.z;
      const d = Math.hypot(dx, dz);
      if (d <= a.speed * dt + 0.05) {
        a.x = a.targetX; a.z = a.targetZ; a.moving = false;
        if (a.role === "guard") setActorAnim(a, a.state === "alarmed" ? "alarmed_e" : "idle_e");
        else if (!a.hunkered) setActorAnim(a, "idle_e");
      } else {
        a.x += (dx / d) * a.speed * dt;
        a.z += (dz / d) * a.speed * dt;
      }
      a.group.position.set(a.x, 0, a.z);
    }
    stepActorAnim(a, dt, a.moving ? 8 : 4);
  }

  for (const g of guards) {
    if (!g.alive) continue;
    updateViewCone(g.cone, g.x, g.z, g.viewAngle, g.viewRange, g.halfAngle, g.state);
  }

  for (const sp of pickupSprites.values()) {
    sp.position.y = 1.0 + 0.14 * Math.sin(elapsed * 3.2 + sp.position.x);
  }

  for (let i = popups.length - 1; i >= 0; i--) {
    const p = popups[i];
    p.age += dt;
    p.sprite.position.y += dt * 0.72;
    p.sprite.material.opacity = Math.max(0, 1 - p.age / p.dur);
    if (p.age >= p.dur) {
      scene.remove(p.sprite); p.tex.dispose(); popups.splice(i, 1);
    }
  }

  // ~54° top-down wargame camera (80° in Tactical View), left -> right progression
  const leadX = camera.aspect < 1 ? 3.2 : 5.5;
  const targetCamX = Math.max(-21.0, Math.min(18.5, (player ? player.x + leadX : -20) + panOffsetX));
  camX += (targetCamX - camX) * Math.min(1, dt * 4.5);
  if (tacticalMode) {
    camera.position.set(camX, 27.5, 4.8);
    camera.lookAt(camX, 0, 1.4);
  } else {
    camera.position.set(camX, 15.2, 12.6);
    camera.lookAt(camX, 0.2, 1.4);
  }

  refreshNodeHighlights(elapsed);
  renderer.render(scene, camera);
}

// Debug hook for automated testing
window.__solstormDebug = {
  getState: () => ({
    run: saveState.run,
    handCount: getFixedHandIds().length,
    turnNumber,
    stamina,
    maxStamina: getMaxStamina(),
    hp: playerHp,
    col: player?.col,
    row: player?.row,
    companions: companions.map(c => ({ name: c.label, stamina: c.stamina, max: c.maxStamina })),
    phase,
  }),
  playCardById: (id, col, row) => playCardOnNode(id, getNode(col, row)),
  reachExitForTest: () => openRewardScreen(),
};

initRun();
requestAnimationFrame(animate);
