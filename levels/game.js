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

// Level Data: H1 Corner Store (9 nodes, 2 guards, 1 neutral villager)
const ROW_Z = [16, 12, 8, 4, 0, -4, -8, -12, -16];
const LANE_X = [-7.6, -3.8, 0, 3.8, 7.6];
const LANE_NAMES = ["K1", "K2", "P", "K3", "K4"];

const NODES = [
  { id: 0, name: "Street Outside", cover: false, z: ROW_Z[0] },
  { id: 1, name: "Shop Window", cover: true, z: ROW_Z[1] },
  { id: 2, name: "Side Alley", cover: false, z: ROW_Z[2] },
  { id: 3, name: "Shop Floor", cover: false, z: ROW_Z[3] },
  { id: 4, name: "Checkouts", cover: true, z: ROW_Z[4] },
  { id: 5, name: "Stockroom", cover: true, z: ROW_Z[5] },
  { id: 6, name: "Cold Room", cover: true, z: ROW_Z[6] },
  { id: 7, name: "Back Door", cover: false, z: ROW_Z[7] },
  { id: 8, name: "Loading Bay (Exit)", cover: false, z: ROW_Z[8], isExit: true },
];

const CARDS = {
  sneak:   { label: "Sneak",   speed: 4.0, noise: 0,  vis: 0.5, dir: "forward", anim: "sneak" },
  adv:     { label: "Advance", speed: 8.5, noise: 12, vis: 1.4, dir: "forward", anim: "walk" },
  retreat: { label: "Retreat", speed: 6.2, noise: 4,  vis: 0.8, dir: "back",    anim: "walk" },
  melee:   { label: "Melee",   rangeLanes: 1, damage: 2 },
  ranged:  { label: "Ranged",  rangeLanes: 2, damage: 1 },
};

const COMPANION_ROSTER = [
  { lane: 1, name: "Signe",   role: "Ranged", tint: 0xd8ebe2 },
  { lane: 3, name: "Torsten", role: "Melee",  tint: 0xf4dfc2 },
  { lane: 0, name: "Halvar",  role: "Melee",  tint: 0xdfe4f2 },
  { lane: 4, name: "Runa",    role: "Ranged", tint: 0xf2d8d8 },
];

const OBSTACLES = [
  { x: -7.0, z: 10.0, w: 7.4, d: 0.7, h: 2.6, color: 0xb78b63, kind: "wall" },
  { x:  7.0, z: 10.0, w: 7.4, d: 0.7, h: 2.6, color: 0xb78b63, kind: "wall" },
  { x: -5.7, z: 2.0,  w: 1.4, d: 3.0, h: 1.6, color: 0x7a5b3e, kind: "shelf" },
  { x:  5.7, z: 2.0,  w: 1.4, d: 3.0, h: 1.6, color: 0x7a5b3e, kind: "shelf" },
  { x: -1.9, z: -0.6, w: 1.5, d: 1.1, h: 1.0, color: 0x8d6c4d, kind: "counter" },
  { x:  1.9, z: -0.6, w: 1.5, d: 1.1, h: 1.0, color: 0x8d6c4d, kind: "counter" },
  { x: -5.7, z: -5.0, w: 1.6, d: 1.6, h: 1.25, color: 0x9b7a4c, kind: "crate" },
  { x:  5.7, z: -5.0, w: 1.6, d: 1.6, h: 1.25, color: 0x9b7a4c, kind: "crate" },
  { x: -1.9, z: -9.0, w: 1.6, d: 1.2, h: 1.4, color: 0x8799a3, kind: "cold" },
  { x:  1.9, z: -9.0, w: 1.6, d: 1.2, h: 1.4, color: 0x8799a3, kind: "cold" },
  { x: -7.2, z: -14.0, w: 7.0, d: 0.7, h: 2.6, color: 0xa07b58, kind: "wall" },
  { x:  7.2, z: -14.0, w: 7.0, d: 0.7, h: 2.6, color: 0xa07b58, kind: "wall" },
];

const SPRITE_BASE = "./sprites/npc-sprites/";
const texLoader = new THREE.TextureLoader();
const texCache = new Map();

function loadStrip(relPath) {
  if (texCache.has(relPath)) return texCache.get(relPath);
  const t = texLoader.load(SPRITE_BASE + relPath + "?v=1");
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.repeat.set(0.25, 1);
  texCache.set(relPath, t);
  return t;
}

function loadIcon(relPath) {
  if (texCache.has(relPath)) return texCache.get(relPath);
  const t = texLoader.load(SPRITE_BASE + relPath + "?v=1");
  t.colorSpace = THREE.SRGBColorSpace;
  texCache.set(relPath, t);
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
    if (k === "icon") loadIcon(p);
    else loadStrip(p);
  });
});

const viewportEl = document.getElementById("viewport");
const canvasEl = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcabca0);
scene.fog = new THREE.Fog(0xcabca0, 32, 68);

const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 120);

const hemiLight = new THREE.HemisphereLight(0xfff5de, 0x7b6a54, 1.05);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff0cf, 1.15);
sunLight.position.set(14, 24, 12);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 60;
sunLight.shadow.camera.left = -20;
sunLight.shadow.camera.right = 20;
sunLight.shadow.camera.top = 24;
sunLight.shadow.camera.bottom = -24;
scene.add(sunLight);

function buildEnvironment() {
  const makeFloor = (w, d, x, z, color) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, d),
      new THREE.MeshStandardMaterial({ color, roughness: 0.92 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0, z);
    m.receiveShadow = true;
    scene.add(m);
  };
  makeFloor(26, 12, 0, 14, 0x8e8679);
  makeFloor(24, 24, 0, -2, 0xd8cdb4);
  makeFloor(26, 10, 0, -17, 0x9c9282);

  const curb = new THREE.Mesh(
    new THREE.BoxGeometry(24, 0.14, 0.5),
    new THREE.MeshStandardMaterial({ color: 0xbab09f, roughness: 0.85 })
  );
  curb.position.set(0, 0.07, 10.6);
  curb.receiveShadow = true;
  scene.add(curb);

  for (const sx of [-11.2, 11.2]) {
    const w = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 2.8, 24.4),
      new THREE.MeshStandardMaterial({ color: 0xae8864, roughness: 0.88 })
    );
    w.position.set(sx, 1.4, -2);
    w.castShadow = true;
    w.receiveShadow = true;
    scene.add(w);
  }

  const signCanvas = document.createElement("canvas");
  signCanvas.width = 512; signCanvas.height = 96;
  const sctx = signCanvas.getContext("2d");
  sctx.fillStyle = "#3b4d3e";
  sctx.fillRect(0, 0, 512, 96);
  sctx.strokeStyle = "#e6d7b8";
  sctx.lineWidth = 6;
  sctx.strokeRect(8, 8, 496, 80);
  sctx.fillStyle = "#f7eedb";
  sctx.font = "bold 42px Georgia, serif";
  sctx.textAlign = "center";
  sctx.textBaseline = "middle";
  sctx.fillText("NÄRBUTIKEN", 256, 50);
  const signTex = new THREE.CanvasTexture(signCanvas);
  signTex.colorSpace = THREE.SRGBColorSpace;
  const signMesh = new THREE.Mesh(
    new THREE.BoxGeometry(5.8, 1.0, 0.25),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.7 })
  );
  signMesh.position.set(0, 3.2, 10.1);
  scene.add(signMesh);

  for (const ob of OBSTACLES) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(ob.w, ob.h, ob.d),
      new THREE.MeshStandardMaterial({ color: ob.color, roughness: 0.86 })
    );
    mesh.position.set(ob.x, ob.h / 2, ob.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  const exitPad = new THREE.Mesh(
    new THREE.RingGeometry(1.1, 1.55, 32),
    new THREE.MeshBasicMaterial({ color: 0x3b9b6e, side: THREE.DoubleSide })
  );
  exitPad.rotation.x = -Math.PI / 2;
  exitPad.position.set(0, 0.04, ROW_Z[8]);
  scene.add(exitPad);

  const lineMat = new THREE.LineBasicMaterial({ color: 0x705d47, transparent: true, opacity: 0.35 });
  for (let l = 0; l < 5; l++) {
    const pts = [new THREE.Vector3(LANE_X[l], 0.03, ROW_Z[0]), new THREE.Vector3(LANE_X[l], 0.03, ROW_Z[8])];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    scene.add(new THREE.Line(geo, lineMat));
  }
}
buildEnvironment();

const nodeMeshes = [];
const nodeRingGeo = new THREE.RingGeometry(0.42, 0.62, 24);
const nodeHitGeo = new THREE.CylinderGeometry(0.85, 0.85, 0.25, 16);
const invisibleMat = new THREE.MeshBasicMaterial({ visible: false });

for (let r = 0; r < NODES.length; r++) {
  for (let l = 0; l < 5; l++) {
    const ringMat = new THREE.MeshBasicMaterial({
      color: NODES[r].isExit ? 0x3b9b6e : (NODES[r].cover ? 0x4b7d6f : 0x6f5b43),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    });
    const ring = new THREE.Mesh(nodeRingGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(LANE_X[l], 0.04, ROW_Z[r]);
    scene.add(ring);

    const hit = new THREE.Mesh(nodeHitGeo, invisibleMat);
    hit.position.set(LANE_X[l], 0.12, ROW_Z[r]);
    hit.userData = { type: "node", row: r, lane: l };
    scene.add(hit);
    nodeMeshes.push({ row: r, lane: l, ring, hit });
  }
}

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
    new THREE.RingGeometry(0.58, 0.72, 24),
    new THREE.MeshBasicMaterial({ color: ringColor, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.045;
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
  const spriteMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 2.65), spriteMat);
  spriteMesh.position.y = 1.24;
  group.add(spriteMesh);

  const iconMat = new THREE.MeshBasicMaterial({
    map: loadIcon(STRIPS[kind].icon),
    transparent: true,
    alphaTest: 0.1,
    side: THREE.DoubleSide,
  });
  const iconMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.75), iconMat);
  iconMesh.rotation.x = -Math.PI / 2;
  iconMesh.position.y = 0.22;
  iconMesh.visible = false;
  group.add(iconMesh);

  const badgeCanvas = document.createElement("canvas");
  badgeCanvas.width = 256; badgeCanvas.height = 64;
  const badgeTex = new THREE.CanvasTexture(badgeCanvas);
  badgeTex.colorSpace = THREE.SRGBColorSpace;
  const badgeMat = new THREE.SpriteMaterial({ map: badgeTex, transparent: true, depthTest: false });
  const badge = new THREE.Sprite(badgeMat);
  badge.scale.set(2.4, 0.6, 1);
  badge.position.set(0, 2.85, 0);
  group.add(badge);

  scene.add(group);

  const unit = {
    kind, name, group, spriteMesh, spriteMat, iconMesh, ring, badge, badgeCanvas, badgeTex,
    animKey: "idle_e",
    flipX: false,
    frame: 0,
    frameTimer: 0,
    fps: 6,
    lastBadge: "",
    setAnim(key, flipX = false, fps = 6) {
      const targetKey = STRIPS[kind][key] ? key : "idle_e";
      if (this.animKey !== targetKey) {
        this.animKey = targetKey;
        const src = loadStrip(STRIPS[kind][targetKey]);
        const cloned = src.clone();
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

function segmentHitsBox(ax, az, bx, bz, ob) {
  const minX = ob.x - ob.w / 2, maxX = ob.x + ob.w / 2;
  const minZ = ob.z - ob.d / 2, maxZ = ob.z + ob.d / 2;
  let t0 = 0, t1 = 1;
  const dx = bx - ax, dz = bz - az;
  const clip = (p, q) => {
    if (Math.abs(p) < 1e-6) return q >= 0;
    const r = q / p;
    if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
    else       { if (r < t0) return false; if (r < t1) t1 = r; }
    return true;
  };
  if (clip(-dx, ax - minX) && clip(dx, maxX - ax) && clip(-dz, az - minZ) && clip(dz, maxZ - az)) {
    return t0 <= t1 && t1 >= 0 && t0 <= 1;
  }
  return false;
}

function hasLineOfSight(ax, az, bx, bz) {
  for (const ob of OBSTACLES) {
    if (segmentHitsBox(ax, az, bx, bz, ob)) return false;
  }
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
    color: 0xe6b84c,
    transparent: true,
    opacity: 0.28,
    side: THREE.DoubleSide,
    depthWrite: false,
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
      const px = gx + Math.cos(a) * d;
      const pz = gz + Math.sin(a) * d;
      if (!hasLineOfSight(gx, gz, px, pz)) {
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
  if (state === "alarmed") {
    cone.mat.color.setHex(0xc93b2e);
    cone.mat.opacity = 0.42;
  } else if (state === "suspicious") {
    cone.mat.color.setHex(0xe07b26);
    cone.mat.opacity = 0.36;
  } else {
    cone.mat.color.setHex(0xe6b84c);
    cone.mat.opacity = 0.24;
  }
}

let partySize = 2;
let selectedCard = "sneak";
let tacticalMode = false;
let gameOver = false;
let freezeTimer = 1.5;
let panOffset = new THREE.Vector2(0, 0);

const player = {
  unit: createUnit({ kind: "survivor", name: "Astrid (You)", x: LANE_X[2], z: ROW_Z[0], tint: 0xffffff, ringColor: 0x2e8b6e }),
  row: 0,
  lane: 2,
  homeLane: 2,
  targetX: LANE_X[2],
  targetZ: ROW_Z[0],
  moving: false,
  moveCard: "sneak",
  meleeTimer: 0,
};

const companions = COMPANION_ROSTER.map((c, idx) => ({
  idx,
  name: c.name,
  role: c.role,
  lane: c.lane,
  row: 0,
  active: idx < partySize,
  inCombat: false,
  targetX: LANE_X[c.lane],
  targetZ: ROW_Z[0],
  moving: false,
  meleeTimer: 0,
  unit: createUnit({ kind: "survivor", name: c.name + " (" + LANE_NAMES[c.lane] + ")", x: LANE_X[c.lane], z: ROW_Z[0], tint: c.tint, ringColor: 0x4b87a8 }),
}));

const villager = {
  unit: createUnit({ kind: "villager", name: "Märta", x: -5.4, z: 11.4, ringColor: 0xc4943e }),
  talkTimer: 0,
  barks: [
    "Keep low by the checkouts — two militia guards are watching the back door.",
    "The crates in the stockroom block their view. Move when they turn.",
    "If one corners your allies, step onto their lane or cover them from range.",
  ],
  barkIdx: 0,
};
villager.unit.spriteMesh.userData = { type: "villager" };

const GUARD_DEFS = [
  {
    name: "Guard 1",
    waypoints: [
      { x: -4.2, z: 3.4 },
      { x:  4.2, z: 3.4 },
    ],
  },
  {
    name: "Guard 2",
    waypoints: [
      { x: -3.8, z: -6.2 },
      { x:  3.8, z: -6.2 },
      { x:  3.8, z: -11.4 },
      { x: -3.8, z: -11.4 },
    ],
  },
];

const guards = GUARD_DEFS.map((def, idx) => ({
  idx,
  name: def.name,
  waypoints: def.waypoints,
  wpIdx: 0,
  x: def.waypoints[0].x,
  z: def.waypoints[0].z,
  angle: 0,
  state: "unaware",
  detect: 0,
  searchTimer: 0,
  hp: 2,
  stunTimer: 0,
  unit: createUnit({ kind: "guard", name: def.name, x: def.waypoints[0].x, z: def.waypoints[0].z, ringColor: 0xb03e34 }),
  cone: createViewCone(),
}));

const tracers = [];
function spawnTracer(ax, az, bx, bz) {
  const geo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(ax, 1.3, az),
    new THREE.Vector3(bx, 1.3, bz),
  ]);
  const mat = new THREE.LineBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 1 });
  const line = new THREE.Line(geo, mat);
  scene.add(line);
  tracers.push({ line, life: 0.28 });
}

const nodeBadge = document.getElementById("node-badge");
const hintStrip = document.getElementById("hint-strip");
const freezeBanner = document.getElementById("freeze-banner");
const barkBox = document.getElementById("bark-box");
const barkLine = document.getElementById("bark-line");
const endModal = document.getElementById("end-modal");
const endTitle = document.getElementById("end-title");
const endDesc = document.getElementById("end-desc");
const btnTactical = document.getElementById("btn-tactical");

function setHint(msg) { hintStrip.textContent = msg; }

function updatePartyVisibility() {
  companions.forEach((c, i) => {
    c.active = i < partySize;
    c.unit.group.visible = c.active;
  });
}

function updateNodeBadge() {
  const nd = NODES[player.row];
  nodeBadge.textContent = player.row + "/8 · " + nd.name;
}

function resetLevel() {
  gameOver = false;
  freezeTimer = 1.5;
  freezeBanner.classList.remove("hidden");
  endModal.classList.add("hidden");
  barkBox.classList.add("hidden");
  panOffset.set(0, 0);

  player.row = 0;
  player.lane = 2;
  player.targetX = LANE_X[2];
  player.targetZ = ROW_Z[0];
  player.moving = false;
  player.meleeTimer = 0;
  player.unit.group.position.set(LANE_X[2], 0, ROW_Z[0]);
  player.unit.setAnim("idle_e", false, 5);

  companions.forEach((c) => {
    c.row = 0;
    c.inCombat = false;
    c.moving = false;
    c.meleeTimer = 0;
    c.targetX = LANE_X[c.lane];
    c.targetZ = ROW_Z[0];
    c.unit.group.position.set(LANE_X[c.lane], 0, ROW_Z[0]);
    c.unit.setAnim("idle_e", false, 5);
    c.unit.setBadge(c.name + " (" + LANE_NAMES[c.lane] + ")");
  });

  guards.forEach((g) => {
    g.wpIdx = 0;
    g.x = g.waypoints[0].x;
    g.z = g.waypoints[0].z;
    g.angle = 0;
    g.state = "unaware";
    g.detect = 0;
    g.searchTimer = 0;
    g.hp = 2;
    g.stunTimer = 0;
    g.unit.group.position.set(g.x, 0, g.z);
    g.unit.group.visible = true;
    g.cone.mesh.visible = true;
    g.unit.setAnim("idle_e", false, 5);
    g.unit.setBadge(g.name);
  });

  updatePartyVisibility();
  updateNodeBadge();
  setHint("Select a card, then tap a glowing node to advance. Tap Märta to talk.");
}

document.querySelectorAll(".seg-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    partySize = Number(btn.dataset.party);
    document.querySelectorAll(".seg-btn").forEach(b => b.classList.toggle("active", b === btn));
    updatePartyVisibility();
    setHint("Party size set to " + partySize + " companion" + (partySize > 1 ? "s" : "") + " on parallel lanes.");
  });
});

document.querySelectorAll(".card-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedCard = btn.dataset.card;
    document.querySelectorAll(".card-btn").forEach(b => b.classList.toggle("active", b === btn));
    if (selectedCard === "melee") {
      tryCombatAction("melee");
    } else if (selectedCard === "ranged") {
      tryCombatAction("ranged");
    } else if (selectedCard === "sneak") {
      setHint("Sneak: quiet (0 noise), 0.5× visibility. Tap next node forward or an adjacent ally lane.");
    } else if (selectedCard === "adv") {
      setHint("Advance: fast move, 1.4× visibility. Tap next node forward.");
    } else if (selectedCard === "retreat") {
      setHint("Retreat: step back one node safely (0.8× visibility).");
    }
  });
});

btnTactical.addEventListener("click", () => {
  tacticalMode = !tacticalMode;
  btnTactical.setAttribute("aria-pressed", String(tacticalMode));
  const allUnits = [player.unit, villager.unit, ...companions.map(c => c.unit), ...guards.map(g => g.unit)];
  allUnits.forEach(u => {
    u.spriteMesh.visible = !tacticalMode;
    u.iconMesh.visible = tacticalMode;
  });
  setHint(tacticalMode ? "Tactical View: round icons & lane overview." : "3D HD-2D View: 2.5D storybook sprites.");
});

document.getElementById("btn-reset").addEventListener("click", resetLevel);
document.getElementById("btn-again").addEventListener("click", resetLevel);
document.getElementById("bark-close").addEventListener("click", () => barkBox.classList.add("hidden"));

function tryCombatAction(mode) {
  if (gameOver) return;
  const maxLaneDist = mode === "melee" ? 1 : 2;
  const maxZDist = mode === "melee" ? 5.2 : 8.5;

  let best = null;
  let bestDist = Infinity;
  for (const g of guards) {
    if (g.state === "stunned") continue;
    const dx = Math.abs(g.x - player.unit.group.position.x);
    const dz = Math.abs(g.z - player.unit.group.position.z);
    const laneGap = Math.round(dx / 3.8);
    if (laneGap <= maxLaneDist && dz <= maxZDist) {
      const d = Math.hypot(dx, dz);
      if (d < bestDist) { bestDist = d; best = g; }
    }
  }

  if (!best) {
    setHint(mode === "melee"
      ? "Melee needs a guard within 1 lane (step onto an ally lane to assist!)."
      : "Ranged reaches up to 2 lanes away along the same line — move closer first.");
    return;
  }

  const flip = best.x < player.unit.group.position.x;
  player.meleeTimer = 0.65;
  player.unit.setAnim("melee_e", flip, 8);
  if (mode === "ranged") {
    spawnTracer(player.unit.group.position.x, player.unit.group.position.z, best.x, best.z);
  }

  const dmg = CARDS[mode].damage;
  best.hp -= dmg;
  if (best.hp <= 0) {
    best.state = "stunned";
    best.stunTimer = 9.0;
    best.detect = 0;
    best.cone.mesh.visible = false;
    best.unit.setBadge(best.name + " (Down)", "rgba(75,65,55,0.85)");
    best.unit.setAnim("idle_e", false, 2);
    companions.forEach(c => { c.inCombat = false; });
    setHint((mode === "melee" ? "Crowbar strike" : "Ranged shot") + " neutralized " + best.name + "!");
  } else {
    best.state = "alarmed";
    best.detect = 1.0;
    best.unit.setBadge(best.name + " (" + best.hp + " HP)", "rgba(166,61,50,0.92)");
    setHint((mode === "melee" ? "Crowbar" : "Ranged") + " hit " + best.name + " (" + best.hp + " HP left)!");
  }
}

function isReachableNode(row, lane) {
  if (gameOver || player.moving) return false;
  if (selectedCard === "sneak" || selectedCard === "adv") {
    if (row === player.row + 1 && (lane === player.lane || lane === player.homeLane)) return true;
    if (row === player.row && Math.abs(lane - player.lane) === 1) return true;
  } else if (selectedCard === "retreat") {
    if (row === player.row - 1 && (lane === player.lane || lane === player.homeLane)) return true;
    if (row === player.row && lane === player.homeLane && player.lane !== player.homeLane) return true;
  }
  return false;
}

function commandMove(row, lane) {
  const card = CARDS[selectedCard] || CARDS.sneak;
  const rowDelta = row - player.row;
  player.row = row;
  player.lane = lane;
  player.targetX = LANE_X[lane];
  player.targetZ = ROW_Z[row];
  player.moving = true;
  player.moveCard = selectedCard;

  if (rowDelta !== 0) {
    companions.forEach(c => {
      if (!c.active) return;
      const nextR = Math.max(0, Math.min(NODES.length - 1, c.row + rowDelta));
      c.row = nextR;
      c.targetX = LANE_X[c.lane];
      c.targetZ = ROW_Z[nextR];
      c.moving = true;
    });
  }

  if (card.noise > 0) {
    guards.forEach(g => {
      if (g.state === "stunned") return;
      const d = Math.hypot(g.x - player.targetX, g.z - player.targetZ);
      if (d <= card.noise) {
        g.detect = Math.min(1, g.detect + 0.35);
        if (g.detect >= 0.3 && g.state === "unaware") {
          g.state = "suspicious";
          g.angle = Math.atan2(player.targetZ - g.z, player.targetX - g.x);
        }
      }
    });
  }

  updateNodeBadge();
  if (lane !== player.homeLane && rowDelta === 0) {
    setHint("Astrid stepped onto " + LANE_NAMES[lane] + " to assist! Use Melee or step back.");
  } else {
    setHint(card.label + " to " + NODES[row].name + " — party mirroring on parallel lanes.");
  }
}

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downPos = null;
let dragging = false;

canvasEl.addEventListener("pointerdown", (e) => {
  downPos = { x: e.clientX, y: e.clientY };
  dragging = false;
});

canvasEl.addEventListener("pointermove", (e) => {
  if (!downPos) return;
  const dx = e.clientX - downPos.x;
  const dy = e.clientY - downPos.y;
  if (Math.hypot(dx, dy) > 10) dragging = true;
  if (dragging) {
    panOffset.x = THREE.MathUtils.clamp(panOffset.x - dx * 0.02, -6, 6);
    panOffset.y = THREE.MathUtils.clamp(panOffset.y - dy * 0.02, -8, 8);
    downPos = { x: e.clientX, y: e.clientY };
  }
});

canvasEl.addEventListener("pointerup", (e) => {
  if (!downPos) return;
  const wasDrag = dragging;
  downPos = null;
  dragging = false;
  if (wasDrag) return;

  const rect = canvasEl.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  const vilHits = raycaster.intersectObjects([villager.unit.spriteMesh, villager.unit.iconMesh]);
  if (vilHits.length > 0) {
    villager.talkTimer = 3.2;
    villager.unit.setAnim("talk_e", false, 6);
    barkLine.textContent = villager.barks[villager.barkIdx % villager.barks.length];
    villager.barkIdx++;
    barkBox.classList.remove("hidden");
    setHint("Talking to Märta (Småbyn Villager).");
    return;
  }

  const hitTargets = nodeMeshes.map(n => n.hit);
  const hits = raycaster.intersectObjects(hitTargets);
  if (hits.length > 0) {
    const { row, lane } = hits[0].object.userData;
    if (isReachableNode(row, lane)) {
      commandMove(row, lane);
    } else {
      setHint("Tap a highlighted blue/amber ring to move, or switch card.");
    }
  }
});

function resizeRenderer() {
  const w = viewportEl.clientWidth || 320;
  const h = viewportEl.clientHeight || 240;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resizeRenderer).observe(viewportEl);
resizeRenderer();

let lastTime = performance.now();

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
    } else if (Math.abs(dz) > Math.abs(dx)) {
      entity.unit.setAnim(dz < 0 ? "walk_n" : "walk_s", false, 8);
    } else {
      entity.unit.setAnim("walk_e", dx < 0, 8);
    }
  } else {
    pos.x = entity.targetX;
    pos.z = entity.targetZ;
    entity.moving = false;
    if (NODES[entity.row] && NODES[entity.row].cover) {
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
  if (d > 8.6) return false;
  const a = Math.atan2(dz, dx);
  let diff = a - g.angle;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  if (Math.abs(diff) > Math.PI / 6) return false;
  return hasLineOfSight(g.x, g.z, px, pz);
}

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (freezeTimer > 0) {
    freezeTimer -= dt;
    if (freezeTimer <= 0) freezeBanner.classList.add("hidden");
  }

  if (!gameOver) {
    const moveSpeed = (CARDS[player.moveCard] || CARDS.sneak).speed;
    const animMode = (CARDS[player.moveCard] || CARDS.sneak).anim;
    if (player.meleeTimer > 0) {
      player.meleeTimer -= dt;
      if (player.meleeTimer <= 0) player.unit.setAnim("idle_e", false, 5);
    } else if (player.moving) {
      updateUnitMove(player, moveSpeed, animMode, dt);
    }

    companions.forEach(c => {
      if (!c.active) return;
      if (c.moving) updateUnitMove(c, moveSpeed, animMode, dt);
    });

    if (!player.moving && NODES[player.row].isExit) {
      gameOver = true;
      endTitle.textContent = "Loading Bay Reached!";
      endDesc.textContent = "Astrid and " + partySize + " companion" + (partySize > 1 ? "s" : "") + " slipped through H1 Corner Store safely.";
      endModal.classList.remove("hidden");
    }
  }

  if (villager.talkTimer > 0) {
    villager.talkTimer -= dt;
    if (villager.talkTimer <= 0) villager.unit.setAnim("idle_e", false, 4);
  }

  const cardVis = (CARDS[player.moveCard] || CARDS.sneak).vis;
  const partyEntities = [player, ...companions.filter(c => c.active)];

  for (const g of guards) {
    if (g.state === "stunned") {
      g.stunTimer -= dt;
      if (g.stunTimer <= 0) {
        g.state = "unaware";
        g.hp = 2;
        g.cone.mesh.visible = true;
        g.unit.setBadge(g.name);
      }
      g.unit.tickAnim(dt);
      continue;
    }

    if (freezeTimer <= 0 && !gameOver) {
      let spotted = null;
      let minDist = Infinity;
      for (const ent of partyEntities) {
        const p = ent.unit.group.position;
        if (isPointInGuardCone(p.x, p.z, g)) {
          const coverMul = (NODES[ent.row].cover && !ent.moving) ? 0.35 : 1.0;
          const d = Math.hypot(p.x - g.x, p.z - g.z);
          if (d < minDist && coverMul > 0.3) {
            minDist = d;
            spotted = { ent, coverMul, d };
          }
        }
      }

      if (spotted) {
        const rate = THREE.MathUtils.lerp(2.0, 0.5, Math.min(1, spotted.d / 8.6)) * cardVis * spotted.coverMul;
        g.detect = Math.min(1.0, g.detect + rate * dt);
        if (g.detect >= 1.0) {
          g.state = "alarmed";
          g.searchTimer = 3.0;
        } else if (g.detect >= 0.3) {
          g.state = "suspicious";
          g.searchTimer = 2.0;
        }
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
        const dx = wp.x - g.x, dz = wp.z - g.z;
        const d = Math.hypot(dx, dz);
        if (d < 0.25) {
          g.wpIdx = (g.wpIdx + 1) % g.waypoints.length;
        } else {
          const spd = 2.1;
          g.x += (dx / d) * spd * dt;
          g.z += (dz / d) * spd * dt;
          g.angle = Math.atan2(dz, dx);
          if (Math.abs(dz) > Math.abs(dx)) {
            g.unit.setAnim(dz < 0 ? "walk_n" : "walk_s", false, 6);
          } else {
            g.unit.setAnim("walk_e", dx < 0, 6);
          }
        }
        g.unit.setBadge(g.name);
      } else if (g.state === "suspicious") {
        g.unit.setAnim("suspicious_e", Math.cos(g.angle) < 0, 5);
        g.unit.setBadge(g.name + " ? " + Math.round(g.detect * 100) + "%", "rgba(184,124,42,0.92)");
      } else if (g.state === "alarmed") {
        let target = player;
        let td = Infinity;
        for (const ent of partyEntities) {
          const d = Math.hypot(ent.unit.group.position.x - g.x, ent.unit.group.position.z - g.z);
          if (d < td) { td = d; target = ent; }
        }
        const tx = target.unit.group.position.x, tz = target.unit.group.position.z;
        const dx = tx - g.x, dz = tz - g.z;
        const d = Math.hypot(dx, dz);
        if (d > 1.05) {
          const spd = 3.2;
          g.x += (dx / d) * spd * dt;
          g.z += (dz / d) * spd * dt;
        } else {
          if (target === player) {
            gameOver = true;
            endTitle.textContent = "Spotted by Militia!";
            endDesc.textContent = g.name + " caught Astrid. Use Sneak, cover nodes, or Melee/Ranged to clear the way.";
            endModal.classList.remove("hidden");
          } else {
            target.inCombat = true;
            target.unit.setBadge(target.name + " · HELP!", "rgba(166,61,50,0.94)");
            setHint(target.name + " is engaged by " + g.name + "! Tap Melee (adjacent lane) or Ranged (2 lanes)!");
          }
        }
        g.angle = Math.atan2(dz, dx);
        g.unit.setAnim("alarmed_e", Math.cos(g.angle) < 0, 8);
        g.unit.setBadge(g.name + " ! ALARM", "rgba(166,61,50,0.94)");
      }
    }

    g.unit.group.position.set(g.x, 0, g.z);
    updateViewCone(g.cone, g.x, g.z, g.angle, 8.6, Math.PI / 6, g.state);
    g.unit.tickAnim(dt);
  }

  player.unit.tickAnim(dt);
  villager.unit.tickAnim(dt);
  companions.forEach(c => { if (c.active) c.unit.tickAnim(dt); });

  const pulse = 0.65 + 0.3 * Math.sin(now * 0.006);
  for (const n of nodeMeshes) {
    const reach = isReachableNode(n.row, n.lane);
    if (reach) {
      const seen = guards.some(g => isPointInGuardCone(LANE_X[n.lane], ROW_Z[n.row], g));
      n.ring.material.color.setHex(seen ? 0xe07b26 : 0x2b82c9);
      n.ring.material.opacity = pulse;
      n.ring.scale.setScalar(1.18);
    } else if (NODES[n.row].isExit && n.lane === 2) {
      n.ring.material.color.setHex(0x3b9b6e);
      n.ring.material.opacity = 0.85;
      n.ring.scale.setScalar(1.15);
    } else {
      n.ring.material.color.setHex(NODES[n.row].cover ? 0x4b7d6f : 0x6f5b43);
      n.ring.material.opacity = n.lane === player.lane ? 0.35 : 0.16;
      n.ring.scale.setScalar(0.85);
    }
  }

  for (let i = tracers.length - 1; i >= 0; i--) {
    tracers[i].life -= dt;
    tracers[i].line.material.opacity = Math.max(0, tracers[i].life / 0.28);
    if (tracers[i].life <= 0) {
      scene.remove(tracers[i].line);
      tracers.splice(i, 1);
    }
  }

  const focusX = player.unit.group.position.x * 0.35 + panOffset.x;
  const focusZ = THREE.MathUtils.clamp(player.unit.group.position.z - 2.0 + panOffset.y, -15, 14);
  const desiredPos = tacticalMode
    ? new THREE.Vector3(focusX * 0.5, 34, focusZ + 2.5)
    : new THREE.Vector3(focusX, 15.5, focusZ + 14.5);
  camera.position.lerp(desiredPos, Math.min(1, dt * 6));
  camera.lookAt(focusX, 0.4, focusZ);

  const allSprites = [player.unit, villager.unit, ...companions.map(c => c.unit), ...guards.map(g => g.unit)];
  for (const u of allSprites) {
    u.spriteMesh.lookAt(camera.position.x, u.spriteMesh.position.y + 1.0, camera.position.z);
  }

  renderer.render(scene, camera);
}

resetLevel();
requestAnimationFrame(animate);
