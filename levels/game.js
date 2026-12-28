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

// ── Left-to-Right 2.5D Supermarket Branching Grid (9 cols x 3 depth rows) ──
const COL_X = [-20, -15, -10, -5, 0, 5, 10, 15, 20];
const ROW_Z = [-3.4, 0.0, 3.4]; // 0 = Back row (Up), 1 = Middle row, 2 = Front row (Down)
const COL_ZONES = [
  "Car Park",
  "Store Entrance",
  "Produce Aisle",
  "Grocery Aisle",
  "Center Aisle",
  "Checkouts",
  "Cold Counter",
  "Back Stockroom",
  "Loading Dock (Exit)",
];

// Cover nodes (behind shelves, checkouts, and stockroom crates)
const COVER_KEYS = new Set([
  "2,0", "2,2", "3,1", "4,0", "4,2", "5,1", "6,0", "6,2", "7,1"
]);

// Build 27-node branching grid with orthogonal + selective diagonal connections around props
const GRID_NODES = [];
const nodeByCR = (c, r) => GRID_NODES[c * 3 + r];
for (let c = 0; c < 9; c++) {
  for (let r = 0; r < 3; r++) {
    GRID_NODES.push({
      id: c * 3 + r,
      col: c,
      row: r,
      x: COL_X[c],
      z: ROW_Z[r],
      cover: COVER_KEYS.has(c + "," + r),
      isExit: c === 8,
      name: COL_ZONES[c],
    });
  }
}

// Painted P&F Props (also serve as LOS-blocking cover!)
const PROPS = [
  // Grocery shelves
  { kind: "shelf",    x: -10.0, z: -4.4, w: 2.8, h: 3.1, boxW: 2.4, boxD: 0.9 },
  { kind: "shelf",    x:  -5.0, z: -1.1, w: 2.8, h: 3.1, boxW: 2.4, boxD: 0.9 },
  { kind: "shelf",    x:   0.0, z: -4.4, w: 2.8, h: 3.1, boxW: 2.4, boxD: 0.9 },
  { kind: "shelf",    x:   0.0, z:  2.3, w: 2.6, h: 2.8, boxW: 2.2, boxD: 0.9 },
  // Checkout counters
  { kind: "checkout", x:   5.0, z: -1.0, w: 2.9, h: 2.4, boxW: 2.4, boxD: 1.0 },
  { kind: "checkout", x:  10.0, z:  2.3, w: 2.9, h: 2.4, boxW: 2.4, boxD: 1.0 },
  // Stockroom crates & pallets
  { kind: "crates",   x:  10.0, z: -4.3, w: 2.6, h: 2.4, boxW: 2.2, boxD: 1.0 },
  { kind: "crates",   x:  15.0, z: -1.0, w: 2.6, h: 2.4, boxW: 2.2, boxD: 1.0 },
];

// ── Card Definitions & Deck ──
const CARD_DEFS = {
  sneak:   { id: "sneak",   name: "Sneak",   meta: "1 step · Quiet",     kind: "move",   speed: 4.2, noise: 0,  vis: 0.5, anim: "sneak", maxSteps: 1, cls: "" },
  adv:     { id: "adv",     name: "Advance", meta: "1-2 → · Fast",       kind: "move",   speed: 8.4, noise: 11, vis: 1.4, anim: "walk",  maxSteps: 2, cls: "" },
  retreat: { id: "retreat", name: "Retreat", meta: "Back/Row · Safe",    kind: "move",   speed: 6.4, noise: 4,  vis: 0.8, anim: "walk",  maxSteps: 1, cls: "" },
  cover:   { id: "cover",   name: "Cover",   meta: "Duck · 0.25× vis",   kind: "cover",  speed: 5.0, noise: 0,  vis: 0.25, anim: "crouch", maxSteps: 1, cls: "cover-card" },
  melee:   { id: "melee",   name: "Melee",   meta: "1 node · Crowbar",   kind: "combat", range: 1, damage: 2, cls: "combat" },
  ranged:  { id: "ranged",  name: "Ranged",  meta: "2 nodes · Shot",     kind: "combat", range: 2, damage: 1, cls: "combat" },
};

const BASE_DECK = ["sneak","sneak","sneak","adv","adv","adv","retreat","retreat","cover","melee","melee","ranged"];

const COMPANION_ROSTER = [
  { startRow: 0, name: "Signe",   role: "Ranged", tint: 0xd8ebe2 },
  { startRow: 2, name: "Torsten", role: "Melee",  tint: 0xf4dfc2 },
  { startRow: 0, name: "Halvar",  role: "Melee",  tint: 0xdfe4f2 },
  { startRow: 2, name: "Runa",    role: "Ranged", tint: 0xf2d8d8 },
];

// ── Texture Loading ──
const SPRITE_BASE = "./sprites/npc-sprites/";
const ENV_BASE = "./assets/env/";
const texLoader = new THREE.TextureLoader();
const texCache = new Map();

function loadStrip(relPath) {
  if (texCache.has(relPath)) return texCache.get(relPath);
  const t = texLoader.load(SPRITE_BASE + relPath + "?v=2");
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.repeat.set(0.25, 1);
  texCache.set(relPath, t);
  return t;
}

function loadTex(url, repeatX = 1, repeatY = 1) {
  const key = url + ":" + repeatX + ":" + repeatY;
  if (texCache.has(key)) return texCache.get(key);
  const t = texLoader.load(url + "?v=2");
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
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

// ── Three.js Scene ──
const viewportEl = document.getElementById("viewport");
const canvasEl = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xd7c8aa);
scene.fog = new THREE.Fog(0xd7c8aa, 34, 72);

const camera = new THREE.PerspectiveCamera(36, 1, 0.5, 140);
scene.add(new THREE.HemisphereLight(0xfff7e3, 0x877258, 1.15));
const sunLight = new THREE.DirectionalLight(0xfff0cf, 0.95);
sunLight.position.set(12, 22, 16);
scene.add(sunLight);

// ── Build Stil E Floor + P&F Supermarket Walls & Props ──
function buildSupermarket() {
  const addFloor = (url, w, d, x, rx, ry) => {
    const tex = loadTex(ENV_BASE + url, rx, ry);
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0, 4.5);
    scene.add(mesh);
  };
  // Left: Car Park (x = -24..-12.5), Middle: Supermarket Floor (-12.5..12.5), Right: Loading Dock (12.5..24)
  addFloor("ground-carpark.webp", 22.5, 26.0, -23.75, 4, 4);
  addFloor("ground-store.webp",   25.0, 26.0,   0.0,  5, 5);
  addFloor("ground-dock.webp",    22.5, 26.0,  23.75, 4, 4);

  // Painted P&F Back Wall Panels along z = -6.2 (left to right)
  const addWall = (url, w, h, x) => {
    const mat = new THREE.MeshBasicMaterial({ map: loadTex(ENV_BASE + url) });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, h / 2 - 0.1, -6.2);
    scene.add(mesh);
  };
  addWall("wall-entrance.webp", 14.0, 9.6, -31.5);
  addWall("wall-entrance.webp", 12.6, 9.6, -18.7);
  addWall("wall-store.webp",    12.6, 9.6,  -6.2);
  addWall("wall-store.webp",    12.6, 9.6,   6.2);
  addWall("wall-dock.webp",     12.6, 9.6,  18.7);
  addWall("wall-dock.webp",     14.0, 9.6,  31.5);

  // Painted P&F Billboarded Supermarket Props (Shelves, Checkouts, Crates)
  for (const p of PROPS) {
    const url = ENV_BASE + "prop-" + p.kind + ".webp";
    const mat = new THREE.MeshBasicMaterial({
      map: loadTex(url),
      transparent: true,
      alphaTest: 0.15,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(p.w, p.h), mat);
    mesh.position.set(p.x, p.h / 2 - 0.05, p.z);
    scene.add(mesh);

    // Subtle soft ground shadow under prop
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(p.w * 0.9, 1.1),
      new THREE.MeshBasicMaterial({ color: 0x3b2c1d, transparent: true, opacity: 0.22 })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(p.x, 0.02, p.z + 0.15);
    scene.add(sh);
  }

  // Exit beacon pads on Col 8 (Loading Dock)
  for (let r = 0; r < 3; r++) {
    const pad = new THREE.Mesh(
      new THREE.RingGeometry(0.72, 1.05, 28),
      new THREE.MeshBasicMaterial({ color: 0x2f9b65, side: THREE.DoubleSide })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(COL_X[8], 0.045, ROW_Z[r]);
    scene.add(pad);
  }

  // Branching graph lines connecting grid nodes (horizontal & vertical)
  const lineMat = new THREE.LineBasicMaterial({ color: 0x6b563e, transparent: true, opacity: 0.34 });
  for (let r = 0; r < 3; r++) {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(COL_X[0], 0.03, ROW_Z[r]),
      new THREE.Vector3(COL_X[8], 0.03, ROW_Z[r]),
    ]);
    scene.add(new THREE.Line(geo, lineMat));
  }
  for (let c = 0; c < 9; c++) {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(COL_X[c], 0.03, ROW_Z[0]),
      new THREE.Vector3(COL_X[c], 0.03, ROW_Z[2]),
    ]);
    scene.add(new THREE.Line(geo, lineMat));
  }
}
buildSupermarket();

// ── Node Ring Meshes & Hit Targets ──
const nodeMeshes = [];
const nodeRingGeo = new THREE.RingGeometry(0.46, 0.68, 28);
const nodeFillGeo = new THREE.CircleGeometry(0.45, 24);
const nodeHitGeo = new THREE.CylinderGeometry(1.55, 1.55, 0.35, 16);
const invisibleMat = new THREE.MeshBasicMaterial({ visible: false });

for (const nd of GRID_NODES) {
  const ringMat = new THREE.MeshBasicMaterial({
    color: nd.isExit ? 0x2f9b65 : (nd.cover ? 0x4b7d6f : 0x735d44),
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.42,
  });
  const ring = new THREE.Mesh(nodeRingGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(nd.x, 0.045, nd.z);
  scene.add(ring);

  const fillMat = new THREE.MeshBasicMaterial({
    color: 0xf4c542,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
  });
  const fill = new THREE.Mesh(nodeFillGeo, fillMat);
  fill.rotation.x = -Math.PI / 2;
  fill.position.set(nd.x, 0.04, nd.z);
  scene.add(fill);

  const hit = new THREE.Mesh(nodeHitGeo, invisibleMat);
  hit.position.set(nd.x, 0.16, nd.z);
  hit.userData = { type: "node", col: nd.col, row: nd.row };
  scene.add(hit);

  nodeMeshes.push({ nd, ring, fill, hit });
}

// ── 2.5D Animated Unit Factory (with floating mini-card popup support) ──
function createUnit({ kind, name, x, z, tint = 0xffffff, ringColor = 0x2e6b62 }) {
  const group = new THREE.Group();
  group.position.set(x, 0, z);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 20),
    new THREE.MeshBasicMaterial({ color: 0x241a10, transparent: true, opacity: 0.28 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.025;
  group.add(shadow);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.56, 0.72, 24),
    new THREE.MeshBasicMaterial({ color: ringColor, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.05;
  group.add(ring);

  const baseTex = loadStrip(STRIPS[kind].idle_e).clone();
  baseTex.needsUpdate = true;
  baseTex.repeat.set(0.25, 1);
  const spriteMat = new THREE.MeshBasicMaterial({
    map: baseTex,
    transparent: true,
    alphaTest: 0.12,
    side: THREE.DoubleSide,
    color: tint,
  });
  const spriteMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.75, 2.75), spriteMat);
  spriteMesh.position.y = 1.28;
  group.add(spriteMesh);

  const iconMat = new THREE.MeshBasicMaterial({
    map: loadTex(SPRITE_BASE + STRIPS[kind].icon),
    transparent: true,
    alphaTest: 0.1,
    side: THREE.DoubleSide,
  });
  const iconMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.85, 1.85), iconMat);
  iconMesh.rotation.x = -Math.PI / 2;
  iconMesh.position.y = 0.22;
  iconMesh.visible = false;
  group.add(iconMesh);

  // Name / Status badge
  const badgeCanvas = document.createElement("canvas");
  badgeCanvas.width = 256; badgeCanvas.height = 64;
  const badgeTex = new THREE.CanvasTexture(badgeCanvas);
  badgeTex.colorSpace = THREE.SRGBColorSpace;
  const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTex, transparent: true, depthTest: false }));
  badge.scale.set(2.3, 0.56, 1);
  badge.position.set(0, 2.95, 0);
  group.add(badge);

  // Companion / Action mini-card popup above badge
  const cardCanvas = document.createElement("canvas");
  cardCanvas.width = 256; cardCanvas.height = 80;
  const cardTex = new THREE.CanvasTexture(cardCanvas);
  cardTex.colorSpace = THREE.SRGBColorSpace;
  const cardPop = new THREE.Sprite(new THREE.SpriteMaterial({ map: cardTex, transparent: true, depthTest: false }));
  cardPop.scale.set(2.4, 0.75, 1);
  cardPop.position.set(0, 3.65, 0);
  cardPop.visible = false;
  group.add(cardPop);

  scene.add(group);

  const unit = {
    kind, name, group, spriteMesh, spriteMat, iconMesh, ring, badge, badgeCanvas, badgeTex,
    cardPop, cardCanvas, cardTex, cardPopTimer: 0,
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
        this.frame = 0;
        this.frameTimer = 0;
      }
      this.flipX = flipX;
      this.fps = fps;
      this.applyFrame();
    },
    applyFrame() {
      const m = this.spriteMat.map;
      if (!m) return;
      if (this.flipX) {
        m.repeat.set(-0.25, 1);
        m.offset.x = (this.frame + 1) * 0.25;
      } else {
        m.repeat.set(0.25, 1);
        m.offset.x = this.frame * 0.25;
      }
    },
    tickAnim(dt) {
      this.frameTimer += dt * this.fps;
      if (this.frameTimer >= 1) {
        this.frame = (this.frame + Math.floor(this.frameTimer)) % 4;
        this.frameTimer %= 1;
        this.applyFrame();
      }
      if (this.cardPopTimer > 0) {
        this.cardPopTimer -= dt;
        this.cardPop.visible = true;
        this.cardPop.position.y = 3.65 + (1.8 - Math.min(1.8, this.cardPopTimer)) * 0.12;
        if (this.cardPopTimer <= 0) this.cardPop.visible = false;
      }
    },
    showCardPopup(label, borderCol = "#2e6b62") {
      const ctx = this.cardCanvas.getContext("2d");
      ctx.clearRect(0, 0, 256, 80);
      ctx.fillStyle = "#fbf6eb";
      ctx.strokeStyle = borderCol;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(12, 10, 232, 60, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#2b2118";
      ctx.font = "bold 24px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, 128, 41);
      this.cardTex.needsUpdate = true;
      this.cardPopTimer = 1.9;
      this.cardPop.visible = true;
    },
    setBadge(text, bg = "rgba(43,33,24,0.82)", fg = "#fbf6eb") {
      const key = text + bg;
      if (key === this.lastBadge) return;
      this.lastBadge = key;
      const ctx = this.badgeCanvas.getContext("2d");
      ctx.clearRect(0, 0, 256, 64);
      if (!text) { this.badgeTex.needsUpdate = true; return; }
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.roundRect(14, 12, 228, 40, 20);
      ctx.fill();
      ctx.fillStyle = fg;
      ctx.font = "bold 22px Georgia, serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 128, 33);
      this.badgeTex.needsUpdate = true;
    },
  };
  unit.setBadge(name);
  return unit;
}

// ── Line-of-Sight against Props ──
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
  for (const p of PROPS) {
    if (segmentHitsProp(ax, az, bx, bz, p)) return false;
  }
  return true;
}

// ── Guard View Cones ──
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
  mesh.position.y = 0.06;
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
        dist = Math.max(0.5, (range * (s - 1)) / 12);
        break;
      }
    }
    const k = (i + 1) * 3;
    pos[k] = gx + Math.cos(a) * dist;
    pos[k + 1] = 0;
    pos[k + 2] = gz + Math.sin(a) * dist;
  }
  cone.geo.attributes.position.needsUpdate = true;
  if (state === "alarmed")      { cone.mat.color.setHex(0xc93b2e); cone.mat.opacity = 0.42; }
  else if (state === "suspicious") { cone.mat.color.setHex(0xe07b26); cone.mat.opacity = 0.36; }
  else                          { cone.mat.color.setHex(0xe6b84c); cone.mat.opacity = 0.26; }
}

// ── Game State ──
let partySize = 2;
let tacticalMode = false;
let gameOver = false;
let freezeTimer = 1.6;
let panOffsetX = 0;

let deck = [];
let discard = [];
let hand = [];
let selectedHandIdx = 0;
let hoveredNode = null;
let dragState = null; // { handIdx, cardId, startX, startY, active }

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function drawCard() {
  if (deck.length === 0) {
    deck = shuffle(discard.length ? discard : BASE_DECK);
    discard = [];
  }
  return deck.pop();
}

function initDeckAndHand() {
  deck = shuffle(BASE_DECK);
  discard = [];
  // Guarantee a balanced opening hand with Sneak, Advance, Retreat, Melee, Ranged
  hand = ["sneak", "adv", "retreat", "melee", "ranged"];
  for (const c of hand) {
    const idx = deck.indexOf(c);
    if (idx !== -1) deck.splice(idx, 1);
  }
  selectedHandIdx = 0;
  renderHand();
}

const player = {
  unit: createUnit({ kind: "survivor", name: "Astrid (You)", x: COL_X[0], z: ROW_Z[1], tint: 0xffffff, ringColor: 0x2e8b6e }),
  col: 0, row: 1,
  targetX: COL_X[0], targetZ: ROW_Z[1],
  moving: false, moveCard: "sneak", crouched: false, meleeTimer: 0,
};

const companions = COMPANION_ROSTER.map((c, idx) => ({
  idx, name: c.name, role: c.role,
  col: 0, row: c.startRow,
  active: idx < partySize,
  inCombat: false,
  targetX: COL_X[0] - (idx >= 2 ? 1.1 : 0),
  targetZ: ROW_Z[c.startRow],
  moving: false, moveCard: "sneak", crouched: false, meleeTimer: 0,
  unit: createUnit({ kind: "survivor", name: c.name, x: COL_X[0], z: ROW_Z[c.startRow], tint: c.tint, ringColor: 0x4b87a8 }),
}));

// Neutral Villager Märta near the Lindqvists Matmarknad entrance
const villager = {
  unit: createUnit({ kind: "villager", name: "Märta", x: -15.4, z: -4.2, ringColor: 0xc4943e }),
  talkTimer: 0,
  barks: [
    "Welcome to Lindqvists! Keep behind the grocery shelves — two militia guards patrol inside.",
    "Drag a card onto a node to step between rows. Your friends will pick their own cover!",
    "The loading dock is all the way to the right. Watch the guard by the checkouts.",
  ],
  barkIdx: 0,
};

// 2 Patrolling Militia Guards
const GUARD_DEFS = [
  {
    name: "Guard 1",
    waypoints: [
      { x: -5.0, z:  2.8 },
      { x:  2.0, z:  2.8 },
      { x:  2.0, z: -2.6 },
      { x: -5.0, z: -2.6 },
    ],
  },
  {
    name: "Guard 2",
    waypoints: [
      { x: 10.0, z: -2.6 },
      { x: 16.5, z: -2.6 },
      { x: 16.5, z:  2.6 },
      { x: 10.0, z:  2.6 },
    ],
  },
];

const guards = GUARD_DEFS.map((def, idx) => ({
  idx, name: def.name, waypoints: def.waypoints, wpIdx: 0,
  x: def.waypoints[0].x, z: def.waypoints[0].z, angle: Math.PI,
  state: "unaware", detect: 0, searchTimer: 0, hp: 2, stunTimer: 0,
  unit: createUnit({ kind: "guard", name: def.name, x: def.waypoints[0].x, z: def.waypoints[0].z, ringColor: 0xb03e34 }),
  cone: createViewCone(),
}));

const tracers = [];
function spawnTracer(ax, az, bx, bz) {
  const geo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(ax, 1.35, az),
    new THREE.Vector3(bx, 1.35, bz),
  ]);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 1 }));
  scene.add(line);
  tracers.push({ line, life: 0.3 });
}

// ── UI Elements ──
const nodeBadge = document.getElementById("node-badge");
const deckBadge = document.getElementById("deck-badge");
const hintStrip = document.getElementById("hint-strip");
const freezeBanner = document.getElementById("freeze-banner");
const barkBox = document.getElementById("bark-box");
const barkLine = document.getElementById("bark-line");
const endModal = document.getElementById("end-modal");
const endTitle = document.getElementById("end-title");
const endDesc = document.getElementById("end-desc");
const btnTactical = document.getElementById("btn-tactical");
const cardBar = document.getElementById("card-bar");
const dragGhost = document.getElementById("drag-ghost");
const ghostName = document.getElementById("ghost-name");
const ghostMeta = document.getElementById("ghost-meta");

function setHint(msg) { hintStrip.textContent = msg; }
function activeCardId() {
  if (dragState) return dragState.cardId;
  return hand[selectedHandIdx] || "sneak";
}

function updateNodeBadge() {
  nodeBadge.textContent = "Col " + (player.col + 1) + "/9 · " + COL_ZONES[player.col];
}

function updatePartyVisibility() {
  companions.forEach((c, i) => {
    c.active = i < partySize;
    c.unit.group.visible = c.active;
  });
}

// ── Valid Node Rules for Branching Grid ──
function isValidTargetForCard(cardId, col, row) {
  if (gameOver || player.moving) return false;
  const dc = col - player.col;
  const dr = row - player.row;
  const manh = Math.abs(dc) + Math.abs(dr);
  if (cardId === "sneak") {
    return manh === 1; // Up, Down, Right, or Left 1 step
  }
  if (cardId === "adv") {
    // Forward 1 or 2 columns (same row), or 1 step diagonally forward, or 1 step up/down
    if (dc === 1 && Math.abs(dr) <= 1) return true;
    if (dc === 2 && dr === 0) return true;
    if (dc === 0 && Math.abs(dr) === 1) return true;
    return false;
  }
  if (cardId === "retreat") {
    if (dc === -1 && Math.abs(dr) <= 1) return true;
    if (dc === 0 && Math.abs(dr) === 1) return true;
    return false;
  }
  if (cardId === "cover") {
    return manh <= 1; // Crouch on current node or shift 1 step into cover
  }
  if (cardId === "melee" || cardId === "ranged") {
    const maxR = CARD_DEFS[cardId].range;
    if (Math.max(Math.abs(dc), Math.abs(dr)) > maxR) return false;
    // Highlight nodes near an active guard
    const nx = COL_X[col], nz = ROW_Z[row];
    return guards.some(g => g.state !== "stunned" && Math.hypot(g.x - nx, g.z - nz) <= 3.6);
  }
  return false;
}

// ── Play Card on Target Node + Autonomous Companion Mini-Cards ──
function playCardOnNode(handIdx, col, row) {
  const cardId = hand[handIdx];
  const card = CARD_DEFS[cardId];
  if (!card || !isValidTargetForCard(cardId, col, row)) return false;

  if (card.kind === "combat") {
    const nx = COL_X[col], nz = ROW_Z[row];
    let best = null, bd = Infinity;
    for (const g of guards) {
      if (g.state === "stunned") continue;
      const d = Math.hypot(g.x - nx, g.z - nz);
      if (d < bd && d <= 4.2) { bd = d; best = g; }
    }
    if (!best) return false;
    player.meleeTimer = 0.65;
    player.unit.setAnim("melee_e", best.x < player.unit.group.position.x, 8);
    player.unit.showCardPopup("🃏 " + card.name + "!", "#a63d32");
    if (cardId === "ranged") {
      spawnTracer(player.unit.group.position.x, player.unit.group.position.z, best.x, best.z);
    }
    best.hp -= card.damage;
    if (best.hp <= 0) {
      best.state = "stunned";
      best.stunTimer = 9.0;
      best.detect = 0;
      best.cone.mesh.visible = false;
      best.unit.setBadge(best.name + " (Down)", "rgba(75,65,55,0.85)");
      best.unit.setAnim("idle_e", false, 2);
      setHint(card.name + " neutralized " + best.name + "!");
    } else {
      best.state = "alarmed";
      best.detect = 1.0;
      best.unit.setBadge(best.name + " (" + best.hp + " HP)", "rgba(166,61,50,0.92)");
      setHint(card.name + " hit " + best.name + " (" + best.hp + " HP left)!");
    }
  } else {
    player.col = col;
    player.row = row;
    player.targetX = COL_X[col];
    player.targetZ = ROW_Z[row];
    player.moving = true;
    player.moveCard = cardId;
    player.crouched = (cardId === "cover");
    if (card.noise > 0) {
      guards.forEach(g => {
        if (g.state === "stunned") return;
        if (Math.hypot(g.x - player.targetX, g.z - player.targetZ) <= card.noise) {
          g.detect = Math.min(1, g.detect + 0.35);
          if (g.detect >= 0.3 && g.state === "unaware") {
            g.state = "suspicious";
            g.angle = Math.atan2(player.targetZ - g.z, player.targetX - g.x);
          }
        }
      });
    }
    updateNodeBadge();
    setHint("Played " + card.name + " → " + COL_ZONES[col] + ". Allies playing their cards…");
  }

  // Cycle played card to discard and draw replacement
  discard.push(cardId);
  hand[handIdx] = drawCard();
  selectedHandIdx = Math.min(handIdx, hand.length - 1);
  renderHand();

  // Companions auto-play their own mini-card slightly staggered
  companions.forEach((comp, idx) => {
    if (!comp.active) return;
    setTimeout(() => {
      if (!gameOver && comp.active) runCompanionCard(comp);
    }, 170 * (idx + 1));
  });

  return true;
}

function runCompanionCard(comp) {
  // Check if an alarmed guard is within range to assist with combat
  for (const g of guards) {
    if (g.state === "alarmed") {
      const distCols = Math.abs(Math.round((g.x - COL_X[comp.col]) / 5));
      if (comp.role === "Ranged" && distCols <= 2) {
        comp.meleeTimer = 0.55;
        comp.unit.setAnim("melee_e", g.x < comp.unit.group.position.x, 8);
        spawnTracer(comp.unit.group.position.x, comp.unit.group.position.z, g.x, g.z);
        comp.unit.showCardPopup("🃏 Ranged!", "#a63d32");
        g.hp -= 1;
        if (g.hp <= 0) {
          g.state = "stunned"; g.stunTimer = 9; g.detect = 0; g.cone.mesh.visible = false;
          g.unit.setBadge(g.name + " (Down)", "rgba(75,65,55,0.85)");
        }
        return;
      }
    }
  }

  // Evaluate candidate adjacent nodes (Right, Up, Down, Left, or Hold/Cover)
  const candidates = [
    { dc: 1, dr: 0, card: "Sneak →", mode: "sneak" },
    { dc: 0, dr: -1, card: "Shift ↑", mode: "sneak" },
    { dc: 0, dr: 1, card: "Shift ↓", mode: "sneak" },
    { dc: -1, dr: 0, card: "Retreat ←", mode: "retreat" },
    { dc: 0, dr: 0, card: "Cover", mode: "cover" },
  ];

  let best = null;
  let bestScore = -999;
  for (const cand of candidates) {
    const nc = comp.col + cand.dc;
    const nr = comp.row + cand.dr;
    if (nc < 0 || nc > 8 || nr < 0 || nr > 2) continue;
    const nd = nodeByCR(nc, nr);
    const seen = guards.some(g => isPointInGuardCone(nd.x, nd.z, g));
    let score = 0;
    // Stay close to player's column, slightly favoring forward progress
    score -= Math.abs(nc - player.col) * 3.0;
    if (nc > comp.col && nc <= player.col + 1) score += 2.6;
    if (nd.cover) score += 2.2;
    if (seen) score -= 7.5;
    // Avoid stacking right on top of player's exact node
    if (nc === player.col && nr === player.row) score -= 2.4;
    // Prefer distinct row from other companions
    for (const o of companions) {
      if (o !== comp && o.active && o.col === nc && o.row === nr) score -= 1.8;
    }
    score += Math.random() * 0.4;
    if (score > bestScore) { bestScore = score; best = { nc, nr, cand }; }
  }

  if (best) {
    const offset = (best.nc === player.col && best.nr === player.row) ? (comp.idx % 2 === 0 ? -0.9 : 0.9) : 0;
    comp.col = best.nc;
    comp.row = best.nr;
    comp.targetX = COL_X[best.nc] + offset;
    comp.targetZ = ROW_Z[best.nr];
    comp.moving = true;
    comp.moveCard = best.cand.mode;
    comp.crouched = (best.cand.mode === "cover");
    comp.unit.showCardPopup("🃏 " + best.cand.card, best.cand.mode === "cover" ? "#5a7247" : "#2e6b62");
  }
}

// ── Render Card Hand & Touch Drag-and-Drop ──
function renderHand() {
  cardBar.innerHTML = "";
  deckBadge.textContent = "Deck " + deck.length;
  hand.forEach((cardId, idx) => {
    const def = CARD_DEFS[cardId];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card-btn " + def.cls + (idx === selectedHandIdx ? " active" : "");
    btn.dataset.idx = String(idx);
    btn.innerHTML = '<span class="card-name">' + def.name + '</span><span class="card-meta">' + def.meta + '</span>';

    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      btn.setPointerCapture(e.pointerId);
      selectedHandIdx = idx;
      cardBar.querySelectorAll(".card-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
      dragState = { handIdx: idx, cardId, startX: e.clientX, startY: e.clientY, active: false, btn };
    });

    btn.addEventListener("pointermove", (e) => {
      if (!dragState || dragState.handIdx !== idx) return;
      const dist = Math.hypot(e.clientX - dragState.startX, e.clientY - dragState.startY);
      if (!dragState.active && dist > 12) {
        dragState.active = true;
        btn.classList.add("dragging");
        ghostName.textContent = def.name;
        ghostMeta.textContent = def.meta;
        dragGhost.classList.remove("hidden");
      }
      if (dragState.active) {
        dragGhost.style.left = e.clientX + "px";
        dragGhost.style.top = e.clientY + "px";
        const hitNode = raycastNodeAtClient(e.clientX, e.clientY);
        hoveredNode = (hitNode && isValidTargetForCard(cardId, hitNode.col, hitNode.row)) ? hitNode : null;
        dragGhost.classList.toggle("valid-snap", Boolean(hoveredNode));
      }
    });

    const endDrag = (e) => {
      if (!dragState || dragState.handIdx !== idx) return;
      const wasDrag = dragState.active;
      btn.classList.remove("dragging");
      dragGhost.classList.add("hidden");
      dragGhost.classList.remove("valid-snap");
      const dropTarget = hoveredNode;
      dragState = null;
      hoveredNode = null;
      if (wasDrag) {
        if (dropTarget) {
          playCardOnNode(idx, dropTarget.col, dropTarget.row);
        } else {
          setHint("Drop the card on a highlighted node (or tap a highlighted node now).");
        }
      } else {
        setHint(def.name + " selected (" + def.meta + "). Drag onto a node or tap a glowing ring.");
      }
    };
    btn.addEventListener("pointerup", endDrag);
    btn.addEventListener("pointercancel", endDrag);

    cardBar.appendChild(btn);
  });
}

// ── Raycasting Helpers ──
const raycaster = new THREE.Raycaster();
const pointerNdc = new THREE.Vector2();

function raycastNodeAtClient(clientX, clientY) {
  const rect = canvasEl.getBoundingClientRect();
  if (clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom) return null;
  pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNdc, camera);
  const hits = raycaster.intersectObjects(nodeMeshes.map(n => n.hit));
  if (hits.length > 0) return hits[0].object.userData;
  return null;
}

let downPos = null;
let draggingPan = false;
canvasEl.addEventListener("pointerdown", (e) => {
  downPos = { x: e.clientX, y: e.clientY };
  draggingPan = false;
});
canvasEl.addEventListener("pointermove", (e) => {
  if (!downPos) return;
  const dx = e.clientX - downPos.x;
  const dy = e.clientY - downPos.y;
  if (Math.hypot(dx, dy) > 10) draggingPan = true;
  if (draggingPan) {
    panOffsetX = THREE.MathUtils.clamp(panOffsetX - dx * 0.025, -14, 14);
    downPos = { x: e.clientX, y: e.clientY };
  }
});
canvasEl.addEventListener("pointerup", (e) => {
  if (!downPos) return;
  const wasPan = draggingPan;
  downPos = null; draggingPan = false;
  if (wasPan) return;

  const rect = canvasEl.getBoundingClientRect();
  pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointerNdc, camera);

  // Tap Märta to talk
  const vilHits = raycaster.intersectObjects([villager.unit.spriteMesh, villager.unit.iconMesh]);
  if (vilHits.length > 0) {
    villager.talkTimer = 3.2;
    villager.unit.setAnim("talk_e", false, 6);
    barkLine.textContent = villager.barks[villager.barkIdx % villager.barks.length];
    villager.barkIdx++;
    barkBox.classList.remove("hidden");
    setHint("Talking to Märta at Lindqvists Matmarknad.");
    return;
  }

  // Tap-node fallback for currently selected card
  const nodeHit = raycastNodeAtClient(e.clientX, e.clientY);
  if (nodeHit) {
    if (!playCardOnNode(selectedHandIdx, nodeHit.col, nodeHit.row)) {
      setHint("That node is out of range for " + CARD_DEFS[activeCardId()].name + ". Drag or pick another card.");
    }
  }
});

// ── HUD Controls ──
document.querySelectorAll(".seg-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    partySize = Number(btn.dataset.party);
    document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b === btn));
    updatePartyVisibility();
    setHint("Allies set to " + partySize + ". Each companion plays its own card after yours.");
  });
});

btnTactical.addEventListener("click", () => {
  tacticalMode = !tacticalMode;
  btnTactical.setAttribute("aria-pressed", String(tacticalMode));
  const allU = [player.unit, villager.unit, ...companions.map(c => c.unit), ...guards.map(g => g.unit)];
  allU.forEach(u => {
    u.spriteMesh.visible = !tacticalMode;
    u.iconMesh.visible = tacticalMode;
  });
  setHint(tacticalMode ? "Tactical View: top-down branching grid & round icons." : "2.5D Side View: Lindqvists Matmarknad.");
});

document.getElementById("btn-reset").addEventListener("click", resetLevel);
document.getElementById("btn-again").addEventListener("click", resetLevel);
document.getElementById("bark-close").addEventListener("click", () => barkBox.classList.add("hidden"));

function resetLevel() {
  gameOver = false;
  freezeTimer = 1.6;
  panOffsetX = 0;
  freezeBanner.classList.remove("hidden");
  endModal.classList.add("hidden");
  barkBox.classList.add("hidden");

  player.col = 0; player.row = 1;
  player.targetX = COL_X[0]; player.targetZ = ROW_Z[1];
  player.moving = false; player.crouched = false; player.meleeTimer = 0;
  player.unit.group.position.set(COL_X[0], 0, ROW_Z[1]);
  player.unit.setAnim("idle_e", false, 5);

  companions.forEach((c, idx) => {
    c.col = 0; c.row = COMPANION_ROSTER[idx].startRow;
    c.targetX = COL_X[0] - (idx >= 2 ? 1.1 : 0);
    c.targetZ = ROW_Z[c.row];
    c.moving = false; c.crouched = false; c.inCombat = false; c.meleeTimer = 0;
    c.unit.group.position.set(c.targetX, 0, c.targetZ);
    c.unit.setAnim("idle_e", false, 5);
    c.unit.setBadge(c.name);
    c.unit.cardPopTimer = 0; c.unit.cardPop.visible = false;
  });

  guards.forEach(g => {
    g.wpIdx = 0; g.x = g.waypoints[0].x; g.z = g.waypoints[0].z; g.angle = Math.PI;
    g.state = "unaware"; g.detect = 0; g.searchTimer = 0; g.hp = 2; g.stunTimer = 0;
    g.unit.group.position.set(g.x, 0, g.z);
    g.cone.mesh.visible = true;
    g.unit.setAnim("idle_e", true, 5);
    g.unit.setBadge(g.name);
  });

  initDeckAndHand();
  updatePartyVisibility();
  updateNodeBadge();
  setHint("Drag a card onto a glowing node (or tap card then node). Tap Märta to talk.");
}

// ── Resize ──
function resizeRenderer() {
  const w = viewportEl.clientWidth || 320;
  const h = viewportEl.clientHeight || 240;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resizeRenderer).observe(viewportEl);
resizeRenderer();

// ── Helpers & Main Loop ──
function updateUnitMove(entity, speed, animMode, dt) {
  const pos = entity.unit.group.position;
  const dx = entity.targetX - pos.x;
  const dz = entity.targetZ - pos.z;
  const dist = Math.hypot(dx, dz);
  if (dist > 0.06) {
    const step = Math.min(dist, speed * dt);
    pos.x += (dx / dist) * step;
    pos.z += (dz / dist) * step;
    if (animMode === "sneak") {
      entity.unit.setAnim("sneak_e", dx < -0.1, 7);
    } else if (Math.abs(dx) >= Math.abs(dz)) {
      entity.unit.setAnim("walk_e", dx < 0, 8);
    } else {
      entity.unit.setAnim(dz < 0 ? "walk_n" : "walk_s", false, 8);
    }
  } else {
    pos.x = entity.targetX;
    pos.z = entity.targetZ;
    entity.moving = false;
    const nd = nodeByCR(entity.col, entity.row);
    if (entity.crouched || (nd && nd.cover)) {
      entity.unit.setAnim("crouch_e", false, 4);
    } else {
      entity.unit.setAnim("idle_e", false, 5);
    }
  }
}

function isPointInGuardCone(px, pz, g) {
  if (g.state === "stunned") return false;
  const dx = px - g.x, dz = pz - g.z;
  const d = Math.hypot(dx, dz);
  if (d > 8.2) return false;
  const a = Math.atan2(dz, dx);
  let diff = a - g.angle;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  if (Math.abs(diff) > Math.PI / 6) return false;
  return hasLineOfSight(g.x, g.z, px, pz);
}

let lastTime = performance.now();
function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (freezeTimer > 0) {
    freezeTimer -= dt;
    if (freezeTimer <= 0) freezeBanner.classList.add("hidden");
  }

  if (!gameOver) {
    const pCard = CARD_DEFS[player.moveCard] || CARD_DEFS.sneak;
    if (player.meleeTimer > 0) {
      player.meleeTimer -= dt;
      if (player.meleeTimer <= 0) player.unit.setAnim("idle_e", false, 5);
    } else if (player.moving) {
      updateUnitMove(player, pCard.speed, pCard.anim, dt);
    }

    companions.forEach(c => {
      if (!c.active) return;
      if (c.meleeTimer > 0) {
        c.meleeTimer -= dt;
        if (c.meleeTimer <= 0) c.unit.setAnim("idle_e", false, 5);
      } else if (c.moving) {
        const cc = CARD_DEFS[c.moveCard] || CARD_DEFS.sneak;
        updateUnitMove(c, cc.speed, cc.anim, dt);
      }
    });

    if (!player.moving && player.col === 8) {
      gameOver = true;
      endTitle.textContent = "Loading Dock Reached!";
      endDesc.textContent = "Astrid and " + partySize + " companion" + (partySize > 1 ? "s" : "") + " crossed Lindqvists Matmarknad safely.";
      endModal.classList.remove("hidden");
    }
  }

  if (villager.talkTimer > 0) {
    villager.talkTimer -= dt;
    if (villager.talkTimer <= 0) villager.unit.setAnim("idle_e", false, 4);
  }

  // Guard Patrol & Detection
  const cardVis = (CARD_DEFS[player.moveCard] || CARD_DEFS.sneak).vis;
  const partyEnts = [player, ...companions.filter(c => c.active)];

  for (const g of guards) {
    if (g.state === "stunned") {
      g.stunTimer -= dt;
      if (g.stunTimer <= 0) {
        g.state = "unaware"; g.hp = 2; g.cone.mesh.visible = true; g.unit.setBadge(g.name);
      }
      g.unit.tickAnim(dt);
      continue;
    }

    if (freezeTimer <= 0 && !gameOver) {
      let spotted = null, minDist = Infinity;
      for (const ent of partyEnts) {
        const p = ent.unit.group.position;
        if (isPointInGuardCone(p.x, p.z, g)) {
          const nd = nodeByCR(ent.col, ent.row);
          const coverMul = (ent.crouched || (nd && nd.cover && !ent.moving)) ? 0.3 : 1.0;
          const d = Math.hypot(p.x - g.x, p.z - g.z);
          if (d < minDist) { minDist = d; spotted = { ent, coverMul, d }; }
        }
      }
      if (spotted) {
        const rate = THREE.MathUtils.lerp(2.0, 0.5, Math.min(1, spotted.d / 8.2)) * cardVis * spotted.coverMul;
        g.detect = Math.min(1.0, g.detect + rate * dt);
        if (g.detect >= 1.0)      { g.state = "alarmed"; g.searchTimer = 3.0; }
        else if (g.detect >= 0.3) { g.state = "suspicious"; g.searchTimer = 2.0; }
        g.angle = Math.atan2(spotted.ent.unit.group.position.z - g.z, spotted.ent.unit.group.position.x - g.x);
      } else {
        g.detect = Math.max(0, g.detect - 0.35 * dt);
        if (g.state === "alarmed" || g.state === "suspicious") {
          g.searchTimer -= dt;
          if (g.searchTimer <= 0 && g.detect < 0.3) g.state = "unaware";
        }
      }

      if (g.state === "unaware") {
        const wp = g.waypoints[g.wpIdx];
        const dx = wp.x - g.x, dz = wp.z - g.z, d = Math.hypot(dx, dz);
        if (d < 0.25) {
          g.wpIdx = (g.wpIdx + 1) % g.waypoints.length;
        } else {
          const spd = 2.1;
          g.x += (dx / d) * spd * dt;
          g.z += (dz / d) * spd * dt;
          g.angle = Math.atan2(dz, dx);
          if (Math.abs(dx) >= Math.abs(dz)) g.unit.setAnim("walk_e", dx < 0, 6);
          else g.unit.setAnim(dz < 0 ? "walk_n" : "walk_s", false, 6);
        }
        g.unit.setBadge(g.name);
      } else if (g.state === "suspicious") {
        g.unit.setAnim("suspicious_e", Math.cos(g.angle) < 0, 5);
        g.unit.setBadge(g.name + " ? " + Math.round(g.detect * 100) + "%", "rgba(184,124,42,0.92)");
      } else if (g.state === "alarmed") {
        let target = player, td = Infinity;
        for (const ent of partyEnts) {
          const d = Math.hypot(ent.unit.group.position.x - g.x, ent.unit.group.position.z - g.z);
          if (d < td) { td = d; target = ent; }
        }
        const tx = target.unit.group.position.x, tz = target.unit.group.position.z;
        const dx = tx - g.x, dz = tz - g.z, d = Math.hypot(dx, dz);
        if (d > 1.1) {
          g.x += (dx / d) * 3.1 * dt;
          g.z += (dz / d) * 3.1 * dt;
        } else if (target === player) {
          gameOver = true;
          endTitle.textContent = "Spotted by Militia!";
          endDesc.textContent = g.name + " caught Astrid. Drag Sneak or Cover behind the shelves, or strike with Melee/Ranged.";
          endModal.classList.remove("hidden");
        } else {
          target.inCombat = true;
          target.unit.setBadge(target.name + " · HELP!", "rgba(166,61,50,0.94)");
          setHint(target.name + " is cornered by " + g.name + "! Drag Melee or Ranged onto their node!");
        }
        g.angle = Math.atan2(dz, dx);
        g.unit.setAnim("alarmed_e", Math.cos(g.angle) < 0, 8);
        g.unit.setBadge(g.name + " ! ALARM", "rgba(166,61,50,0.94)");
      }
    }

    g.unit.group.position.set(g.x, 0, g.z);
    updateViewCone(g.cone, g.x, g.z, g.angle, 8.2, Math.PI / 6, g.state);
    g.unit.tickAnim(dt);
  }

  player.unit.tickAnim(dt);
  villager.unit.tickAnim(dt);
  companions.forEach(c => { if (c.active) c.unit.tickAnim(dt); });

  // Highlight valid target nodes for active/dragged card
  const curCard = activeCardId();
  const isCombat = CARD_DEFS[curCard]?.kind === "combat";
  const pulse = 0.72 + 0.25 * Math.sin(now * 0.007);
  for (const n of nodeMeshes) {
    const valid = isValidTargetForCard(curCard, n.nd.col, n.nd.row);
    const isSnap = hoveredNode && hoveredNode.col === n.nd.col && hoveredNode.row === n.nd.row;
    if (isSnap) {
      n.ring.material.color.setHex(0xf4c542);
      n.ring.material.opacity = 1.0;
      n.ring.scale.setScalar(1.38);
      n.fill.material.opacity = 0.45;
    } else if (valid) {
      const seen = guards.some(g => isPointInGuardCone(n.nd.x, n.nd.z, g));
      n.ring.material.color.setHex(isCombat ? 0xc93b2e : (seen ? 0xe07b26 : 0x2b82c9));
      n.ring.material.opacity = pulse;
      n.ring.scale.setScalar(1.18);
      n.fill.material.opacity = dragState?.active ? 0.16 : 0.06;
    } else if (n.nd.isExit) {
      n.ring.material.color.setHex(0x2f9b65);
      n.ring.material.opacity = 0.75;
      n.ring.scale.setScalar(1.05);
      n.fill.material.opacity = 0;
    } else {
      n.ring.material.color.setHex(n.nd.cover ? 0x4b7d6f : 0x735d44);
      n.ring.material.opacity = 0.26;
      n.ring.scale.setScalar(0.85);
      n.fill.material.opacity = 0;
    }
  }

  for (let i = tracers.length - 1; i >= 0; i--) {
    tracers[i].life -= dt;
    tracers[i].line.material.opacity = Math.max(0, tracers[i].life / 0.3);
    if (tracers[i].life <= 0) { scene.remove(tracers[i].line); tracers.splice(i, 1); }
  }

  // Side-on HD-2D Camera (~20 deg tilt, left-to-right progress, responsive zoom for portrait)
  const isPortrait = camera.aspect < 0.9;
  const focusX = THREE.MathUtils.clamp(player.unit.group.position.x + (isPortrait ? 2.5 : 4.5) + panOffsetX, -16, 16);
  let desiredPos, lookAtY;
  if (tacticalMode) {
    desiredPos = new THREE.Vector3(focusX, isPortrait ? 38 : 29, 3.0);
    lookAtY = 0;
  } else {
    // ~20 deg downward tilt from front (+Z)
    const camZ = isPortrait ? 24.5 : 17.5;
    const camY = isPortrait ? 9.8 : 7.0;
    desiredPos = new THREE.Vector3(focusX, camY, camZ);
    lookAtY = 1.1;
  }
  camera.position.lerp(desiredPos, Math.min(1, dt * 6));
  camera.lookAt(focusX, lookAtY, -0.4);

  // Billboard 2.5D sprites toward camera horizontally
  const allSprites = [player.unit, villager.unit, ...companions.map(c => c.unit), ...guards.map(g => g.unit)];
  for (const u of allSprites) {
    u.spriteMesh.lookAt(camera.position.x, u.spriteMesh.position.y, camera.position.z);
  }

  renderer.render(scene, camera);
}

resetLevel();
requestAnimationFrame(animate);
