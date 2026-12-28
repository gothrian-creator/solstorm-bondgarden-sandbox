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

// Persistent Roguelite Run State (localStorage)
const STORAGE_KEY = "solstorm_levels_roguelite_v3";
const STARTER_DECK = [
  "adv", "adv", "sneak", "sneak", "retreat",
  "hunker", "melee", "ranged", "distract", "bandage",
];

function loadRunSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.deck) && parsed.deck.length >= 6) {
        return { run: parsed.run || 1, deck: parsed.deck };
      }
    }
  } catch {}
  return { run: 1, deck: STARTER_DECK.slice() };
}

function saveRunState(run, masterDeck) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ run, deck: masterDeck })); } catch {}
}

let runSave = loadRunSave();

// Card Catalog (Starter + Reward Pool)
const CARD_DEFS = {
  adv:      { id: "adv",      cost: 1, name: "Advance",   meta: "1-2 → · Fast",     kind: "move",     speed: 8.6, noise: 10, vis: 1.35, anim: "walk",   cls: "" },
  sneak:    { id: "sneak",    cost: 1, name: "Sneak",     meta: "1 step · Quiet",   kind: "move",     speed: 4.8, noise: 0,  vis: 0.5,  anim: "sneak",  cls: "" },
  retreat:  { id: "retreat",  cost: 1, name: "Retreat",   meta: "Back/Row · Safe",  kind: "move",     speed: 6.5, noise: 3,  vis: 0.75, anim: "walk",   cls: "" },
  hunker:   { id: "hunker",   cost: 1, name: "Hunker",    meta: "Shield · 0.2× vis",kind: "hunker",   speed: 5.5, noise: 0,  vis: 0.2,  anim: "crouch", cls: "util" },
  melee:    { id: "melee",    cost: 1, name: "Melee",     meta: "1 node · 2 dmg",   kind: "combat",   range: 1, damage: 2, cls: "combat" },
  ranged:   { id: "ranged",   cost: 1, name: "Ranged",    meta: "2 nodes · 1 dmg",  kind: "combat",   range: 2, damage: 1, cls: "combat" },
  distract: { id: "distract", cost: 1, name: "Distract",  meta: "Throw can · Lure", kind: "distract", range: 3, cls: "util" },
  bandage:  { id: "bandage",  cost: 1, name: "Bandage",   meta: "Heal +1 ♥",        kind: "heal",     heal: 1, cls: "util" },
  quietstep:{ id: "quietstep",cost: 0, name: "Quiet Step",meta: "Free 1 step",      kind: "move",     speed: 5.2, noise: 0,  vis: 0.4,  anim: "sneak",  cls: "util", rewardDesc: "0⚡ — Move 1 node in any direction silently." },
  sprint:   { id: "sprint",   cost: 1, name: "Sprint",    meta: "Up to 3 →",        kind: "move",     speed: 10.5,noise: 12, vis: 1.4,  anim: "walk",   cls: "",     rewardDesc: "1⚡ — Dash up to 3 columns forward." },
  heavybar: { id: "heavybar", cost: 2, name: "Heavy Bar", meta: "1 node · 3 dmg",   kind: "combat",   range: 1, damage: 3, cls: "combat", rewardDesc: "2⚡ — Crushing crowbar blow that drops a guard." },
  smokecan: { id: "smokecan", cost: 1, name: "Smoke Can", meta: "Reset alerts",     kind: "smoke",    range: 3, cls: "util", rewardDesc: "1⚡ — Drop smoke to clear all guard alerts & gain cover." },
  medkit:   { id: "medkit",   cost: 1, name: "Medkit",    meta: "+2 ♥ & Draw 1",    kind: "heal",     heal: 2, draw: 1, cls: "util", rewardDesc: "1⚡ — Restore 2 HP and immediately draw a card." },
};
const REWARD_POOL = ["quietstep", "sprint", "heavybar", "smokecan", "medkit"];

// 9x3 Branching Grid with Blocked Obstacle Nodes, Cover Shields & Items
const COL_X = [-20, -15, -10, -5, 0, 5, 10, 15, 20];
const ROW_Z = [-3.4, 0.0, 3.4];
const COL_ZONES = [
  "Car Park", "Entrance", "Produce", "Grocery", "Center Aisle",
  "Checkouts", "Freezers", "Stockroom", "Loading Dock",
];

const BLOCKED_KEYS = new Set(["1,2", "4,1"]);
const COVER_MAP = {
  "1,1": 2, "0,2": 1,
  "2,0": 2, "2,1": 1,
  "3,1": 2, "3,2": 1,
  "4,0": 2, "4,2": 2,
  "5,0": 1, "5,1": 2,
  "6,0": 1, "6,1": 1, "6,2": 2,
  "7,0": 2, "7,1": 2,
};

const GRID_NODES = [];
const nodeByCR = (c, r) => (c >= 0 && c < 9 && r >= 0 && r < 3) ? GRID_NODES[c * 3 + r] : null;
for (let c = 0; c < 9; c++) {
  for (let r = 0; r < 3; r++) {
    const key = c + "," + r;
    GRID_NODES.push({
      id: c * 3 + r, col: c, row: r,
      x: COL_X[c], z: ROW_Z[r],
      blocked: BLOCKED_KEYS.has(key),
      cover: COVER_MAP[key] || 0,
      isExit: c === 8,
      name: COL_ZONES[c],
    });
  }
}

// Painted Pettson & Findus Cover & Obstacle Props
const PROPS = [
  { kind: "car",        x: -15.0, z:  3.2, w: 4.1, h: 2.7, boxW: 3.4, boxD: 1.5 },
  { kind: "trolley",    x: -11.4, z:  1.7, w: 1.9, h: 2.0, boxW: 1.4, boxD: 0.9 },
  { kind: "shelf",      x: -10.0, z: -4.4, w: 2.1, h: 3.2, boxW: 2.0, boxD: 0.9 },
  { kind: "shelf",      x:  -5.0, z: -1.3, w: 2.1, h: 3.2, boxW: 2.0, boxD: 0.9 },
  { kind: "overturned", x:   0.0, z:  0.0, w: 3.4, h: 2.1, boxW: 2.8, boxD: 1.3 },
  { kind: "checkout",   x:   5.0, z: -1.2, w: 2.9, h: 2.2, boxW: 2.3, boxD: 1.0 },
  { kind: "checkout",   x:  10.0, z:  2.2, w: 2.9, h: 2.2, boxW: 2.3, boxD: 1.0 },
  { kind: "freezer",    x:  10.0, z: -1.7, w: 2.6, h: 2.0, boxW: 2.2, boxD: 1.0 },
  { kind: "crates",     x:  15.0, z: -1.3, w: 2.5, h: 2.4, boxW: 2.2, boxD: 1.0 },
  { kind: "crates",     x:  15.0, z: -4.3, w: 2.3, h: 2.2, boxW: 2.0, boxD: 0.9 },
];

const ITEM_DEFS = [
  { col: 1, row: 0, icon: "🥫", label: "Canned Food",  short: "🥫", kind: "loot" },
  { col: 2, row: 2, icon: "🩹", label: "Bandage",      short: "🩹", kind: "heal" },
  { col: 3, row: 0, icon: "⚙",  label: "Scrap",        short: "⚙",  kind: "loot" },
  { col: 5, row: 2, icon: "🔋", label: "Batteries",    short: "🔋", kind: "loot" },
  { col: 6, row: 0, icon: "🃏", label: "Quiet Step",   short: "🃏", kind: "card", cardId: "quietstep" },
];

const COMPANION_ROSTER = [
  { startRow: 0, name: "Signe",   role: "Ranged", tint: 0xd8ebe2 },
  { startRow: 2, name: "Torsten", role: "Melee",  tint: 0xf4dfc2 },
  { startRow: 0, name: "Halvar",  role: "Melee",  tint: 0xdfe4f2 },
  { startRow: 2, name: "Runa",    role: "Ranged", tint: 0xf2d8d8 },
];

const SPRITE_BASE = "./sprites/npc-sprites/";
const ENV_BASE = "./assets/env/";
const texLoader = new THREE.TextureLoader();
const texCache = new Map();

function loadStrip(relPath) {
  if (texCache.has(relPath)) return texCache.get(relPath);
  const t = texLoader.load(SPRITE_BASE + relPath + "?v=3");
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.repeat.set(0.25, 1);
  texCache.set(relPath, t);
  return t;
}

function loadTex(url, rx = 1, ry = 1) {
  const key = url + ":" + rx + ":" + ry;
  if (texCache.has(key)) return texCache.get(key);
  const t = texLoader.load(url + "?v=3");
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

const viewportEl = document.getElementById("viewport");
const canvasEl = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe5d9c0);
scene.fog = new THREE.Fog(0xe5d9c0, 38, 82);

const camera = new THREE.PerspectiveCamera(36, 1, 0.5, 140);
scene.add(new THREE.HemisphereLight(0xfff7e3, 0x877258, 1.15));

function buildSupermarket() {
  const addFloor = (url, w, d, x, rx, ry) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({ map: loadTex(ENV_BASE + url, rx, ry) })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0, 4.5);
    scene.add(mesh);
  };
  addFloor("ground-carpark.webp", 22.5, 26.0, -23.75, 4, 4);
  addFloor("ground-store.webp",   25.0, 26.0,   0.0,  5, 5);
  addFloor("ground-dock.webp",    22.5, 26.0,  23.75, 4, 4);

  const addWall = (url, w, h, x) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: loadTex(ENV_BASE + url) })
    );
    mesh.position.set(x, h / 2 - 0.1, -6.2);
    scene.add(mesh);
  };
  addWall("wall-entrance.webp", 14.0, 9.6, -31.5);
  addWall("wall-entrance.webp", 12.6, 9.6, -18.7);
  addWall("wall-store.webp",    12.6, 9.6,  -6.2);
  addWall("wall-store.webp",    12.6, 9.6,   6.2);
  addWall("wall-dock.webp",     12.6, 9.6,  18.7);
  addWall("wall-dock.webp",     14.0, 9.6,  31.5);

  for (const p of PROPS) {
    const mat = new THREE.MeshBasicMaterial({
      map: loadTex(ENV_BASE + "prop-" + p.kind + ".webp"),
      transparent: true, alphaTest: 0.15, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), mat);
    mesh.position.set(p.x, p.h / 2 - 0.05, p.z);
    scene.add(mesh);

    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(p.w * 0.85, 1.1),
      new THREE.MeshBasicMaterial({ color: 0x3b2c1d, transparent: true, opacity: 0.2 })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(p.x, 0.02, p.z + 0.15);
    scene.add(sh);
  }

  // Painted path lines between connected open nodes
  const pathMat = new THREE.LineBasicMaterial({ color: 0x4b3926, transparent: true, opacity: 0.44 });
  for (const nd of GRID_NODES) {
    if (nd.blocked) continue;
    const right = nodeByCR(nd.col + 1, nd.row);
    if (right && !right.blocked) {
      scene.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(nd.x, 0.035, nd.z), new THREE.Vector3(right.x, 0.035, right.z)]),
        pathMat
      ));
    }
    const down = nodeByCR(nd.col, nd.row + 1);
    if (down && !down.blocked) {
      scene.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(nd.x, 0.035, nd.z), new THREE.Vector3(down.x, 0.035, down.z)]),
        pathMat
      ));
    }
  }
}
buildSupermarket();

function makeIconSprite(text, bg, border, size = 1.05) {
  const c = document.createElement("canvas");
  c.width = 128; c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.strokeStyle = border;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(64, 64, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#2b2118";
  ctx.font = "bold 46px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 64, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
  sp.scale.set(size, size, 1);
  return sp;
}

const nodeMeshes = [];
const discOuterGeo = new THREE.RingGeometry(0.62, 0.88, 32);
const discBorderGeo = new THREE.RingGeometry(0.86, 0.96, 32);
const discFillGeo = new THREE.CircleGeometry(0.64, 28);
const nodeHitGeo = new THREE.CylinderGeometry(1.65, 1.65, 0.4, 16);
const invisibleMat = new THREE.MeshBasicMaterial({ visible: false });

for (const nd of GRID_NODES) {
  if (nd.blocked) continue;

  const border = new THREE.Mesh(
    discBorderGeo,
    new THREE.MeshBasicMaterial({ color: 0x2b2118, side: THREE.DoubleSide, transparent: true, opacity: 0.78 })
  );
  border.rotation.x = -Math.PI / 2;
  border.position.set(nd.x, 0.042, nd.z);
  scene.add(border);

  const ring = new THREE.Mesh(
    discOuterGeo,
    new THREE.MeshBasicMaterial({ color: 0xc9b58f, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(nd.x, 0.048, nd.z);
  scene.add(ring);

  const fill = new THREE.Mesh(
    discFillGeo,
    new THREE.MeshBasicMaterial({ color: 0xf4c542, side: THREE.DoubleSide, transparent: true, opacity: 0.14 })
  );
  fill.rotation.x = -Math.PI / 2;
  fill.position.set(nd.x, 0.044, nd.z);
  scene.add(fill);

  let shieldSp = null;
  if (nd.cover > 0) {
    shieldSp = makeIconSprite(nd.cover === 2 ? "🛡🛡" : "🛡", "rgba(232,246,240,0.95)", "#2e6b62", 0.78);
    shieldSp.position.set(nd.x - 0.84, 0.55, nd.z - 0.52);
    scene.add(shieldSp);
  }

  if (nd.isExit && nd.row === 1) {
    const exSp = makeIconSprite("EXIT", "#2f9b65", "#fbf6eb", 1.25);
    exSp.position.set(nd.x + 0.1, 1.4, nd.z - 0.9);
    scene.add(exSp);
  }

  const hit = new THREE.Mesh(nodeHitGeo, invisibleMat);
  hit.position.set(nd.x, 0.18, nd.z);
  hit.userData = { type: "node", col: nd.col, row: nd.row };
  scene.add(hit);

  nodeMeshes.push({ nd, border, ring, fill, shieldSp, hit });
}

let pickups = [];
function spawnPickups() {
  for (const pk of pickups) scene.remove(pk.sprite);
  pickups = ITEM_DEFS.map(def => {
    const sp = makeIconSprite(def.icon, "#fff7df", "#c78b24", 0.98);
    sp.position.set(COL_X[def.col], 0.95, ROW_Z[def.row]);
    scene.add(sp);
    return { ...def, collected: false, sprite: sp };
  });
}

function createUnit({ kind, name, x, z, tint = 0xffffff, ringColor = 0x2e6b62 }) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 20),
    new THREE.MeshBasicMaterial({ color: 0x241a10, transparent: true, opacity: 0.28 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  group.add(shadow);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.56, 0.72, 24),
    new THREE.MeshBasicMaterial({ color: ringColor, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.056;
  group.add(ring);

  const baseTex = loadStrip(STRIPS[kind].idle_e).clone();
  baseTex.needsUpdate = true;
  baseTex.repeat.set(0.25, 1);
  const spriteMat = new THREE.MeshBasicMaterial({
    map: baseTex, transparent: true, alphaTest: 0.12, side: THREE.DoubleSide, color: tint,
  });
  const spriteMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 2.75), spriteMat);
  spriteMesh.position.y = 1.28;
  group.add(spriteMesh);

  const iconMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.85, 1.85),
    new THREE.MeshBasicMaterial({ map: loadTex(SPRITE_BASE + STRIPS[kind].icon), transparent: true, alphaTest: 0.1, side: THREE.DoubleSide })
  );
  iconMesh.rotation.x = -Math.PI / 2;
  iconMesh.position.y = 0.24;
  iconMesh.visible = false;
  group.add(iconMesh);

  const badgeCanvas = document.createElement("canvas");
  badgeCanvas.width = 256; badgeCanvas.height = 64;
  const badgeTex = new THREE.CanvasTexture(badgeCanvas);
  badgeTex.colorSpace = THREE.SRGBColorSpace;
  const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTex, transparent: true, depthTest: false }));
  badge.scale.set(2.3, 0.56, 1);
  badge.position.set(0, 2.95, 0);
  group.add(badge);

  const popCanvas = document.createElement("canvas");
  popCanvas.width = 280; popCanvas.height = 80;
  const popTex = new THREE.CanvasTexture(popCanvas);
  popTex.colorSpace = THREE.SRGBColorSpace;
  const pop = new THREE.Sprite(new THREE.SpriteMaterial({ map: popTex, transparent: true, depthTest: false }));
  pop.scale.set(2.6, 0.74, 1);
  pop.position.set(0, 3.65, 0);
  pop.visible = false;
  group.add(pop);

  scene.add(group);

  const unit = {
    kind, name, group, spriteMesh, spriteMat, iconMesh, ring, badge, badgeCanvas, badgeTex,
    pop, popCanvas, popTex, popTimer: 0,
    animKey: "idle_e", flipX: false, frame: 0, frameTimer: 0, fps: 6, lastBadge: "",
    setAnim(key, flipX = false, fps = 6) {
      const targetKey = STRIPS[kind][key] ? key : "idle_e";
      if (this.animKey !== targetKey) {
        this.animKey = targetKey;
        const cloned = loadStrip(STRIPS[kind][targetKey]).clone();
        cloned.needsUpdate = true;
        cloned.repeat.set(flipX ? -0.25 : 0.25, 1);
        this.spriteMat.map = cloned;
        this.spriteMat.needsUpdate = true;
        this.frame = 0; this.frameTimer = 0;
      }
      this.flipX = flipX; this.fps = fps;
      this.applyFrame();
    },
    applyFrame() {
      const m = this.spriteMat.map;
      if (!m) return;
      if (this.flipX) { m.repeat.set(-0.25, 1); m.offset.x = (this.frame + 1) * 0.25; }
      else            { m.repeat.set(0.25, 1);  m.offset.x = this.frame * 0.25; }
    },
    tickAnim(dt) {
      this.frameTimer += dt * this.fps;
      if (this.frameTimer >= 1) {
        this.frame = (this.frame + Math.floor(this.frameTimer)) % 4;
        this.frameTimer %= 1;
        this.applyFrame();
      }
      if (this.popTimer > 0) {
        this.popTimer -= dt;
        this.pop.visible = true;
        this.pop.position.y = 3.65 + (2.0 - Math.min(2.0, this.popTimer)) * 0.14;
        if (this.popTimer <= 0) this.pop.visible = false;
      }
    },
    showPopup(label, borderCol = "#2e6b62") {
      const ctx = this.popCanvas.getContext("2d");
      ctx.clearRect(0, 0, 280, 80);
      ctx.fillStyle = "#fbf6eb";
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(10, 10, 260, 60, 14);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#2b2118";
      ctx.font = "bold 23px Georgia, serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(label, 140, 41);
      this.popTex.needsUpdate = true;
      this.popTimer = 2.0;
      this.pop.visible = true;
    },
    setBadge(text, bg = "rgba(43,33,24,0.84)", fg = "#fbf6eb") {
      const key = text + bg;
      if (key === this.lastBadge) return;
      this.lastBadge = key;
      const ctx = this.badgeCanvas.getContext("2d");
      ctx.clearRect(0, 0, 256, 64);
      if (!text) { this.badgeTex.needsUpdate = true; return; }
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.roundRect(14, 12, 228, 40, 20); ctx.fill();
      ctx.fillStyle = fg; ctx.font = "bold 22px Georgia, serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(text, 128, 33);
      this.badgeTex.needsUpdate = true;
    },
  };
  unit.setBadge(name);
  return unit;
}

function segmentHitsProp(ax, az, bx, bz, p) {
  const minX = p.x - p.boxW / 2, maxX = p.x + p.boxW / 2;
  const minZ = p.z - p.boxD / 2, maxZ = p.z + p.boxD / 2;
  let t0 = 0, t1 = 1;
  const dx = bx - ax, dz = bz - az;
  const clip = (pr, q) => {
    if (Math.abs(pr) < 1e-6) return q >= 0;
    const r = q / pr;
    if (pr < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
    else        { if (r < t0) return false; if (r < t1) t1 = r; }
    return true;
  };
  if (clip(-dx, ax - minX) && clip(dx, maxX - ax) && clip(-dz, az - minZ) && clip(dz, maxZ - az)) {
    return t0 <= t1 && t1 >= 0 && t0 <= 1;
  }
  return false;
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
    color: 0xe6b84c, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.062;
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
  if (state === "alarmed")         { cone.mat.color.setHex(0xc93b2e); cone.mat.opacity = 0.42; }
  else if (state === "suspicious") { cone.mat.color.setHex(0xe07b26); cone.mat.opacity = 0.36; }
  else                             { cone.mat.color.setHex(0xe6b84c); cone.mat.opacity = 0.27; }
}

let partySize = 2, tacticalMode = false, gameOver = false, turnNumber = 1, phase = "player";
let energy = 3; const MAX_ENERGY = 3;
let playerHp = 3; const MAX_HP = 3;
let inventory = [], panOffsetX = 0;
let drawPile = [], discardPile = [], hand = [], selectedHandIdx = 0, hoveredNode = null, dragState = null;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function drawOne() {
  if (drawPile.length === 0) {
    if (discardPile.length === 0) return null;
    drawPile = shuffle(discardPile);
    discardPile = [];
  }
  return drawPile.pop();
}

function drawHand(count = 5) {
  hand = [];
  for (let i = 0; i < count; i++) {
    const c = drawOne();
    if (c) hand.push(c);
  }
  selectedHandIdx = 0;
  renderHand();
  updateHudPiles();
}

const player = {
  unit: createUnit({ kind: "survivor", name: "Astrid (You)", x: COL_X[0], z: ROW_Z[1], tint: 0xffffff, ringColor: 0x2e8b6e }),
  col: 0, row: 1, targetX: COL_X[0], targetZ: ROW_Z[1],
  moving: false, moveCard: "sneak", hunkered: false, meleeTimer: 0,
};

const companions = COMPANION_ROSTER.map((c, idx) => ({
  idx, name: c.name, role: c.role,
  col: 0, row: c.startRow, active: idx < partySize,
  targetX: COL_X[0] - (idx >= 2 ? 1.1 : 0), targetZ: ROW_Z[c.startRow],
  moving: false, moveCard: "sneak", hunkered: false, meleeTimer: 0,
  unit: createUnit({ kind: "survivor", name: c.name, x: COL_X[0], z: ROW_Z[c.startRow], tint: c.tint, ringColor: 0x4b87a8 }),
}));

const villager = {
  unit: createUnit({ kind: "villager", name: "Märta", x: -15.4, z: -4.2, ringColor: 0xc4943e }),
  talkTimer: 0,
  barks: [
    "Spend your 3 energy wisely, Astrid! Drag cards onto gold nodes, then hit End Turn.",
    "Shield icons mark cover behind the car, shelves, and freezers. Throw a Distract can to pull a guard away!",
    "Reach the Loading Dock on the far right to draft a new card for your next run.",
  ],
  barkIdx: 0,
};

const GUARD_DEFS = [
  { name: "Guard 1", waypoints: [{ col: 3, row: 2 }, { col: 4, row: 2 }, { col: 5, row: 2 }, { col: 5, row: 0 }, { col: 3, row: 0 }] },
  { name: "Guard 2", waypoints: [{ col: 6, row: 0 }, { col: 7, row: 0 }, { col: 7, row: 2 }, { col: 6, row: 2 }] },
];

const guards = GUARD_DEFS.map((def, idx) => {
  const wp0 = def.waypoints[0];
  return {
    idx, name: def.name, waypoints: def.waypoints, wpIdx: 0,
    x: COL_X[wp0.col], z: ROW_Z[wp0.row], targetX: COL_X[wp0.col], targetZ: ROW_Z[wp0.row],
    moving: false, angle: Math.PI, state: "unaware", detect: 0, hp: 2, stunTurns: 0, lureTarget: null,
    unit: createUnit({ kind: "guard", name: def.name, x: COL_X[wp0.col], z: ROW_Z[wp0.row], ringColor: 0xb03e34 }),
    cone: createViewCone(),
  };
});

const tracers = [];
function spawnTracer(ax, az, bx, bz, color = 0xffe27a) {
  const geo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(ax, 1.35, az), new THREE.Vector3(bx, 1.35, bz),
  ]);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 1 }));
  scene.add(line);
  tracers.push({ line, life: 0.35 });
}

const runBadge = document.getElementById("run-badge");
const hpBadge = document.getElementById("hp-badge");
const invBadge = document.getElementById("inv-badge");
const energyOrb = document.getElementById("energy-orb");
const drawPileEl = document.getElementById("draw-pile");
const discardPileEl = document.getElementById("discard-pile");
const hintStrip = document.getElementById("hint-strip");
const btnEndTurn = document.getElementById("btn-end-turn");
const turnBanner = document.getElementById("turn-banner");
const barkBox = document.getElementById("bark-box");
const barkLine = document.getElementById("bark-line");
const rewardModal = document.getElementById("reward-modal");
const rewardTitle = document.getElementById("reward-title");
const rewardChoices = document.getElementById("reward-choices");
const defeatModal = document.getElementById("defeat-modal");
const btnTactical = document.getElementById("btn-tactical");
const cardBar = document.getElementById("card-bar");
const dragGhost = document.getElementById("drag-ghost");
const ghostCost = document.getElementById("ghost-cost");
const ghostName = document.getElementById("ghost-name");
const ghostMeta = document.getElementById("ghost-meta");

let bannerTimer = 0;
function showBanner(msg, dur = 1.6) { turnBanner.textContent = msg; turnBanner.classList.remove("hidden"); bannerTimer = dur; }
function setHint(msg) { hintStrip.textContent = msg; }

function updateHudPiles() {
  runBadge.textContent = "Run " + runSave.run;
  hpBadge.textContent = "♥ " + playerHp + "/" + MAX_HP;
  invBadge.textContent = inventory.length ? ("🎒 " + inventory.join(" ")) : "🎒 0";
  energyOrb.textContent = "⚡ " + energy + "/" + MAX_ENERGY;
  drawPileEl.textContent = "Draw " + drawPile.length;
  discardPileEl.textContent = "Disc " + discardPile.length;
  btnEndTurn.classList.toggle("pulse", phase === "player" && energy === 0);
}

function updatePartyVisibility() {
  companions.forEach((c, i) => { c.active = i < partySize; c.unit.group.visible = c.active; });
}

function activeCardId() { return dragState ? dragState.cardId : (hand[selectedHandIdx] || null); }

function isValidTargetForCard(cardId, col, row) {
  if (gameOver || phase !== "player" || player.moving || !cardId) return false;
  const def = CARD_DEFS[cardId];
  if (!def || def.cost > energy) return false;
  const nd = nodeByCR(col, row);
  if (!nd || nd.blocked) return false;

  const dc = col - player.col, dr = row - player.row, manh = Math.abs(dc) + Math.abs(dr);
  if (cardId === "sneak" || cardId === "quietstep") return manh === 1;
  if (cardId === "adv") return (dc === 1 && Math.abs(dr) <= 1) || (dc === 2 && dr === 0) || (dc === 0 && Math.abs(dr) === 1);
  if (cardId === "sprint") return (dc >= 1 && dc <= 3 && Math.abs(dr) <= 1);
  if (cardId === "retreat") return (dc === -1 && Math.abs(dr) <= 1) || (dc === 0 && Math.abs(dr) === 1);
  if (cardId === "hunker" || def.kind === "heal" || def.kind === "smoke") return manh <= 1;
  if (def.kind === "distract") return Math.abs(dc) <= def.range && manh >= 1;
  if (def.kind === "combat") {
    if (Math.max(Math.abs(dc), Math.abs(dr)) > def.range) return false;
    return guards.some(g => g.stunTurns <= 0 && Math.hypot(g.x - nd.x, g.z - nd.z) <= 3.8);
  }
  return false;
}

function checkPickupsAt(col, row) {
  for (const pk of pickups) {
    if (!pk.collected && pk.col === col && pk.row === row) {
      pk.collected = true; pk.sprite.visible = false;
      inventory.push(pk.short);
      if (pk.kind === "heal") {
        playerHp = Math.min(MAX_HP, playerHp + 1);
        player.unit.showPopup("🩹 +1 HP!", "#2f9b65");
        setHint("Picked up Bandage — restored +1 HP!");
      } else if (pk.kind === "card") {
        discardPile.push(pk.cardId);
        runSave.deck.push(pk.cardId);
        saveRunState(runSave.run, runSave.deck);
        player.unit.showPopup("🃏 +" + pk.label + "!", "#b87c2a");
        setHint("Found new card: " + pk.label + " (added to your deck)!");
      } else {
        player.unit.showPopup(pk.icon + " " + pk.label, "#b87c2a");
        setHint("Picked up " + pk.label + "!");
      }
      updateHudPiles();
    }
  }
}

function playCardOnNode(handIdx, col, row) {
  const cardId = hand[handIdx];
  if (!cardId || !isValidTargetForCard(cardId, col, row)) return false;
  const def = CARD_DEFS[cardId];

  energy -= def.cost;
  discardPile.push(cardId);
  hand[handIdx] = null;

  if (def.kind === "combat") {
    const nd = nodeByCR(col, row);
    let best = null, bd = Infinity;
    for (const g of guards) {
      if (g.stunTurns > 0) continue;
      const d = Math.hypot(g.x - nd.x, g.z - nd.z);
      if (d < bd && d <= 4.2) { bd = d; best = g; }
    }
    if (best) {
      player.meleeTimer = 0.6;
      player.unit.setAnim("melee_e", best.x < player.unit.group.position.x, 8);
      player.unit.showPopup("🃏 " + def.name + "!", "#a63d32");
      if (cardId === "ranged") spawnTracer(player.unit.group.position.x, player.unit.group.position.z, best.x, best.z);
      best.hp -= def.damage;
      if (best.hp <= 0) {
        best.stunTurns = 3; best.state = "unaware"; best.detect = 0; best.cone.mesh.visible = false;
        best.unit.setBadge(best.name + " (Down)", "rgba(75,65,55,0.88)");
        setHint(def.name + " knocked down " + best.name + " for 3 turns!");
      } else {
        best.state = "alarmed"; best.detect = 1.0;
        best.unit.setBadge(best.name + " (" + best.hp + " HP)", "rgba(166,61,50,0.92)");
        setHint(def.name + " hit " + best.name + " (" + best.hp + " HP left)!");
      }
    }
  } else if (def.kind === "distract") {
    const nd = nodeByCR(col, row);
    spawnTracer(player.unit.group.position.x, player.unit.group.position.z, nd.x, nd.z, 0xc9d6e3);
    player.unit.showPopup("🥫 Distract!", "#5a7247");
    let near = null, ndist = Infinity;
    for (const g of guards) {
      if (g.stunTurns > 0) continue;
      const d = Math.hypot(g.x - nd.x, g.z - nd.z);
      if (d < ndist) { ndist = d; near = g; }
    }
    if (near) {
      near.lureTarget = { x: nd.x, z: nd.z };
      near.angle = Math.atan2(nd.z - near.z, nd.x - near.x);
      near.state = "suspicious";
      near.unit.showPopup("? What was that?", "#b87c2a");
      setHint("Threw a tin can — " + near.name + " turned to investigate!");
    }
  } else if (def.kind === "heal") {
    playerHp = Math.min(MAX_HP, playerHp + (def.heal || 1));
    player.unit.showPopup("🩹 +" + (def.heal || 1) + " HP", "#2f9b65");
    if (def.draw) { const ex = drawOne(); if (ex) hand[handIdx] = ex; }
    setHint(def.name + " restored HP!");
  } else if (def.kind === "smoke") {
    guards.forEach(g => { if (g.stunTurns <= 0) { g.state = "unaware"; g.detect = 0; } });
    player.hunkered = true;
    player.unit.showPopup("💨 Smoke Cover!", "#5a7247");
    setHint("Smoke Can cleared guard alerts!");
  } else {
    player.col = col; player.row = row;
    player.targetX = COL_X[col]; player.targetZ = ROW_Z[row];
    player.moving = true; player.moveCard = cardId;
    player.hunkered = (def.kind === "hunker");
    if (player.hunkered) player.unit.showPopup("🛡 Hunker", "#5a7247");
    checkPickupsAt(col, row);
    setHint("Played " + def.name + " → " + COL_ZONES[col] + " (" + energy + "⚡ left)");
  }

  const nextIdx = hand.findIndex(c => c && CARD_DEFS[c].cost <= energy);
  selectedHandIdx = nextIdx !== -1 ? nextIdx : 0;
  renderHand();
  updateHudPiles();

  if (player.col === 8) setTimeout(() => openRewardScreen(), 450);
  else if (energy === 0) setHint("0⚡ left — tap End Turn → for allies & guards to act!");
  return true;
}

function endPlayerTurn() {
  if (gameOver || phase !== "player") return;
  phase = "resolving";
  showBanner("Allies & Guards acting…", 1.3);

  for (const c of hand) if (c) discardPile.push(c);
  hand = [];
  renderHand(); updateHudPiles();

  companions.forEach((comp, idx) => {
    if (!comp.active) return;
    setTimeout(() => { if (!gameOver) runCompanionCard(comp); }, 140 * (idx + 1));
  });

  setTimeout(() => { if (!gameOver) runGuardsTurn(); }, 460);

  setTimeout(() => {
    if (gameOver) return;
    turnNumber++; energy = MAX_ENERGY; player.hunkered = false; phase = "player";
    drawHand(5);
    showBanner("Turn " + turnNumber + " · ⚡ 3/3", 1.2);
    setHint("Turn " + turnNumber + " · Drag a card onto a gold node");
  }, 1150);
}

function runCompanionCard(comp) {
  for (const g of guards) {
    if (g.stunTurns <= 0 && g.state === "alarmed") {
      const distCols = Math.abs(Math.round((g.x - COL_X[comp.col]) / 5));
      if (comp.role === "Ranged" && distCols <= 2) {
        comp.meleeTimer = 0.55;
        comp.unit.setAnim("melee_e", g.x < comp.unit.group.position.x, 8);
        spawnTracer(comp.unit.group.position.x, comp.unit.group.position.z, g.x, g.z);
        comp.unit.showPopup("🃏 Ranged!", "#a63d32");
        g.hp -= 1;
        if (g.hp <= 0) { g.stunTurns = 3; g.state = "unaware"; g.detect = 0; g.cone.mesh.visible = false; }
        return;
      }
    }
  }
  const cands = [
    { dc: 1, dr: 0, card: "Sneak →", mode: "sneak" },
    { dc: 0, dr: -1, card: "Shift ↑", mode: "sneak" },
    { dc: 0, dr: 1, card: "Shift ↓", mode: "sneak" },
    { dc: -1, dr: 0, card: "Retreat ←", mode: "retreat" },
    { dc: 0, dr: 0, card: "Hunker 🛡", mode: "hunker" },
  ];
  let best = null, bestScore = -999;
  for (const cand of cands) {
    const nd = nodeByCR(comp.col + cand.dc, comp.row + cand.dr);
    if (!nd || nd.blocked) continue;
    const seen = guards.some(g => isPointInGuardCone(nd.x, nd.z, g));
    let sc = -Math.abs(nd.col - player.col) * 3.0;
    if (nd.col > comp.col && nd.col <= player.col + 1) sc += 2.8;
    sc += nd.cover * 1.5;
    if (seen) sc -= 8.0;
    if (nd.col === player.col && nd.row === player.row) sc -= 2.5;
    sc += Math.random() * 0.4;
    if (sc > bestScore) { bestScore = sc; best = { nd, cand }; }
  }
  if (best) {
    const off = (best.nd.col === player.col && best.nd.row === player.row) ? (comp.idx % 2 === 0 ? -0.9 : 0.9) : 0;
    comp.col = best.nd.col; comp.row = best.nd.row;
    comp.targetX = best.nd.x + off; comp.targetZ = best.nd.z;
    comp.moving = true; comp.moveCard = best.cand.mode;
    comp.hunkered = (best.cand.mode === "hunker");
    comp.unit.showPopup("🃏 " + best.cand.card, comp.hunkered ? "#5a7247" : "#2e6b62");
  }
}

function runGuardsTurn() {
  for (const g of guards) {
    if (g.stunTurns > 0) {
      g.stunTurns--;
      if (g.stunTurns === 0) { g.hp = 2; g.cone.mesh.visible = true; g.unit.setBadge(g.name); }
      continue;
    }
    if (g.lureTarget) {
      g.targetX = g.lureTarget.x; g.targetZ = g.lureTarget.z;
      g.angle = Math.atan2(g.targetZ - g.z, g.targetX - g.x);
      g.moving = true; g.lureTarget = null;
    } else if (g.state === "alarmed") {
      const dx = player.targetX - g.x, dz = player.targetZ - g.z, d = Math.hypot(dx, dz);
      g.angle = Math.atan2(dz, dx);
      if (d <= 5.5) {
        const nd = nodeByCR(player.col, player.row);
        const blockedByCover = (player.hunkered || (nd && nd.cover === 2)) && Math.random() < 0.5;
        if (blockedByCover) player.unit.showPopup("🛡 Cover Blocked!", "#2e6b62");
        else {
          playerHp = Math.max(0, playerHp - 1);
          player.unit.showPopup("-1 ♥ Hit!", "#a63d32");
          updateHudPiles();
          if (playerHp <= 0) { gameOver = true; defeatModal.classList.remove("hidden"); return; }
        }
      } else {
        const step = Math.min(4.5, d - 1.5);
        g.targetX = g.x + (dx / d) * step; g.targetZ = g.z + (dz / d) * step; g.moving = true;
      }
    } else {
      g.wpIdx = (g.wpIdx + 1) % g.waypoints.length;
      const wp = g.waypoints[g.wpIdx];
      g.targetX = COL_X[wp.col]; g.targetZ = ROW_Z[wp.row];
      g.angle = Math.atan2(g.targetZ - g.z, g.targetX - g.x);
      g.moving = true;
    }

    const px = player.targetX, pz = player.targetZ;
    if (isPointInGuardConeFrom(g.targetX, g.targetZ, g.angle, px, pz)) {
      const nd = nodeByCR(player.col, player.row);
      const coverMul = player.hunkered ? 0.2 : (nd && nd.cover === 2 ? 0.25 : (nd && nd.cover === 1 ? 0.5 : 1.0));
      g.detect = Math.min(1.0, g.detect + 0.65 * coverMul);
      if (g.detect >= 0.95) { g.state = "alarmed"; g.unit.setBadge(g.name + " ! ALARM", "rgba(166,61,50,0.94)"); }
      else if (g.detect >= 0.3) { g.state = "suspicious"; g.unit.setBadge(g.name + " ?", "rgba(184,124,42,0.92)"); }
    } else {
      g.detect = Math.max(0, g.detect - 0.35);
      if (g.detect < 0.3) { g.state = "unaware"; g.unit.setBadge(g.name); }
    }
  }
}

function openRewardScreen() {
  if (gameOver) return;
  gameOver = true;
  rewardTitle.textContent = "Run " + runSave.run + " Cleared — Loading Dock!";
  const picks = shuffle(REWARD_POOL).slice(0, 3);
  rewardChoices.innerHTML = "";
  for (const cid of picks) {
    const def = CARD_DEFS[cid];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "reward-option";
    btn.dataset.reward = cid;
    btn.innerHTML =
      '<span class="reward-opt-cost">' + def.cost + '</span>' +
      '<span class="reward-opt-name">' + def.name + '</span>' +
      '<span class="reward-opt-desc">' + def.rewardDesc + '</span>';
    btn.addEventListener("click", () => {
      runSave.deck.push(cid);
      runSave.run += 1;
      saveRunState(runSave.run, runSave.deck);
      rewardModal.classList.add("hidden");
      resetRun();
      showBanner("Added " + def.name + " · Run " + runSave.run + " (" + runSave.deck.length + " cards)", 2.2);
    });
    rewardChoices.appendChild(btn);
  }
  rewardModal.classList.remove("hidden");
}

function renderHand() {
  cardBar.innerHTML = "";
  for (let idx = 0; idx < 5; idx++) {
    const cardId = hand[idx];
    const btn = document.createElement("button");
    btn.type = "button";
    if (!cardId) {
      btn.className = "card-btn empty-slot";
      btn.innerHTML = '<span class="card-meta">Played</span>';
      cardBar.appendChild(btn);
      continue;
    }
    const def = CARD_DEFS[cardId];
    const canAfford = phase === "player" && def.cost <= energy;
    btn.className = "card-btn " + def.cls + (idx === selectedHandIdx ? " active" : "") + (canAfford ? "" : " unaffordable");
    btn.dataset.idx = String(idx);
    btn.innerHTML =
      '<span class="card-cost">' + def.cost + '</span>' +
      '<span class="card-name">' + def.name + '</span>' +
      '<span class="card-meta">' + def.meta + '</span>';

    btn.addEventListener("pointerdown", (e) => {
      if (!canAfford) { setHint("Not enough ⚡ energy! Tap End Turn →."); return; }
      e.preventDefault();
      btn.setPointerCapture(e.pointerId);
      selectedHandIdx = idx;
      cardBar.querySelectorAll(".card-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
      dragState = { handIdx: idx, cardId, startX: e.clientX, startY: e.clientY, active: false };
    });

    btn.addEventListener("pointermove", (e) => {
      if (!dragState || dragState.handIdx !== idx) return;
      if (!dragState.active && Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY) > 12) {
        dragState.active = true;
        btn.classList.add("dragging");
        ghostCost.textContent = String(def.cost);
        ghostName.textContent = def.name;
        ghostMeta.textContent = def.meta;
        dragGhost.classList.remove("hidden");
      }
      if (dragState.active) {
        dragGhost.style.left = e.clientX + "px";
        dragGhost.style.top = e.clientY + "px";
        const hit = raycastNodeAtClient(e.clientX, e.clientY);
        hoveredNode = (hit && isValidTargetForCard(cardId, hit.col, hit.row)) ? hit : null;
        dragGhost.classList.toggle("valid-snap", Boolean(hoveredNode));
      }
    });

    const endDrag = () => {
      if (!dragState || dragState.handIdx !== idx) return;
      const wasDrag = dragState.active;
      btn.classList.remove("dragging");
      dragGhost.classList.add("hidden");
      dragGhost.classList.remove("valid-snap");
      const drop = hoveredNode;
      dragState = null; hoveredNode = null;
      if (wasDrag) {
        if (drop) playCardOnNode(idx, drop.col, drop.row);
        else setHint("Drop on a bright gold node (or tap a gold node now).");
      } else {
        setHint(def.name + " (" + def.cost + "⚡) — drag onto a gold node or tap one.");
      }
    };
    btn.addEventListener("pointerup", endDrag);
    btn.addEventListener("pointercancel", endDrag);
    cardBar.appendChild(btn);
  }
}

const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();

function raycastNodeAtClient(clientX, clientY) {
  const rect = canvasEl.getBoundingClientRect();
  if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
  pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNdc, camera);
  const hits = raycaster.intersectObjects(nodeMeshes.map(n => n.hit));
  return hits.length > 0 ? hits[0].object.userData : null;
}

let downPos = null, draggingPan = false;
canvasEl.addEventListener("pointerdown", e => { downPos = { x: e.clientX, y: e.clientY }; draggingPan = false; });
canvasEl.addEventListener("pointermove", e => {
  if (!downPos) return;
  const dx = e.clientX - downPos.x, dy = e.clientY - downPos.y;
  if (Math.hypot(dx, dy) > 10) draggingPan = true;
  if (draggingPan) { panOffsetX = THREE.MathUtils.clamp(panOffsetX - dx * 0.025, -16, 16); downPos = { x: e.clientX, y: e.clientY }; }
});
canvasEl.addEventListener("pointerup", e => {
  if (!downPos) return;
  const wasPan = draggingPan; downPos = null; draggingPan = false;
  if (wasPan) return;

  const rect = canvasEl.getBoundingClientRect();
  pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNdc, camera);

  if (raycaster.intersectObjects([villager.unit.spriteMesh, villager.unit.iconMesh]).length > 0) {
    villager.talkTimer = 3.2;
    villager.unit.setAnim("talk_e", false, 6);
    barkLine.textContent = villager.barks[villager.barkIdx % villager.barks.length];
    villager.barkIdx++;
    barkBox.classList.remove("hidden");
    return;
  }

  const nodeHit = raycastNodeAtClient(e.clientX, e.clientY);
  if (nodeHit && !playCardOnNode(selectedHandIdx, nodeHit.col, nodeHit.row)) {
    setHint("Out of range for this card — pick or drag another card, or End Turn →.");
  }
});

document.querySelectorAll(".seg-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    partySize = Number(btn.dataset.party);
    document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b === btn));
    updatePartyVisibility();
  });
});

btnTactical.addEventListener("click", () => {
  tacticalMode = !tacticalMode;
  btnTactical.setAttribute("aria-pressed", String(tacticalMode));
  [player.unit, villager.unit, ...companions.map(c => c.unit), ...guards.map(g => g.unit)].forEach(u => {
    u.spriteMesh.visible = !tacticalMode; u.iconMesh.visible = tacticalMode;
  });
});

btnEndTurn.addEventListener("click", endPlayerTurn);
document.getElementById("btn-reset").addEventListener("click", resetRun);
document.getElementById("btn-retry").addEventListener("click", resetRun);
document.getElementById("bark-close").addEventListener("click", () => barkBox.classList.add("hidden"));
document.getElementById("btn-skip-reward").addEventListener("click", () => {
  runSave.run += 1; saveRunState(runSave.run, runSave.deck);
  rewardModal.classList.add("hidden"); resetRun();
});
document.getElementById("btn-wipe-run").addEventListener("click", () => {
  runSave = { run: 1, deck: STARTER_DECK.slice() };
  saveRunState(1, runSave.deck);
  rewardModal.classList.add("hidden"); resetRun();
});

function resetRun() {
  gameOver = false; turnNumber = 1; phase = "player"; energy = MAX_ENERGY; playerHp = MAX_HP;
  inventory = []; panOffsetX = 0;
  rewardModal.classList.add("hidden"); defeatModal.classList.add("hidden"); barkBox.classList.add("hidden");

  player.col = 0; player.row = 1; player.targetX = COL_X[0]; player.targetZ = ROW_Z[1];
  player.moving = false; player.hunkered = false; player.meleeTimer = 0;
  player.unit.group.position.set(COL_X[0], 0, ROW_Z[1]);
  player.unit.setAnim("idle_e", false, 5);

  companions.forEach((c, idx) => {
    c.col = 0; c.row = COMPANION_ROSTER[idx].startRow;
    c.targetX = COL_X[0] - (idx >= 2 ? 1.1 : 0); c.targetZ = ROW_Z[c.row];
    c.moving = false; c.hunkered = false; c.meleeTimer = 0;
    c.unit.group.position.set(c.targetX, 0, c.targetZ);
    c.unit.setAnim("idle_e", false, 5);
    c.unit.popTimer = 0; c.unit.pop.visible = false;
  });

  guards.forEach(g => {
    g.wpIdx = 0; const wp0 = g.waypoints[0];
    g.x = COL_X[wp0.col]; g.z = ROW_Z[wp0.row]; g.targetX = g.x; g.targetZ = g.z;
    g.moving = false; g.angle = Math.PI; g.state = "unaware"; g.detect = 0; g.hp = 2; g.stunTurns = 0; g.lureTarget = null;
    g.unit.group.position.set(g.x, 0, g.z); g.cone.mesh.visible = true;
    g.unit.setAnim("idle_e", true, 5); g.unit.setBadge(g.name);
  });

  spawnPickups();
  drawPile = shuffle(runSave.deck);
  discardPile = [];
  drawHand(5);
  updatePartyVisibility();
  updateHudPiles();
  showBanner("Run " + runSave.run + " · Turn 1 · ⚡ 3/3", 1.8);
  setHint("Turn 1 · Drag a card onto a gold node");
}

function resizeRenderer() {
  const w = viewportEl.clientWidth || 320, h = viewportEl.clientHeight || 240;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
new ResizeObserver(resizeRenderer).observe(viewportEl);
resizeRenderer();

function isPointInGuardConeFrom(gx, gz, angle, px, pz) {
  const dx = px - gx, dz = pz - gz, d = Math.hypot(dx, dz);
  if (d > 8.4) return false;
  let diff = Math.atan2(dz, dx) - angle;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  if (Math.abs(diff) > Math.PI / 6) return false;
  return hasLineOfSight(gx, gz, px, pz);
}
function isPointInGuardCone(px, pz, g) {
  if (g.stunTurns > 0) return false;
  return isPointInGuardConeFrom(g.x, g.z, g.angle, px, pz);
}

function updateUnitMove(entity, speed, animMode, dt) {
  const pos = entity.unit.group.position;
  const dx = entity.targetX - pos.x, dz = entity.targetZ - pos.z, d = Math.hypot(dx, dz);
  if (d > 0.06) {
    const step = Math.min(d, speed * dt);
    pos.x += (dx / d) * step; pos.z += (dz / d) * step;
    if (animMode === "sneak") entity.unit.setAnim("sneak_e", dx < -0.1, 7);
    else if (Math.abs(dx) >= Math.abs(dz)) entity.unit.setAnim("walk_e", dx < 0, 8);
    else entity.unit.setAnim(dz < 0 ? "walk_n" : "walk_s", false, 8);
  } else {
    pos.x = entity.targetX; pos.z = entity.targetZ; entity.moving = false;
    const nd = nodeByCR(entity.col, entity.row);
    entity.unit.setAnim((entity.hunkered || (nd && nd.cover > 0)) ? "crouch_e" : "idle_e", false, 4);
  }
}

let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (bannerTimer > 0) { bannerTimer -= dt; if (bannerTimer <= 0) turnBanner.classList.add("hidden"); }

  if (player.meleeTimer > 0) { player.meleeTimer -= dt; if (player.meleeTimer <= 0) player.unit.setAnim("idle_e", false, 5); }
  else if (player.moving) updateUnitMove(player, (CARD_DEFS[player.moveCard]?.speed || 6), (CARD_DEFS[player.moveCard]?.anim || "walk"), dt);

  companions.forEach(c => {
    if (!c.active) return;
    if (c.meleeTimer > 0) { c.meleeTimer -= dt; if (c.meleeTimer <= 0) c.unit.setAnim("idle_e", false, 5); }
    else if (c.moving) updateUnitMove(c, (CARD_DEFS[c.moveCard]?.speed || 6), (CARD_DEFS[c.moveCard]?.anim || "walk"), dt);
  });

  if (villager.talkTimer > 0) { villager.talkTimer -= dt; if (villager.talkTimer <= 0) villager.unit.setAnim("idle_e", false, 4); }

  for (const g of guards) {
    if (g.stunTurns <= 0 && g.moving) {
      const dx = g.targetX - g.x, dz = g.targetZ - g.z, d = Math.hypot(dx, dz);
      if (d > 0.08) {
        const step = Math.min(d, 7.5 * dt);
        g.x += (dx / d) * step; g.z += (dz / d) * step;
        if (Math.abs(dx) >= Math.abs(dz)) g.unit.setAnim("walk_e", dx < 0, 7);
        else g.unit.setAnim(dz < 0 ? "walk_n" : "walk_s", false, 7);
      } else {
        g.x = g.targetX; g.z = g.targetZ; g.moving = false;
        g.unit.setAnim(g.state === "alarmed" ? "alarmed_e" : (g.state === "suspicious" ? "suspicious_e" : "idle_e"), Math.cos(g.angle) < 0, 5);
      }
    }
    g.unit.group.position.set(g.x, 0, g.z);
    if (g.stunTurns <= 0) updateViewCone(g.cone, g.x, g.z, g.angle, 8.4, Math.PI / 6, g.state);
    g.unit.tickAnim(dt);
  }

  player.unit.tickAnim(dt);
  villager.unit.tickAnim(dt);
  companions.forEach(c => { if (c.active) c.unit.tickAnim(dt); });

  for (const pk of pickups) {
    if (!pk.collected) pk.sprite.position.y = 0.92 + 0.12 * Math.sin(now * 0.004 + pk.col);
  }

  const curCard = activeCardId();
  const pulse = 0.8 + 0.2 * Math.sin(now * 0.008);
  for (const n of nodeMeshes) {
    const valid = isValidTargetForCard(curCard, n.nd.col, n.nd.row);
    const danger = guards.some(g => isPointInGuardCone(n.nd.x, n.nd.z, g));
    const isSnap = hoveredNode && hoveredNode.col === n.nd.col && hoveredNode.row === n.nd.row;

    if (isSnap) {
      n.ring.material.color.setHex(0xffe066); n.ring.material.opacity = 1.0;
      n.ring.scale.setScalar(1.26); n.border.scale.setScalar(1.26);
      n.fill.material.color.setHex(0xffe066); n.fill.material.opacity = 0.55;
    } else if (valid) {
      n.ring.material.color.setHex(danger ? 0xe04838 : 0xf4c542); n.ring.material.opacity = pulse;
      n.ring.scale.setScalar(1.12); n.border.scale.setScalar(1.12);
      n.fill.material.color.setHex(danger ? 0xd94234 : 0xf4c542); n.fill.material.opacity = dragState?.active ? 0.34 : 0.22;
    } else if (n.nd.isExit) {
      n.ring.material.color.setHex(0x2f9b65); n.ring.material.opacity = 0.92;
      n.ring.scale.setScalar(1.06); n.border.scale.setScalar(1.06);
      n.fill.material.color.setHex(0x2f9b65); n.fill.material.opacity = 0.22;
    } else if (danger) {
      n.ring.material.color.setHex(0xc93b2e); n.ring.material.opacity = 0.65;
      n.ring.scale.setScalar(0.95); n.border.scale.setScalar(0.95);
      n.fill.material.color.setHex(0xc93b2e); n.fill.material.opacity = 0.18;
    } else {
      n.ring.material.color.setHex(n.nd.cover > 0 ? 0x4b8774 : 0xb59f7e); n.ring.material.opacity = 0.42;
      n.ring.scale.setScalar(0.9); n.border.scale.setScalar(0.9);
      n.fill.material.opacity = 0.06;
    }
  }

  for (let i = tracers.length - 1; i >= 0; i--) {
    tracers[i].life -= dt;
    tracers[i].line.material.opacity = Math.max(0, tracers[i].life / 0.35);
    if (tracers[i].life <= 0) { scene.remove(tracers[i].line); tracers.splice(i, 1); }
  }

  const isPortrait = camera.aspect < 0.9;
  const focusX = THREE.MathUtils.clamp(player.unit.group.position.x + (isPortrait ? 2.6 : 4.6) + panOffsetX, -16, 16);
  const desiredPos = tacticalMode
    ? new THREE.Vector3(focusX, isPortrait ? 38 : 29, 3.0)
    : new THREE.Vector3(focusX, isPortrait ? 9.8 : 7.1, isPortrait ? 24.5 : 17.5);
  camera.position.lerp(desiredPos, Math.min(1, dt * 6));
  camera.lookAt(focusX, tacticalMode ? 0 : 1.1, -0.4);

  [player.unit, villager.unit, ...companions.map(c => c.unit), ...guards.map(g => g.unit)].forEach(u => {
    u.spriteMesh.lookAt(camera.position.x, u.spriteMesh.position.y, camera.position.z);
  });

  renderer.render(scene, camera);
}

window.__solstormDebug = {
  getState: () => ({ run: runSave.run, deckLen: runSave.deck.length, turnNumber, energy, hp: playerHp, col: player.col, row: player.row, inv: inventory.slice(), phase }),
  reachExitForTest: () => { player.col = 8; player.row = 1; player.targetX = COL_X[8]; player.targetZ = ROW_Z[1]; openRewardScreen(); },
};

resetRun();
requestAnimationFrame(animate);
