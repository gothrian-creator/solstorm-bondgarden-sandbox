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

// ---------------------------------------------------------------------------
// Persistent progress: cycling deck (cards added by rewards)
// ---------------------------------------------------------------------------
const STORAGE_KEY = "solstorm_levels_v5";
const STARTER_DECK = ["adv", "sneak", "adv", "sneak", "retreat", "hunker", "melee", "ranged", "distract", "bandage", "rest", "sneak"];

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (p && typeof p.run === "number") {
        return {
          run: p.run || 1,
          deck: Array.isArray(p.deck) && p.deck.length >= 6 ? p.deck : STARTER_DECK.slice(),
          maxStaminaBonus: p.maxStaminaBonus || 0,
          maxHpBonus: p.maxHpBonus || 0,
        };
      }
    }
  } catch {}
  return { run: 1, deck: STARTER_DECK.slice(), maxStaminaBonus: 0, maxHpBonus: 0 };
}
let saveState = loadSave();
function saveProgress() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saveState)); } catch {} }

// Card catalog. target: "move" | "self" | "guard" | "node"
const CARD_DEFS = {
  adv:       { id: "adv",       cost: 2, name: "Advance",    meta: "1–2 paths",      target: "move", hops: 2, speed: 5.6, noise: 7,  sneak: false, art: "boot",    tint: "#e9d7b0" },
  sneak:     { id: "sneak",     cost: 1, name: "Sneak",      meta: "1 path · quiet", target: "move", hops: 1, speed: 3.2, noise: 0,  sneak: true,  art: "sneak",   tint: "#d9e2cf" },
  retreat:   { id: "retreat",   cost: 1, name: "Retreat",    meta: "1 path back",    target: "move", hops: 1, speed: 5.0, noise: 2,  sneak: false, art: "retreat", tint: "#e6dcc4" },
  sprint:    { id: "sprint",    cost: 3, name: "Sprint",     meta: "up to 3 paths",  target: "move", hops: 3, speed: 8.0, noise: 10, sneak: false, art: "sprint",  tint: "#f0d3a8" },
  quietstep: { id: "quietstep", cost: 1, name: "Quiet Step", meta: "1–2 · silent",   target: "move", hops: 2, speed: 3.8, noise: 0,  sneak: true,  art: "quiet",   tint: "#d6e0d8" },
  hunker:    { id: "hunker",    cost: 0, name: "Hunker",     meta: "hide 4 s",       target: "self", art: "shield",  tint: "#e8d9b4" },
  melee:     { id: "melee",     cost: 2, name: "Melee",      meta: "guard · 2 dmg",  target: "guard", range: 1, dmg: 2, art: "crowbar", tint: "#ecd0c4" },
  ranged:    { id: "ranged",    cost: 1, name: "Ranged",     meta: "2 paths · 1 dmg",target: "guard", range: 2, dmg: 1, art: "bottle",  tint: "#e4d2c8" },
  distract:  { id: "distract",  cost: 1, name: "Distract",   meta: "throw can · lure", target: "node", range: 3, art: "can", tint: "#eadcb8" },
  bandage:   { id: "bandage",   cost: 1, name: "Bandage",    meta: "heal +1 ♥",      target: "self", art: "bandage", tint: "#f0e4dc" },
  rest:      { id: "rest",      cost: 0, name: "Rest",       meta: "+3 ⚡ stamina",   target: "self", art: "thermos", tint: "#dfe6cc" },
  secondwind:{ id: "secondwind",cost: 0, name: "Second Wind",meta: "+5 ⚡ stamina",   target: "self", art: "wind",    tint: "#d8e4d0" },
};
const REWARD_POOL = [
  { id: "quietstep", desc: "Move 1–2 paths silently and squeeze between shelves." },
  { id: "sprint",    desc: "Burst up to 3 paths. Loud, but fast." },
  { id: "secondwind",desc: "Free card: instantly regain 5 stamina." },
  { id: "adv",       desc: "One more Advance in the cycle." },
  { id: "sneak",     desc: "One more Sneak in the cycle." },
  { id: "distract",  desc: "One more Distract can in the cycle." },
];

function getMaxStamina() { return 7 + (saveState.maxStaminaBonus || 0); }
function getMaxHp() { return 3 + (saveState.maxHpBonus || 0); }
const STAMINA_REGEN_SEC = 1.5;

// ---------------------------------------------------------------------------
// Level graph (hand-authored, irregular) — 61 nodes
// ---------------------------------------------------------------------------
const NODES = {
  // Car park
  start: [-36, 3, "Car Park"], cpNW: [-36, -6, "Car Park"], cpSW: [-36, 11, "Car Park"],
  cpN: [-30.5, -6, "Car Park"], cpC: [-30.5, 3, "Car Park"], cpS: [-30.5, 11, "Car Park"],
  back1: [-32, -13.5, "Car Park · Back"], back2: [-26, -14.5, "Car Park · Back"], back3: [-20.5, -13.5, "Car Park · Back"],
  cpNE: [-24.5, -6, "Car Park"], cpE: [-24.5, 3, "Car Park"], cpSE: [-24.5, 11, "Car Park"],
  corral: [-30, 16.2, "Trolley Corral"], gate: [-20.6, 3, "Entrance"],
  // Entrance / vestibule
  ent: [-17.0, 3, "Entrance"], vest: [-14, 3, "Vestibule"], vestN: [-14, -3, "Vestibule"],
  // Produce
  prW: [-10.5, 3, "Produce"], prN: [-10.5, -3.2, "Produce"], prS: [-10.5, 8.6, "Produce"],
  prC: [-6.8, 3, "Produce"], prN2: [-6.8, -3.2, "Produce"], prS2: [-6.8, 8.6, "Produce"], prE: [-3.4, 3, "Produce"],
  // Aisles
  n0: [-0.5, -6, "Aisle 1"], n1: [4.5, -6, "Aisle 1"], n2: [9.5, -6, "Aisle 1"], n3: [14.5, -6, "Aisle 1"], n4: [19.5, -6, "Aisle 1"],
  m0: [-0.5, 1.2, "Aisle 2"], m1: [4.5, 1.2, "Aisle 2"], m2: [9.5, 1.2, "Aisle 2"], m3: [14.5, 1.2, "Aisle 2"], m4: [19.5, 1.2, "Aisle 2"],
  s0: [-0.5, 8.6, "Aisle 3"], s1: [4.5, 8.6, "Aisle 3"], s2: [9.5, 8.6, "Aisle 3"], s3: [14.5, 8.6, "Aisle 3"], s4: [19.5, 8.6, "Aisle 3"],
  // Back corridor
  b0: [-3.5, -14, "Back Corridor"], b1: [4.5, -14, "Back Corridor"], b2: [9.5, -14, "Back Corridor"], b3: [14.5, -14, "Back Corridor"], b4: [19.5, -14, "Back Corridor"], b5: [26.5, -14, "Back Corridor"],
  // Checkouts
  ckN: [23.6, -5.2, "Checkouts"], ckM: [23.6, 1.4, "Checkouts"], ckS: [23.6, 8.2, "Checkouts"], ckE: [27.8, 1.4, "Checkouts"],
  // Staff room
  stHall: [19.5, 13.6, "Staff Room"], st1: [23.8, 15.6, "Staff Room"], st2: [28.2, 15.6, "Staff Room"], stDead: [28.2, 18.8, "Staff Room"],
  // Stockroom
  skW: [31.6, 1.4, "Stockroom"], skN: [31.6, -6.5, "Stockroom"], skC: [36.2, 0.4, "Stockroom"], skN2: [36.6, -7.2, "Stockroom"], skS: [36.2, 7.6, "Stockroom"],
  // Dock
  dk1: [41.8, 1.0, "Loading Dock"], dk2: [46.6, 1.0, "Loading Dock"], exit: [51.6, 1.0, "Loading Dock · Exit"],
};

// type: normal | vault | squeeze | door
const EDGES = [
  ["start","cpNW"],["start","cpSW"],["start","cpC"],
  ["cpNW","cpN"],["cpSW","cpS"],["cpN","cpC"],["cpC","cpS"],
  ["cpNW","back1"],["back1","back2"],["back2","back3"],["back3","cpNE"],
  ["cpN","cpNE"],["cpC","cpE"],["cpS","cpSE"],["cpNE","cpE"],["cpE","cpSE"],
  ["cpS","corral"],["cpSE","corral"],
  ["cpE","gate"],["cpNE","gate"],["gate","ent"],
  ["ent","vest","door"],["vest","vestN"],["vest","prW"],["vestN","prN"],
  ["prW","prN"],["prW","prS"],["prW","prC"],["prN","prN2"],["prC","prN2"],["prC","prS2"],["prS","prS2"],["prC","prE"],
  ["prN2","n0"],["prE","m0"],["prS2","s0"],
  ["vestN","b0"],
  ["n0","n1"],["n1","n2"],["n2","n3"],["n3","n4"],
  ["m0","m1"],["m1","m2"],["m2","m3"],["m3","m4"],
  ["s0","s1"],["s1","s2"],["s2","s3"],["s3","s4"],
  ["b0","b1"],["b1","b2"],["b2","b3"],["b3","b4"],["b4","b5"],
  ["b1","n1"],["b3","n3"],
  ["n0","m0"],["n2","m2"],["n4","m4"],
  ["n1","m1","squeeze"],
  ["m0","s0"],["m1","s1"],["m3","s3"],["m4","s4"],
  ["n4","ckN"],["m4","ckM"],["s4","ckS"],
  ["ckN","ckM","vault"],["ckM","ckS"],["ckM","ckE"],
  ["s4","stHall","door"],["stHall","st1"],["st1","st2"],["st2","stDead"],["st2","skS"],
  ["ckE","skW"],["b5","skN"],
  ["skW","skN"],["skW","skC"],["skN","skN2"],["skC","skN2"],["skC","skS"],["skW","skS"],
  ["skC","dk1"],["dk1","dk2"],["dk2","exit"],
];

// Blockers: axis-aligned boxes [id, x0, x1, z0, z1, kind]
const BLOCKERS = [
  // parked cars
  ["car1", -34.2, -32.4, -3.4, 0.4, "car"],
  ["car2", -28.2, -26.6, 5.6, 9.0, "car"],
  ["car3", -34.8, -33.2, 6.0, 9.2, "car"],
  ["car4", -28.6, -26.8, -10.6, -8.6, "car"],
  // trolley corral rails (low, but edges shouldn't cross)
  ["corralW", -33.4, -33.0, 13.8, 17.6, "rail"],
  ["corralE", -27.0, -26.6, 13.8, 17.6, "rail"],
  ["corralS", -33.4, -26.6, 17.6, 18.0, "rail"],
  // west store wall with entrance door gap z 1.2..4.8
  ["wallW1", -18.6, -18.0, -17.4, 1.2, "wall"],
  ["wallW2", -18.6, -18.0, 4.8, 20.2, "wall"],
  // north wall
  ["wallN", -18.6, 40.0, -17.6, -17.0, "wall"],
  // south wall
  ["wallS", -18.6, 40.0, 20.2, 20.8, "wall"],
  // shelf row between back corridor and aisle 1 (gaps at x 4.5 and 14.5)
  ["shA1", -5.0, 2.7, -10.8, -9.2, "shelf"],
  ["shA2", 6.3, 12.7, -10.8, -9.2, "shelf"],
  ["shA3", 16.3, 22.0, -10.8, -9.2, "shelf"],
  // shelf row between aisle 1 and aisle 2 (cross at -0.5, 9.5, 19.5; squeeze gap at 4.5)
  ["shB1", 1.0, 3.9, -3.2, -1.6, "shelf"],
  ["shB2", 5.1, 7.7, -3.2, -1.6, "shelf"],
  ["shB3", 11.3, 17.7, -3.2, -1.6, "shelf"],
  // shelf row between aisle 2 and aisle 3 (cross at -0.5, 4.5, 14.5, 19.5)
  ["shC1", 0.9, 3.1, 4.1, 5.7, "shelf"],
  ["shC2", 5.9, 12.9, 4.1, 5.7, "shelf"],
  ["shC3", 16.1, 18.1, 4.1, 5.7, "shelf"],
  // checkout counters between ckN/ckM and ckM/ckS? vault goes over ck counter
  ["chk1", 22.6, 24.6, -2.6, -1.2, "checkout"],
  ["chk2", 25.0, 26.6, 4.4, 6.6, "checkout"],
  // wall between checkouts/aisles and stockroom at x=29.6, gaps
  ["wallK1", 29.3, 29.9, -17.0, -12.2, "wall"],
  ["wallK1b", 29.3, 29.9, -8.8, -9.0, "wall"],
  ["wallK2", 29.3, 29.9, -4.6, -0.2, "wall"],
  ["wallK2b", 29.3, 29.9, 3.0, 5.4, "wall"],
  ["wallK3", 29.3, 29.9, 9.4, 13.6, "wall"],
  // staff room north wall z=11.4, door gap at x 19.5
  ["wallSt1", 15.5, 18.2, 11.1, 11.7, "wall"],
  ["wallSt2", 20.8, 29.9, 11.1, 11.7, "wall"],
  ["wallStE1", 29.3, 29.9, 11.1, 11.3, "wall"],
  ["wallStE2", 29.3, 29.9, 14.6, 20.2, "wall"],
  // stockroom east wall x=39.4, dock door gap z -0.6..2.6
  ["wallD1", 39.1, 39.7, -17.0, -0.6, "wall"],
  ["wallD2", 39.1, 39.7, 2.6, 20.2, "wall"],
];



const NODE_LIST = Object.entries(NODES).map(([id, v]) => ({
  id, x: v[0], z: v[1], zone: v[2], cover: 0, isExit: id === "exit", neighbors: [],
}));
const NODE_BY_ID = new Map(NODE_LIST.map(n => [n.id, n]));
const EDGE_LIST = EDGES.map(([a, b, type], i) => {
  const na = NODE_BY_ID.get(a), nb = NODE_BY_ID.get(b);
  const e = { i, a, b, type: type || "normal", na, nb, len: Math.hypot(nb.x - na.x, nb.z - na.z) };
  na.neighbors.push({ node: nb, edge: e });
  nb.neighbors.push({ node: na, edge: e });
  return e;
});
function edgeBetween(a, b) {
  const n = NODE_BY_ID.get(a);
  const hit = n && n.neighbors.find(nb => nb.node.id === b);
  return hit ? hit.edge : null;
}

function segHitsBox(ax, az, bx, bz, box, pad = 0) {
  const x0 = box[1] - pad, x1 = box[2] + pad, z0 = box[3] - pad, z1 = box[4] + pad;
  let t0 = 0, t1 = 1;
  const dx = bx - ax, dz = bz - az;
  for (const [p, q] of [[-dx, ax - x0], [dx, x1 - ax], [-dz, az - z0], [dz, z1 - az]]) {
    if (Math.abs(p) < 1e-9) { if (q < 0) return false; }
    else {
      const r = q / p;
      if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
      else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
  }
  return t0 <= t1;
}
function hasLineOfSight(ax, az, bx, bz) {
  for (const b of BLOCKERS) {
    if (b[5] === "rail") continue;
    if (segHitsBox(ax, az, bx, bz, b)) return false;
  }
  return true;
}

// Cover: nodes close to tall blockers
const COVER_PROPS = []; // filled after props built: {x, z, r, cover}
function computeCover() {
  for (const n of NODE_LIST) {
    let best = 0;
    for (const p of COVER_PROPS) {
      if (Math.hypot(n.x - p.x, n.z - p.z) <= p.r) best = Math.max(best, p.cover);
    }
    n.cover = best;
  }
}

// Graph search with card rules
function edgeAllowed(edge, card) {
  if (edge.type === "squeeze" && !(card && card.sneak)) return false;
  return true;
}
function reachableWithin(startId, maxHops, card, filterFn) {
  const dist = new Map([[startId, 0]]);
  const prev = new Map();
  const q = [startId];
  while (q.length) {
    const cur = q.shift();
    const d = dist.get(cur);
    if (d >= maxHops) continue;
    for (const { node, edge } of NODE_BY_ID.get(cur).neighbors) {
      if (!edgeAllowed(edge, card)) continue;
      if (dist.has(node.id)) continue;
      dist.set(node.id, d + 1);
      prev.set(node.id, { from: cur, edge });
      q.push(node.id);
    }
  }
  dist.delete(startId);
  return { dist, prev };
}
function pathTo(prev, startId, targetId) {
  const path = [];
  let cur = targetId;
  while (cur !== startId) {
    const p = prev.get(cur);
    if (!p) return null;
    path.unshift({ from: p.from, to: cur, edge: p.edge });
    cur = p.from;
  }
  return path;
}
function graphDistance(a, b, maxHops = 99) {
  if (a === b) return 0;
  const { dist } = reachableWithin(a, maxHops, { sneak: true });
  return dist.has(b) ? dist.get(b) : Infinity;
}
function shortestPath(a, b) {
  const { prev } = reachableWithin(a, 99, { sneak: true });
  return pathTo(prev, a, b) || [];
}

const PICKUPS = [
  { id: "food",    node: "corral", kind: "food",    name: "Canned Food" },
  { id: "scrap",   node: "back2",  kind: "scrap",   name: "Scrap" },
  { id: "coffee",  node: "b2",     kind: "stamina", name: "Thermos" },
  { id: "battery", node: "skN2",   kind: "stamina", name: "Batteries" },
  { id: "bandage", node: "stDead", kind: "heal",    name: "Bandage" },
  { id: "apple",   node: "prS",    kind: "heal",    name: "Fruit" },
];

const MARTA_BARKS = [
  "The aisles run between the shelves — mind the gaps, some are only wide enough to sneak through.",
  "You can vault the checkout counter, but it costs extra stamina.",
  "Staff room door squeaks! Go through the back corridor if you want to stay quiet.",
  "Stamina comes back on its own. Wait a breath before the next card.",
];

const COMPANION_SPECS = [
  { name: "Torsten", tint: 0xf0e4ce },
  { name: "Signe",   tint: 0xd9ecdf },
  { name: "Birk",    tint: 0xdde5f2 },
  { name: "Runa",    tint: 0xf2d8d8 },
];

// ---------------------------------------------------------------------------
// Assets
// ---------------------------------------------------------------------------
const SPRITE_BASE = "./sprites/npc-sprites/";
const ENV_BASE = "./assets/env/";
const texLoader = new THREE.TextureLoader();
const ASSET_V = "5.1";
const texCache = new Map();
const stripWaiters = new Map();
const stripMaterials = new Set();
// 1x1 transparent placeholder so textures never sit with null image data
const BLANK_CANVAS = (() => { const c = document.createElement("canvas"); c.width = 4; c.height = 4; return c; })();
// Load an image with retries: some browsers (seen in headless Chrome) abort
// image requests fired during module start-up; retry with a fresh URL.
function loadImageRetry(url, onOk, tries = 0) {
  const sep = url.includes("?") ? "&" : "?";
  const full = url + sep + "v=" + ASSET_V + (tries ? "&r=" + tries : "");
  const img = new Image();
  img.decoding = "async";
  img.onload = () => onOk(img);
  img.onerror = () => { if (tries < 6) setTimeout(() => loadImageRetry(url, onOk, tries + 1), 250 + tries * 350); };
  img.src = full;
}
function loadStrip(relPath) {
  if (texCache.has(relPath)) return texCache.get(relPath);
  const t = new THREE.Texture(BLANK_CANVAS);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  // no mipmaps: the strip starts as a small placeholder canvas and is swapped for the
  // real image later; a stale placeholder mip chain made characters invisible
  t.minFilter = THREE.LinearFilter;
  t.generateMipmaps = false;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.repeat.set(0.25, 1);
  t.userData.loaded = false;
  t.needsUpdate = true;
  loadImageRetry(SPRITE_BASE + relPath, (img) => {
    t.image = img;
    t.userData.loaded = true;
    t.needsUpdate = true;
    const waiters = stripWaiters.get(relPath);
    if (waiters) { for (const w of waiters) w(img, relPath); stripWaiters.delete(relPath); }
  });
  texCache.set(relPath, t);
  return t;
}
function makeStripTexture(img) {
  const c = new THREE.Texture(img);
  c.colorSpace = THREE.SRGBColorSpace;
  c.magFilter = THREE.LinearFilter;
  c.minFilter = THREE.LinearFilter;
  c.generateMipmaps = false;
  c.wrapS = THREE.RepeatWrapping;
  c.wrapT = THREE.ClampToEdgeWrapping;
  c.repeat.set(0.25, 1);
  c.needsUpdate = true;
  return c;
}
function cloneStrip(relPath) {
  const base = loadStrip(relPath);
  // Own Source per actor: textures cloned from the placeholder-backed base stayed blank on the GPU
  const c = makeStripTexture(base.userData.loaded ? base.image : BLANK_CANVAS);
  c.userData.rel = relPath;
  c.minFilter = THREE.LinearFilter;
  c.generateMipmaps = false;
  c.repeat.set(0.25, 1);
  c.offset.set(0, 0);
  if (!base.userData.loaded) {
    if (!stripWaiters.has(relPath)) stripWaiters.set(relPath, []);
    stripWaiters.get(relPath).push((img, rel) => {
      if (c.userData.rel !== rel) return;
      // a texture first uploaded as the placeholder canvas does not show the swapped-in image,
      // so give the material a brand-new texture built from the loaded image
      const fresh = makeStripTexture(img);
      fresh.userData.rel = rel;
      for (const m of stripMaterials) if (m.map === c) { m.map = fresh; m.needsUpdate = true; }
      c.dispose();
    });
  }
  return c;
}
function loadTex(url, rx = 1, ry = 1) {
  const key = url + ":" + rx + ":" + ry;
  if (texCache.has(key)) return texCache.get(key);
  const t = new THREE.Texture(BLANK_CANVAS);
  t.colorSpace = THREE.SRGBColorSpace;
  if (rx !== 1 || ry !== 1) { t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); }
  t.needsUpdate = true;
  loadImageRetry(url, (img) => { t.image = img; t.needsUpdate = true; });
  texCache.set(key, t);
  return t;
}
const STRIPS = {
  guard: {
    idle_e: "enemies/hog/vakt-milis/vakt-milis_idle_e.webp",
    walk_e: "enemies/hog/vakt-milis/vakt-milis_walk_e.webp",
    suspicious_e: "enemies/hog/vakt-milis/vakt-milis_suspicious_e.webp",
    alarmed_e: "enemies/hog/vakt-milis/vakt-milis_alarmed_e.webp",
    icon: "icons/vakt-milis_icon.webp",
  },
  villager: {
    idle_e: "neutral/byborna/bybo-smabyn/bybo-smabyn_idle_e.webp",
    talk_e: "neutral/byborna/bybo-smabyn/bybo-smabyn_talk_e.webp",
    icon: "icons/bybo-smabyn_icon.webp",
  },
  survivor: {
    idle_e: "friendly/overlevare/overlevare_idle_e.webp",
    walk_e: "friendly/overlevare/overlevare_walk_e.webp",
    sneak_e: "friendly/overlevare/overlevare_sneak_e.webp",
    crouch_e: "friendly/overlevare/overlevare_crouch_e.webp",
    melee_e: "friendly/overlevare/overlevare_melee_e.webp",
    icon: "icons/overlevare_icon.webp",
  },
};
Object.values(STRIPS).forEach(set => Object.entries(set).forEach(([k, p]) => { if (k === "icon") loadTex(SPRITE_BASE + p); else loadStrip(p); }));

// ---------------------------------------------------------------------------
// Renderer / scene / camera (~54° top-down, same as v4)
// ---------------------------------------------------------------------------
const viewportEl = document.getElementById("viewport");
const canvasEl = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: false, powerPreference: "high-performance" });
// DPR capped at 1.5 for smooth play on mid-range tablets
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe5d8bf);
scene.fog = new THREE.Fog(0xe5d8bf, 90, 190);

const camera = new THREE.PerspectiveCamera(35, 1, 0.5, 400);
scene.add(new THREE.HemisphereLight(0xfff7e4, 0x8a7558, 1.08));
const sunLight = new THREE.DirectionalLight(0xfff1d6, 0.9);
sunLight.position.set(-10, 40, 22);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.left = -60;
sunLight.shadow.camera.right = 60;
sunLight.shadow.camera.top = 40;
sunLight.shadow.camera.bottom = -40;
sunLight.shadow.camera.near = 4;
sunLight.shadow.camera.far = 120;
sunLight.shadow.bias = -0.001;
scene.add(sunLight);
scene.add(sunLight.target);

// ---------------------------------------------------------------------------
// Watercolour textures (warmer, more hand-drawn detail than v4)
// ---------------------------------------------------------------------------
const INK_MAT = new THREE.LineBasicMaterial({ color: 0x3b2718, transparent: true, opacity: 0.7 });

function makeWatercolorTex(baseHex, washHex, style = "wood", label = "") {
  const key = "wc:" + baseHex + ":" + washHex + ":" + style + ":" + label;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 26; i++) {
    const x = (i * 53) % 256, y = (i * 79) % 256, r = 30 + (i % 5) * 20;
    const g = ctx.createRadialGradient(x, y, 3, x, y, r);
    g.addColorStop(0, washHex);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // scratchy ink hatching
  ctx.strokeStyle = "rgba(59, 39, 24, 0.36)";
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  if (style === "wood" || style === "falun") {
    const step = style === "falun" ? 30 : 40;
    for (let x = step; x < 256; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + ((x % 3) - 1) * 1.5, 0);
      for (let y = 0; y <= 256; y += 32) ctx.lineTo(x + Math.sin(y * 0.07 + x) * 2.2, y);
      ctx.stroke();
    }
    // knots & nail heads
    ctx.strokeStyle = "rgba(59, 39, 24, 0.3)";
    for (let i = 0; i < 7; i++) {
      const kx = (i * 71 + 20) % 240, ky = (i * 97 + 30) % 240;
      ctx.beginPath(); ctx.ellipse(kx, ky, 5, 3, i, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (style === "crate") {
    for (let y = 44; y < 256; y += 44) { ctx.beginPath(); ctx.moveTo(8, y); ctx.lineTo(248, y + (y % 5) - 2); ctx.stroke(); }
    ctx.strokeStyle = "rgba(59, 39, 24, 0.5)"; ctx.lineWidth = 5; ctx.strokeRect(8, 8, 240, 240);
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(12, 12); ctx.lineTo(244, 244); ctx.stroke();
  } else if (style === "freezer") {
    ctx.fillStyle = "rgba(182, 212, 224, 0.45)"; ctx.fillRect(14, 14, 228, 120); ctx.strokeRect(14, 14, 228, 120);
    ctx.fillStyle = "rgba(150, 90, 56, 0.28)"; ctx.fillRect(0, 218, 256, 38);
  } else if (style === "car") {
    ctx.fillStyle = "rgba(138, 78, 44, 0.25)";
    for (let i = 0; i < 22; i++) { ctx.beginPath(); ctx.arc((i * 41) % 256, 170 + (i * 19) % 82, 5 + (i % 7), 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = "rgba(59,39,24,0.25)";
    for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo((i * 33) % 256, 20); ctx.quadraticCurveTo((i * 33 + 20) % 256, 60, (i * 33 + 8) % 256, 110); ctx.stroke(); }
  } else if (style === "sign") {
    ctx.fillStyle = "#efe3c4"; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#5b3f26"; ctx.lineWidth = 10; ctx.strokeRect(8, 8, 240, 240);
  } else if (style === "shelf") {
    // shelf boards with goods painted on the side faces
    ctx.strokeStyle = "rgba(59, 39, 24, 0.45)"; ctx.lineWidth = 3;
    for (let y = 30; y < 256; y += 56) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y + 1); ctx.stroke(); }
    const cols = ["#c45843", "#d9a441", "#6c945c", "#5c859e", "#c27c44", "#9e5d75"];
    for (let row = 0; row < 4; row++) {
      for (let j = 0; j < 8; j++) {
        const x = 8 + j * 31, y = 34 + row * 56;
        ctx.fillStyle = cols[(j + row * 2) % cols.length];
        ctx.globalAlpha = 0.85;
        if ((j + row) % 2) { ctx.fillRect(x, y + 12, 20, 40); }
        else { ctx.beginPath(); ctx.roundRect(x + 2, y + 16, 17, 36, 5); ctx.fill(); }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "rgba(59,39,24,0.55)"; ctx.lineWidth = 1.5;
        ctx.strokeRect(x, y + 12, 20, 40);
      }
    }
  } else if (style === "tile") {
    ctx.strokeStyle = "rgba(90, 70, 45, 0.28)"; ctx.lineWidth = 2;
    for (let y = 0; y <= 256; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y + 1); ctx.stroke(); }
    for (let x = 0; x <= 256; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 1, 256); ctx.stroke(); }
  }
  if (label) {
    ctx.fillStyle = "#3a2515";
    ctx.font = "bold 36px Georgia, serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const lines = label.split("\n");
    lines.forEach((ln, idx) => ctx.fillText(ln, 128, 128 + (idx - (lines.length - 1) / 2) * 44));
  }
  // paper grain
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = i % 3 ? "rgba(62, 44, 26, 0.07)" : "rgba(255, 250, 235, 0.12)";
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
  if (opts.ink !== false) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), INK_MAT));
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
  shelfSide:new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#8a9a78", "#5f7054", "shelf") }),
  crate:    new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#c49d6b", "#8a683e", "crate") }),
  crateF:   new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#c49d6b", "#8a683e", "crate", "FRUKT") }),
  crateM:   new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#c7a676", "#8c6d43", "crate", "MJÖLK") }),
  carTeal:  new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#698c8a", "#466362", "car") }),
  carRed:   new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#9c4a3a", "#6e2f25", "car") }),
  carCream: new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#d8c9a2", "#a8946c", "car") }),
  glass:    new THREE.MeshLambertMaterial({ color: 0xc9dce0, transparent: true, opacity: 0.78 }),
  tire:     new THREE.MeshLambertMaterial({ color: 0x38322c }),
  hubcap:   new THREE.MeshLambertMaterial({ color: 0xb08a62 }),
  metal:    new THREE.MeshLambertMaterial({ color: 0x8d8980 }),
  redTrim:  new THREE.MeshLambertMaterial({ color: 0xb04538 }),
  freezer:  new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#efe8d8", "#c9bea6", "freezer") }),
  belt:     new THREE.MeshLambertMaterial({ color: 0x3d3834 }),
  cream:    new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#ede2c9", "#cbb995", "wood") }),
  tile:     new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#c9d3cf", "#9fb0aa", "tile") }),
  brick:    new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#a6634b", "#78412f", "crate") }),
  foliage:  new THREE.MeshLambertMaterial({ color: 0x6f8f54 }),
  foliage2: new THREE.MeshLambertMaterial({ color: 0x88a45c }),
  birch:    new THREE.MeshLambertMaterial({ color: 0xe8e0cf }),
  signStore:new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#efe3c4", "#d9c59a", "sign", "LINDQVISTS\nMATMARKNAD") }),
  signStaff:new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#efe3c4", "#d9c59a", "sign", "PERSONAL") }),
  signStock:new THREE.MeshLambertMaterial({ map: makeWatercolorTex("#efe3c4", "#d9c59a", "sign", "LAGER") }),
  jarColors: [0xc45843, 0xd9a441, 0x6c945c, 0x5c859e, 0xc27c44, 0x9e5d75].map(c => new THREE.MeshLambertMaterial({ color: c })),
  produce:  [0xd0703a, 0xc8453a, 0x8faa4a, 0xe0b040].map(c => new THREE.MeshLambertMaterial({ color: c })),
};

// ---------------------------------------------------------------------------
// Build the 3D world from the blocker list (so visuals match the graph rules)
// ---------------------------------------------------------------------------
const world = new THREE.Group();
scene.add(world);

function makeGroundTex(kind) {
  const key = "ground:" + kind;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement("canvas");
  c.width = 512; c.height = 512;
  const ctx = c.getContext("2d");
  if (kind === "store") {
    const cols = ["#d8c48e", "#cbb67c", "#e0cfa0", "#bfa86e"];
    const n = 8, s = 512 / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      ctx.fillStyle = cols[(x + y) % 2 === 0 ? (x % 3 === 0 ? 2 : 0) : (y % 3 === 0 ? 3 : 1)];
      ctx.fillRect(x * s, y * s, s + 1, s + 1);
    }
    ctx.strokeStyle = "rgba(90, 68, 40, 0.28)";
    ctx.lineWidth = 2;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo(i * s, 0); ctx.lineTo(i * s + 1, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * s); ctx.lineTo(512, i * s + 1); ctx.stroke();
    }
  } else if (kind === "dock") {
    ctx.fillStyle = "#b7a58a";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "rgba(70, 52, 34, 0.25)";
    ctx.lineWidth = 3;
    for (let y = 0; y < 512; y += 128) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y + 2); ctx.stroke(); }
  } else {
    ctx.fillStyle = "#8d7b62";
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = "rgba(232, 214, 170, 0.55)";
    ctx.lineWidth = 6;
    for (let x = 40; x < 512; x += 110) {
      ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(x + 4, 230); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + 8, 290); ctx.lineTo(x + 2, 490); ctx.stroke();
    }
  }
  // watercolour washes
  for (let i = 0; i < 28; i++) {
    const x = (i * 97) % 512, y = (i * 61) % 512, r = 40 + (i % 5) * 22;
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, i % 2 ? "rgba(92, 68, 40, 0.16)" : "rgba(240, 220, 170, 0.14)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  // paper grain and scratchy marks
  for (let i = 0; i < 700; i++) {
    ctx.fillStyle = i % 3 ? "rgba(62, 44, 26, 0.06)" : "rgba(255, 248, 230, 0.10)";
    ctx.fillRect((i * 37) % 512, (i * 61) % 512, 2, 2);
  }
  ctx.strokeStyle = "rgba(59, 39, 24, 0.12)";
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 18; i++) {
    const x = (i * 73) % 512, y = (i * 41) % 512;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 18, y + 6, x + 36, y - 3); ctx.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  texCache.set(key, t);
  return t;
}

const groundLoaded = [];
function buildFloor(url, x0, x1, z0, z1, rx, ry) {
  const kind = url.includes("store") ? "store" : url.includes("dock") ? "dock" : "carpark";
  const tex = makeGroundTex(kind).clone();
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.needsUpdate = true;
  // polygonOffset pushes the floor slightly back in depth so tilted character billboards
  // (whose lower edge dips just under y=0) are not swallowed by the floor
  const mat = new THREE.MeshBasicMaterial({ map: tex, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 4 });
  // Painted Stil E ground (512x512 webp). Swap in once decoded; keep the painted fallback otherwise.
  loadImageRetry(ENV_BASE + url, (img) => {
    if (!img.naturalWidth) return;
    const real = new THREE.Texture(img);
    real.colorSpace = THREE.SRGBColorSpace;
    real.wrapS = THREE.RepeatWrapping;
    real.wrapT = THREE.RepeatWrapping;
    real.magFilter = THREE.LinearFilter;
    real.minFilter = THREE.LinearMipmapLinearFilter;
    real.generateMipmaps = true;
    real.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    real.repeat.set(rx, ry);
    real.needsUpdate = true;
    mat.map = real;
    mat.needsUpdate = true;
    groundLoaded.push(url);
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2);
  scene.add(mesh);
}

function boxFromBlocker(b, h, mat, y0 = 0) {
  const w = b[2] - b[1], d = b[4] - b[3];
  return addBox(world, w, h, d, (b[1] + b[2]) / 2, y0 + h / 2, (b[3] + b[4]) / 2, mat);
}

function buildCar(cx, cz, along, mat) {
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  if (along === "z") g.rotation.y = Math.PI / 2;
  world.add(g);
  addBox(g, 3.25, 0.76, 1.72, 0, 0.64, 0, mat);
  addBox(g, 1.85, 0.68, 1.56, -0.15, 1.32, 0, mat);
  addBox(g, 1.92, 0.48, 1.32, -0.15, 1.34, 0, MAT.glass, { ink: false });
  addBox(g, 1.45, 0.48, 1.61, -0.15, 1.34, 0, MAT.glass, { ink: false });
  addBox(g, 0.16, 0.18, 1.76, 1.66, 0.42, 0, MAT.metal);
  addBox(g, 0.16, 0.18, 1.76, -1.66, 0.42, 0, MAT.metal);
  [[-1.02, -0.84], [-1.02, 0.84], [1.02, -0.84], [1.02, 0.84]].forEach(([wx, wz]) => {
    addCyl(g, 0.36, 0.36, 0.24, 12, wx, 0.36, wz, MAT.tire, { rx: Math.PI / 2, ink: true });
    addCyl(g, 0.17, 0.17, 0.26, 8, wx, 0.36, wz, MAT.hubcap, { rx: Math.PI / 2 });
  });
  addBox(g, 1.5, 0.08, 1.25, -0.15, 1.72, 0, MAT.woodDark);
  addBox(g, 0.75, 0.42, 0.92, -0.45, 1.98, 0.06, MAT.crate, { ry: 0.08 });
  COVER_PROPS.push({ x: cx, z: cz, r: 3.4, cover: 2 });
}

function buildShelf(b) {
  const w = b[2] - b[1], d = b[4] - b[3];
  const cx = (b[1] + b[2]) / 2, cz = (b[3] + b[4]) / 2;
  const h = 2.15;
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  world.add(g);
  addBox(g, w, h, d, 0, h / 2, 0, MAT.shelfSide);
  addBox(g, w + 0.1, 0.12, d + 0.12, 0, h + 0.04, 0, MAT.sage);
  // goods on top, slightly wonky
  const n = Math.max(2, Math.floor(w / 0.75));
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + (i + 0.5) * (w / n);
    const m = MAT.jarColors[(i + Math.round(cx)) % MAT.jarColors.length + MAT.jarColors.length] ;
    const mat = MAT.jarColors[Math.abs(i + Math.round(cx * 3)) % MAT.jarColors.length];
    if (i % 2) addCyl(g, 0.16, 0.17, 0.36, 8, x, h + 0.28, ((i % 3) - 1) * 0.18, mat, { ink: true });
    else addBox(g, 0.34, 0.4, 0.34, x, h + 0.3, ((i % 3) - 1) * 0.16, mat, { ry: (i % 2) * 0.2 });
  }
  // little handwritten shelf label
  addBox(g, 0.9, 0.26, 0.04, w * 0.25, h - 0.2, d / 2 + 0.03, MAT.cream, { rz: 0.04 });
  COVER_PROPS.push({ x: cx, z: cz, r: Math.max(w, d) / 2 + 2.2, cover: 2 });
}

function buildCheckout(b) {
  const w = b[2] - b[1], d = b[4] - b[3];
  const cx = (b[1] + b[2]) / 2, cz = (b[3] + b[4]) / 2;
  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  world.add(g);
  addBox(g, w, 1.02, d, 0, 0.51, 0, MAT.wood);
  addBox(g, w * 0.7, 0.08, d * 0.6, -w * 0.1, 1.05, 0, MAT.belt);
  addBox(g, 0.6, 0.46, 0.56, w * 0.15, 1.26, 0, MAT.cream);
  addBox(g, 0.5, 0.18, 0.4, w * 0.15, 1.52, -0.05, MAT.sage);
  COVER_PROPS.push({ x: cx, z: cz, r: 2.8, cover: 1 });
}

function buildWall(b) {
  const h = b[5] === "wall" ? 2.6 : 1.0;
  const mat = b[0].startsWith("wallN") || b[0].startsWith("wallW") ? MAT.falun : MAT.cream;
  boxFromBlocker(b, h, b[0].startsWith("wallD") ? MAT.brick : mat);
  const w = b[2] - b[1], d = b[4] - b[3];
  addBox(world, w + 0.12, 0.16, d + 0.12, (b[1] + b[2]) / 2, h + 0.08, (b[3] + b[4]) / 2, MAT.woodDark);
}

function buildTrolley(x, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = ry;
  world.add(g);
  addBox(g, 1.2, 0.08, 0.8, 0, 0.26, 0, MAT.metal);
  addBox(g, 1.18, 0.56, 0.8, 0.05, 0.74, 0, new THREE.MeshLambertMaterial({ color: 0x9aa09c, transparent: true, opacity: 0.45 }));
  addBox(g, 0.1, 0.1, 0.84, -0.56, 1.1, 0, MAT.redTrim);
  [[-0.46, -0.32], [-0.46, 0.32], [0.46, -0.32], [0.46, 0.32]].forEach(([wx, wz]) => addCyl(g, 0.12, 0.12, 0.08, 8, wx, 0.12, wz, MAT.tire, { rx: Math.PI / 2 }));
  COVER_PROPS.push({ x, z, r: 2.2, cover: 1 });
}

function buildCrates(x, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = ry;
  world.add(g);
  addBox(g, 1.85, 0.18, 1.35, 0, 0.09, 0, MAT.woodDark);
  addBox(g, 0.84, 0.74, 0.84, -0.44, 0.55, -0.16, MAT.crateF, { ry: 0.06 });
  addBox(g, 0.84, 0.74, 0.84, 0.46, 0.55, 0.14, MAT.crateM, { ry: -0.09 });
  addBox(g, 0.80, 0.72, 0.80, -0.02, 1.28, -0.02, MAT.crate, { ry: 0.15 });
  COVER_PROPS.push({ x, z, r: 2.6, cover: 2 });
}

function buildProduceStand(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  world.add(g);
  addBox(g, 2.4, 0.8, 1.3, 0, 0.4, 0, MAT.wood);
  addBox(g, 2.5, 0.1, 1.4, 0, 0.84, 0, MAT.woodDark, { rz: 0.02 });
  for (let i = 0; i < 9; i++) {
    const px = -0.95 + (i % 5) * 0.46, pz = -0.3 + Math.floor(i / 5) * 0.55;
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.19, 8, 6), MAT.produce[i % MAT.produce.length]);
    m.position.set(px, 1.02, pz); m.castShadow = true;
    g.add(m);
  }
  COVER_PROPS.push({ x, z, r: 2.4, cover: 1 });
}

function buildFreezer(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  world.add(g);
  addBox(g, 2.35, 0.96, 1.16, 0, 0.48, 0, MAT.freezer);
  addBox(g, 2.42, 0.12, 1.22, 0, 1.02, 0, MAT.redTrim);
  addBox(g, 2.1, 0.05, 0.96, 0, 1.09, 0, MAT.glass);
  COVER_PROPS.push({ x, z, r: 2.4, cover: 1 });
}

function buildBirch(x, z) {
  addCyl(world, 0.22, 0.3, 3.8, 8, x, 1.9, z, MAT.birch, { ink: true });
  addBox(world, 2.2, 1.5, 2.0, x, 3.9, z, MAT.foliage, { ry: 0.3 });
  addBox(world, 1.5, 1.2, 1.5, x + 0.5, 4.5, z - 0.3, MAT.foliage2, { ry: -0.2 });
}

function buildWorld() {
  buildFloor("ground-carpark.webp", -42, -18.3, -19.5, 22.5, 5, 8);
  buildFloor("ground-store.webp", -18.3, 39.4, -17.0, 20.2, 11, 7);
  buildFloor("ground-dock.webp", 39.4, 58, -19.5, 22.5, 4, 8);
  // outside border ground
  buildFloor("ground-carpark.webp", -42, 58, -24, -19.5, 18, 1);
  buildFloor("ground-carpark.webp", -42, 58, 20.2, 27, 18, 1.4);

  const carMats = [MAT.carTeal, MAT.carRed, MAT.carCream, MAT.carTeal];
  let ci = 0;
  for (const b of BLOCKERS) {
    const cx = (b[1] + b[2]) / 2, cz = (b[3] + b[4]) / 2;
    if (b[5] === "car") {
      const along = (b[4] - b[3]) > (b[2] - b[1]) ? "z" : "x";
      buildCar(cx, cz, along, carMats[ci++ % carMats.length]);
    } else if (b[5] === "shelf") buildShelf(b);
    else if (b[5] === "checkout") buildCheckout(b);
    else if (b[5] === "wall") buildWall(b);
    else if (b[5] === "rail") boxFromBlocker(b, 0.9, MAT.metal);
  }

  // Trolley corral: nested trolleys
  [[-32.2, 15.0], [-31.0, 15.1], [-29.8, 14.9], [-28.6, 15.1]].forEach(([x, z]) => buildTrolley(x, z, Math.PI / 2));
  buildTrolley(-21.5, 7.2, 0.2);
  buildTrolley(-15.6, 6.4, -0.3);

  // Entrance sign above the doorway
  addBox(world, 0.2, 1.0, 3.4, -18.75, 3.35, 3.0, [MAT.wood, MAT.signStore, MAT.wood, MAT.wood, MAT.wood, MAT.wood], { rz: -0.05 });
  [[-19.6, 0.2], [-19.6, 5.8]].forEach(([px, pz]) => {
    addCyl(world, 0.38, 0.28, 0.52, 8, px, 0.26, pz, MAT.brick, { ink: true });
    addBox(world, 0.76, 0.62, 0.76, px, 0.76, pz, MAT.foliage, { ry: 0.4 });
  });

  // Produce stands (between produce nodes, off the paths)
  buildProduceStand(-8.6, 0.0);
  buildProduceStand(-8.6, 5.9);
  buildProduceStand(-12.6, 5.9);
  buildFreezer(-12.8, -6.2);

  // Stockroom crates & dock
  buildCrates(34.0, -3.6, 0.1);
  buildCrates(33.6, 4.4, -0.2);
  buildCrates(44.5, -4.5, 0.2);
  buildCrates(47.5, 6.0, -0.1);
  addBox(world, 0.2, 0.9, 3.0, 39.0, 3.3, 1.0, [MAT.wood, MAT.signStock, MAT.wood, MAT.wood, MAT.wood, MAT.wood]);
  addBox(world, 3.0, 0.8, 0.2, 26.0, 3.2, 11.95, [MAT.signStaff, MAT.wood, MAT.wood, MAT.wood, MAT.wood, MAT.wood]);
  // staff room furniture: desk + chair
  addBox(world, 2.0, 0.8, 1.0, 26.0, 0.4, 18.6, MAT.wood);
  addBox(world, 0.6, 0.9, 0.6, 26.0, 0.45, 17.4, MAT.sage);

  // Birches around the car park & dock
  [[-40, -16], [-39.5, 19.5], [-22, -17.8], [55, -12], [55, 14]].forEach(([x, z]) => buildBirch(x, z));

  // Painted zone labels on the floor
  const zoneLabels = [
    ["PARKERING", -30, -10.2], ["INGÅNG", -15.6, 0.2], ["FRUKT & GRÖNT", -8.5, -6.6],
    ["GÅNG 1", 9.5, -7.6], ["GÅNG 2", 9.5, -0.4], ["GÅNG 3", 9.5, 7.0], ["BAKRE GÅNG", 9.5, -15.6],
    ["KASSA", 26.2, -6.8], ["PERSONAL", 22.5, 13.2], ["LAGER", 36.5, -10.5], ["LASTKAJ", 47, -2.5],
  ];
  for (const [text, x, z] of zoneLabels) {
    const c = document.createElement("canvas");
    c.width = 512; c.height = 96;
    const ctx = c.getContext("2d");
    ctx.font = "700 58px 'Alegreya SC', Georgia, serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(59, 39, 24, 0.42)";
    ctx.fillText(text, 256, 50);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(text.length * 0.62 + 1.2, 1.05), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.02, z);
    scene.add(m);
  }
  computeCover();
}


// ---------------------------------------------------------------------------
// Node discs, painted dashed paths, special-edge icons, cover shields
// ---------------------------------------------------------------------------
function makeBadgeTexture(drawFn, size = 128) {
  const c = document.createElement("canvas");
  c.width = size; c.height = size;
  drawFn(c.getContext("2d"), size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function shieldTex(double) {
  return makeBadgeTexture((ctx, s) => {
    ctx.beginPath();
    ctx.moveTo(s * 0.5, s * 0.08); ctx.lineTo(s * 0.88, s * 0.22); ctx.lineTo(s * 0.84, s * 0.58);
    ctx.quadraticCurveTo(s * 0.78, s * 0.84, s * 0.5, s * 0.94);
    ctx.quadraticCurveTo(s * 0.22, s * 0.84, s * 0.16, s * 0.58);
    ctx.lineTo(s * 0.12, s * 0.22); ctx.closePath();
    ctx.fillStyle = double ? "#3f7f6a" : "#d8c79f"; ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = "#2b2118"; ctx.stroke();
    ctx.fillStyle = double ? "#f4ecd6" : "#3b2718";
    ctx.font = "bold 46px Georgia, serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(double ? "2" : "1", s / 2, s * 0.5);
  });
}
const SHIELD_TEX_1 = shieldTex(false);
const SHIELD_TEX_2 = shieldTex(true);

const nodeMeshes = new Map();
function buildNodes() {
  for (const n of NODE_LIST) {
    const g = new THREE.Group();
    g.position.set(n.x, 0.05, n.z);
    const inkRim = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.02, 32), new THREE.MeshBasicMaterial({ color: 0x2b2016, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
    inkRim.rotation.x = -Math.PI / 2;
    g.add(inkRim);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.66, 0.87, 32), new THREE.MeshBasicMaterial({ color: n.isExit ? 0x2f8a57 : 0x5c4732, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    g.add(ring);
    const fill = new THREE.Mesh(new THREE.CircleGeometry(0.67, 32), new THREE.MeshBasicMaterial({ color: n.isExit ? 0x52c47f : 0xf4ead3, transparent: true, opacity: n.isExit ? 0.6 : 0.34, side: THREE.DoubleSide }));
    fill.rotation.x = -Math.PI / 2;
    fill.userData.node = n;
    g.add(fill);
    if (n.cover > 0) {
      const sh = new THREE.Sprite(new THREE.SpriteMaterial({ map: n.cover === 2 ? SHIELD_TEX_2 : SHIELD_TEX_1, transparent: true, depthTest: false }));
      sh.scale.set(0.62, 0.62, 1);
      sh.position.set(-0.92, 0.5, 0.55);
      sh.renderOrder = 4;
      g.add(sh);
    }
    scene.add(g);
    nodeMeshes.set(n.id, { group: g, inkRim, ring, fill });
  }
}

// Painted dashed path: watercolour wash strip + ink dashes
function makeDashTexture() {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 32;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 64, 32);
  // wash
  ctx.fillStyle = "rgba(120, 92, 58, 0.30)";
  ctx.beginPath(); ctx.roundRect(0, 6, 64, 20, 8); ctx.fill();
  // ink dash
  ctx.fillStyle = "rgba(52, 36, 22, 0.88)";
  ctx.beginPath(); ctx.roundRect(8, 10, 40, 12, 6); ctx.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}
const DASH_TEX = makeDashTexture();

function edgeStrip(e, width, y) {
  const dx = e.nb.x - e.na.x, dz = e.nb.z - e.na.z;
  const len = Math.hypot(dx, dz);
  const geo = new THREE.PlaneGeometry(len, width);
  const tex = DASH_TEX.clone();
  tex.repeat.set(Math.max(1, len / 0.85), 1);
  tex.needsUpdate = true;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.rotation.z = -Math.atan2(dz, dx);
  mesh.position.set((e.na.x + e.nb.x) / 2, y, (e.na.z + e.nb.z) / 2);
  mesh.renderOrder = 1;
  scene.add(mesh);
  return { mesh, mat };
}

function specialIconTex(type) {
  return makeBadgeTexture((ctx, s) => {
    ctx.beginPath(); ctx.arc(s / 2, s / 2, 54, 0, Math.PI * 2);
    ctx.fillStyle = "#fbf3df"; ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = type === "vault" ? "#9c4a2a" : type === "squeeze" ? "#3f6b4a" : "#6b4a2a"; ctx.stroke();
    ctx.strokeStyle = "#3b2718"; ctx.fillStyle = "#3b2718"; ctx.lineWidth = 6; ctx.lineCap = "round";
    if (type === "vault") {
      // counter with an arrow hopping over it
      ctx.fillStyle = "#a67c4e"; ctx.fillRect(s * 0.22, s * 0.56, s * 0.56, s * 0.22);
      ctx.strokeRect(s * 0.22, s * 0.56, s * 0.56, s * 0.22);
      ctx.beginPath(); ctx.moveTo(s * 0.2, s * 0.52); ctx.quadraticCurveTo(s * 0.5, s * 0.1, s * 0.8, s * 0.52); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(s * 0.8, s * 0.52); ctx.lineTo(s * 0.68, s * 0.44); ctx.moveTo(s * 0.8, s * 0.52); ctx.lineTo(s * 0.8, s * 0.38); ctx.stroke();
    } else if (type === "squeeze") {
      // two shelf blocks with a narrow gap and a small arrow
      ctx.fillStyle = "#7c9172";
      ctx.fillRect(s * 0.12, s * 0.18, s * 0.26, s * 0.64);
      ctx.fillRect(s * 0.62, s * 0.18, s * 0.26, s * 0.64);
      ctx.strokeRect(s * 0.12, s * 0.18, s * 0.26, s * 0.64);
      ctx.strokeRect(s * 0.62, s * 0.18, s * 0.26, s * 0.64);
      ctx.beginPath(); ctx.moveTo(s * 0.5, s * 0.24); ctx.lineTo(s * 0.5, s * 0.76); ctx.stroke();
    } else {
      // door with knob + sound marks
      ctx.fillStyle = "#b0895c"; ctx.fillRect(s * 0.3, s * 0.16, s * 0.36, s * 0.68);
      ctx.strokeRect(s * 0.3, s * 0.16, s * 0.36, s * 0.68);
      ctx.beginPath(); ctx.arc(s * 0.6, s * 0.52, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(s * 0.72, s * 0.36, 12, -0.8, 0.8); ctx.stroke();
      ctx.beginPath(); ctx.arc(s * 0.72, s * 0.36, 20, -0.8, 0.8); ctx.stroke();
    }
  });
}
const SPECIAL_TEX = { vault: specialIconTex("vault"), squeeze: specialIconTex("squeeze"), door: specialIconTex("door") };

const edgeViews = [];
function buildEdges() {
  for (const e of EDGE_LIST) {
    const base = edgeStrip(e, 0.42, 0.03);
    const hi = edgeStrip(e, 0.62, 0.04);
    hi.mat.color.setHex(0xffd24a);
    hi.mesh.visible = false;
    let icon = null;
    if (e.type !== "normal") {
      icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: SPECIAL_TEX[e.type], transparent: true, depthTest: false }));
      icon.scale.set(0.95, 0.95, 1);
      icon.position.set((e.na.x + e.nb.x) / 2, 0.7, (e.na.z + e.nb.z) / 2);
      icon.renderOrder = 5;
      scene.add(icon);
    }
    edgeViews.push({ e, base, hi, icon });
  }
}

// Pickups (small floating painted icons)
const pickupSprites = new Map();
let activePickups = new Map();
function pickupTex(kind) {
  return makeBadgeTexture((ctx, sz) => {
    ctx.beginPath(); ctx.arc(sz / 2, sz / 2, 50, 0, Math.PI * 2);
    ctx.fillStyle = "#fff9e8"; ctx.fill();
    ctx.lineWidth = 8; ctx.strokeStyle = "#c98524"; ctx.stroke();
    ctx.save(); ctx.translate(sz / 2, sz / 2);
    ctx.strokeStyle = "#3b2718"; ctx.lineWidth = 4;
    if (kind === "food") {
      ctx.fillStyle = "#c4543d"; ctx.beginPath(); ctx.roundRect(-20, -24, 40, 48, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f2cf66"; ctx.fillRect(-18, -8, 36, 18);
    } else if (kind === "heal") {
      ctx.fillStyle = "#f5efe0"; ctx.beginPath(); ctx.roundRect(-26, -18, 52, 36, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#b83c30"; ctx.fillRect(-6, -12, 12, 24); ctx.fillRect(-14, -5, 28, 10);
    } else if (kind === "scrap") {
      ctx.fillStyle = "#7a7d78";
      for (let i = 0; i < 6; i++) { ctx.save(); ctx.rotate(i * Math.PI / 3); ctx.fillRect(-7, -28, 14, 56); ctx.restore(); }
      ctx.beginPath(); ctx.arc(0, 0, 21, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff9e8"; ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = "#4d8a55"; ctx.beginPath(); ctx.roundRect(-18, -22, 36, 46, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d99226"; ctx.fillRect(-9, -29, 18, 8);
      ctx.fillStyle = "#fff4c2"; ctx.font = "bold 28px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("+", 0, 2);
    }
    ctx.restore();
  });
}
function buildPickups() {
  for (const s of pickupSprites.values()) scene.remove(s);
  pickupSprites.clear();
  for (const item of activePickups.values()) {
    const n = NODE_BY_ID.get(item.node);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: pickupTex(item.kind), transparent: true, depthTest: false }));
    sp.scale.set(0.9, 0.9, 1);
    sp.position.set(n.x, 1.0, n.z);
    sp.renderOrder = 7;
    scene.add(sp);
    pickupSprites.set(item.id, sp);
  }
}

// ---------------------------------------------------------------------------
// 2.5D characters
// ---------------------------------------------------------------------------
function paintNameBadge(c, text, bg, stamina = null, maxStamina = null, detect = null) {
  const extra = stamina !== null || detect !== null;
  c.width = 256; c.height = extra ? 72 : 52;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.roundRect(14, 4, 228, extra ? 62 : 42, 16); ctx.fill();
  ctx.strokeStyle = "#f2e5c6"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#fff9eb";
  ctx.font = "700 23px Georgia, serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, 128, extra ? 24 : 26);
  if (extra) {
    const bx = 36, by = 43, bw = 184, bh = 12;
    ctx.fillStyle = "#20160e";
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 6); ctx.fill();
    if (stamina !== null && maxStamina) {
      const frac = Math.max(0, Math.min(1, stamina / maxStamina));
      ctx.fillStyle = frac <= 0.25 ? "#d45b3b" : frac <= 0.55 ? "#e6b83e" : "#75b858";
      if (frac > 0) { ctx.beginPath(); ctx.roundRect(bx + 1, by + 1, Math.max(6, (bw - 2) * frac), bh - 2, 5); ctx.fill(); }
    } else if (detect !== null) {
      const frac = Math.max(0, Math.min(1, detect));
      ctx.fillStyle = frac > 0.66 ? "#e0432f" : "#f0b43a";
      if (frac > 0) { ctx.beginPath(); ctx.roundRect(bx + 1, by + 1, Math.max(6, (bw - 2) * frac), bh - 2, 5); ctx.fill(); }
    }
  }
}
function makeNameBadge(text, bg, stamina = null, maxStamina = null, detect = null) {
  const c = document.createElement("canvas");
  paintNameBadge(c, text, bg, stamina, maxStamina, detect);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makePopupBadge(text, color = "#2e6b62") {
  const c = document.createElement("canvas");
  c.width = 320; c.height = 68;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath(); ctx.roundRect(6, 6, 308, 56, 16); ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = "#2b2118";
  ctx.font = "700 24px Georgia, serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, 160, 35);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const popups = [];
function spawnPopup(x, z, text, color = "#2e6b62") {
  const tex = makePopupBadge(text, color);
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(2.6, 0.55, 1);
  sp.position.set(x, 3.3, z);
  sp.renderOrder = 10;
  scene.add(sp);
  popups.push({ sprite: sp, tex, age: 0, dur: 1.6 });
}

function createActor({ id, role, stripSet, nodeId, label, tint = 0xffffff, height = 2.6, hp = 3, badgeMode = "none", maxStamina = 5 }) {
  const n = NODE_BY_ID.get(nodeId);
  const group = new THREE.Group();
  group.position.set(n.x, 0, n.z);
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.62, 20), new THREE.MeshBasicMaterial({ color: 0x221910, transparent: true, opacity: 0.34 }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.045;
  group.add(shadow);

  const spriteMat = new THREE.MeshBasicMaterial({ map: cloneStrip(stripSet.idle_e), transparent: true, alphaTest: 0.08, side: THREE.DoubleSide, color: tint });
  stripMaterials.add(spriteMat);
  const spriteMesh = new THREE.Mesh(new THREE.PlaneGeometry(height, height), spriteMat);
  spriteMesh.rotation.x = -0.34;
  spriteMesh.position.y = height * 0.44;
  group.add(spriteMesh);

  const iconMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: loadTex(SPRITE_BASE + stripSet.icon), transparent: true, alphaTest: 0.08 }));
  iconMesh.rotation.x = -Math.PI / 2;
  iconMesh.position.y = 0.14;
  iconMesh.visible = false;
  group.add(iconMesh);

  const bg = role === "guard" ? "rgba(145, 42, 34, 0.92)" : role === "villager" ? "rgba(116, 86, 48, 0.92)" : "rgba(38, 30, 22, 0.88)";
  const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeNameBadge(label, bg), transparent: true, depthTest: false }));
  badge.scale.set(2.0, 0.41, 1);
  badge.position.y = height + 0.25;
  badge.renderOrder = 8;
  group.add(badge);

  scene.add(group);
  return {
    id, role, label, bg, stripSet, group, spriteMesh, spriteMat, iconMesh, badge, badgeMode, height, visScale: 1,
    nodeId, x: n.x, z: n.z, facing: 1, animKey: "idle_e", frame: 0, frameTimer: 0,
    hp, alive: true, path: [], speed: 4, moving: false, segT: 0,
    stamina: maxStamina, maxStamina, thinkTimer: 1 + Math.random(),
    hunkeredUntil: 0, seen: false, detect: 0,
    updateBadge(detect = null) {
      const showStam = this.badgeMode === "stamina";
      const showDet = this.badgeMode === "detect" && detect !== null && detect > 0.02;
      // quantise and skip redraws when nothing visible changed (no per-frame canvas/texture allocation)
      const q = showStam ? Math.round(this.stamina * 8) : showDet ? Math.round(detect * 16) : -1;
      const key = (showStam ? "s" : showDet ? "d" : "n") + q;
      if (this.badgeKey === key) return;
      this.badgeKey = key;
      if (!this.badge.material.map || !this.badgeCanvas) {
        this.badgeCanvas = document.createElement("canvas");
        this.badge.material.map = new THREE.CanvasTexture(this.badgeCanvas);
        this.badge.material.map.colorSpace = THREE.SRGBColorSpace;
      }
      paintNameBadge(this.badgeCanvas, this.label, this.bg, showStam ? q / 8 : null, showStam ? this.maxStamina : null, showDet ? q / 16 : null);
      this.badge.material.map.needsUpdate = true;
      const bk = this.badgeK || 1;
      this.badge.scale.set(2.0 * bk, (showStam || showDet ? 0.56 : 0.41) * bk, 1);
      this.badge.material.needsUpdate = true;
    },
  };
}
function setActorAnim(actor, key) {
  const path = actor.stripSet[key] || actor.stripSet.idle_e;
  if (actor.animKey === key) return;
  actor.animKey = key;
  actor.frame = 0;
  const prev = actor.spriteMat.map;
  actor.spriteMat.map = cloneStrip(path);
  actor.spriteMat.needsUpdate = true;
  if (prev && prev !== actor.spriteMat.map) prev.dispose();
}
function stepActorAnim(actor, dt, fps = 6) {
  actor.frameTimer += dt;
  if (actor.frameTimer >= 1 / fps) {
    actor.frameTimer -= 1 / fps;
    actor.frame = (actor.frame + 1) % 4;
    if (actor.spriteMat.map) actor.spriteMat.map.offset.x = actor.frame * 0.25;
  }
  const k = actor.visScale || 1;
  actor.spriteMesh.scale.set(actor.facing < 0 ? -k : k, k, 1);
}
// Keep characters readable when zoomed out: grow sprites/badges with camera distance.
function applyActorScale(actor, k) {
  actor.visScale = k;
  actor.spriteMesh.position.y = actor.height * 0.44 * k;
  actor.badge.position.y = (actor.height + 0.25) * k;
  const bk = Math.max(1, k * 0.85);
  const bh = actor.badge.scale.y / (actor.badgeK || 1);
  actor.badge.scale.set(2.0 * bk, bh * bk, 1);
  actor.badgeK = bk;
  actor.iconMesh.scale.set(k, k, 1);
}

// Move actor along a path of graph steps; returns true when finished this frame
function advanceAlongPath(actor, dt) {
  if (!actor.path.length) { actor.moving = false; return true; }
  actor.moving = true;
  const step = actor.path[0];
  const from = NODE_BY_ID.get(step.from), to = NODE_BY_ID.get(step.to);
  const len = Math.max(0.01, Math.hypot(to.x - from.x, to.z - from.z));
  actor.segT += (actor.speed * dt) / len;
  actor.facing = to.x >= from.x - 0.01 ? (to.x > from.x + 0.01 ? 1 : actor.facing) : -1;
  if (actor.segT >= 1) {
    actor.segT = 0;
    actor.nodeId = step.to;
    actor.x = to.x; actor.z = to.z;
    actor.path.shift();
    actor.group.position.set(actor.x, 0, actor.z);
    if (actor.onArriveNode) actor.onArriveNode(step);
    if (!actor.path.length) { actor.moving = false; return true; }
    return false;
  }
  actor.x = from.x + (to.x - from.x) * actor.segT;
  actor.z = from.z + (to.z - from.z) * actor.segT;
  actor.group.position.set(actor.x, 0, actor.z);
  return false;
}

// Guard view cones
function createViewCone() {
  const segs = 18;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array((segs + 2) * 3);
  const idx = [];
  for (let i = 1; i <= segs; i++) idx.push(0, i, i + 1);
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setIndex(idx);
  const mat = new THREE.MeshBasicMaterial({ color: 0xe6b84c, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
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
      if (!hasLineOfSight(gx, gz, gx + Math.cos(a) * d, gz + Math.sin(a) * d)) { dist = Math.max(0.4, (range * (s - 1)) / 12); break; }
    }
    const k = (i + 1) * 3;
    pos[k] = gx + Math.cos(a) * dist; pos[k + 1] = 0; pos[k + 2] = gz + Math.sin(a) * dist;
  }
  cone.geo.attributes.position.needsUpdate = true;
  if (state === "alarmed") { cone.mat.color.setHex(0xc93b2e); cone.mat.opacity = 0.44; }
  else if (state === "suspicious") { cone.mat.color.setHex(0xe07b26); cone.mat.opacity = 0.38; }
  else { cone.mat.color.setHex(0xe6b84c); cone.mat.opacity = 0.28; }
}
function pointInGuardCone(g, x, z, mult = 1) {
  const dx = x - g.x, dz = z - g.z;
  const dist = Math.hypot(dx, dz);
  if (dist > g.viewRange * mult) return false;
  let diff = Math.atan2(dz, dx) - g.viewAngle;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return Math.abs(diff) <= g.halfAngle && hasLineOfSight(g.x, g.z, x, z);
}


// ---------------------------------------------------------------------------
// Game state (real-time, no turns)
// ---------------------------------------------------------------------------
let partySize = 2, tacticalMode = false, paused = false, gameOver = false;
let stamina = getMaxStamina();
let playerHp = getMaxHp();
let inventory = [];
let player = null, marta = null, barkIdx = 0;
let companions = [], guards = [];
let queued = null; // { slot, cardId, targetId }
let selectedSlot = -1;
let elapsedRun = 0;

// Cycling deck: hand of 4 + queue; played card goes to the back, next comes in.
const HAND_SIZE = 4;
let cycle = [];
let handSlots = [];

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function setupCycle() {
  cycle = shuffle(saveState.deck.filter(id => CARD_DEFS[id]));
  handSlots = [];
  for (let i = 0; i < HAND_SIZE; i++) handSlots.push(cycle.shift());
}
let refillSlot = -1;
let nextPulse = false;
function cyclePlayedSlot(slot) {
  const played = handSlots[slot];
  cycle.push(played);
  handSlots[slot] = cycle.shift();
  refillSlot = slot;
  nextPulse = true;
}

const runBadge = document.getElementById("run-badge");
const hpBadge = document.getElementById("hp-badge");
const invBadge = document.getElementById("inv-badge");
const staminaFill = document.getElementById("stamina-fill");
const staminaNum = document.getElementById("stamina-num");
const hintStrip = document.getElementById("hint-strip");
const zoneBanner = document.getElementById("zone-banner");
const pauseOverlay = document.getElementById("pause-overlay");
const barkBox = document.getElementById("bark-box");
const barkLine = document.getElementById("bark-line");
const rewardModal = document.getElementById("reward-modal");
const rewardTitle = document.getElementById("reward-title");
const rewardChoicesEl = document.getElementById("reward-choices");
const defeatModal = document.getElementById("defeat-modal");
const handEl = document.getElementById("hand");
const nextCardEl = document.getElementById("next-card");
const queueChip = document.getElementById("queue-chip");
const dragGhost = document.getElementById("drag-ghost");
const flyLayer = document.getElementById("fly-layer");
const pauseBtn = document.getElementById("btn-pause");

function setHint(t) { hintStrip.textContent = t; }
let bannerTimer = null;
function showBanner(text, ms = 1500) {
  zoneBanner.textContent = text;
  zoneBanner.classList.remove("hidden");
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => zoneBanner.classList.add("hidden"), ms);
}
function showBark(text) {
  barkLine.textContent = text;
  barkBox.classList.remove("hidden");
  if (marta) setActorAnim(marta, "talk_e");
}

function syncHud() {
  const maxStam = getMaxStamina();
  runBadge.textContent = "Run " + saveState.run;
  hpBadge.textContent = "♥ " + playerHp + "/" + getMaxHp();
  invBadge.textContent = inventory.length ? "🎒 " + inventory.length : "🎒 0";
  const shown = Math.floor(stamina * 10) / 10;
  staminaNum.textContent = (Number.isInteger(shown) ? shown : shown.toFixed(1)) + "/" + maxStam;
  const frac = Math.max(0, Math.min(1, stamina / maxStam));
  staminaFill.style.width = (frac * 100).toFixed(1) + "%";
  staminaFill.className = "stamina-fill" + (frac <= 0.25 ? " low" : frac <= 0.55 ? " mid" : "");
  if (queued) {
    queueChip.textContent = "Queued: " + CARD_DEFS[queued.cardId].name;
    queueChip.classList.remove("hidden");
  } else queueChip.classList.add("hidden");
}

// ---------------------------------------------------------------------------
// Card art (painted P&F style playing cards drawn on canvas)
// ---------------------------------------------------------------------------
const cardArtCache = new Map();
function drawCardArt(def, affordable = true) {
  const key = def.id + (affordable ? "" : ":no");
  if (cardArtCache.has(key)) return cardArtCache.get(key);
  const c = document.createElement("canvas");
  c.width = 184; c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = def.tint;
  ctx.fillRect(0, 0, 184, 256);
  // watercolour blotches
  for (let i = 0; i < 14; i++) {
    const x = (i * 47) % 184, y = (i * 71) % 256, r = 24 + (i % 4) * 14;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, "rgba(150, 110, 60, 0.16)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, 184, 256);
  }
  // illustration panel
  ctx.fillStyle = "rgba(255, 250, 236, 0.78)";
  ctx.beginPath(); ctx.roundRect(16, 50, 152, 128, 10); ctx.fill();
  ctx.strokeStyle = "rgba(59, 39, 24, 0.7)"; ctx.lineWidth = 3; ctx.stroke();

  ctx.save();
  ctx.translate(92, 114);
  ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.strokeStyle = "#3b2718";
  const art = def.art;
  if (art === "boot" || art === "sneak" || art === "retreat" || art === "sprint" || art === "quiet") {
    ctx.fillStyle = art === "sneak" || art === "quiet" ? "#6b5a3e" : "#7a4a2c";
    ctx.beginPath();
    ctx.moveTo(-26, -40); ctx.lineTo(-4, -40); ctx.lineTo(-2, 4); ctx.quadraticCurveTo(20, 6, 36, 18);
    ctx.quadraticCurveTo(40, 30, 26, 32); ctx.lineTo(-28, 32); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3b2718"; ctx.fillRect(-30, 30, 68, 7);
    ctx.strokeStyle = "#e8d6ae"; ctx.lineWidth = 2.5;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-18, -30 + i * 9); ctx.lineTo(-8, -27 + i * 9); ctx.stroke(); }
    ctx.strokeStyle = "#3b2718"; ctx.lineWidth = 4;
    if (art === "sprint" || art === "boot") {
      ctx.beginPath(); ctx.moveTo(-52, -10); ctx.lineTo(-36, -10); ctx.moveTo(-56, 6); ctx.lineTo(-38, 6); ctx.stroke();
    }
    if (art === "retreat") {
      ctx.beginPath(); ctx.moveTo(50, -6); ctx.lineTo(30, -6); ctx.moveTo(50, -6); ctx.lineTo(42, -14); ctx.moveTo(50, -6); ctx.lineTo(42, 2); ctx.stroke();
    }
    if (art === "sneak" || art === "quiet") {
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(-50, 44); ctx.lineTo(50, 44); ctx.stroke();
      ctx.setLineDash([]);
    }
  } else if (art === "crowbar") {
    ctx.strokeStyle = "#8a3a2c"; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(-30, 40); ctx.lineTo(14, -22); ctx.quadraticCurveTo(26, -40, 40, -30); ctx.stroke();
    ctx.strokeStyle = "#3b2718"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-30, 40); ctx.lineTo(14, -22); ctx.stroke();
  } else if (art === "bottle") {
    ctx.fillStyle = "#5f7f5a";
    ctx.beginPath(); ctx.moveTo(-12, -44); ctx.lineTo(12, -44); ctx.lineTo(12, -20); ctx.lineTo(24, -4); ctx.lineTo(24, 42); ctx.lineTo(-24, 42); ctx.lineTo(-24, -4); ctx.lineTo(-12, -20); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e8d6ae"; ctx.fillRect(-18, 6, 36, 20);
  } else if (art === "can") {
    ctx.save(); ctx.rotate(-0.5);
    ctx.fillStyle = "#c4543d"; ctx.beginPath(); ctx.roundRect(-22, -34, 44, 64, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f2cf66"; ctx.fillRect(-20, -8, 40, 20);
    ctx.restore();
    ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(-56, 40); ctx.quadraticCurveTo(-20, -10, 30, -46); ctx.stroke();
    ctx.setLineDash([]);
  } else if (art === "bandage") {
    ctx.fillStyle = "#f7f0de";
    ctx.beginPath(); ctx.roundRect(-46, -22, 92, 44, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b83c30"; ctx.fillRect(-9, -16, 18, 32); ctx.fillRect(-20, -7, 40, 14);
  } else if (art === "shield") {
    ctx.fillStyle = "#7c9172";
    ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(38, -30); ctx.lineTo(34, 6); ctx.quadraticCurveTo(28, 36, 0, 48); ctx.quadraticCurveTo(-28, 36, -34, 6); ctx.lineTo(-38, -30); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f4ecd6"; ctx.fillRect(-6, -24, 12, 50); ctx.fillRect(-22, -6, 44, 12);
  } else if (art === "thermos" || art === "wind") {
    ctx.fillStyle = art === "wind" ? "#6f9fb0" : "#9c4034";
    ctx.beginPath(); ctx.roundRect(-20, -30, 40, 72, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d4c3a3"; ctx.fillRect(-16, -44, 32, 16); ctx.strokeRect(-16, -44, 32, 16);
    ctx.fillStyle = "#fff4c2"; ctx.font = "bold 30px Georgia, serif"; ctx.textAlign = "center"; ctx.fillText("⚡", 0, 16);
  }
  ctx.restore();

  // title
  ctx.fillStyle = "#3a2515";
  ctx.font = "700 27px 'Alegreya SC', Georgia, serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(def.name, 92, 28, 150);
  // meta
  ctx.font = "600 19px Georgia, serif";
  ctx.fillStyle = "#5c4936";
  ctx.fillText(def.meta, 92, 200, 160);
  // paper grain
  ctx.fillStyle = "rgba(62, 44, 26, 0.07)";
  for (let i = 0; i < 160; i++) ctx.fillRect((i * 37) % 184, (i * 61) % 256, 2, 2);

  // cost gem
  ctx.beginPath();
  ctx.moveTo(30, 214); ctx.lineTo(52, 226); ctx.lineTo(30, 250); ctx.lineTo(8, 226); ctx.closePath();
  ctx.fillStyle = affordable ? "#c58be0" : "#d9433a";
  if (affordable) ctx.fillStyle = "#7b4fb3";
  ctx.fill();
  ctx.lineWidth = 3.5; ctx.strokeStyle = "#2b1a30"; ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.font = "700 26px Georgia, serif";
  ctx.fillText(String(def.cost), 30, 229);

  const url = c.toDataURL("image/png");
  cardArtCache.set(key, url);
  return url;
}

function cardHtml(def, affordable) {
  return '<img class="card-art" alt="' + def.name + '" src="' + drawCardArt(def, affordable) + '" />';
}

// ---------------------------------------------------------------------------
// Hand rendering (fan)
// ---------------------------------------------------------------------------
let handDirty = true;
function isPortrait() { return viewportEl.clientWidth < viewportEl.clientHeight; }
function renderHand() {
  handEl.innerHTML = "";
  const n = handSlots.length;
  const vw = viewportEl.clientWidth, vh = viewportEl.clientHeight;
  const small = vw < 860;
  let cw = small ? 104 : 124, ch = small ? 146 : 172;
  if (vh < 620) { cw = 96; ch = 134; }
  // keep the fan clear of the Next preview on narrow screens
  const maxFan = vw - (small ? 70 : 110) * 2;
  const fit = maxFan / (cw * (small ? 0.8 : 0.88) * 3 + cw);
  if (fit < 1) { cw = Math.floor(cw * fit); ch = Math.floor(ch * fit); }
  handSlots.forEach((cid, slot) => {
    const def = CARD_DEFS[cid];
    const affordable = def.cost <= stamina + 1e-6;
    const el = document.createElement("div");
    el.className = "pcard" + (affordable ? "" : " unaffordable") + (slot === selectedSlot ? " selected lifted" : "");
    el.dataset.slot = String(slot);
    el.style.width = cw + "px"; el.style.height = ch + "px"; el.style.marginLeft = -cw / 2 + "px";
    const spread = small ? cw * 0.78 : cw * 0.86;
    const off = (slot - (n - 1) / 2);
    const rot = off * 7;
    const drop = Math.abs(off) * (small ? 5 : 7);
    const sunk = slot === selectedSlot ? -ch * 0.16 : -ch * 0.02;
    el.style.transform = "translate(" + (off * spread) + "px, " + (sunk + drop) + "px) rotate(" + rot + "deg)" + (slot === selectedSlot ? " scale(1.12)" : "");
    el.style.zIndex = String(slot === selectedSlot ? 7 : slot + 1);
    el.innerHTML = cardHtml(def, affordable);
    if (refillSlot === slot) { el.classList.add("refill"); refillSlot = -1; }
    el.addEventListener("pointerdown", (e) => onCardPointerDown(e, slot, el));
    handEl.appendChild(el);
  });
  const nextId = cycle[0];
  if (nextId) {
    nextCardEl.innerHTML = '<div class="next-lbl">Next</div><div class="pcard' + (nextPulse ? ' refill' : '') + '">' + cardHtml(CARD_DEFS[nextId], true) + "</div>";
    nextPulse = false;
  }
  handDirty = false;
  lastAffordMask = affordMask();
}
function affordMask() { return handSlots.map(id => (CARD_DEFS[id].cost <= stamina + 1e-6 ? "1" : "0")).join(""); }
let lastAffordMask = "";

// ---------------------------------------------------------------------------
// Valid targets for a card
// ---------------------------------------------------------------------------
function cardExtraCost(card, path) {
  let extra = 0;
  if (path) for (const s of path) if (s.edge.type === "vault") extra += 1;
  return extra;
}
function getValidTargets(cardId) {
  const res = { nodes: new Map(), guards: new Map() }; // nodeId -> {path, cost}
  if (!cardId || !player || gameOver) return res;
  const card = CARD_DEFS[cardId];
  const originId = player.nodeId;
  if (card.target === "self") {
    res.nodes.set(originId, { path: [], cost: card.cost });
    return res;
  }
  if (card.target === "move") {
    const { dist, prev } = reachableWithin(originId, card.hops, card);
    for (const [id] of dist) {
      const path = pathTo(prev, originId, id);
      if (card.id === "retreat") {
        const dest = NODE_BY_ID.get(id);
        if (dest.x > player.x + 0.5) continue;
      }
      res.nodes.set(id, { path, cost: card.cost + cardExtraCost(card, path) });
    }
    return res;
  }
  if (card.target === "guard") {
    for (const g of guards) {
      if (!g.alive) continue;
      const d = graphDistance(originId, g.nodeId, card.range);
      if (d <= card.range && d >= 0) res.guards.set(g.id, { guard: g, cost: card.cost });
    }
    return res;
  }
  if (card.target === "node") {
    const { dist } = reachableWithin(originId, card.range, { sneak: true });
    for (const [id, d] of dist) if (d <= card.range) res.nodes.set(id, { path: null, cost: card.cost });
    return res;
  }
  return res;
}

let activeCardId = null; // card currently selected or dragged
let hoveredNodeId = null;

function refreshHighlights(pulse = 0) {
  const cardId = activeCardId || (selectedSlot >= 0 ? handSlots[selectedSlot] : null);
  const valid = getValidTargets(cardId);
  const guardNodes = new Set([...valid.guards.values()].map(v => v.guard.nodeId));
  const validEdges = new Set();
  for (const v of valid.nodes.values()) if (v.path) for (const s of v.path) validEdges.add(s.edge.i);

  for (const n of NODE_LIST) {
    const m = nodeMeshes.get(n.id);
    const isHere = player && n.id === player.nodeId;
    const isValid = valid.nodes.has(n.id) || guardNodes.has(n.id);
    const isHover = hoveredNodeId === n.id && isValid;
    const inCone = guards.some(g => g.alive && pointInGuardCone(g, n.x, n.z));
    if (isHover) {
      m.ring.material.color.setHex(0xffe066); m.fill.material.color.setHex(0xffd24d); m.fill.material.opacity = 0.8;
      m.group.scale.setScalar(1.2);
    } else if (isValid) {
      m.ring.material.color.setHex(guardNodes.has(n.id) ? 0xd0503a : 0xf2be38);
      m.fill.material.color.setHex(guardNodes.has(n.id) ? 0xe0705a : inCone ? 0xe07b42 : 0xf4cf6b);
      m.fill.material.opacity = 0.5 + 0.15 * Math.sin(pulse * 5);
      m.group.scale.setScalar(1.06 + 0.04 * Math.sin(pulse * 5));
    } else if (n.isExit) {
      m.ring.material.color.setHex(0x2d8a55); m.fill.material.color.setHex(0x52c47f); m.fill.material.opacity = 0.55;
      m.group.scale.setScalar(1);
    } else if (isHere) {
      m.ring.material.color.setHex(0x2e6b62); m.fill.material.color.setHex(0x4ba89b); m.fill.material.opacity = 0.5;
      m.group.scale.setScalar(1);
    } else if (inCone) {
      m.ring.material.color.setHex(0xb83c30); m.fill.material.color.setHex(0xd95843); m.fill.material.opacity = 0.36;
      m.group.scale.setScalar(1);
    } else {
      m.ring.material.color.setHex(0x5c4732); m.fill.material.color.setHex(0xf4ead3); m.fill.material.opacity = 0.24;
      m.group.scale.setScalar(1);
    }
  }
  for (const ev of edgeViews) {
    const on = validEdges.has(ev.e.i);
    ev.hi.mesh.visible = on;
    if (on) ev.hi.mat.opacity = 0.75 + 0.2 * Math.sin(pulse * 6);
  }
}


// ---------------------------------------------------------------------------
// Playing cards
// ---------------------------------------------------------------------------
let lastZone = "";
function checkPickupAt(nodeId, who = player) {
  for (const [id, item] of activePickups.entries()) {
    if (item.node !== nodeId) continue;
    activePickups.delete(id);
    const sp = pickupSprites.get(id);
    if (sp) { scene.remove(sp); pickupSprites.delete(id); }
    inventory.push(item);
    const px = who ? who.x : player.x, pz = who ? who.z : player.z;
    const tag = who && who !== player ? who.label + ": " : "";
    if (item.kind === "heal") { playerHp = Math.min(getMaxHp(), playerHp + 1); spawnPopup(px, pz, tag + item.name + " +1 ♥", "#2f8a57"); }
    else if (item.kind === "stamina") { stamina = Math.min(getMaxStamina(), stamina + 2); spawnPopup(px, pz, tag + item.name + " +2 ⚡", "#b87c2a"); }
    else spawnPopup(px, pz, tag + item.name, "#b87c2a");
    syncHud();
  }
}
function onPlayerArrive(step) {
  checkPickupAt(step.to);
  if (step.edge.type === "door") {
    spawnPopup(player.x, player.z, "Door squeaks!", "#a63d32");
    alertGuardsByNoise(player.x, player.z, 16);
  }
  if (step.edge.type === "vault") spawnPopup(player.x, player.z, "Vault! −1 ⚡", "#9c4a2a");
  const zone = NODE_BY_ID.get(step.to).zone;
  if (zone !== lastZone) { lastZone = zone; showBanner(zone, 1200); }
  if (marta && marta.nodeId) {
    const mn = NODE_BY_ID.get(marta.nodeId);
    if (Math.hypot(mn.x - player.x, mn.z - player.z) < 5.5) showBark(MARTA_BARKS[barkIdx++ % MARTA_BARKS.length]);
  }
  if (step.to === "exit") openRewardScreen();
}
function alertGuardsByNoise(x, z, radius) {
  for (const g of guards) {
    if (!g.alive) continue;
    if (Math.hypot(g.x - x, g.z - z) <= radius) {
      g.state = "suspicious";
      g.investigate = nearestNodeId(x, z);
      setActorAnim(g, "suspicious_e");
    }
  }
}
function nearestNodeId(x, z) {
  let best = null, bd = Infinity;
  for (const n of NODE_LIST) { const d = Math.hypot(n.x - x, n.z - z); if (d < bd) { bd = d; best = n.id; } }
  return best;
}

// Returns true if played
function playSlot(slot, targetId, guardId = null) {
  if (gameOver || paused || slot < 0 || slot >= handSlots.length) return false;
  const cardId = handSlots[slot];
  const card = CARD_DEFS[cardId];
  if (queued && queued.slot === slot) return false;
  const valid = getValidTargets(cardId);

  if (player.moving && card.target === "move") {
    // queue while walking
    const t = valid.nodes.get(targetId);
    // while moving, validate from destination of current path
    const endId = player.path.length ? player.path[player.path.length - 1].to : player.nodeId;
    const fromEnd = targetsFrom(cardId, endId);
    const tt = fromEnd.nodes.get(targetId);
    if (!tt) return false;
    if (queued) return false;
    queued = { slot, cardId, targetId };
    setHint("Queued " + card.name);
    syncHud();
    return true;
  }

  if (card.target === "move") {
    const t = valid.nodes.get(targetId);
    if (!t || t.cost > stamina + 1e-6) return false;
    stamina -= t.cost;
    player.path = t.path.map(s => ({ ...s }));
    player.segT = 0;
    player.speed = card.speed;
    player.moveAnim = card.sneak ? "sneak_e" : "walk_e";
    player.hunkeredUntil = 0;
    player.noise = card.noise;
    setActorAnim(player, player.moveAnim);
    if (card.noise > 0) alertGuardsByNoise(player.x, player.z, card.noise);
  } else if (card.target === "self") {
    if (!valid.nodes.has(targetId) || card.cost > stamina + 1e-6) return false;
    stamina -= card.cost;
    if (card.id === "hunker") {
      player.hunkeredUntil = elapsedRun + 4;
      setActorAnim(player, "crouch_e");
      spawnPopup(player.x, player.z, "Hunker · hidden", "#b87c2a");
    } else if (card.id === "rest" || card.id === "secondwind") {
      const add = card.id === "rest" ? 3 : 5;
      stamina = Math.min(getMaxStamina(), stamina + add);
      setActorAnim(player, "crouch_e");
      spawnPopup(player.x, player.z, card.name + " +" + add + " ⚡", "#4f7d44");
    } else if (card.id === "bandage") {
      if (playerHp >= getMaxHp()) { stamina += card.cost; setHint("Already at full health."); return false; }
      playerHp = Math.min(getMaxHp(), playerHp + 1);
      spawnPopup(player.x, player.z, "Bandage +1 ♥", "#2f8a57");
    }
  } else if (card.target === "guard") {
    let g = guardId ? guards.find(x => x.id === guardId) : null;
    if (!g && targetId) g = guards.find(x => x.alive && x.nodeId === targetId);
    if (!g || !valid.guards.has(g.id) || card.cost > stamina + 1e-6) return false;
    stamina -= card.cost;
    setActorAnim(player, "melee_e");
    player.facing = g.x >= player.x ? 1 : -1;
    g.hp -= card.dmg;
    spawnPopup(g.x, g.z, card.name + " −" + card.dmg, "#a63d32");
    if (g.hp <= 0) { g.alive = false; g.group.visible = false; g.cone.mesh.visible = false; spawnPopup(g.x, g.z, "Guard down!", "#2e6b62"); }
    else { g.state = "alarmed"; setActorAnim(g, "alarmed_e"); }
    setTimeout(() => { if (player && !player.moving) setActorAnim(player, "idle_e"); }, 500);
  } else if (card.target === "node") {
    if (!valid.nodes.has(targetId) || card.cost > stamina + 1e-6) return false;
    stamina -= card.cost;
    const n = NODE_BY_ID.get(targetId);
    spawnPopup(n.x, n.z, "Clank!", "#b87c2a");
    for (const g of guards) {
      if (!g.alive) continue;
      if (Math.hypot(g.x - n.x, g.z - n.z) <= 20) { g.investigate = targetId; g.state = "suspicious"; setActorAnim(g, "suspicious_e"); }
    }
  }
  cyclePlayedSlot(slot);
  selectedSlot = -1;
  activeCardId = null;
  renderHand();
  syncHud();
  refreshHighlights();
  return true;
}

function targetsFrom(cardId, originId) {
  const saved = player.nodeId;
  player.nodeId = originId;
  const r = getValidTargets(cardId);
  player.nodeId = saved;
  return r;
}

function tryQueued() {
  if (!queued || player.moving) return;
  const q = queued;
  queued = null;
  if (handSlots[q.slot] !== q.cardId) { syncHud(); return; }
  const card = CARD_DEFS[q.cardId];
  const valid = getValidTargets(q.cardId);
  const t = valid.nodes.get(q.targetId);
  if (!t) { setHint("Queued " + card.name + " cancelled."); syncHud(); return; }
  if (t.cost > stamina + 1e-6) { queued = q; return; } // wait for stamina
  playSlot(q.slot, q.targetId);
  syncHud();
}

// ---------------------------------------------------------------------------
// Real-time simulation: stamina, guards, companions, detection
// ---------------------------------------------------------------------------
function updatePlayerStamina(dt) {
  stamina = Math.min(getMaxStamina(), stamina + dt / STAMINA_REGEN_SEC);
}

const GUARD_SPECS = [
  { id: "g1", label: "Car Park Guard", start: "cpN", route: ["cpN", "cpNE", "gate", "cpE", "cpC", "cpN"] },
  { id: "g2", label: "Aisle Guard", start: "m1", route: ["m1", "m2", "m3", "m4", "m3", "m2"] },
  { id: "g3", label: "Back Guard", start: "b1", route: ["b1", "b2", "b3", "b4", "b5", "b4", "b3", "b2"] },
  { id: "g4", label: "Dock Guard", start: "skC", route: ["skC", "dk1", "dk2", "dk1", "skC", "skS", "skW", "skC"] },
];

function guardNextStep(g) {
  if (g.state === "alarmed" && g.chaseId) {
    if (g.nodeId !== g.chaseId) {
      const p = shortestPath(g.nodeId, g.chaseId);
      if (p.length) { g.path = [p[0]]; g.speed = 3.6; return; }
    }
    g.chaseId = null;
    g.state = "suspicious";
    g.wait = 1.2;
    return;
  }
  g.speed = 2.3;
  if (g.investigate) {
    if (g.nodeId === g.investigate) { g.investigate = null; g.wait = 1.6; g.state = "patrol"; return; }
    const p = shortestPath(g.nodeId, g.investigate);
    if (p.length) { g.path = [p[0]]; return; }
    g.investigate = null;
  }
  g.routeIdx = (g.routeIdx + 1) % g.route.length;
  const next = g.route[g.routeIdx];
  const e = edgeBetween(g.nodeId, next);
  if (e) g.path = [{ from: g.nodeId, to: next, edge: e }];
  else {
    const p = shortestPath(g.nodeId, next);
    if (p.length) g.path = [p[0]];
  }
}

function updateGuards(dt) {
  for (const g of guards) {
    if (!g.alive) continue;
    if (g.path.length) {
      const step = g.path[0];
      const to = NODE_BY_ID.get(step.to);
      g.viewAngle = Math.atan2(to.z - g.z, to.x - g.x);
      advanceAlongPath(g, dt);
      setActorAnim(g, g.state === "alarmed" ? "alarmed_e" : "walk_e");
    } else {
      g.wait -= dt;
      // slowly scan while waiting
      g.viewAngle += Math.sin(elapsedRun * 0.8 + g.phase) * dt * 0.9;
      if (g.wait <= 0) guardNextStep(g);
      if (g.state !== "patrol" && !g.investigate) setActorAnim(g, g.state === "alarmed" ? "alarmed_e" : "suspicious_e");
      else setActorAnim(g, "idle_e");
    }
  }
}

function updateDetection(dt) {
  if (!player) return;
  const pNode = NODE_BY_ID.get(player.nodeId);
  const coverMult = pNode.cover === 2 ? 0.55 : pNode.cover === 1 ? 0.78 : 1.0;
  const hunker = elapsedRun < player.hunkeredUntil ? 0.35 : 1.0;
  const sneak = player.moving && player.moveAnim === "sneak_e" ? 0.7 : 1.0;
  let seenBy = null;
  for (const g of guards) {
    if (!g.alive) continue;
    if (pointInGuardCone(g, player.x, player.z, coverMult * hunker * sneak)) { seenBy = g; break; }
  }
  if (seenBy) {
    player.detect = Math.min(1, player.detect + dt / 2.4);
    if (seenBy.state === "patrol") { seenBy.state = "suspicious"; seenBy.investigate = player.nodeId; }
    seenBy.lastSeen = player.nodeId;
    if (player.detect >= 1) {
      player.detect = 0.25;
      playerHp -= 1;
      seenBy.state = "alarmed";
      seenBy.chaseId = player.nodeId;
      seenBy.investigate = null;
      seenBy.wait = 0;
      setActorAnim(seenBy, "alarmed_e");
      spawnPopup(player.x, player.z, "Spotted! −1 ♥", "#a63d32");
      if (playerHp <= 0) {
        gameOver = true;
        defeatModal.classList.remove("hidden");
      }
    }
  } else {
    player.detect = Math.max(0, player.detect - dt / 1.6);
    for (const g of guards) {
      if (g.state === "alarmed") {
        g.lostT = (g.lostT || 0) + dt;
        if (g.lastSeen && pointInGuardCone(g, player.x, player.z)) { g.chaseId = player.nodeId; g.lostT = 0; }
        if (g.lostT > 3.5) { g.state = "suspicious"; g.investigate = g.lastSeen || g.investigate; g.chaseId = null; g.lostT = 0; }
      }
      if (g.state === "suspicious" && !g.investigate) g.state = "patrol";
    }
  }
  player.updateBadge(player.detect);
  // guards count as seen for minimap if within 26 units of party or previously seen
  for (const g of guards) {
    if (!g.alive) continue;
    const near = Math.hypot(g.x - player.x, g.z - player.z) < 24 || companions.some(c => Math.hypot(g.x - c.x, g.z - c.z) < 18);
    if (near) g.seen = true;
  }
}

const COMP_MODES = ["sneak", "attack", "loot"];
const COMP_MODE_LABEL = { sneak: "Smyg", attack: "Anfall", loot: "Leta" };
function neighborIds(id) {
  return NODE_BY_ID.get(id).neighbors.map(nb => nb.node.id);
}
function nodeInAnyCone(id) {
  const n = NODE_BY_ID.get(id);
  return guards.some(g => g.alive && pointInGuardCone(g, n.x, n.z));
}
function occupiedByOthers(c) {
  const occ = new Set(companions.filter(o => o !== c).map(o => o.path.length ? o.path[o.path.length - 1].to : o.nodeId));
  occ.add(player.path.length ? player.path[player.path.length - 1].to : player.nodeId);
  return occ;
}
function companionStep(c, toId, sneak) {
  const p = shortestPath(c.nodeId, toId);
  if (!p.length) return false;
  let step = p[0];
  const occ = occupiedByOthers(c);
  if (occ.has(step.to)) {
    const here = NODE_BY_ID.get(toId);
    const alt = neighborIds(c.nodeId).filter(id => !occ.has(id));
    if (!alt.length) return false;
    alt.sort((a, b) => { const A = NODE_BY_ID.get(a), B = NODE_BY_ID.get(b); return Math.hypot(A.x - here.x, A.z - here.z) - Math.hypot(B.x - here.x, B.z - here.z); });
    const e = edgeBetween(c.nodeId, alt[0]);
    if (!e) return false;
    step = { from: c.nodeId, to: alt[0], edge: e };
  }
  c.path = [step];
  c.stamina -= 1;
  c.segT = 0;
  c.moving = true;
  c.speed = sneak ? 3.4 : 5.0;
  setActorAnim(c, sneak ? "sneak_e" : "walk_e");
  return true;
}
function nearestPickupNode(c) {
  let best = null, bd = Infinity;
  for (const item of activePickups.values()) {
    if (!NODE_BY_ID.has(item.node)) continue;
    const d = graphDistance(c.nodeId, item.node);
    if (d < bd) { bd = d; best = item.node; }
  }
  return best;
}
const compModesEl = document.getElementById("comp-modes");
function renderCompModes() {
  if (!compModesEl) return;
  compModesEl.innerHTML = "";
  companions.forEach((c) => {
    const row = document.createElement("div");
    row.className = "comp-row";
    const face = document.createElement("div");
    face.className = "comp-face";
    const img = document.createElement("img");
    img.src = "assets/ui/portrait-survivor.png";
    img.alt = "";
    face.appendChild(img);
    face.title = c.label;
    const nm = document.createElement("span");
    nm.className = "comp-name";
    nm.textContent = c.label;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "mode-chip";
    chip.dataset.mode = c.mode;
    chip.textContent = COMP_MODE_LABEL[c.mode];
    chip.setAttribute("aria-label", c.label + ": " + COMP_MODE_LABEL[c.mode]);
    chip.addEventListener("click", (e) => {
      e.stopPropagation();
      const k = COMP_MODES.indexOf(c.mode);
      c.mode = COMP_MODES[(k + 1) % COMP_MODES.length];
      c.thinkTimer = 0;
      chip.dataset.mode = c.mode;
      chip.textContent = COMP_MODE_LABEL[c.mode];
      chip.setAttribute("aria-label", c.label + ": " + COMP_MODE_LABEL[c.mode]);
      spawnPopup(c.x, c.z, c.label + ": " + COMP_MODE_LABEL[c.mode], "#2e6b62");
    });
    row.append(face, nm, chip);
    compModesEl.appendChild(row);
  });
}

function updateCompanions(dt) {
  for (let i = 0; i < companions.length; i++) {
    const c = companions[i];
    c.stamina = Math.min(c.maxStamina, c.stamina + dt / 2.0);
    if (c.moving) {
      const done = advanceAlongPath(c, dt);
      if (done) { c.moving = false; checkPickupAt(c.nodeId, c); }
      c.updateBadge();
      continue;
    }
    c.thinkTimer -= dt;
    if (c.thinkTimer > 0) { c.updateBadge(); continue; }
    c.thinkTimer = 0.9 + Math.random() * 0.5;
    const mode = c.mode || "sneak";
    const targetId = player.path.length ? player.path[player.path.length - 1].to : player.nodeId;

    if (mode === "attack") {
      let prey = null, pd = Infinity;
      for (const g of guards) {
        if (!g.alive) continue;
        const d = Math.hypot(g.x - c.x, g.z - c.z);
        if (d < pd && d < 16) { pd = d; prey = g; }
      }
      if (prey && pd < 3.2 && c.stamina >= 1) {
        c.stamina -= 1;
        prey.hp -= 1;
        c.facing = prey.x >= c.x ? 1 : -1;
        setActorAnim(c, "melee_e");
        spawnPopup(prey.x, prey.z, c.label + " −1", "#a63d32");
        prey.state = "alarmed";
        if (prey.hp <= 0) { prey.alive = false; prey.group.visible = false; prey.cone.mesh.visible = false; spawnPopup(prey.x, prey.z, "Guard down!", "#2e6b62"); }
        c.thinkTimer = 1.1;
        c.updateBadge();
        continue;
      }
      if (prey && c.stamina >= 1 && companionStep(c, prey.nodeId, false)) {
        spawnPopup(c.x, c.z, "Anfall −1⚡", "#a63d32");
        c.updateBadge();
        continue;
      }
    }

    if (mode === "loot") {
      const loot = nearestPickupNode(c);
      if (loot && c.nodeId !== loot && c.stamina >= 1 && graphDistance(c.nodeId, targetId) < 7 && companionStep(c, loot, true)) {
        spawnPopup(c.x, c.z, "Letar −1⚡", "#b87c2a");
        c.updateBadge();
        continue;
      }
    }

    const distToTarget = graphDistance(c.nodeId, targetId);
    if (c.nodeId !== targetId && distToTarget > 1 && c.stamina >= 1) {
      if (mode === "sneak") {
        const p = shortestPath(c.nodeId, targetId);
        const next = p.length ? p[0].to : null;
        if (next && nodeInAnyCone(next) && distToTarget <= 3) {
          const tn = NODE_BY_ID.get(targetId);
          const safe = neighborIds(c.nodeId).filter(id => !nodeInAnyCone(id) && !occupiedByOthers(c).has(id));
          if (safe.length) {
            safe.sort((a, b) => { const A = NODE_BY_ID.get(a), B = NODE_BY_ID.get(b); return (Math.hypot(A.x - tn.x, A.z - tn.z) - (A.cover || 0)) - (Math.hypot(B.x - tn.x, B.z - tn.z) - (B.cover || 0)); });
            if (companionStep(c, safe[0], true)) { spawnPopup(c.x, c.z, "Smyg −1⚡", "#2e6b62"); c.updateBadge(); continue; }
          }
        }
      }
      const sneak = mode !== "attack";
      if (companionStep(c, targetId, sneak)) {
        spawnPopup(c.x, c.z, (mode === "attack" ? "Fram" : "Smyg") + " −1⚡", "#2e6b62");
        c.updateBadge();
        continue;
      }
    }
    if (c.stamina < 1.5) setActorAnim(c, "crouch_e");
    else setActorAnim(c, "idle_e");
    c.updateBadge();
  }
}

// ---------------------------------------------------------------------------
// Reward screen
// ---------------------------------------------------------------------------
function buildRewardOptions() {
  const pool = shuffle(REWARD_POOL.filter(r => !(r.id === "quietstep" && saveState.deck.includes("quietstep")) && !(r.id === "sprint" && saveState.deck.includes("sprint")) && !(r.id === "secondwind" && saveState.deck.includes("secondwind"))));
  return pool.slice(0, 3);
}
function openRewardScreen() {
  if (gameOver) return;
  gameOver = true;
  rewardTitle.textContent = "Run " + saveState.run + " Cleared — Loading Dock!";
  rewardChoicesEl.innerHTML = "";
  for (const ch of buildRewardOptions()) {
    const def = CARD_DEFS[ch.id];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "reward-option";
    btn.innerHTML = '<div class="pcard">' + cardHtml(def, true) + '</div><span class="reward-meta">' + ch.desc + "</span>";
    btn.addEventListener("click", () => {
      saveState.deck.push(ch.id);
      saveState.run += 1;
      saveProgress();
      rewardModal.classList.add("hidden");
      initRun();
      showBanner("Run " + saveState.run + " · " + def.name + " added", 1800);
    });
    rewardChoicesEl.appendChild(btn);
  }
  rewardModal.classList.remove("hidden");
}

// ---------------------------------------------------------------------------
// Init run
// ---------------------------------------------------------------------------
let nodesBuilt = false;
function clearActors() {
  if (player) scene.remove(player.group);
  if (marta) scene.remove(marta.group);
  for (const c of companions) scene.remove(c.group);
  for (const g of guards) { scene.remove(g.group); scene.remove(g.cone.mesh); }
  companions = []; guards = [];
}
function initRun() {
  clearActors();
  gameOver = false; paused = false; queued = null; selectedSlot = -1; activeCardId = null;
  pauseBtn.classList.remove("active"); pauseBtn.textContent = "❚❚ Pause"; pauseOverlay.classList.add("hidden");
  stamina = getMaxStamina();
  playerHp = getMaxHp();
  inventory = [];
  elapsedRun = 0;
  rewardModal.classList.add("hidden");
  defeatModal.classList.add("hidden");
  barkBox.classList.add("hidden");
  setupCycle();

  activePickups = new Map(PICKUPS.map(p => [p.id, { ...p }]));
  buildPickups();

  player = createActor({ id: "astrid", role: "player", stripSet: STRIPS.survivor, nodeId: "start", label: "Astrid", height: 2.7, badgeMode: "detect" });
  player.onArriveNode = onPlayerArrive;
  lastZone = "Car Park";
  marta = createActor({ id: "marta", role: "villager", stripSet: STRIPS.villager, nodeId: "prN", label: "Märta", height: 2.45 });

  for (let i = 0; i < partySize; i++) {
    const sp = COMPANION_SPECS[i];
    const startNode = i % 2 === 0 ? "cpSW" : "cpNW";
    const c = createActor({ id: "comp-" + i, role: "companion", stripSet: STRIPS.survivor, nodeId: startNode, label: sp.name, tint: sp.tint, height: 2.55, badgeMode: "stamina", maxStamina: 5 });
    c.thinkTimer = 1.2 + i * 0.5;
    c.mode = i % 3 === 1 ? "attack" : i % 3 === 2 ? "loot" : "sneak";
    c.updateBadge();
    companions.push(c);
  }

  for (const spec of GUARD_SPECS) {
    const g = createActor({ id: spec.id, role: "guard", stripSet: STRIPS.guard, nodeId: spec.start, label: spec.label, height: 2.7, hp: 2 });
    g.route = spec.route; g.routeIdx = 0; g.viewRange = 8.2; g.halfAngle = 0.46; g.viewAngle = 0; g.state = "patrol";
    g.speed = 2.3; g.wait = 0.8; g.investigate = null; g.phase = Math.random() * 6;
    g.cone = createViewCone();
    guards.push(g);
  }
  renderCompModes();
  applyTacticalVisibility();
  camTarget.x = player.x + 4; camTarget.z = player.z;
  userPanned = false; overviewMode = false; zoom = DEFAULT_ZOOM;
  renderHand();
  syncHud();
  refreshHighlights();
  showBanner("Lindqvists Matmarknad · Run " + saveState.run, 1800);
  setHint("Drag a card onto a gold node · stamina refills in real time");
}
function applyTacticalVisibility() {
  for (const a of [player, marta, ...companions, ...guards].filter(Boolean)) {
    a.spriteMesh.visible = !tacticalMode;
    a.iconMesh.visible = tacticalMode;
  }
}


// ---------------------------------------------------------------------------
// Picking
// ---------------------------------------------------------------------------
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
function clientToGround(cx, cy) {
  const rect = canvasEl.getBoundingClientRect();
  ndc.x = ((cx - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((cy - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const pt = new THREE.Vector3();
  if (!raycaster.ray.intersectPlane(plane, pt)) return null;
  return pt;
}
function pickNodeAtClient(cx, cy) {
  const rect = canvasEl.getBoundingClientRect();
  if (cx < rect.left || cx > rect.right || cy < rect.top || cy > rect.bottom) return null;
  const pt = clientToGround(cx, cy);
  if (!pt) return null;
  let best = null, bestD = 1.9;
  for (const n of NODE_LIST) {
    const d = Math.hypot(n.x - pt.x, n.z - pt.z);
    if (d < bestD) { bestD = d; best = n; }
  }
  return best;
}
function worldToClient(x, y, z) {
  const v = new THREE.Vector3(x, y, z).project(camera);
  const rect = canvasEl.getBoundingClientRect();
  return { x: rect.left + (v.x + 1) / 2 * rect.width, y: rect.top + (1 - v.y) / 2 * rect.height };
}

// Resolve a drop: returns {nodeId, guardId} or null
function resolveDrop(cardId, cx, cy) {
  const n = pickNodeAtClient(cx, cy);
  if (!n) return null;
  const card = CARD_DEFS[cardId];
  if (card.target === "guard") {
    const g = guards.find(g => g.alive && (g.nodeId === n.id || Math.hypot(g.x - n.x, g.z - n.z) < 1.5));
    return g ? { nodeId: g.nodeId, guardId: g.id } : { nodeId: n.id };
  }
  return { nodeId: n.id };
}

function flyCardTo(def, fromX, fromY, target) {
  const el = document.createElement("div");
  el.className = "pcard fly-card";
  el.style.width = "84px"; el.style.height = "116px";
  el.innerHTML = cardHtml(def, true);
  flyLayer.appendChild(el);
  const to = target ? worldToClient(target.x, 0.5, target.z) : { x: fromX, y: fromY - 80 };
  const t0 = performance.now();
  const dur = 380;
  function step(now) {
    const k = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    const x = fromX + (to.x - fromX) * e;
    const y = fromY + (to.y - fromY) * e;
    el.style.transform = "translate(" + (x - 42) + "px, " + (y - 58) + "px) scale(" + (1 - 0.6 * e) + ") rotate(" + (e * 25) + "deg)";
    el.style.opacity = String(1 - e * 0.9);
    if (k < 1) requestAnimationFrame(step); else el.remove();
  }
  requestAnimationFrame(step);
}

// ---------------------------------------------------------------------------
// Card pointer interactions: touch lifts, drag out onto node, tap-then-tap
// ---------------------------------------------------------------------------
let cardDrag = null;
function onCardPointerDown(e, slot, el) {
  if (gameOver) return;
  e.preventDefault();
  const cardId = handSlots[slot];
  cardDrag = { slot, cardId, el, startX: e.clientX, startY: e.clientY, moved: false, pointerId: e.pointerId };
  selectedSlot = slot;
  activeCardId = cardId;
  renderHand();
  refreshHighlights();
  const def = CARD_DEFS[cardId];
  if (def.cost > stamina) setHint(def.name + " needs " + def.cost + " ⚡ — wait for stamina");
}
window.addEventListener("pointermove", (e) => {
  if (!cardDrag) return;
  const d = Math.hypot(e.clientX - cardDrag.startX, e.clientY - cardDrag.startY);
  if (d > 12) cardDrag.moved = true;
  if (cardDrag.moved) {
    const def = CARD_DEFS[cardDrag.cardId];
    dragGhost.className = "pcard ghost";
    dragGhost.style.width = "84px"; dragGhost.style.height = "116px";
    if (!dragGhost.dataset.card || dragGhost.dataset.card !== cardDrag.cardId) {
      dragGhost.innerHTML = cardHtml(def, def.cost <= stamina);
      dragGhost.dataset.card = cardDrag.cardId;
    }
    dragGhost.style.left = e.clientX + "px";
    dragGhost.style.top = e.clientY + "px";
    cardDrag.el.classList.add("dragging");
    const n = pickNodeAtClient(e.clientX, e.clientY);
    hoveredNodeId = n ? n.id : null;
    refreshHighlights();
  }
});
window.addEventListener("pointerup", (e) => {
  if (!cardDrag) return;
  const cd = cardDrag;
  cardDrag = null;
  dragGhost.classList.add("hidden");
  dragGhost.dataset.card = "";
  cd.el.classList.remove("dragging");
  hoveredNodeId = null;
  const def = CARD_DEFS[cd.cardId];
  if (cd.moved) {
    const drop = resolveDrop(cd.cardId, e.clientX, e.clientY);
    let ok = false;
    if (drop) ok = playSlot(cd.slot, drop.nodeId, drop.guardId || null);
    if (ok) {
      const tn = NODE_BY_ID.get(drop.nodeId);
      flyCardTo(def, e.clientX, e.clientY, tn);
    } else {
      selectedSlot = -1; activeCardId = null;
      if (drop) setHint(def.name + " can't go there" + (def.cost > stamina ? " (not enough stamina)" : ""));
    }
  } else {
    // tap: select; self cards play immediately on second tap or if self
    if (def.target === "self") {
      const ok = playSlot(cd.slot, player.nodeId);
      if (ok) flyCardTo(def, e.clientX, e.clientY, player);
      else { selectedSlot = cd.slot; }
    } else {
      setHint(def.name + " selected · tap a gold node");
    }
  }
  renderHand();
  refreshHighlights();
});
window.addEventListener("pointercancel", () => {
  if (!cardDrag) return;
  cardDrag.el.classList.remove("dragging");
  cardDrag = null;
  dragGhost.classList.add("hidden");
});

// ---------------------------------------------------------------------------
// Camera: follow, drag pan, pinch zoom, zoom buttons, minimap
// ---------------------------------------------------------------------------
const camTarget = { x: -32, z: 3 };
const DEFAULT_ZOOM = 1.45; // medium zoom: whole party at the car park in view
let zoom = DEFAULT_ZOOM;
let userPanned = false;
let overviewMode = false;
const CAM_DIR = new THREE.Vector3(0, 15.2, 11.2).normalize(); // ~54° down
const TAC_DIR = new THREE.Vector3(0, 1, 0.18).normalize();
const _desired = new THREE.Vector3();
const BASE_DIST = 19.5;

function clampTarget() {
  camTarget.x = Math.max(-40, Math.min(56, camTarget.x));
  camTarget.z = Math.max(-18, Math.min(21, camTarget.z));
}
function setZoom(z) { zoom = Math.max(0.55, Math.min(3.2, z)); overviewMode = false; }

const pointers = new Map();
let panInfo = null;
let pinchInfo = null;
canvasEl.addEventListener("pointerdown", (e) => {
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinchInfo = { d: Math.hypot(a.x - b.x, a.y - b.y), zoom };
    panInfo = null;
    return;
  }
  panInfo = { x: e.clientX, y: e.clientY, tx: camTarget.x, tz: camTarget.z, moved: false };
});
canvasEl.addEventListener("pointermove", (e) => {
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinchInfo && pointers.size >= 2) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    setZoom(pinchInfo.zoom * (pinchInfo.d / Math.max(1, d)));
    return;
  }
  if (!panInfo || cardDrag) return;
  const dx = e.clientX - panInfo.x, dy = e.clientY - panInfo.y;
  if (Math.hypot(dx, dy) > 8) panInfo.moved = true;
  if (panInfo.moved) {
    const rect = canvasEl.getBoundingClientRect();
    const worldPerPx = (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camDist()) / rect.height;
    camTarget.x = panInfo.tx - dx * worldPerPx;
    camTarget.z = panInfo.tz - dy * worldPerPx / 0.82;
    userPanned = true;
    clampTarget();
  }
});
function endPointer(e) {
  pointers.delete(e.pointerId);
  if (pointers.size < 2) pinchInfo = null;
  if (!panInfo) return;
  const wasMove = panInfo.moved;
  panInfo = null;
  if (!wasMove && !cardDrag && selectedSlot >= 0) {
    const cardId = handSlots[selectedSlot];
    const drop = resolveDrop(cardId, e.clientX, e.clientY);
    if (drop) {
      const def = CARD_DEFS[cardId];
      const ok = playSlot(selectedSlot, drop.nodeId, drop.guardId || null);
      if (ok) flyCardTo(def, e.clientX, e.clientY, NODE_BY_ID.get(drop.nodeId));
      else setHint(def.name + " can't go there" + (def.cost > stamina ? " (not enough stamina)" : ""));
      renderHand();
    }
  }
}
canvasEl.addEventListener("pointerup", endPointer);
canvasEl.addEventListener("pointercancel", (e) => { pointers.delete(e.pointerId); panInfo = null; pinchInfo = null; });
canvasEl.addEventListener("wheel", (e) => { e.preventDefault(); setZoom(zoom * (e.deltaY > 0 ? 1.1 : 0.9)); }, { passive: false });

document.getElementById("btn-zoom-in").addEventListener("click", () => setZoom(zoom / 1.25));
document.getElementById("btn-zoom-out").addEventListener("click", () => setZoom(zoom * 1.25));
document.getElementById("btn-zoom-fit").addEventListener("click", () => {
  overviewMode = !overviewMode;
  if (overviewMode) { camTarget.x = 7; camTarget.z = 1; userPanned = true; }
  else { userPanned = false; zoom = DEFAULT_ZOOM; }
});

function camDist() {
  if (overviewMode) {
    // fit whole map (~100 x 44)
    const aspect = camera.aspect || 1;
    const needW = 104 / aspect;
    const span = Math.max(needW, 50);
    return span / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * 1.05;
  }
  return BASE_DIST * zoom * (camera.aspect < 1 ? 1.15 : 1);
}

// Minimap
const mini = document.getElementById("minimap");
const mctx = mini.getContext("2d");
const MM = { x0: -42, x1: 57, z0: -20, z1: 23 };
function mmX(x) { return ((x - MM.x0) / (MM.x1 - MM.x0)) * mini.width; }
function mmY(z) { return ((z - MM.z0) / (MM.z1 - MM.z0)) * mini.height; }
function drawMinimap() {
  try { drawMinimapInner(); } catch (err) { console.warn("minimap", err); }
}
function drawMinimapInner() {
  const W = mini.width, H = mini.height;
  mctx.clearRect(0, 0, W, H);
  mctx.fillStyle = "#efe3c8"; mctx.fillRect(0, 0, W, H);
  // zones
  mctx.fillStyle = "rgba(150, 135, 110, 0.35)";
  mctx.fillRect(mmX(-42), mmY(-19.5), mmX(-18.3) - mmX(-42), mmY(22.5) - mmY(-19.5));
  mctx.fillStyle = "rgba(214, 196, 150, 0.55)";
  mctx.fillRect(mmX(-18.3), mmY(-17), mmX(39.4) - mmX(-18.3), mmY(20.2) - mmY(-17));
  mctx.fillStyle = "rgba(170, 155, 130, 0.35)";
  mctx.fillRect(mmX(39.4), mmY(-19.5), mmX(58) - mmX(39.4), mmY(22.5) - mmY(-19.5));
  // blockers
  for (const b of BLOCKERS) {
    mctx.fillStyle = b[5] === "shelf" ? "#6f8262" : b[5] === "wall" ? "#8e3d32" : b[5] === "car" ? "#5f7f7d" : b[5] === "checkout" ? "#9a7448" : "#888";
    mctx.fillRect(mmX(b[1]), mmY(b[3]), Math.max(2, mmX(b[2]) - mmX(b[1])), Math.max(2, mmY(b[4]) - mmY(b[3])));
  }
  // edges
  mctx.lineWidth = 1.4;
  for (const e of EDGE_LIST) {
    mctx.strokeStyle = e.type === "normal" ? "rgba(59, 39, 24, 0.7)" : e.type === "vault" ? "#b5532a" : e.type === "squeeze" ? "#2f6b45" : "#7a4a1a";
    mctx.setLineDash(e.type === "normal" ? [] : [3, 2]);
    mctx.beginPath(); mctx.moveTo(mmX(e.na.x), mmY(e.na.z)); mctx.lineTo(mmX(e.nb.x), mmY(e.nb.z)); mctx.stroke();
  }
  mctx.setLineDash([]);
  for (const n of NODE_LIST) {
    mctx.beginPath(); mctx.arc(mmX(n.x), mmY(n.z), n.isExit ? 4 : 2.6, 0, Math.PI * 2);
    mctx.fillStyle = n.isExit ? "#2f8a57" : "#fbf3df"; mctx.fill();
    mctx.strokeStyle = "#2b2118"; mctx.lineWidth = 1; mctx.stroke();
  }
  for (const item of activePickups.values()) {
    const n = NODE_BY_ID.get(item.node);
    if (!n) continue;
    mctx.fillStyle = "#d99226"; mctx.fillRect(mmX(n.x) - 2, mmY(n.z) - 2, 4, 4);
  }
  for (const g of guards) {
    if (!g.alive || !g.seen) continue;
    mctx.beginPath(); mctx.arc(mmX(g.x), mmY(g.z), 4, 0, Math.PI * 2);
    mctx.fillStyle = "#c0392b"; mctx.fill();
  }
  for (const c of companions) {
    mctx.beginPath(); mctx.arc(mmX(c.x), mmY(c.z), 3.4, 0, Math.PI * 2);
    mctx.fillStyle = "#3f7f9f"; mctx.fill();
  }
  if (player) {
    mctx.beginPath(); mctx.arc(mmX(player.x), mmY(player.z), 4.6, 0, Math.PI * 2);
    mctx.fillStyle = "#2e6b62"; mctx.fill();
    mctx.strokeStyle = "#fff"; mctx.lineWidth = 1.5; mctx.stroke();
  }
  // camera view rectangle (approx)
  const rect = canvasEl.getBoundingClientRect();
  const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camDist();
  const halfW = halfH * (rect.width / Math.max(1, rect.height));
  mctx.strokeStyle = "rgba(43, 33, 24, 0.55)"; mctx.lineWidth = 1.5;
  mctx.strokeRect(mmX(camTarget.x - halfW), mmY(camTarget.z - halfH * 1.2), mmX(camTarget.x + halfW) - mmX(camTarget.x - halfW), mmY(camTarget.z + halfH * 1.2) - mmY(camTarget.z - halfH * 1.2));
}
mini.addEventListener("pointerdown", (e) => {
  const r = mini.getBoundingClientRect();
  const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
  camTarget.x = MM.x0 + fx * (MM.x1 - MM.x0);
  camTarget.z = MM.z0 + fy * (MM.z1 - MM.z0);
  userPanned = true;
  overviewMode = false;
  clampTarget();
});

// ---------------------------------------------------------------------------
// Controls
// ---------------------------------------------------------------------------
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
function setPaused(p) {
  paused = p;
  pauseBtn.classList.toggle("active", paused);
  pauseBtn.textContent = paused ? "▶ Play" : "❚❚ Pause";
  pauseBtn.setAttribute("aria-pressed", String(paused));
  pauseOverlay.classList.toggle("hidden", !paused);
}
pauseBtn.addEventListener("click", () => setPaused(!paused));
document.getElementById("btn-reset").addEventListener("click", () => initRun());
document.getElementById("btn-retry").addEventListener("click", () => initRun());
document.getElementById("btn-skip-reward").addEventListener("click", () => {
  saveState.run += 1; saveProgress();
  rewardModal.classList.add("hidden");
  initRun();
});
document.getElementById("btn-wipe-run").addEventListener("click", () => {
  saveState = { run: 1, deck: STARTER_DECK.slice(), maxStaminaBonus: 0, maxHpBonus: 0 };
  saveProgress();
  rewardModal.classList.add("hidden");
  initRun();
});
document.getElementById("bark-close").addEventListener("click", () => barkBox.classList.add("hidden"));

// ---------------------------------------------------------------------------
// Resize & loop
// ---------------------------------------------------------------------------
function resize() {
  const w = Math.max(1, viewportEl.clientWidth);
  const h = Math.max(1, viewportEl.clientHeight);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w < h ? 41 : 34;
  camera.updateProjectionMatrix();
  handDirty = true;
}
new ResizeObserver(resize).observe(viewportEl);
resize();

let clockPrev = performance.now(), elapsed = 0, hudTimer = 0, miniTimer = 0, coneTimer = 0, hiTimer = 0;
const camPos = new THREE.Vector3();

function animate(now) {
  requestAnimationFrame(animate);
  const rawDt = Math.min(0.05, (now - clockPrev) / 1000);
  clockPrev = now;
  const dt = paused || gameOver ? 0 : rawDt;
  elapsed += rawDt;
  elapsedRun += dt;

  if (player) {
    if (player.moving || player.path.length) {
      const done = advanceAlongPath(player, dt);
      if (done) {
        player.moving = false;
        if (elapsedRun >= player.hunkeredUntil) setActorAnim(player, "idle_e");
      }
    } else if (elapsedRun >= player.hunkeredUntil && player.animKey === "crouch_e") {
      setActorAnim(player, "idle_e");
    }
    updatePlayerStamina(dt);
    tryQueued();
    updateCompanions(dt);
    updateGuards(dt);
    updateDetection(dt);

    if (!userPanned && !overviewMode) {
      const lead = camera.aspect < 1 ? 1.5 : 3.0;
      camTarget.x += (player.x + lead - camTarget.x) * Math.min(1, rawDt * 2.2);
      camTarget.z += (player.z - 0.5 - camTarget.z) * Math.min(1, rawDt * 2.2);
    }
  }

  const all = [player, marta, ...companions, ...guards].filter(Boolean);
  const actorK = Math.max(1, Math.min(3.2, camDist() / 24));
  for (const a of all) { if (Math.abs((a.visScale || 1) - actorK) > 0.01) applyActorScale(a, actorK); stepActorAnim(a, dt, a.moving ? 8 : 4); }

  coneTimer += rawDt;
  if (coneTimer > 0.08) {
    coneTimer = 0;
    for (const g of guards) {
      if (!g.alive) continue;
      updateViewCone(g.cone, g.x, g.z, g.viewAngle, g.viewRange, g.halfAngle, g.state);
    }
  }
  for (const sp of pickupSprites.values()) sp.position.y = 1.0 + 0.14 * Math.sin(elapsed * 3.2 + sp.position.x);

  for (let i = popups.length - 1; i >= 0; i--) {
    const p = popups[i];
    p.age += rawDt;
    p.sprite.position.y += rawDt * 0.72;
    p.sprite.material.opacity = Math.max(0, 1 - p.age / p.dur);
    if (p.age >= p.dur) { scene.remove(p.sprite); p.tex.dispose(); popups.splice(i, 1); }
  }

  const dist = camDist();
  const dir = tacticalMode ? TAC_DIR : CAM_DIR;
  _desired.set(camTarget.x, 0, camTarget.z).addScaledVector(dir, dist);
  camPos.lerp(_desired, Math.min(1, rawDt * 6));
  camera.position.copy(camPos);
  camera.lookAt(camTarget.x, 0.2, camTarget.z);
  sunLight.target.position.set(camTarget.x, 0, camTarget.z);

  hudTimer += rawDt;
  if (hudTimer > 0.1) {
    hudTimer = 0;
    syncHud();
    if (affordMask() !== lastAffordMask && !cardDrag) renderHand();
  }
  if (handDirty) renderHand();
  miniTimer += rawDt;
  if (miniTimer > 0.15) { miniTimer = 0; drawMinimap(); }

  hiTimer += rawDt;
  if (hiTimer > 0.06 || cardDrag) { hiTimer = 0; refreshHighlights(elapsed); }
  renderer.render(scene, camera);
}

buildWorld();
buildNodes();
buildEdges();

window.__solstormDebug = {
  getState: () => ({
    run: saveState.run, deckLen: saveState.deck.length, hand: handSlots.slice(), next: cycle[0],
    stamina: Math.round(stamina * 100) / 100, maxStamina: getMaxStamina(), hp: playerHp,
    node: player?.nodeId, moving: player?.moving, queued: queued ? queued.cardId : null,
    detect: player ? Math.round(player.detect * 100) / 100 : 0,
    companions: companions.map(c => ({ name: c.label, node: c.nodeId, stamina: Math.round(c.stamina * 10) / 10, moving: c.moving, path: c.path.length, think: Math.round(c.thinkTimer * 10) / 10 })),
    guards: guards.map(g => ({ id: g.id, node: g.nodeId, alive: g.alive })),
    paused, gameOver, nodes: NODE_LIST.length, edges: EDGE_LIST.length,
    rewardOpen: !rewardModal.classList.contains("hidden"),
  }),
  graph: () => ({ nodes: NODE_LIST.map(n => n.id), edges: EDGE_LIST.map(e => [e.a, e.b, e.type]) }),
  path: (a, b) => shortestPath(a, b).map(s => s.to),
  giveStamina: () => { stamina = getMaxStamina(); },
  play: (slot, targetId) => playSlot(slot, targetId),
  setOverview: (on) => { overviewMode = on; if (on) { camTarget.x = 7; camTarget.z = 1; userPanned = true; } },
  setZoom,
  cam: () => ({ zoom, overviewMode, dist: Math.round(camDist() * 10) / 10, target: [Math.round(camTarget.x), Math.round(camTarget.z)] }),
  groundLoaded: () => groundLoaded.slice(),
  actorScreen: () => [player, marta, ...companions, ...guards].filter(Boolean).map(a => { const v = new THREE.Vector3(); a.spriteMesh.getWorldPosition(v); const top = v.clone(); top.y += a.height * 0.5 * (a.visScale || 1); const p = v.project(camera), q = top.project(camera); const r = canvasEl.getBoundingClientRect(); return { id: a.id, loaded: !!(a.spriteMat.map && a.spriteMat.map.image && a.spriteMat.map.image.naturalWidth), visible: a.spriteMesh.visible, x: Math.round(r.left + (p.x + 1) / 2 * r.width), y: Math.round(r.top + (1 - p.y) / 2 * r.height), hPx: Math.round(Math.abs(p.y - q.y) / 2 * r.height * 2) }; }),
  reachExitForTest: () => openRewardScreen(),
  teleport: (id) => { const n = NODE_BY_ID.get(id); player.nodeId = id; player.x = n.x; player.z = n.z; player.path = []; player.group.position.set(n.x, 0, n.z); },
};

initRun();
drawMinimap();
camPos.set(camTarget.x, 15, camTarget.z + 11);
requestAnimationFrame(animate);
