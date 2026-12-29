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
const STORAGE_KEY = "solstorm_levels_v62";
const STARTER_DECK = ["adv", "sneak", "adv", "sneak", "retreat", "hunker", "crowbar", "knife", "shoot", "distract", "bandage", "rest"];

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
  adv:       { id: "adv",       cost: 2, name: "Advance",    meta: "1–2 paths",      target: "move", hops: 2, speed: 6.2, noise: 7,  sneak: false, run: true, art: "boot",    tint: "#e9d7b0" },
  sneak:     { id: "sneak",     cost: 1, name: "Sneak",      meta: "1 path · quiet", target: "move", hops: 1, speed: 3.2, noise: 0,  sneak: true,  art: "sneak",   tint: "#d9e2cf" },
  retreat:   { id: "retreat",   cost: 1, name: "Retreat",    meta: "1 path back",    target: "move", hops: 1, speed: 4.4, noise: 2,  sneak: false, art: "retreat", tint: "#e6dcc4" },
  sprint:    { id: "sprint",    cost: 3, name: "Sprint",     meta: "up to 3 paths",  target: "move", hops: 3, speed: 7.6, noise: 10, sneak: false, run: true, art: "sprint",  tint: "#f0d3a8" },
  quietstep: { id: "quietstep", cost: 1, name: "Quiet Step", meta: "1–2 · silent",   target: "move", hops: 2, speed: 3.8, noise: 0,  sneak: true,  art: "quiet",   tint: "#d6e0d8" },
  hunker:    { id: "hunker",    cost: 0, name: "Hunker",     meta: "hide 4 s",       target: "self", art: "shield",  tint: "#e8d9b4" },
  crowbar:   { id: "crowbar",   cost: 2, name: "Crowbar",    meta: "1 step · 3 dmg", target: "guard", range: 1, dmg: 3, noise: 4, anim: "crowbar_e", art: "crowbar", tint: "#ecd0c4" },
  knife:     { id: "knife",     cost: 1, name: "Knife",      meta: "1 step · 2 quiet", target: "guard", range: 1, dmg: 2, noise: 2, anim: "knife_e", art: "knife", tint: "#e8d4cc" },
  shoot:     { id: "shoot",     cost: 2, name: "Shoot",      meta: "pistol · 3 dmg", target: "guard", range: 3, dmg: 3, noise: 18, ranged: true, ammo: true, anim: "shoot_e", art: "pistol", tint: "#e4d2c8" },
  melee:     { id: "melee",     cost: 2, name: "Melee",      meta: "guard · 2 dmg",  target: "guard", range: 1, dmg: 2, noise: 4, anim: "crowbar_e", art: "crowbar", tint: "#ecd0c4" },
  ranged:    { id: "ranged",    cost: 1, name: "Ranged",     meta: "2 paths · 1 dmg",target: "guard", range: 2, dmg: 1, noise: 14, ranged: true, anim: "shoot_e", art: "bottle",  tint: "#e4d2c8" },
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
function getMaxHp() { return 6 + (saveState.maxHpBonus || 0); }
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
  dk1: [41.8, 1.0, "Loading Dock"], dk2: [46.6, 1.0, "Loading Dock"], dkN: [44.0, -8.0, "Loading Dock"], dkS: [44.0, 8.5, "Loading Dock"],
  dkRoof: [47.5, -8.5, "Loading Dock · Roof"],
  // Cold room (north of the stockroom)
  cr1: [33.0, -12.5, "Cold Room"], cr2: [37.2, -12.5, "Cold Room"],
  // Shelf tops (climbable lookouts)
  shTop1: [9.5, -2.4, "Shelf Top"], shTop2: [9.5, 4.9, "Shelf Top"],
  // Back yard
  yd1: [53.5, 1.0, "Back Yard"], ydN: [57.5, -7.0, "Back Yard"], ydS: [57.5, 8.5, "Back Yard"],
  yd2: [62.0, 1.0, "Back Yard"], ydN2: [63.0, -7.0, "Back Yard"], ydS2: [63.0, 8.5, "Back Yard"],
  exit: [67.5, 1.0, "Back Yard · Exit"],
};

// type: normal | vault | squeeze | door
const EDGES = [
  ["start","cpNW"],["start","cpSW"],["start","cpC"],
  ["cpNW","cpN"],["cpSW","cpS"],["cpN","cpC"],["cpC","cpS"],
  ["cpNW","back1"],["back1","back2"],["back2","back3"],["back3","cpNE"],
  ["cpN","cpNE"],["cpC","cpE"],["cpS","cpSE"],["cpNE","cpE"],["cpE","cpSE"],
  ["cpS","corral"],["cpSE","corral"],
  ["cpE","gate"],["cpNE","gate"],["gate","ent","door"],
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
  ["skC","dk1"],["dk1","dk2"],
  // cold room: locked door from stockroom, vent from the back corridor
  ["skN2","cr1","locked"],["cr1","cr2"],["b5","cr1","vent"],
  // loading dock sides
  ["dk1","dkN"],["dk2","dkS"],["dkN","dk2"],["cr2","dkN","door"],
  ["dkN","dkRoof","climb"],["dkRoof","ydN","climb"],
  // shelf tops
  ["n2","shTop1","climb"],["m2","shTop1","climb"],["m2","shTop2","climb"],["s2","shTop2","climb"],
  // yard
  ["dk2","yd1"],["dkS","yd1"],["yd1","ydN"],["yd1","ydS"],["ydN","ydN2","sneak"],["ydS","ydS2"],
  ["yd1","yd2"],["ydN2","yd2"],["ydS2","yd2"],["yd2","exit"],
  // noisy shortcut across the dock floor (metal grating)
  ["dkN","dkS","noisy"],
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



// Node kinds: open | half | full | loot | hide | lookout | door | locked | vent | alarm | trap
const NODE_KIND = {
  cpC: "half", cpS: "half", cpNE: "full", corral: "loot", back2: "loot", cpNW: "hide",
  gate: "door", ent: "door", vest: "half",
  prN: "half", prS: "loot", prC: "half",
  n1: "half", n3: "half", m1: "alarm", m3: "half", s1: "trap", s3: "half", s2: "hide",
  b2: "loot", b4: "vent", b0: "hide",
  ckN: "half", ckM: "full", ckS: "alarm",
  stHall: "door", stDead: "loot", st1: "hide",
  skN: "full", skC: "half", skS: "trap", skN2: "loot",
  cr1: "locked", cr2: "loot",
  shTop1: "lookout", shTop2: "lookout", dkRoof: "lookout",
  dk1: "half", dkN: "full", dkS: "loot",
  yd1: "half", ydN: "hide", ydS: "loot", ydN2: "trap", ydS2: "half", yd2: "alarm",
};

// ===== v6.1 layout: organic, winding node placement fitted to the props =====
const LAYOUT_V61 = {
  // Car park: weave around the parked cars
  start: [-36.3, 3.4], cpNW: [-36.6, -6.4], cpSW: [-35.7, 11.4],
  cpN: [-30.9, -5.4], cpC: [-31.3, 3.4], cpS: [-30.3, 10.4],
  back1: [-32.6, -13.2], back2: [-26.3, -14.6], back3: [-20.6, -13.1],
  cpNE: [-23.9, -6.6], cpE: [-24.9, 3.6], cpSE: [-23.7, 10.9],
  corral: [-30.1, 16.3], gate: [-20.7, 3.1],
  // Entrance / vestibule
  ent: [-17.0, 3.3], vest: [-14.3, 3.6], vestN: [-14.4, -3.4],
  // Produce
  prW: [-10.9, 3.3], prN: [-10.2, -3.4], prS: [-10.8, 8.9],
  prC: [-8.3, 1.7], prN2: [-6.9, -4.3], prS2: [-6.3, 8.2], prE: [-3.3, 3.5],
  // Aisles (v6.2: winding around shelf ends, pallet stacks & end-cap displays)
  n0: [-0.8, -7.7], n1: [4.5, -4.5], n2: [9.4, -7.9], n3: [14.8, -4.4], n4: [19.7, -7.6],
  m0: [-0.6, -0.4], m1: [4.6, 2.8], m2: [9.6, -0.5], m3: [14.3, 2.9], m4: [19.8, -0.4],
  s0: [-0.9, 6.9], s1: [4.4, 9.8], s2: [9.7, 6.9], s3: [14.8, 9.7], s4: [19.4, 6.9],
  // Back corridor
  b0: [-3.7, -14.3], b1: [4.2, -13.3], b2: [9.8, -14.6], b3: [14.2, -13.3], b4: [19.8, -14.6], b5: [26.3, -13.6],
  // Checkouts
  ckN: [23.6, -4.0], ckM: [23.6, 0.2], ckS: [24.9, 8.0], ckE: [27.6, 1.9],
  // Staff room
  stHall: [19.2, 13.3], st1: [23.6, 16.1], st2: [28.0, 15.0], stDead: [28.3, 18.7],
  // Stockroom
  skW: [31.7, 2.3], skN: [32.6, -5.3], skC: [35.6, 0.9], skN2: [36.8, -7.7], skS: [35.3, 6.1],
  // Dock
  dk1: [41.7, 0.4], dk2: [46.7, 1.6], dkN: [45.9, -6.2], dkS: [45.6, 7.0],
  // Cold room
  cr1: [33.1, -12.3], cr2: [37.3, -13.4],
  // Back yard
  yd1: [53.4, 1.3], ydN: [57.3, -7.3], ydS: [56.2, 7.2],
  yd2: [62.1, 0.6], ydN2: [63.1, -7.2], ydS2: [62.2, 6.3],
  exit: [67.6, 1.4],
};
for (const [id, p] of Object.entries(LAYOUT_V61)) { if (NODES[id]) { NODES[id][0] = p[0]; NODES[id][1] = p[1]; } }

// Extra props that give cover, placed beside the node that uses them.
// kind: low (half cover, can be shot over) | tall (full cover, blocks sight)
const EXTRA_PROPS = [
  // car park
  { id: "palCpC", kind: "low", type: "pallet", x: -31.3, z: 1.7 },
  { id: "palCpS", kind: "low", type: "pallet", x: -30.3, z: 12.1 },
  { id: "crateNE", kind: "tall", type: "crates", x: -22.4, z: -8.3 },
  { id: "bushNW", kind: "tall", type: "bush", x: -37.9, z: -8.0 },
  // entrance / produce
  { id: "palVest", kind: "low", type: "pallet", x: -15.9, z: 4.6 },
  { id: "palPrN", kind: "low", type: "pallet", x: -8.4, z: -3.7 },
  { id: "binB0", kind: "tall", type: "bin", x: -4.6, z: -15.7 },
  // aisles: low pallet stacks & end-cap displays that paths weave around
  { id: "palN1", kind: "low", type: "pallet", x: 4.5, z: -6.1 },
  { id: "dispN2", kind: "tall", type: "display", x: 9.4, z: -5.9 },
  { id: "palN3", kind: "low", type: "pallet", x: 14.8, z: -6.0 },
  { id: "dispM1", kind: "tall", type: "display", x: 4.6, z: 1.0 },
  { id: "palM3", kind: "low", type: "pallet", x: 14.3, z: 1.2 },
  { id: "palS3", kind: "low", type: "pallet", x: 14.8, z: 8.1 },
  { id: "dispS2", kind: "tall", type: "display", x: 9.7, z: 8.6 },
  { id: "dispSt1", kind: "tall", type: "display", x: 22.4, z: 17.3 },
  // checkouts
  { id: "palCkN", kind: "low", type: "pallet", x: 23.6, z: -5.5 },
  { id: "dispCkM", kind: "tall", type: "display", x: 22.3, z: 1.3 },
  // stockroom / dock
  { id: "palSkC", kind: "low", type: "pallet", x: 35.6, z: 2.5 },
  { id: "palDk1", kind: "low", type: "pallet", x: 41.7, z: -1.2 },
  // yard
  { id: "palYd1", kind: "low", type: "pallet", x: 53.4, z: 2.9 },
  { id: "binYdN", kind: "tall", type: "bin", x: 58.6, z: -8.4 },
  { id: "palYdS2", kind: "low", type: "pallet", x: 62.2, z: 7.8 },
];
// Footprints for sight blocking (tall only) and cover checks
const EXTRA_BOX = {
  pallet: [1.7, 1.2], crates: [1.85, 1.35], bush: [1.8, 1.6], bin: [1.3, 1.1], display: [1.2, 1.0],
};
for (const p of EXTRA_PROPS) {
  const [w, d] = EXTRA_BOX[p.type];
  p.box = [p.id, p.x - w / 2, p.x + w / 2, p.z - d / 2, p.z + d / 2, p.kind === "tall" ? "tallprop" : "lowprop"];
}

// Detour nodes: extra loops and side routes
const DETOUR_NODES = {
  cpDet: [-33.4, -2.9, "Car Park", "open"],
  cpDet2: [-27.3, 1.2, "Car Park", "open"],
  prDet: [-8.7, 6.9, "Produce", "open"],
  bDet: [12.0, -16.0, "Back Corridor", "open"],
  skDet: [38.0, 4.2, "Stockroom", "open"],
  dkDet: [43.0, 4.6, "Loading Dock", "open"],
  ydDet: [59.6, -2.6, "Back Yard", "open"],
  ydDet2: [65.6, 5.2, "Back Yard", "open"],
  // v6.2: store aisle end-cap detours
  aisDet1: [1.8, -6.3, "Aisles", "open"],
  aisDet2: [12.1, -6.4, "Aisles", "half"],
  aisDet3: [7.2, 1.8, "Aisles", "open"],
  aisDet4: [17.1, 8.6, "Aisles", "open"],
};
for (const [id, v] of Object.entries(DETOUR_NODES)) NODES[id] = [v[0], v[1], v[2]];
const DETOUR_EDGES = [
  ["cpNW", "cpDet"], ["cpDet", "cpC"], ["cpDet", "start"],
  ["cpC", "cpDet2"], ["cpDet2", "cpE"], ["cpDet2", "cpNE"],
  ["prS", "prDet"], ["prDet", "prS2"],
  ["b2", "bDet"], ["bDet", "b3"],
  ["skS", "skDet"], ["skDet", "skC"],
  ["dk1", "dkDet"], ["dkDet", "dkS"],
  ["ydN", "ydDet"], ["ydDet", "yd2"],
  ["ydS2", "ydDet2"], ["ydDet2", "exit"],
  ["n0", "aisDet1"], ["aisDet1", "n1"],
  ["n2", "aisDet2"], ["aisDet2", "n3"],
  ["m1", "aisDet3"], ["aisDet3", "m2"],
  ["s3", "aisDet4"], ["aisDet4", "s4"],
];
for (const e of DETOUR_EDGES) EDGES.push(e);

const RAISED = { shTop1: 2.3, shTop2: 2.3, dkRoof: 3.0 };
for (const [id, v] of Object.entries(DETOUR_NODES)) if (v[3] !== "open") NODE_KIND[id] = v[3];
const NODE_LIST = Object.entries(NODES).map(([id, v]) => ({
  id, x: v[0], z: v[1], zone: v[2], cover: 0, kind: NODE_KIND[id] || "open", y: RAISED[id] || 0,
  isExit: id === "exit", neighbors: [],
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
const LOS_BOXES = BLOCKERS.filter(b => b[5] !== "rail" && b[5] !== "checkout");
function hasLineOfSight(ax, az, bx, bz) {
  for (const b of LOS_BOXES) {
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
  if (edge.blocked) return false;
  if ((edge.type === "squeeze" || edge.type === "vent") && !(card && card.sneak)) return false;
  if (edge.type === "locked" && !hasKey) return false;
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

let hasKey = false;
const PICKUPS = [
  { id: "key",     node: "stDead", kind: "key",     name: "Cold Room Key" },
  { id: "crates",  node: "dkS",    kind: "food",    name: "Crate of Tins" },
  { id: "cold",    node: "cr2",    kind: "stamina", name: "Frozen Goods" },
  { id: "yard",    node: "ydS",    kind: "scrap",   name: "Scrap Pile" },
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
  { name: "Erik", strips: "erik" },
  { name: "Signe", strips: "signe" },
];

// ---------------------------------------------------------------------------
// Assets
// ---------------------------------------------------------------------------
const SPRITE_BASE = "./sprites/npc-sprites/";
function spriteUrl(relPath) { return relPath.startsWith("base/") ? "./sprites/" + relPath : SPRITE_BASE + relPath; }
const ENV_BASE = "./assets/env/";
const texLoader = new THREE.TextureLoader();
const ASSET_V = "6.5";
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
  t.userData.frameCount = 4;
  t.needsUpdate = true;
  loadImageRetry(spriteUrl(relPath), (img) => {
    const fc = Math.max(1, Math.round((img.naturalWidth || img.width || 1024) / 256));
    t.image = img;
    t.userData.loaded = true;
    t.userData.frameCount = fc;
    t.repeat.set(1 / fc, 1);
    t.needsUpdate = true;
    const waiters = stripWaiters.get(relPath);
    if (waiters) { for (const w of waiters) w(img, relPath, fc); stripWaiters.delete(relPath); }
  });
  texCache.set(relPath, t);
  return t;
}
function makeStripTexture(img, frameCount = null) {
  const fc = frameCount || (img && (img.naturalWidth || img.width) >= 256 ? Math.max(1, Math.round((img.naturalWidth || img.width) / 256)) : 4);
  const c = new THREE.Texture(img);
  c.colorSpace = THREE.SRGBColorSpace;
  c.magFilter = THREE.LinearFilter;
  c.minFilter = THREE.LinearFilter;
  c.generateMipmaps = false;
  c.wrapS = THREE.RepeatWrapping;
  c.wrapT = THREE.ClampToEdgeWrapping;
  c.repeat.set(1 / fc, 1);
  c.userData.frameCount = fc;
  c.needsUpdate = true;
  return c;
}
function cloneStrip(relPath) {
  const base = loadStrip(relPath);
  const fc = base.userData.loaded ? (base.userData.frameCount || 4) : 4;
  // Own Source per actor: textures cloned from the placeholder-backed base stayed blank on the GPU
  const c = makeStripTexture(base.userData.loaded ? base.image : BLANK_CANVAS, fc);
  c.userData.rel = relPath;
  c.userData.frameCount = fc;
  c.minFilter = THREE.LinearFilter;
  c.generateMipmaps = false;
  c.repeat.set(1 / fc, 1);
  c.offset.set(0, 0);
  if (!base.userData.loaded) {
    if (!stripWaiters.has(relPath)) stripWaiters.set(relPath, []);
    stripWaiters.get(relPath).push((img, rel, loadedFc) => {
      if (c.userData.rel !== rel) return;
      // a texture first uploaded as the placeholder canvas does not show the swapped-in image,
      // so give the material a brand-new texture built from the loaded image
      const fresh = makeStripTexture(img, loadedFc);
      fresh.userData.rel = rel;
      fresh.offset.x = ((c.userData.frame || 0) % fresh.userData.frameCount) / fresh.userData.frameCount;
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
    walk_n: "enemies/hog/vakt-milis/vakt-milis_walk_n.webp",
    walk_s: "enemies/hog/vakt-milis/vakt-milis_walk_s.webp",
    attack_e: "enemies/hog/vakt-milis/vakt-milis_attack_e.webp",
    hit_e: "enemies/hog/vakt-milis/vakt-milis_hit_e.webp",
    down_e: "enemies/hog/vakt-milis/vakt-milis_down_e.webp",
    icon: "icons/vakt-milis_icon.webp",
  },
  villager: {
    idle_e: "neutral/byborna/bybo-smabyn/bybo-smabyn_idle_e.webp",
    talk_e: "neutral/byborna/bybo-smabyn/bybo-smabyn_talk_e.webp",
    walk_e: "neutral/byborna/bybo-smabyn/bybo-smabyn_walk_e.webp",
    walk_n: "neutral/byborna/bybo-smabyn/bybo-smabyn_walk_n.webp",
    walk_s: "neutral/byborna/bybo-smabyn/bybo-smabyn_walk_s.webp",
    icon: "icons/bybo-smabyn_icon.webp",
  },
  // v6.2: base-builder characters (Astrid + Erik) with full per-card & combat animation strips
  basePlayer: {
    idle_e: "base/player_idle_e.webp",
    walk_e: "base/player_walk_e.webp",
    walk_n: "base/player_walk_n.webp",
    walk_s: "base/player_walk_s.webp",
    run_e: "base/player_run_e.webp",
    crowbar_e: "base/player_crowbar_e.webp",
    knife_e: "base/player_knife_e.webp",
    shoot_e: "base/player_shoot_e.webp",
    melee_e: "base/player_crowbar_e.webp",
    sneak_e: "base/player_sneak_e.webp",
    crouch_e: "base/player_crouch_e.webp",
    hit_e: "base/player_hit_e.webp",
    down_e: "base/player_down_e.webp",
    roll_e: "base/player_roll_e.webp",
    dodge_e: "base/player_dodge_e.webp",
    icon: "base/player_icon.webp",
  },
  erik: {
    idle_e: "base/erik_idle_e.webp",
    walk_e: "base/erik_walk_e.webp",
    walk_n: "base/erik_walk_n.webp",
    walk_s: "base/erik_walk_s.webp",
    run_e: "base/erik_run_e.webp",
    sneak_e: "base/erik_sneak_e.webp",
    crouch_e: "base/erik_crouch_e.webp",
    melee_e: "base/erik_melee_e.webp",
    hit_e: "base/erik_hit_e.webp",
    down_e: "base/erik_down_e.webp",
    roll_e: "base/erik_roll_e.webp",
    dodge_e: "base/erik_dodge_e.webp",
    icon: "base/erik_icon.webp",
  },
  // v6.3: Signe, the scout — second companion, own strips incl. knife melee, hit and down
  signe: {
    idle_e: "base/signe_idle_e.webp",
    walk_e: "base/signe_walk_e.webp",
    walk_n: "base/signe_walk_n.webp",
    walk_s: "base/signe_walk_s.webp",
    run_e: "base/signe_run_e.webp",
    sneak_e: "base/signe_sneak_e.webp",
    crouch_e: "base/signe_crouch_e.webp",
    melee_e: "base/signe_melee_e.webp",
    hit_e: "base/signe_hit_e.webp",
    down_e: "base/signe_down_e.webp",
    roll_e: "base/signe_roll_e.webp",
    dodge_e: "base/signe_dodge_e.webp",
    icon: "base/signe_icon.webp",
  },
};
Object.values(STRIPS).forEach(set => Object.entries(set).forEach(([k, p]) => { if (k === "icon") loadTex(spriteUrl(p)); else loadStrip(p); }));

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
scene.fog = new THREE.Fog(0xe5d8bf, 220, 460);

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
  COVER_PROPS.push({ x: cx, z: cz, r: 3.4, cover: 2, kind: "tall" });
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
  COVER_PROPS.push({ x: cx, z: cz, r: Math.max(w, d) / 2 + 2.2, cover: 2, kind: "tall" });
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
  COVER_PROPS.push({ x: cx, z: cz, r: 2.8, cover: 1, kind: "low" });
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
  COVER_PROPS.push({ x, z, r: 2.2, cover: 1, kind: "low" });
}

function buildCrates(x, z, ry = 0) {
  const g = new THREE.Group();
  g.position.set(x, 0, z); g.rotation.y = ry;
  world.add(g);
  addBox(g, 1.85, 0.18, 1.35, 0, 0.09, 0, MAT.woodDark);
  addBox(g, 0.84, 0.74, 0.84, -0.44, 0.55, -0.16, MAT.crateF, { ry: 0.06 });
  addBox(g, 0.84, 0.74, 0.84, 0.46, 0.55, 0.14, MAT.crateM, { ry: -0.09 });
  addBox(g, 0.80, 0.72, 0.80, -0.02, 1.28, -0.02, MAT.crate, { ry: 0.15 });
  COVER_PROPS.push({ x, z, r: 2.6, cover: 2, kind: "tall" });
  LOS_BOXES.push(["crates", x - 0.95, x + 0.95, z - 0.7, z + 0.7, "tallprop"]);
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
  COVER_PROPS.push({ x, z, r: 2.4, cover: 1, kind: "low" });
}

function buildFreezer(x, z) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  world.add(g);
  addBox(g, 2.35, 0.96, 1.16, 0, 0.48, 0, MAT.freezer);
  addBox(g, 2.42, 0.12, 1.22, 0, 1.02, 0, MAT.redTrim);
  addBox(g, 2.1, 0.05, 0.96, 0, 1.09, 0, MAT.glass);
  COVER_PROPS.push({ x, z, r: 2.4, cover: 1, kind: "low" });
}

function buildBirch(x, z) {
  addCyl(world, 0.22, 0.3, 3.8, 8, x, 1.9, z, MAT.birch, { ink: true });
  addBox(world, 2.2, 1.5, 2.0, x, 3.9, z, MAT.foliage, { ry: 0.3 });
  addBox(world, 1.5, 1.2, 1.5, x + 0.5, 4.5, z - 0.3, MAT.foliage2, { ry: -0.2 });
}

function buildWorld() {
  buildFloor("ground-carpark.webp", -42, -18.3, -19.5, 22.5, 5, 8);
  buildFloor("ground-store.webp", -18.3, 39.4, -17.0, 20.2, 11, 7);
  buildFloor("ground-dock.webp", 39.4, 51.5, -19.5, 22.5, 3, 8);
  buildFloor("ground-carpark.webp", 51.5, 74, -19.5, 22.5, 5, 8);
  // outside border ground
  buildFloor("ground-carpark.webp", -42, 74, -24, -19.5, 22, 1);
  buildFloor("ground-carpark.webp", -42, 74, 20.2, 27, 22, 1.4);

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
  // Cold room: pale tiled floor patch + frosty crates
  {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 6.2), new THREE.MeshBasicMaterial({ color: 0xcfe0e4, transparent: true, opacity: 0.72, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(35.2, 0.012, -12.6); scene.add(m);
  }
  buildCrates(37.6, -15.2, 0.1);
  // Raised lookout platforms: shelf tops and dock roof
  for (const id of Object.keys(RAISED)) {
    const n = NODE_BY_ID.get(id);
    const h = RAISED[id];
    if (id === "dkRoof") {
      addBox(world, 6.5, h, 5.2, n.x, h / 2, n.z, MAT.wood, { ink: true });
      addBox(world, 6.9, 0.18, 5.6, n.x, h + 0.05, n.z, MAT.brick);
    } else {
      addBox(world, 5.6, 0.16, 1.5, n.x, h, n.z, MAT.wood, { ink: true });
    }
    // ladder
    addBox(world, 0.12, h, 0.12, n.x - 0.7, h / 2, n.z + 1.1, MAT.wood);
    addBox(world, 0.12, h, 0.12, n.x + 0.7, h / 2, n.z + 1.1, MAT.wood);
    for (let y = 0.4; y < h; y += 0.45) addBox(world, 1.5, 0.08, 0.08, n.x, y, n.z + 1.1, MAT.wood);
  }
  // Back yard: fence, bins, pallets, birches
  addBox(world, 0.25, 1.6, 40, 72.5, 0.8, 1.5, MAT.wood, { ink: true });
  addBox(world, 21, 1.6, 0.25, 62, 0.8, -18.6, MAT.wood, { ink: true });
  addBox(world, 21, 1.6, 0.25, 62, 0.8, 21.4, MAT.wood, { ink: true });
  buildCrates(55.5, -3.2, 0.2);
  buildCrates(60.5, 4.6, -0.15);
  buildCrates(64.5, -3.5, 0.3);
  buildTrolley(54.5, 6.5, 0.4);
  [[68, -14], [70, 15], [58, -15.5]].forEach(([x, z]) => buildBirch(x, z));

  const moreLabels = [["KYLRUM", 35.2, -15.6], ["BAKGÅRD", 60, -12.5], ["TAK", 47.5, -11.6]];
  for (const [text, x, z] of moreLabels) {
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

  // v6.1: extra cover props placed beside their cover nodes
  for (const p of EXTRA_PROPS) {
    const g = new THREE.Group();
    g.position.set(p.x, 0, p.z);
    world.add(g);
    if (p.type === "pallet") {
      addBox(g, 1.7, 0.14, 1.2, 0, 0.07, 0, MAT.woodDark);
      addBox(g, 0.78, 0.62, 0.7, -0.4, 0.45, 0, MAT.crate, { ry: 0.05 });
      addBox(g, 0.74, 0.58, 0.66, 0.42, 0.43, 0.05, MAT.crateF, { ry: -0.08 });
      addBox(g, 1.5, 0.22, 1.0, 0, 0.87, 0, MAT.sack || MAT.crateM, { ry: 0.03 });
      COVER_PROPS.push({ x: p.x, z: p.z, r: 2.3, cover: 1, kind: "low", id: p.id });
    } else if (p.type === "crates") {
      buildCrates(p.x, p.z, 0.1);
    } else if (p.type === "display") {
      addBox(g, 1.2, 2.05, 1.0, 0, 1.02, 0, MAT.shelfSide);
      addBox(g, 1.3, 0.1, 1.1, 0, 2.08, 0, MAT.sage);
      for (let i = 0; i < 3; i++) addBox(g, 1.1, 0.06, 0.9, 0, 0.55 + i * 0.55, 0.06, MAT.woodDark);
      for (let i = 0; i < 4; i++) addBox(g, 0.26, 0.3, 0.26, -0.4 + (i % 2) * 0.5, 0.74 + Math.floor(i / 2) * 0.55, 0.1, MAT.jarColors[i % MAT.jarColors.length], { ry: i * 0.3 });
      COVER_PROPS.push({ x: p.x, z: p.z, r: 2.3, cover: 2, kind: "tall", id: p.id });
    } else if (p.type === "bin") {
      addBox(g, 1.3, 1.35, 1.1, 0, 0.68, 0, MAT.sage, { ry: 0.06 });
      addBox(g, 1.4, 0.12, 1.2, 0, 1.4, 0, MAT.woodDark, { rz: 0.05 });
      COVER_PROPS.push({ x: p.x, z: p.z, r: 2.3, cover: 2, kind: "tall", id: p.id });
    } else if (p.type === "bush") {
      addBox(g, 1.8, 1.5, 1.6, 0, 0.85, 0, MAT.foliage, { ry: 0.25 });
      addBox(g, 1.2, 0.9, 1.1, 0.3, 1.7, -0.1, MAT.foliage2, { ry: -0.3 });
      COVER_PROPS.push({ x: p.x, z: p.z, r: 2.4, cover: 2, kind: "tall", id: p.id });
    }
    if (p.kind === "tall") LOS_BOXES.push(p.box);
  }
  computeCover();
  for (const n of NODE_LIST) {
    if (n.kind === "full" || n.kind === "hide") n.cover = 2;
    else if (n.kind === "half") n.cover = Math.max(n.cover, 1);
  }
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
// Hand-painted node markers (ink outline, watercolour fill, small type icon)
const KIND_STYLE = {
  open:    { fill: "#f3e6c4", ink: "#3b2718", label: "" },
  half:    { fill: "#e6d3a0", ink: "#3b2718", label: "half cover" },
  full:    { fill: "#c9d6b4", ink: "#2f4a2a", label: "full cover" },
  loot:    { fill: "#f2cf6e", ink: "#6b4a12", label: "loot" },
  hide:    { fill: "#b9c7a8", ink: "#2c4030", label: "hiding spot" },
  lookout: { fill: "#bcd3df", ink: "#23485a", label: "lookout" },
  door:    { fill: "#d9b48a", ink: "#4a2f1a", label: "door" },
  locked:  { fill: "#c9a27a", ink: "#4a2f1a", label: "locked door" },
  vent:    { fill: "#cfd6cf", ink: "#34403a", label: "vent" },
  alarm:   { fill: "#e8a08a", ink: "#6e2418", label: "alarm" },
  trap:    { fill: "#d8c3e0", ink: "#4a2c55", label: "trap slot" },
};
const markerTexCache = new Map();
function markerTexture(kind, exit = false) {
  const key = kind + (exit ? ":exit" : "");
  if (markerTexCache.has(key)) return markerTexCache.get(key);
  const S = 160;
  const c = document.createElement("canvas");
  c.width = S; c.height = S;
  const ctx = c.getContext("2d");
  const st = exit ? { fill: "#8fd0a0", ink: "#1f5a38" } : (KIND_STYLE[kind] || KIND_STYLE.open);
  const cx = S / 2, cy = S / 2, R = 62;
  // watercolour blob with slightly wobbly ink outline
  const wob = (a) => R + Math.sin(a * 3 + kind.length) * 2.2 + Math.cos(a * 5) * 1.4;
  ctx.beginPath();
  for (let i = 0; i <= 48; i++) { const a = (i / 48) * Math.PI * 2; const r = wob(a); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
  ctx.closePath();
  const g = ctx.createRadialGradient(cx - 14, cy - 16, 6, cx, cy, R + 4);
  g.addColorStop(0, "#fffaf0");
  g.addColorStop(0.45, st.fill);
  g.addColorStop(1, st.fill);
  ctx.fillStyle = g; ctx.fill();
  // wash blotches
  ctx.save(); ctx.clip();
  for (let i = 0; i < 7; i++) {
    const x = cx + Math.cos(i * 2.1) * 30, y = cy + Math.sin(i * 1.7) * 28;
    const bg = ctx.createRadialGradient(x, y, 1, x, y, 22);
    bg.addColorStop(0, "rgba(90,60,30,0.13)"); bg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, S, S);
  }
  ctx.restore();
  ctx.lineWidth = 6; ctx.strokeStyle = st.ink; ctx.lineJoin = "round"; ctx.stroke();
  ctx.lineWidth = 2; ctx.strokeStyle = "rgba(255,250,236,0.7)";
  ctx.beginPath(); ctx.arc(cx, cy, R - 9, 0, Math.PI * 2); ctx.stroke();

  // icon: bold, readable symbols per node type (v6.1)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = st.ink; ctx.fillStyle = st.ink; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round";
  const brickLines = (x, y, w, h) => {
    ctx.save(); ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w * 0.5, y); ctx.lineTo(x + w * 0.5, y + h / 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + w * 0.25, y + h / 2); ctx.lineTo(x + w * 0.25, y + h); ctx.moveTo(x + w * 0.75, y + h / 2); ctx.lineTo(x + w * 0.75, y + h); ctx.stroke();
    ctx.restore();
  };
  if (exit) {
    ctx.beginPath(); ctx.moveTo(-16, 14); ctx.lineTo(-16, -18); ctx.lineTo(16, -10); ctx.lineTo(-16, -2); ctx.stroke();
  } else if (kind === "half") {
    // low wall / crate: short wall with brick courses, arrow ducking behind
    ctx.fillStyle = "#c9955a"; ctx.fillRect(-30, -4, 60, 26); ctx.strokeRect(-30, -4, 60, 26);
    brickLines(-30, -4, 60, 26);
    ctx.fillStyle = "#3b2718";
    ctx.beginPath(); ctx.arc(0, -16, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-11, -6); ctx.quadraticCurveTo(0, -14, 11, -6); ctx.lineTo(11, -4); ctx.lineTo(-11, -4); ctx.closePath(); ctx.fill();
  } else if (kind === "full") {
    // tall wall: high brick wall reaching the top of the disc
    ctx.fillStyle = "#6f8a62"; ctx.fillRect(-26, -34, 52, 62); ctx.strokeRect(-26, -34, 52, 62);
    ctx.save(); ctx.lineWidth = 2.5;
    for (let y = -20; y < 28; y += 14) { ctx.beginPath(); ctx.moveTo(-26, y); ctx.lineTo(26, y); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -20); ctx.moveTo(-13, -20); ctx.lineTo(-13, -6); ctx.moveTo(13, -20); ctx.lineTo(13, -6); ctx.moveTo(0, -6); ctx.lineTo(0, 8); ctx.moveTo(-13, 8); ctx.lineTo(-13, 22); ctx.moveTo(13, 8); ctx.lineTo(13, 22); ctx.stroke();
    ctx.restore();
  } else if (kind === "loot") {
    // sack / bag with tied top
    ctx.fillStyle = "#c8923e";
    ctx.beginPath(); ctx.moveTo(-10, -14); ctx.quadraticCurveTo(-30, 0, -24, 22); ctx.quadraticCurveTo(0, 32, 24, 22); ctx.quadraticCurveTo(30, 0, 10, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e6c27a";
    ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(-18, -28); ctx.lineTo(-4, -22); ctx.lineTo(2, -30); ctx.lineTo(8, -22); ctx.lineTo(18, -27); ctx.lineTo(12, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#6b4a12"; ctx.font = "700 22px Georgia, serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("$", 0, 8);
  } else if (kind === "hide") {
    // bush
    ctx.fillStyle = "#5f8a4e";
    ctx.beginPath(); ctx.arc(-15, 4, 14, 0, Math.PI * 2); ctx.arc(15, 4, 14, 0, Math.PI * 2); ctx.arc(0, -10, 17, 0, Math.PI * 2); ctx.arc(0, 8, 18, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-15, 4, 14, Math.PI * 0.6, Math.PI * 1.4); ctx.stroke();
    ctx.beginPath(); ctx.arc(15, 4, 14, Math.PI * 1.6, Math.PI * 0.4); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -10, 17, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    ctx.strokeStyle = "#3e5a30"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-8, 6); ctx.lineTo(-12, 16); ctx.moveTo(6, 2); ctx.lineTo(10, 14); ctx.stroke();
  } else if (kind === "lookout") {
    ctx.beginPath(); ctx.moveTo(-30, 2); ctx.quadraticCurveTo(0, -26, 30, 2); ctx.quadraticCurveTo(0, 28, -30, 2); ctx.closePath();
    ctx.fillStyle = "#f7efd8"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3d6f86"; ctx.beginPath(); ctx.arc(0, 2, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1d2a30"; ctx.beginPath(); ctx.arc(0, 2, 4.5, 0, Math.PI * 2); ctx.fill();
  } else if (kind === "door" || kind === "locked") {
    ctx.fillStyle = "#b0895c"; ctx.fillRect(-17, -28, 34, 54); ctx.strokeRect(-17, -28, 34, 54);
    ctx.strokeStyle = "#6e4c2a"; ctx.lineWidth = 2.5; ctx.strokeRect(-11, -22, 22, 18); ctx.strokeRect(-11, 1, 22, 19);
    ctx.strokeStyle = st.ink; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(10, 0, 3, 0, Math.PI * 2); ctx.fillStyle = st.ink; ctx.fill();
    if (kind === "locked") {
      ctx.fillStyle = "#e0b23a"; ctx.fillRect(-11, -2, 22, 17); ctx.strokeRect(-11, -2, 22, 17);
      ctx.beginPath(); ctx.arc(0, -2, 7, Math.PI, 0); ctx.stroke();
    }
  } else if (kind === "vent") {
    ctx.fillStyle = "#aeb8b0"; ctx.fillRect(-26, -19, 52, 38); ctx.strokeRect(-26, -19, 52, 38);
    ctx.lineWidth = 4;
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(-19, i * 9 + 2); ctx.lineTo(19, i * 9 - 2); ctx.stroke(); }
  } else if (kind === "alarm") {
    ctx.fillStyle = "#c9432f";
    ctx.beginPath(); ctx.moveTo(-20, 13); ctx.quadraticCurveTo(-18, -20, 0, -22); ctx.quadraticCurveTo(18, -20, 20, 13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(-25, 13, 50, 7); ctx.strokeRect(-25, 13, 50, 7);
    ctx.beginPath(); ctx.arc(0, -27, 3, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(-28, -22); ctx.lineTo(-34, -28); ctx.moveTo(28, -22); ctx.lineTo(34, -28); ctx.stroke();
  } else if (kind === "trap") {
    // bear trap: open jaws with teeth
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 4, 24, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 4, 24, Math.PI * 0.05, Math.PI * 0.95); ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const x = -18 + i * 9;
      ctx.beginPath(); ctx.moveTo(x, -18 + Math.abs(i - 2) * 2); ctx.lineTo(x + 3, -9 + Math.abs(i - 2) * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x, 26 - Math.abs(i - 2) * 2); ctx.lineTo(x + 3, 17 - Math.abs(i - 2) * 2); ctx.stroke();
    }
    ctx.fillStyle = "#4a2c55"; ctx.beginPath(); ctx.arc(-27, 4, 4, 0, Math.PI * 2); ctx.arc(27, 4, 4, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = st.ink; ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  markerTexCache.set(key, t);
  return t;
}

function buildNodes() {
  for (const n of NODE_LIST) {
    const g = new THREE.Group();
    g.position.set(n.x, 0.06 + (n.y > 0 ? n.y + 0.02 : 0), n.z);
    const halo = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.8, 36), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = -0.02;
    halo.renderOrder = 0;
    g.add(halo);
    const marker = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 3.3), new THREE.MeshBasicMaterial({ map: markerTexture(n.kind, n.isExit), transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide }));
    marker.rotation.x = -Math.PI / 2;
    marker.position.y = -0.01;
    marker.userData.node = n;
    marker.renderOrder = 1;
    g.add(marker);
    scene.add(g);
    nodeMeshes.set(n.id, { group: g, halo, marker, ring: marker, fill: marker });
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

// v6.1: walkways curve gently (quadratic bend) so the network reads as winding paths
function edgeCurvePoints(e, samples = 12) {
  if (e.curve) return e.curve;
  const ax = e.na.x, az = e.na.z, bx = e.nb.x, bz = e.nb.z;
  const dx = bx - ax, dz = bz - az;
  const len = Math.hypot(dx, dz) || 1;
  const nx = -dz / len, nz = dx / len;
  const raised = (e.na.y || 0) > 0 || (e.nb.y || 0) > 0;
  let bend = raised ? 0 : (((e.i * 37) % 9) - 4) / 4 * Math.min(1.1, len * 0.16);
  const ctrl = (b) => [(ax + bx) / 2 + nx * b * 2, (az + bz) / 2 + nz * b * 2];
  const hits = (b) => {
    const [cx, cz] = ctrl(b);
    for (let i = 1; i < 8; i++) {
      const t = i / 8, u = 1 - t;
      const x = u * u * ax + 2 * u * t * cx + t * t * bx;
      const z = u * u * az + 2 * u * t * cz + t * t * bz;
      for (const box of BLOCKERS) if (box[5] !== "rail" && segHitsBox(x, z, x, z, box, 0.25)) return true;
    }
    return false;
  };
  if (bend && hits(bend)) bend = hits(-bend) ? 0 : -bend;
  const [cx, cz] = ctrl(bend);
  const pts = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples, u = 1 - t;
    pts.push([u * u * ax + 2 * u * t * cx + t * t * bx, u * u * az + 2 * u * t * cz + t * t * bz]);
  }
  let L = 0;
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  e.curve = pts;
  e.curveLen = L;
  return pts;
}
// position along an edge curve, t in 0..1 from node a to node b
function edgePointAt(e, t) {
  const pts = edgeCurvePoints(e);
  const f = Math.max(0, Math.min(1, t)) * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(f));
  const k = f - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
}
function edgeStrip(e, width, y) {
  const pts = edgeCurvePoints(e);
  const pos = [], uv = [], idx = [];
  let L = 0;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const q0 = pts[Math.max(0, i - 1)], q1 = pts[Math.min(pts.length - 1, i + 1)];
    let tx = q1[0] - q0[0], tz = q1[1] - q0[1];
    const tl = Math.hypot(tx, tz) || 1; tx /= tl; tz /= tl;
    if (i > 0) L += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    const nx = -tz * width / 2, nz = tx * width / 2;
    pos.push(p[0] + nx, y, p[1] + nz, p[0] - nx, y, p[1] - nz);
    uv.push(L, 0, L, 1);
    if (i > 0) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const tex = DASH_TEX.clone();
  tex.repeat.set(1 / 0.85, 1);
  tex.needsUpdate = true;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat);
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
// Walkway styles: normal, sneak (squeeze/vent), climb, noisy (door/vault/noisy)
function pathStyle(type) {
  if (type === "squeeze" || type === "vent" || type === "sneak") return "sneak";
  if (type === "climb") return "climb";
  if (type === "door" || type === "vault" || type === "noisy" || type === "locked") return "noisy";
  return "normal";
}
const STYLE_COLOR = { normal: 0xffffff, sneak: 0x7fb27a, climb: 0x6f9fc4, noisy: 0xd98a4a };
function makeStyleTex(style) {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 32;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 64, 32);
  if (style === "sneak") {
    ctx.fillStyle = "rgba(90, 140, 80, 0.34)";
    ctx.beginPath(); ctx.roundRect(0, 8, 64, 16, 8); ctx.fill();
    ctx.fillStyle = "rgba(40, 80, 40, 0.9)";
    for (let x = 6; x < 64; x += 16) { ctx.beginPath(); ctx.arc(x, 16, 4, 0, Math.PI * 2); ctx.fill(); }
  } else if (style === "climb") {
    ctx.fillStyle = "rgba(80, 130, 170, 0.36)";
    ctx.fillRect(0, 4, 64, 24);
    ctx.strokeStyle = "rgba(30, 60, 90, 0.9)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(4, 6); ctx.lineTo(4, 26); ctx.moveTo(60, 6); ctx.lineTo(60, 26); ctx.stroke();
    for (let x = 14; x < 60; x += 14) { ctx.beginPath(); ctx.moveTo(x, 7); ctx.lineTo(x, 25); ctx.stroke(); }
  } else if (style === "noisy") {
    ctx.fillStyle = "rgba(200, 120, 50, 0.36)";
    ctx.beginPath(); ctx.roundRect(0, 5, 64, 22, 6); ctx.fill();
    ctx.strokeStyle = "rgba(120, 50, 20, 0.9)"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(6, 22); ctx.lineTo(18, 10); ctx.lineTo(30, 22); ctx.lineTo(42, 10); ctx.lineTo(54, 22); ctx.stroke();
  } else {
    ctx.fillStyle = "rgba(150, 116, 70, 0.42)";
    ctx.beginPath(); ctx.roundRect(0, 4, 64, 24, 8); ctx.fill();
    ctx.fillStyle = "rgba(70, 48, 28, 0.8)";
    ctx.beginPath(); ctx.roundRect(10, 12, 36, 8, 4); ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}
const STYLE_TEX = { normal: makeStyleTex("normal"), sneak: makeStyleTex("sneak"), climb: makeStyleTex("climb"), noisy: makeStyleTex("noisy") };
function styleIconTex(type) {
  return makeBadgeTexture((ctx, s) => {
    ctx.beginPath(); ctx.arc(s / 2, s / 2, 54, 0, Math.PI * 2);
    ctx.fillStyle = "#fbf3df"; ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = "#" + STYLE_COLOR[pathStyle(type)].toString(16).padStart(6, "0"); ctx.stroke();
    ctx.strokeStyle = "#3b2718"; ctx.fillStyle = "#3b2718"; ctx.lineWidth = 6; ctx.lineCap = "round";
    if (type === "climb") {
      ctx.beginPath(); ctx.moveTo(s * 0.36, s * 0.2); ctx.lineTo(s * 0.36, s * 0.8); ctx.moveTo(s * 0.64, s * 0.2); ctx.lineTo(s * 0.64, s * 0.8); ctx.stroke();
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(s * 0.36, s * (0.32 + i * 0.18)); ctx.lineTo(s * 0.64, s * (0.32 + i * 0.18)); ctx.stroke(); }
    } else if (type === "vent") {
      ctx.strokeRect(s * 0.22, s * 0.3, s * 0.56, s * 0.4);
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(s * 0.3, s * (0.38 + i * 0.11)); ctx.lineTo(s * 0.7, s * (0.36 + i * 0.11)); ctx.stroke(); }
    } else if (type === "locked") {
      ctx.fillStyle = "#e0b23a"; ctx.fillRect(s * 0.32, s * 0.46, s * 0.36, s * 0.28); ctx.strokeRect(s * 0.32, s * 0.46, s * 0.36, s * 0.28);
      ctx.beginPath(); ctx.arc(s * 0.5, s * 0.46, s * 0.12, Math.PI, 0); ctx.stroke();
    } else if (type === "noisy") {
      ctx.beginPath(); ctx.moveTo(s * 0.25, s * 0.6); ctx.lineTo(s * 0.4, s * 0.4); ctx.lineTo(s * 0.55, s * 0.6); ctx.lineTo(s * 0.7, s * 0.4); ctx.stroke();
    } else {
      ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(s * 0.25, s * 0.55); ctx.lineTo(s * 0.75, s * 0.45); ctx.stroke(); ctx.setLineDash([]);
    }
  });
}
for (const t of ["climb", "vent", "locked", "noisy", "sneak"]) SPECIAL_TEX[t] = styleIconTex(t);

function buildEdges() {
  for (const e of EDGE_LIST) {
    const base = edgeStrip(e, pathStyle(e.type) === "normal" ? 0.62 : 0.72, 0.03);
    const st = pathStyle(e.type);
    const tex = STYLE_TEX[st].clone();
    tex.repeat.set(1 / 0.9, 1);
    tex.needsUpdate = true;
    base.mat.map = tex;
    base.mat.needsUpdate = true;
    const hi = edgeStrip(e, 0.9, 0.04);
    hi.mat.color.setHex(0xffd24a);
    hi.mesh.visible = false;
    let icon = null;
    if (e.type !== "normal") {
      icon = new THREE.Sprite(new THREE.SpriteMaterial({ map: SPECIAL_TEX[e.type], transparent: true, depthTest: false }));
      icon.scale.set(0.95, 0.95, 1);
      { const mp = edgePointAt(e, 0.5); icon.position.set(mp[0], 0.7, mp[1]); }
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
  if (c.width !== 256 || c.height !== 72) { c.width = 256; c.height = 72; }
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);
  const py = extra ? 4 : 15;
  const ph = extra ? 62 : 42;
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.roundRect(14, py, 228, ph, 16); ctx.fill();
  ctx.strokeStyle = "#f2e5c6"; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = "#fff9eb";
  ctx.font = "700 23px Georgia, serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(text, 128, extra ? 24 : 36);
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
const flashes = [];
function spawnMuzzleFlash(fx, fz, tx, tz) {
  const dx = tx - fx, dz = tz - fz;
  const len = Math.hypot(dx, dz) || 1;
  const sx = fx + (dx / len) * 0.9, sz = fz + (dz / len) * 0.9;
  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 10, 10),
    new THREE.MeshBasicMaterial({ color: 0xfff099, transparent: true, opacity: 0.95 })
  );
  orb.position.set(sx, 1.55, sz);
  orb.renderOrder = 9;
  scene.add(orb);
  const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(sx, 1.55, sz), new THREE.Vector3(tx, 1.45, tz)]);
  const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xffd56b, transparent: true, opacity: 0.9 }));
  line.renderOrder = 9;
  scene.add(line);
  flashes.push({ orb, line, age: 0, dur: 0.22 });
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
  spriteMesh.renderOrder = 5;
  group.add(spriteMesh);

  const iconMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: loadTex(spriteUrl(stripSet.icon)), transparent: true, alphaTest: 0.08 }));
  iconMesh.rotation.x = -Math.PI / 2;
  iconMesh.position.y = 0.14;
  iconMesh.renderOrder = 5;
  iconMesh.visible = false;
  group.add(iconMesh);

  const bg = role === "guard" ? "rgba(145, 42, 34, 0.92)" : role === "villager" ? "rgba(116, 86, 48, 0.92)" : "rgba(38, 30, 22, 0.88)";
  const badgeCanvas = document.createElement("canvas");
  badgeCanvas.width = 256; badgeCanvas.height = 72;
  paintNameBadge(badgeCanvas, label, bg);
  const badgeTex = new THREE.CanvasTexture(badgeCanvas);
  badgeTex.colorSpace = THREE.SRGBColorSpace;
  badgeTex.generateMipmaps = false;
  badgeTex.minFilter = THREE.LinearFilter;
  badgeTex.magFilter = THREE.LinearFilter;
  badgeTex.wrapS = THREE.ClampToEdgeWrapping;
  badgeTex.wrapT = THREE.ClampToEdgeWrapping;
  const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTex, transparent: true, depthTest: false }));
  badge.scale.set(2.0, 0.5625, 1);
  badge.position.y = height + 0.28;
  badge.renderOrder = 8;
  group.add(badge);

  scene.add(group);
  return {
    id, role, label, bg, stripSet, group, spriteMesh, spriteMat, iconMesh, badge, badgeCanvas, badgeMode, height, visScale: 1,
    nodeId, x: n.x, z: n.z, facing: 1, animKey: "idle_e", frame: 0, frameTimer: 0, animLock: null, downed: false,
    hp, alive: true, path: [], speed: 4, moving: false, segT: 0,
    stamina: maxStamina, maxStamina, thinkTimer: 1 + Math.random(),
    hunkeredUntil: 0, seen: false, detect: 0,
    updateBadge(detect = null) {
      const showStam = this.badgeMode === "stamina";
      const showDet = this.badgeMode === "detect" && detect !== null && detect > 0.02;
      const q = showStam ? Math.round(this.stamina * 8) : showDet ? Math.round(detect * 16) : -1;
      const key = (showStam ? "s" : showDet ? "d" : "n") + q;
      if (this.badgeKey === key) return;
      this.badgeKey = key;
      paintNameBadge(this.badgeCanvas, this.label, this.bg, showStam ? q / 8 : null, showStam ? this.maxStamina : null, showDet ? q / 16 : null);
      this.badge.material.map.needsUpdate = true;
      const bk = this.badgeK || 1;
      this.badge.scale.set(2.0 * bk, 0.5625 * bk, 1);
    },
  };
}
// Pick the directional strip: walk_n / walk_s for normal walks away/toward camera;
// keep sneak_e when sneaking so the sneak strip always plays!
function resolveAnimKey(actor, key) {
  const set = actor.stripSet;
  if (key === "sneak_e" && set.sneak_e) return "sneak_e";
  if ((key === "walk_e" || key === "run_e") && (actor.dir === "n" || actor.dir === "s")) {
    const rk = key === "run_e" ? "run_" + actor.dir : null;
    if (rk && set[rk]) return rk;
    const dk = "walk_" + actor.dir;
    if (set[dk]) return dk;
  }
  if (set[key]) return key;
  if (key === "run_e" && set.walk_e) return "walk_e";
  if (key === "sneak_e" && set.walk_e) return "walk_e";
  if ((key === "crowbar_e" || key === "knife_e") && set.melee_e) return "melee_e";
  return "idle_e";
}
function setActorAnim(actor, key, force = false) {
  if (!force && actor.animLock && actor.animLock.key !== key) return;
  if (!force && actor.downed && key !== "down_e") return;
  actor.wantKey = key;
  const rk = resolveAnimKey(actor, key);
  const path = actor.stripSet[rk] || actor.stripSet.idle_e;
  if (actor.animKey === rk && !force) return;
  actor.animKey = rk;
  actor.frame = 0;
  actor.frameTimer = 0;
  const prev = actor.spriteMat.map;
  actor.spriteMat.map = cloneStrip(path);
  if (actor.spriteMat.map) actor.spriteMat.map.offset.x = 0;
  actor.spriteMat.needsUpdate = true;
  if (prev && prev !== actor.spriteMat.map) prev.dispose();
}
function playActorAnim(actor, key, { dur = 0.55, fps = 7.5, holdLast = false, onDone = null } = {}) {
  actor.animLock = { key, timer: dur, dur, fps, holdLast, onDone };
  setActorAnim(actor, key, true);
}
function animFpsFor(actor) {
  const fc = (actor.spriteMat.map && actor.spriteMat.map.userData.frameCount) || 4;
  if (!actor.moving) {
    if (actor.animKey === "crouch_e") return fc >= 8 ? 7.5 : 4;
    return 4;
  }
  if (actor.wantKey === "run_e") {
    if (actor.animKey === "run_e") {
      // Scale run fps slightly with movement speed (~13.5 for Advance, ~15 for Sprint)
      return actor.speed >= 7.0 ? 15 : 13.5;
    }
    // N/S fallback to walk_n/walk_s plays faster when running
    return fc >= 8 ? 14.5 : 10;
  }
  if (actor.animKey === "sneak_e") return fc >= 8 ? 10.5 : 6.5;
  if (actor.animKey === "walk_e" || actor.animKey === "walk_n" || actor.animKey === "walk_s") {
    return fc >= 8 ? 11 : 8;
  }
  return 8;
}
function stepActorAnim(actor, dt, fps = 6) {
  const lock = actor.animLock;
  const effFps = lock ? lock.fps : fps;
  const map = actor.spriteMat.map;
  const frameCount = (map && map.userData.frameCount) || 4;
  if (actor.frame >= frameCount) actor.frame = actor.frame % frameCount;
  actor.frameTimer += dt;
  const stepDur = 1 / Math.max(0.5, effFps);
  if (actor.frameTimer >= stepDur) {
    actor.frameTimer = actor.frameTimer % stepDur;
    if (lock && lock.holdLast) {
      if (actor.frame < frameCount - 1) actor.frame += 1;
    } else {
      actor.frame = (actor.frame + 1) % frameCount;
    }
    if (map) {
      map.offset.x = actor.frame / frameCount;
      map.userData.frame = actor.frame;
    }
  }
  if (lock && !lock.holdLast) {
    lock.timer -= dt;
    if (lock.timer <= 0) {
      const cb = lock.onDone;
      actor.animLock = null;
      if (cb) cb();
      else if (!actor.downed && !actor.moving) {
        setActorAnim(actor, actor === player && elapsedRun < actor.hunkeredUntil ? "crouch_e" : "idle_e");
      }
    }
  }
  if (!lock && actor.wantKey && actor.moving) setActorAnim(actor, actor.wantKey);
  const k = actor.visScale || 1;
  const mirror = actor.facing < 0 && !(actor.animKey === "walk_n" || actor.animKey === "walk_s");
  actor.spriteMesh.scale.set(mirror ? -k : k, k, 1);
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
function actorHeight(actor) {
  const n = NODE_BY_ID.get(actor.nodeId);
  return n && n.y ? n.y : 0;
}
function faceAlong(actor, dx, dz) {
  if (Math.abs(dz) > Math.abs(dx) * 1.25) {
    actor.dir = dz > 0 ? "s" : "n";
  } else if (Math.abs(dx) > 0.01) {
    actor.dir = "e";
    actor.facing = dx > 0 ? 1 : -1;
  }
}
function advanceAlongPath(actor, dt) {
  if (!actor.path.length) { actor.moving = false; return true; }
  actor.moving = true;
  const step = actor.path[0];
  const from = NODE_BY_ID.get(step.from), to = NODE_BY_ID.get(step.to);
  const edge = step.edge || edgeBetween(step.from, step.to);
  const fwd = edge ? edge.a === step.from : true;
  const len = Math.max(0.01, edge ? (edgeCurvePoints(edge), edge.curveLen) : Math.hypot(to.x - from.x, to.z - from.z));
  actor.segT += (actor.speed * dt) / len;
  const at = (t) => {
    if (!edge) return [from.x + (to.x - from.x) * t, from.z + (to.z - from.z) * t];
    return edgePointAt(edge, fwd ? t : 1 - t);
  };
  const p0 = at(Math.min(actor.segT, 1)), p1 = at(Math.min(actor.segT + 0.04, 1)), pm = at(Math.max(actor.segT - 0.04, 0));
  faceAlong(actor, p1[0] - pm[0], p1[1] - pm[1]);
  if (actor.segT >= 1) {
    actor.segT = 0;
    actor.nodeId = step.to;
    actor.x = to.x; actor.z = to.z;
    actor.path.shift();
    actor.group.position.set(actor.x, actorHeight(actor), actor.z);
    if (actor.onArriveNode) actor.onArriveNode(step);
    if (!actor.path.length) { actor.moving = false; return true; }
    return false;
  }
  actor.x = p0[0];
  actor.z = p0[1];
  actor.group.position.set(actor.x, (from.y || 0) + ((to.y || 0) - (from.y || 0)) * actor.segT, actor.z);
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
  } else if (art === "knife") {
    ctx.fillStyle = "#c8ced4";
    ctx.beginPath(); ctx.moveTo(-8, 8); ctx.lineTo(36, -34); ctx.quadraticCurveTo(32, -8, 6, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#6e462a";
    ctx.beginPath(); ctx.moveTo(-8, 8); ctx.lineTo(-34, 34); ctx.lineTo(-22, 44); ctx.lineTo(6, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (art === "pistol") {
    ctx.fillStyle = "#4d5258";
    ctx.beginPath(); ctx.roundRect(-34, -24, 72, 22, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#6e462a";
    ctx.beginPath(); ctx.moveTo(-26, -2); ctx.lineTo(-8, -2); ctx.lineTo(-16, 38); ctx.lineTo(-34, 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f2cf66";
    ctx.beginPath(); ctx.arc(44, -14, 7, 0, Math.PI * 2); ctx.fill();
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
  } else if (art === "bag") {
    ctx.fillStyle = "#c8923e";
    ctx.beginPath(); ctx.moveTo(-12, -16); ctx.quadraticCurveTo(-34, 0, -26, 30); ctx.quadraticCurveTo(0, 42, 26, 30); ctx.quadraticCurveTo(34, 0, 12, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(-20, -36); ctx.lineTo(0, -26); ctx.lineTo(20, -36); ctx.lineTo(14, -18); ctx.closePath(); ctx.fillStyle = "#e6c27a"; ctx.fill(); ctx.stroke();
  } else if (art === "ladder") {
    ctx.strokeStyle = "#7a4a2c"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-18, -46); ctx.lineTo(-18, 46); ctx.moveTo(18, -46); ctx.lineTo(18, 46); ctx.stroke();
    ctx.lineWidth = 5;
    for (let y = -32; y <= 34; y += 16) { ctx.beginPath(); ctx.moveTo(-18, y); ctx.lineTo(18, y); ctx.stroke(); }
  } else if (art === "vent") {
    ctx.fillStyle = "#aeb8b0"; ctx.fillRect(-40, -28, 80, 56); ctx.strokeRect(-40, -28, 80, 56);
    for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(-30, i * 14 + 3); ctx.lineTo(30, i * 14 - 3); ctx.stroke(); }
  } else if (art === "bush") {
    ctx.fillStyle = "#5f8a4e";
    ctx.beginPath(); ctx.arc(-20, 8, 18, 0, Math.PI * 2); ctx.arc(20, 8, 18, 0, Math.PI * 2); ctx.arc(0, -12, 22, 0, Math.PI * 2); ctx.arc(0, 12, 22, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -12, 22, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  } else if (art === "door") {
    ctx.fillStyle = "#b0895c"; ctx.fillRect(-24, -44, 48, 88); ctx.strokeRect(-24, -44, 48, 88);
    ctx.fillStyle = "#e0b23a"; ctx.beginPath(); ctx.arc(13, 2, 4, 0, Math.PI * 2); ctx.fill();
  } else if (art === "trap") {
    ctx.beginPath(); ctx.arc(0, 0, 34, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 34, Math.PI * 0.05, Math.PI * 0.95); ctx.stroke();
    for (let i = 0; i < 5; i++) { const x = -24 + i * 12; ctx.beginPath(); ctx.moveTo(x, -30); ctx.lineTo(x + 4, -18); ctx.moveTo(x, 30); ctx.lineTo(x + 4, 18); ctx.stroke(); }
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
    const reason = player ? cardBlockReason(cid) : null;
    if (reason) el.classList.add("ctx-blocked");
    el.dataset.card = cid;
    el.innerHTML = cardHtml(def, affordable) + (reason ? '<span class="ctx-reason">' + reason + '</span>' : '');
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

// ---------------------------------------------------------------------------
// v6.1: context-sensitive cards — the hand shows what you can do at this node
// ---------------------------------------------------------------------------
Object.assign(CARD_DEFS, {
  search: { id: "search", cost: 1, name: "Search", meta: "loot · take item", target: "self", art: "bag",    tint: "#f2e2b0" },
  climb:  { id: "climb",  cost: 2, name: "Climb",  meta: "up / down · noise", target: "move", hops: 1, speed: 2.6, noise: 6, sneak: true, art: "ladder", tint: "#d4e0ea" },
  crawl:  { id: "crawl",  cost: 1, name: "Crawl",  meta: "vent · quiet",      target: "move", hops: 1, speed: 2.4, noise: 0, sneak: true, art: "vent",   tint: "#d6ded6" },
  hide:   { id: "hide",   cost: 0, name: "Hide",   meta: "hidden 6 s",        target: "self", art: "bush",   tint: "#d3dec6" },
  open:   { id: "open",   cost: 1, name: "Open",   meta: "door · quiet",      target: "move", hops: 1, speed: 3.6, noise: 0, sneak: true, art: "door",   tint: "#e6cfae" },
  trap:   { id: "trap",   cost: 1, name: "Set Trap", meta: "trap slot",       target: "self", art: "trap",   tint: "#e0d0e6" },
});
const CONTEXT_CARDS = ["search", "climb", "crawl", "hide", "open", "trap"];
const MOVE_IDS = ["adv", "sneak", "retreat", "sprint", "quietstep"];
const openedDoors = new Set();

function nodeHasItem(nodeId) {
  for (const item of activePickups.values()) if (item.node === nodeId) return true;
  return false;
}
function isCoverNode(n) { return !!n && (n.kind === "half" || n.kind === "full"); }
function neighborsOf(id) { return NODE_BY_ID.get(id).neighbors; }

// Guards the player could shoot at: within range, alive. Returns {guard, los}.
function rangedCandidates(originId, card) {
  const o = NODE_BY_ID.get(originId);
  const out = [];
  for (const g of guards) {
    if (!g.alive) continue;
    const d = graphDistance(originId, g.nodeId, card.range);
    const eu = Math.hypot(g.x - o.x, g.z - o.z);
    if ((d <= card.range && d >= 0) || eu <= 11) {
      // raised lookouts see over shelves: still blocked by walls
      const los = hasLineOfSight(o.x, o.z, g.x, g.z);
      out.push({ guard: g, los, dist: eu });
    }
  }
  return out;
}

// Returns null when usable, otherwise a short reason.
function cardBlockReason(cardId, originId = player ? player.nodeId : null) {
  if (!player || !originId) return null;
  const card = CARD_DEFS[cardId];
  const n = NODE_BY_ID.get(originId);
  const nb = neighborsOf(originId);
  switch (cardId) {
    case "hunker": return isCoverNode(n) ? null : "no cover";
    case "hide": return n.kind === "hide" ? null : "no hiding spot";
    case "search": return nodeHasItem(originId) ? null : (n.kind === "loot" ? "nothing left" : "nothing to search");
    case "trap": return n.kind !== "trap" ? "no trap slot" : armedTraps.has(originId) ? "trap already set" : null;
    case "melee": case "crowbar": case "knife": {
      const near = guards.some(g => g.alive && (g.nodeId === originId || nb.some(x => x.node.id === g.nodeId)));
      return near ? null : "no guard next to you";
    }
    case "ranged": case "shoot": {
      if (card.ammo && pistolAmmo <= 0) return "out of ammo";
      const c = rangedCandidates(originId, card);
      if (!c.length) return "no enemy in range";
      if (!c.some(x => x.los)) return "no line of fire";
      return null;
    }
    case "climb": return nb.some(x => x.edge.type === "climb" && !x.edge.blocked) ? null : "nothing to climb";
    case "crawl": return nb.some(x => x.edge.type === "vent" && !x.edge.blocked) ? null : "no vent";
    case "open": {
      const doors = nb.filter(x => (x.edge.type === "door" || x.edge.type === "locked") && !x.edge.blocked);
      if (!doors.length) return "no door here";
      if (doors.every(x => x.edge.type === "locked" && !hasKey)) return "need key";
      return null;
    }
    case "adv": case "sprint": case "quietstep": case "sneak": case "retreat": {
      const t = getValidTargets(cardId, originId, true);
      return t.nodes.size ? null : (cardId === "retreat" ? "nowhere back" : "no way");
    }
    default: return null;
  }
}
function cardUsable(cardId, originId) { return cardBlockReason(cardId, originId) === null; }

function contextPool() {
  const pool = saveState.deck.filter(id => CARD_DEFS[id]);
  for (const id of CONTEXT_CARDS) if (!pool.includes(id)) pool.push(id);
  return pool;
}
let ctxCursor = 0;
function heldSlotNow() {
  if (cardDrag) return cardDrag.slot;
  if (selectedSlot >= 0) return selectedSlot;
  return -1;
}
// Replace cards that can't be used here with ones that can. Keeps Rest and one move card.
function refreshContextHand() {
  if (!player || gameOver || !handSlots.length) return false;
  const held = heldSlotNow();
  let changed = false;
  const pool = contextPool();
  const pickValid = (exclude) => {
    const order = [];
    for (let k = 0; k < cycle.length; k++) order.push(cycle[(ctxCursor + k) % cycle.length]);
    for (const id of pool) if (!order.includes(id)) order.push(id);
    // prefer cards not already in hand, and prefer situational cards when they are usable
    const usable = order.filter(id => cardUsable(id) && !exclude.includes(id));
    const fresh = usable.filter(id => !handSlots.includes(id));
    const situational = fresh.filter(id => !MOVE_IDS.includes(id) && id !== "rest");
    const choice = situational[0] || fresh[0] || usable[0] || null;
    if (choice) ctxCursor = (ctxCursor + 1) % Math.max(1, cycle.length);
    return choice;
  };
  for (let slot = 0; slot < handSlots.length; slot++) {
    const id = handSlots[slot];
    if (slot === held) continue;
    if (cardUsable(id)) continue;
    // keep an unusable move card only if it is the only move card (greyed)
    const moves = handSlots.filter(x => MOVE_IDS.includes(x)).length;
    if (MOVE_IDS.includes(id) && moves <= 1) continue;
    if (id === "rest") continue;
    const repl = pickValid([]);
    if (repl && repl !== id) {
      const ci = cycle.indexOf(repl);
      if (ci >= 0) { cycle.splice(ci, 1); cycle.push(id); }
      handSlots[slot] = repl;
      changed = true;
    }
  }
  // always keep Rest
  if (!handSlots.includes("rest")) {
    const slot = handSlots.findIndex((id, i) => i !== held && id !== "rest" && !(MOVE_IDS.includes(id) && handSlots.filter(x => MOVE_IDS.includes(x)).length <= 1));
    if (slot >= 0) { cycle.push(handSlots[slot]); handSlots[slot] = "rest"; const ri = cycle.indexOf("rest"); if (ri >= 0) cycle.splice(ri, 1); changed = true; }
  }
  // always keep one move card
  if (!handSlots.some(id => MOVE_IDS.includes(id))) {
    const mv = ["sneak", "adv", "retreat"].find(id => cardUsable(id)) || "sneak";
    const slot = handSlots.findIndex((id, i) => i !== held && id !== "rest");
    if (slot >= 0) { cycle.push(handSlots[slot]); handSlots[slot] = mv; changed = true; }
  }
  // bring in situational cards that just became possible here (Hunker at cover, Search at loot, ...)
  const SITUATIONAL = ["hunker", "search", "hide", "climb", "crawl", "open", "trap", "crowbar", "knife", "shoot", "melee", "ranged"];
  for (const sid of SITUATIONAL) {
    if (handSlots.includes(sid) || !cardUsable(sid)) continue;
    const slot = handSlots.findIndex((id, i) => i !== held && id !== "rest"
      && !SITUATIONAL.includes(id)
      && !(MOVE_IDS.includes(id) && handSlots.filter(x => MOVE_IDS.includes(x)).length <= 1));
    if (slot < 0) break;
    cycle.push(handSlots[slot]);
    handSlots[slot] = sid;
    changed = true;
  }
  if (changed) handDirty = true;
  return changed;
}
function contextMask() {
  return handSlots.map(id => cardBlockReason(id) || "").join("|") + "#" + handSlots.join(",");
}
let lastContextMask = "";

// Valid targets for a card
// ---------------------------------------------------------------------------
function cardExtraCost(card, path) {
  let extra = 0;
  if (path) for (const s of path) {
    if (s.edge.type === "vault" || s.edge.type === "climb") extra += 1;
    if (s.edge.type === "noisy") extra += 0; // noisy is free but loud
  }
  return extra;
}
function getValidTargets(cardId, fromId = null, ignoreContext = false) {
  const res = { nodes: new Map(), guards: new Map(), blocked: new Map() }; // nodeId -> {path, cost}
  if (!cardId || !player || gameOver) return res;
  const card = CARD_DEFS[cardId];
  const originId = fromId || player.nodeId;
  if (!ignoreContext && cardBlockReason(cardId, originId)) return res;
  if (cardId === "climb" || cardId === "crawl" || cardId === "open") {
    for (const { node, edge } of neighborsOf(originId)) {
      if (edge.blocked) continue;
      const ok = cardId === "climb" ? edge.type === "climb"
        : cardId === "crawl" ? edge.type === "vent"
        : (edge.type === "door" || (edge.type === "locked" && hasKey));
      if (ok) res.nodes.set(node.id, { path: [{ from: originId, to: node.id, edge }], cost: card.cost });
    }
    return res;
  }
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
      if (card.ranged || cardId === "ranged" || cardId === "shoot") {
        const c = rangedCandidates(originId, card).find(x => x.guard === g);
        if (!c) continue;
        if (c.los) res.guards.set(g.id, { guard: g, cost: card.cost });
        else res.blocked.set(g.id, { guard: g });
        continue;
      }
      const d = graphDistance(originId, g.nodeId, card.range);
      if (d <= 1 && d >= 0) res.guards.set(g.id, { guard: g, cost: card.cost });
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
// LOS lines while aiming a ranged card: gold = clear line of fire, red = blocked
const losLines = [];
function showLosLines(valid, originId) {
  let k = 0;
  const o = NODE_BY_ID.get(originId);
  const add = (g, color) => {
    let ln = losLines[k];
    if (!ln) {
      ln = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92, depthTest: false, side: THREE.DoubleSide }));
      ln.renderOrder = 9;
      ln.rotation.x = -Math.PI / 2;
      scene.add(ln);
      losLines.push(ln);
    }
    const dx = g.x - o.x, dz = g.z - o.z;
    const len = Math.hypot(dx, dz);
    ln.scale.set(len, 0.22, 1);
    ln.rotation.z = -Math.atan2(dz, dx);
    ln.position.set((o.x + g.x) / 2, 0.35, (o.z + g.z) / 2);
    ln.material.color.setHex(color);
    ln.visible = true;
    k++;
  };
  if (valid) {
    for (const v of valid.guards.values()) add(v.guard, 0xffd24d);
    if (valid.blocked) for (const v of valid.blocked.values()) add(v.guard, 0xd23a2a);
  }
  for (; k < losLines.length; k++) losLines[k].visible = false;
}
function refreshHighlights(pulse = 0) {
  const cardId = activeCardId || (selectedSlot >= 0 ? handSlots[selectedSlot] : null);
  const valid = getValidTargets(cardId);
  const isRangedCard = cardId === "ranged" || cardId === "shoot";
  showLosLines(isRangedCard && player ? valid : null, player ? player.nodeId : null);
  const guardNodes = new Set([...valid.guards.values()].map(v => v.guard.nodeId));
  const validEdges = new Set();
  for (const v of valid.nodes.values()) if (v.path) for (const st of v.path) validEdges.add(st.edge.i);

  // v6.2: track occupied nodes so markers shrink & fade beneath standing characters
  const occupied = new Set();
  if (player) occupied.add(player.nodeId);
  if (marta) occupied.add(marta.nodeId);
  for (const c of companions) occupied.add(c.nodeId);
  for (const g of guards) occupied.add(g.nodeId);

  for (const n of NODE_LIST) {
    const m = nodeMeshes.get(n.id);
    const isHere = player && n.id === player.nodeId;
    const isValid = valid.nodes.has(n.id) || guardNodes.has(n.id);
    const isHover = hoveredNodeId === n.id && isValid;
    const isOcc = occupied.has(n.id);
    m.marker.scale.setScalar(isOcc && !isHover ? 0.52 : 1.0);
    m.marker.material.opacity = isOcc && !isHover ? 0.25 : 0.92;
    if (isHover) {
      m.halo.material.opacity = 0.95; m.halo.material.color.setHex(0xfff1a0);
      m.group.scale.setScalar(1.32);
    } else if (isValid) {
      m.halo.material.opacity = 0.55 + 0.25 * Math.sin(pulse * 5);
      m.halo.material.color.setHex(guardNodes.has(n.id) ? 0xe0705a : 0xffd24d);
      m.group.scale.setScalar(1.1 + 0.05 * Math.sin(pulse * 5));
    } else if (isHere) {
      m.halo.material.opacity = 0.55; m.halo.material.color.setHex(0x4ba89b);
      m.group.scale.setScalar(1.0);
    } else {
      m.halo.material.opacity = 0;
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
    else if (item.kind === "key") { hasKey = true; spawnPopup(px, pz, tag + item.name + " · locked door opens", "#2e6b62"); showBanner("Key found · the cold room door is unlocked", 1800); }
    else spawnPopup(px, pz, tag + item.name, "#b87c2a");
    syncHud();
  }
}
function onPlayerArrive(step) {
  if (step.quietDoor) {
    openedDoors.add(step.edge.i);
    spawnPopup(player.x, player.z, "Door opened · quiet", "#2e6b62");
  } else if (step.edge.type === "door" && !openedDoors.has(step.edge.i)) {
    openedDoors.add(step.edge.i);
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
  onNodeFeature(step);
  if (step.to === "exit") openRewardScreen();
}

const armedTraps = new Set();
function onNodeFeature(step) {
  const n = NODE_BY_ID.get(step.to);
  if (step.edge.type === "noisy" || step.edge.type === "climb") {
    spawnPopup(player.x, player.z, step.edge.type === "climb" ? "Climbing · noise" : "Clatter!", "#a63d32");
    alertGuardsByNoise(player.x, player.z, 12);
  }
  if (n.kind === "alarm" && !n.alarmed) {
    n.alarmed = true;
    triggerAlarm(n, "Alarm tripped!");
  }

  if (n.kind === "lookout") {
    for (const g of guards) g.seen = true;
    spawnPopup(n.x, n.z, "Lookout · guards revealed", "#23485a");
  }
  if (n.kind === "hide") spawnPopup(n.x, n.z, "Hidden", "#2f4a2a");
}
function triggerAlarm(n, text) {
  showBanner(text + " Guards are coming", 2000);
  spawnPopup(n.x, n.z, text, "#a63d32");
  for (const g of guards) {
    if (!g.alive) continue;
    g.state = "alarmed";
    g.chaseId = n.id;
    g.lastSeen = n.id;
    g.investigate = null;
  }
}

// Scripted events
let evPatrol = false, evBlock = false, evAlarm = false;
function spawnGuard(id, label, nodeId, route) {
  const g = createActor({ id, role: "guard", stripSet: STRIPS.guard, nodeId, label, height: 2.7, hp: 4 });
  g.route = route; g.routeIdx = 0; g.viewRange = 8.2; g.halfAngle = 0.46; g.viewAngle = 0; g.state = "patrol";
  g.speed = 2.3; g.wait = 0.4; g.investigate = null; g.phase = Math.random() * 6;
  g.cone = createViewCone();
  guards.push(g);
  return g;
}
function updateEvents(dt) {
  if (!player || gameOver) return;
  if (!evPatrol && elapsedRun > 22) {
    evPatrol = true;
    spawnGuard("g5", "Yard Patrol", "exit", ["exit", "yd2", "ydN2", "ydN", "yd1", "ydS", "ydS2", "yd2"]);
    showBanner("A patrol arrives in the back yard", 2200);
  }
  if (!evAlarm && elapsedRun > 40) {
    evAlarm = true;
    const n = NODE_BY_ID.get("m1");
    if (n && !n.alarmed) { n.alarmed = true; triggerAlarm(n, "Alarm!"); }
  }
  if (!evBlock && elapsedRun > 55) {
    evBlock = true;
    const e = edgeBetween("dk2", "yd1");
    if (e) {
      e.blocked = true;
      const ev = edgeViews.find(v => v.e === e);
      if (ev) { ev.base.mat.color.setHex(0x8a3030); ev.base.mat.opacity = 0.9; }
      showBanner("The dock door to the yard is blocked · go around", 2400);
    }
  }
  // armed traps stun guards that step on them
  for (const g of guards) {
    if (!g.alive || g.stunned > 0) { if (g.stunned > 0) g.stunned -= dt; continue; }
    if (armedTraps.has(g.nodeId) && !g.path.length) {
      armedTraps.delete(g.nodeId);
      g.stunned = 5;
      g.path = [];
      spawnPopup(g.x, g.z, "Trapped!", "#6b4a8a");
    }
  }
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
  const blockedReason = cardBlockReason(cardId);
  if (blockedReason && !(player.moving && card.target === "move")) { setHint(card.name + ": " + blockedReason); return false; }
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
    let effTarget = targetId;
    if (card.id === "open" && (!effTarget || effTarget === player.nodeId || !valid.nodes.has(effTarget)) && valid.nodes.size > 0) {
      // Allow playing Open directly on the current door node by choosing the first unopened (or first valid) door neighbor
      let pick = null;
      for (const [nid, info] of valid.nodes) {
        if (!pick) pick = nid;
        if (info.path[0] && !openedDoors.has(info.path[0].edge.i)) { pick = nid; break; }
      }
      if (pick) effTarget = pick;
    }
    const t = valid.nodes.get(effTarget);
    if (!t || t.cost > stamina + 1e-6) return false;
    stamina -= t.cost;
    player.path = t.path.map(s => ({ ...s, quietDoor: card.id === "open" }));
    player.segT = 0;
    player.moving = true;
    player.speed = card.speed;
    player.moveAnim = card.run ? "run_e" : card.sneak ? "sneak_e" : "walk_e";
    player.hunkeredUntil = 0;
    player.noise = card.noise;
    if (card.id === "retreat") {
      playActorAnim(player, "roll_e", {
        dur: 0.58,
        fps: 14,
        onDone: () => {
          if (!player.downed) setActorAnim(player, player.moving ? player.moveAnim : "crouch_e");
        },
      });
    } else {
      setActorAnim(player, player.moveAnim);
    }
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
    } else if (card.id === "search") {
      playActorAnim(player, "crouch_e", { dur: 0.55, fps: 10 });
      checkPickupAt(player.nodeId);
    } else if (card.id === "hide") {
      player.hunkeredUntil = elapsedRun + 6;
      setActorAnim(player, "crouch_e", true);
      spawnPopup(player.x, player.z, "Hidden", "#2f4a2a");
    } else if (card.id === "trap") {
      armedTraps.add(player.nodeId);
      playActorAnim(player, "crouch_e", { dur: 0.55, fps: 10 });
      spawnPopup(player.x, player.z, "Trap set", "#6b4a8a");
    } else if (card.id === "bandage") {
      if (playerHp >= getMaxHp()) { stamina += card.cost; setHint("Already at full health."); return false; }
      playerHp = Math.min(getMaxHp(), playerHp + 1);
      playActorAnim(player, "crouch_e", { dur: 0.55, fps: 10 });
      spawnPopup(player.x, player.z, "Bandage +1 ♥", "#2f8a57");
    }
  } else if (card.target === "guard") {
    let g = guardId ? guards.find(x => x.id === guardId) : null;
    if (!g && targetId) g = guards.find(x => x.alive && x.nodeId === targetId);
    if (!g || !valid.guards.has(g.id) || card.cost > stamina + 1e-6) return false;
    if (card.ammo && pistolAmmo <= 0) return false;
    stamina -= card.cost;
    if (card.ammo) pistolAmmo -= 1;
    player.facing = g.x >= player.x ? 1 : -1;
    const animKey = card.anim || (card.ranged ? "shoot_e" : "crowbar_e");
    playActorAnim(player, animKey, { dur: card.ranged ? 0.64 : 0.62, fps: card.ranged ? 12.5 : 13 });
    if (card.ranged) spawnMuzzleFlash(player.x, player.z, g.x, g.z);
    if (card.noise) alertGuardsByNoise(player.x, player.z, card.noise);
    g.hp -= card.dmg;
    g.facing = player.x >= g.x ? 1 : -1;
    spawnPopup(g.x, g.z, card.name + " −" + card.dmg + (card.ammo ? " (" + pistolAmmo + " ammo)" : ""), "#a63d32");
    if (g.hp <= 0) {
      g.alive = false;
      g.downed = true;
      g.path = [];
      g.cone.mesh.visible = false;
      playActorAnim(g, "down_e", { dur: 0.75, fps: 11, holdLast: true });
      spawnPopup(g.x, g.z, "Guard down!", "#2e6b62");
    } else {
      g.state = "alarmed";
      g.chaseId = player.nodeId;
      playActorAnim(g, "hit_e", { dur: 0.54, fps: 14.5, onDone: () => { if (g.alive) setActorAnim(g, "alarmed_e"); } });
    }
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
    if (g.stunned > 0) { setActorAnim(g, "suspicious_e"); continue; }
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

let forcedDodgeRoll = null; // debug hook: number in [0,1] or null for Math.random()
function computeDodgeChance(actor) {
  let chance = 0.25; // 25% base dodge chance
  if (actor && elapsedRun < (actor.hunkeredUntil || 0)) chance += 0.15; // 40% when hunkered
  else if (actor && (actor.animKey === "sneak_e" || (actor.moving && actor.moveAnim === "sneak_e") || actor.mode === "sneak")) chance += 0.10; // 35% when sneaking
  return Math.min(0.6, chance);
}
function rollDodge(actor) {
  const r = forcedDodgeRoll !== null ? forcedDodgeRoll : Math.random();
  forcedDodgeRoll = null;
  return r < computeDodgeChance(actor);
}
function resolveGuardStrikeOnPlayer(seenBy) {
  seenBy.state = "alarmed";
  seenBy.chaseId = player.nodeId;
  seenBy.investigate = null;
  seenBy.wait = 0;
  seenBy.facing = player.x >= seenBy.x ? 1 : -1;
  playActorAnim(seenBy, "attack_e", { dur: 0.62, fps: 13, onDone: () => { if (seenBy.alive) setActorAnim(seenBy, "alarmed_e"); } });
  player.facing = seenBy.x >= player.x ? 1 : -1;
  if (rollDodge(player)) {
    playActorAnim(player, "dodge_e", { dur: 0.56, fps: 14.5 });
    spawnPopup(player.x, player.z, "Dodged", "#2e6b62");
    return "dodged";
  }
  playerHp = Math.max(0, playerHp - 1);
  spawnPopup(player.x, player.z, "Guard strike! −1 ♥", "#a63d32");
  if (playerHp <= 0) {
    player.alive = false;
    player.downed = true;
    player.path = [];
    inventory = []; // Captured: lose carried loot, no permadeath
    playActorAnim(player, "down_e", { dur: 0.75, fps: 11, holdLast: true });
    spawnPopup(player.x, player.z, "Captured!", "#a63d32");
    setTimeout(() => { gameOver = true; defeatModal.classList.remove("hidden"); }, 650);
    return "down";
  }
  playActorAnim(player, "hit_e", { dur: 0.54, fps: 14.5 });
  return "hit";
}
function resolveGuardStrikeOnCompanion(g, c) {
  if (!g || !g.alive || !c || c.downed) return "none";
  g.facing = c.x >= g.x ? 1 : -1;
  playActorAnim(g, "attack_e", { dur: 0.62, fps: 13, onDone: () => { if (g.alive) setActorAnim(g, "alarmed_e"); } });
  c.facing = g.x >= c.x ? 1 : -1;
  if (rollDodge(c)) {
    playActorAnim(c, "dodge_e", { dur: 0.56, fps: 14.5 });
    spawnPopup(c.x, c.z, "Dodged", "#2e6b62");
    return "dodged";
  }
  c.stamina = Math.max(0, c.stamina - 1);
  playActorAnim(c, "hit_e", { dur: 0.54, fps: 14.5 });
  spawnPopup(c.x, c.z, c.label + " hit!", "#a63d32");
  return "hit";
}

function updateDetection(dt) {
  if (!player) return;
  const pNode = NODE_BY_ID.get(player.nodeId);
  let coverMult = pNode.cover === 2 ? 0.55 : pNode.cover === 1 ? 0.78 : 1.0;
  if (pNode.kind === "hide") coverMult *= 0.45;
  if (pNode.kind === "lookout") coverMult *= 1.15;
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
      resolveGuardStrikeOnPlayer(seenBy);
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
function companionStep(c, toId, sneak, hurry = false) {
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
  const run = hurry && !sneak;
  c.speed = run ? 6.6 : sneak ? 3.2 : 4.4;
  setActorAnim(c, run ? "run_e" : sneak ? "sneak_e" : "walk_e");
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
    img.src = c.stripSet === STRIPS.signe ? "data:image/webp;base64,UklGRt4HAABXRUJQVlA4INIHAAAwHwCdASpgAGAAPjESiEKiISEZW82YIAMEsYBo3Mbufww++eaVdexh1f5k3MXOy21W5l3qOPa/ongH4LPZUcy4P+R/fv9X5m97vAI/G/6V/q96Ls36AXfHvvtSy9Y4vQzBoxepvYU/W1JnUee2FzhjF1J+tCKpa+lfH9FxuUZvM83PPJnKFAQQ4r1VMfOsLZ8tZVoNZPM6+F3124IWt6VBLoVlrBPpV+RekuGAWJX2a5Qz0FY9HKALxDs6+WQSHZenUxWSXdDyn8eNbqD+16OAtkMHLamblJZpNc8djiPwpZekEb6jSOhk56YCi3pdFwtYcw6mv1e9XkA4OLKyEA7a/wAA/v6YAX/FGZMr6ODjvuXwcE4ZE/R4GmtOncsc3vJXobwW1w+/ddtGFQhs3++pxVDqoL/EeRZAupYt1QtlPUzlnbcbYvSHtssS5QiUrJL0Je8NzNTfNI+RkirH48DIVCC+sg/1k++i25vpGgUNAb/NfTdETbi87ubWG0oy/z/wXiy5Ott5w4oTOHdZC4AFRAsBqUugxcohrcrn3LBrNW9zp2FeSMf7LoyTtw/bDTSh98/PoXrrKiCszDS+rqqVyIjGp83rm+7twjKVRhy6BFHcXGUql9lYcdt/VgfU7N4kwC5vdncUO21cVm0nQZbMm4VEVkfYzeOa5demUF/+mN2dLZqlpFSupoWLJnj+ndZoeJf9JsOXxdZ5Rquu1YkBFv9P74prRmY+ZlO6fi0pq0xO7RIuqVFKGqDZxCeMaee6R2CFzg9cw9HtwcrmBcAV6vaD1piplo1QhLKpdaML9y/hl9J3WZ8Yfg1VBH32oO6wGoObpe6NpRu05P/yTMQ0GahM7xE7Py4W7lTkh5KYUz97xTlJeZn4+ftqyar9/q9xZE5vVeBWjiAf/0w598fmQ0p48NNnOdwEpFZmwmiIFUsMKn6f9NjFTx8FVe4I7jTIk4VtrRe7tN3+u+YCbQE0lL35KEbChRXPvlcByvAD0V8e2FW8ikA/JbeOUdiqQOTjE6CFW1rPH2pRszYc0N1KKb6LynM52DVh5Cv/v+omQx/f8rZ5rGvoS9ex+UCfYCNRrEwT5/0v+KKcBZBwhDlxGn9dtr9Lm7ffrwfmXi+mAcZcmhVcFfkroOXGvSfg+amILPi1mWlNn9nwF4q38EzaS029waIxmSauZl8qwelvcVydCVTb+FYMu55qzeEx+wV7pbmrC1klh40kpKULgIadIfBaVXHRmiEgGVGuyyl4uxO3Zm0C0zjRcpBVHaVqE/Fm5Oi2EV318Ys73PN+efjQK1DyaVh2EgnZGQRnLj9Mxp7fo4o2/NtMnu5VWPTj0Vo85ZRRfgDWZGWu16INBfXjuOIeZkhQm+lsKOup2oPhpyo0C3gpTFDMatke1yCgnSZUyGmwOoVPJ5PWTr22h0xON2ndZ9ZoZvqkY/n7AZGfw7BM9eVsfHCMSXj5Avsmo/3gBFB9dNP5eopJGqxUEWHfirss5JRgA0xSV/IQsMOHQk8JfVv9itwV116DJiv4kO0uNdYkfKlww67u/C9nuV0oV4NjhV0qbKjeVhMImi84R29mvSdLXUdOqROx3nYSwXUcPH3/M3O0+QB/98/M8rFW4IqNtEb99xiHPCklr/PuQNJdjfPp//AQ3cZ6t/zIWEl6BwKr+1lCxL57uRwaLjx65y3pe8Tv8vroRBhZCKQOG1H+F/y8gJhC7UCElJ/Kz/xYVJwFIupXKMopCPP4/4TFz6kpmIWNWgYhuK81CWFvF1tH9CmMS6qjHJAQshzCd8u6XNpA49JRYsxtWNyH9eQ6xiXXHJWvXnW5iRHjJAUhCMrrEC3KQrACyN6C4dh5ek/PuDUuofXeFpqqvyfpOIVDDusSbsdfe72Nayzc9AnpQq5YKqA98u+lejumn9VTjZm2F74RiPsAElBN7w19OxO6JhI4JsCHosjNpG3TsScEEaK0Klhqepn2jHz0VdqJ7NItvZBZ0A5Q/qH5ndQMiWs/DRb/HnbmXXbl03W3SPzWwMOl+nKwP2IMYVYZlfNi9F0JTmPIj9R730dX00gNUx9axCIJw9IxFoGFzX+WS/orgvGWSbhJT7ZBxNucNfkyVIEnMlwljhKkQ8H47ovAGc8BXSg85CSHGsgr0Fy90usWIQg7/R5GF6AFwEjj/KTMPE1/XNM4ul6pV0Ui6ouKyukhWP/E/55ickFJbVY23fWdeZrZwqrzOIRB6/nW8l9r9hKxsofyIfsQOW6WFByI1tXIrV97xiyxYpbE/n5sVhp2zU2YKynWEk+FcBvQCRehW+Cd3wQBm4Cq7I1LWp0jitYrXuyDsJ4ezeCPHg6Rcjo6vhTLjc7nUyBVyHwL+lw0e9OMqNikq+KognosX8RLvDQreVhWFY0YAfYfgAWjH7fwKvazSSakP5c2/89ed1tHeqrebXt/sz4vPv3AFM0Wsm7Sw88TWDR5ECTBiF2br0seZ4JFweZAf7absIXJWdLTOOE1vUl7erRwd8mDtr0+Lq53DaXeZoY7Ur55R3ZyQNlHhJpSDbuOF1c4GoJzMpVxQ9rgikTK7/2JO3+DokKvhoPysKsP7Ju8e7nDnFUUB9iIdZk+LYlfRUiAI8Ix8us8+UmVgc/nz5qWqgdMf27nK5G/YAe7FIQdZmGW3B9pVtZRNOAA" : "data:image/png;base64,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";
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
        playActorAnim(c, "melee_e", { dur: 0.62, fps: 13 });
        spawnPopup(prey.x, prey.z, c.label + " −1", "#a63d32");
        prey.state = "alarmed";
        if (prey.hp <= 0) {
          prey.alive = false;
          prey.downed = true;
          prey.path = [];
          prey.cone.mesh.visible = false;
          playActorAnim(prey, "down_e", { dur: 0.75, fps: 11, holdLast: true });
          spawnPopup(prey.x, prey.z, "Guard down!", "#2e6b62");
        } else {
          playActorAnim(prey, "hit_e", {
            dur: 0.54,
            fps: 14.5,
            onDone: () => {
              if (!prey.alive) return;
              // Guard counter-strikes adjacent companion; companion can dodge!
              if (Math.hypot(prey.x - c.x, prey.z - c.z) < 3.6) {
                resolveGuardStrikeOnCompanion(prey, c);
              } else {
                setActorAnim(prey, "alarmed_e");
              }
            },
          });
        }
        c.thinkTimer = 1.1;
        c.updateBadge();
        continue;
      }
      if (prey && c.stamina >= 1 && companionStep(c, prey.nodeId, false, true)) {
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
      const hurry = distToTarget >= 3 && !nodeInAnyCone(c.nodeId);
      const sneak = !hurry && mode !== "attack";
      if (companionStep(c, targetId, sneak, hurry)) {
        spawnPopup(c.x, c.z, (hurry ? "Spring" : mode === "attack" ? "Fram" : "Smyg") + " −1⚡", "#2e6b62");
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
  pistolAmmo = 6;
  inventory = [];
  elapsedRun = 0;
  rewardModal.classList.add("hidden");
  defeatModal.classList.add("hidden");
  barkBox.classList.add("hidden");
  setupCycle();
  hasKey = false; evPatrol = false; evBlock = false; evAlarm = false; armedTraps.clear(); openedDoors.clear();
  for (const e of EDGE_LIST) e.blocked = false;
  for (const n of NODE_LIST) n.alarmed = false;

  activePickups = new Map(PICKUPS.map(p => [p.id, { ...p }]));
  buildPickups();

  player = createActor({ id: "astrid", role: "player", stripSet: STRIPS.basePlayer, nodeId: "start", label: "Astrid", height: 2.7, badgeMode: "detect" });
  player.onArriveNode = onPlayerArrive;
  player.updateBadge(0);
  lastZone = "Car Park";
  marta = createActor({ id: "marta", role: "villager", stripSet: STRIPS.villager, nodeId: "prN", label: "Märta", height: 2.45 });

  for (let i = 0; i < partySize; i++) {
    const sp = COMPANION_SPECS[i];
    const startNode = i % 2 === 0 ? "cpSW" : "cpNW";
    const c = createActor({ id: "comp-" + i, role: "companion", stripSet: STRIPS[sp.strips], nodeId: startNode, label: sp.name, height: 2.55, badgeMode: "stamina", maxStamina: 5 });
    c.thinkTimer = 1.2 + i * 0.5;
    c.mode = i % 3 === 1 ? "attack" : i % 3 === 2 ? "loot" : "sneak";
    c.updateBadge();
    companions.push(c);
  }

  for (const spec of GUARD_SPECS) {
    const g = createActor({ id: spec.id, role: "guard", stripSet: STRIPS.guard, nodeId: spec.start, label: spec.label, height: 2.7, hp: 4 });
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
  let best = null, bestD = 2.3;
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
  camTarget.x = Math.max(-40, Math.min(72, camTarget.x));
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
  if (overviewMode) { camTarget.x = 16; camTarget.z = 1; userPanned = true; }
  else { userPanned = false; zoom = DEFAULT_ZOOM; }
});

function camDist() {
  if (overviewMode) {
    // fit whole map (~100 x 44)
    const aspect = camera.aspect || 1;
    const needW = 120 / aspect;
    const span = Math.max(needW, 50);
    return span / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * 1.05;
  }
  return BASE_DIST * zoom * (camera.aspect < 1 ? 1.15 : 1);
}

// Minimap
const mini = document.getElementById("minimap");
const mctx = mini.getContext("2d");
const MM = { x0: -42, x1: 74, z0: -20, z1: 23 };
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
  mctx.fillRect(mmX(39.4), mmY(-19.5), mmX(51.5) - mmX(39.4), mmY(22.5) - mmY(-19.5));
  mctx.fillStyle = "rgba(140, 160, 110, 0.35)";
  mctx.fillRect(mmX(51.5), mmY(-19.5), mmX(74) - mmX(51.5), mmY(22.5) - mmY(-19.5));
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
    const pts = edgeCurvePoints(e);
    mctx.beginPath(); pts.forEach((p, i) => i ? mctx.lineTo(mmX(p[0]), mmY(p[1])) : mctx.moveTo(mmX(p[0]), mmY(p[1]))); mctx.stroke();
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

let pistolAmmo = 6;
let slowMoEnabled = true;
const slowMoBtn = document.getElementById("btn-slowmo");
if (slowMoBtn) {
  slowMoBtn.addEventListener("click", () => {
    slowMoEnabled = !slowMoEnabled;
    slowMoBtn.classList.toggle("active", slowMoEnabled);
    slowMoBtn.setAttribute("aria-pressed", String(slowMoEnabled));
    slowMoBtn.textContent = slowMoEnabled ? "Slow-Mo" : "Slow-Mo Off";
  });
}
let clockPrev = performance.now(), elapsed = 0, hudTimer = 0, miniTimer = 0, coneTimer = 0, hiTimer = 0;
const camPos = new THREE.Vector3();

function animate(now) {
  requestAnimationFrame(animate);
  const rawDt = Math.min(0.05, (now - clockPrev) / 1000);
  clockPrev = now;
  const slowActive = slowMoEnabled && !!cardDrag && !paused && !gameOver;
  viewportEl.classList.toggle("slowmo-dragging", slowActive);
  const dt = paused || gameOver ? 0 : rawDt * (slowActive ? 0.3 : 1.0);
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
    updateEvents(dt);
    updateDetection(dt);

    if (!userPanned && !overviewMode) {
      const lead = camera.aspect < 1 ? 1.5 : 3.0;
      camTarget.x += (player.x + lead - camTarget.x) * Math.min(1, rawDt * 2.2);
      camTarget.z += (player.z - 0.5 - camTarget.z) * Math.min(1, rawDt * 2.2);
    }
  }

  const all = [player, marta, ...companions, ...guards].filter(Boolean);
  const actorK = Math.max(1, Math.min(3.2, camDist() / 24));
  for (const a of all) { if (Math.abs((a.visScale || 1) - actorK) > 0.01) applyActorScale(a, actorK); stepActorAnim(a, dt, animFpsFor(a)); }

  coneTimer += rawDt;
  if (coneTimer > 0.08) {
    coneTimer = 0;
    for (const g of guards) {
      if (!g.alive) continue;
      updateViewCone(g.cone, g.x, g.z, g.viewAngle, g.viewRange, g.halfAngle, g.state);
    }
  }
  for (const sp of pickupSprites.values()) sp.position.y = 1.0 + 0.14 * Math.sin(elapsed * 3.2 + sp.position.x);

  for (let i = flashes.length - 1; i >= 0; i--) {
    const f = flashes[i];
    f.age += rawDt;
    const op = Math.max(0, 1 - f.age / f.dur);
    f.orb.material.opacity = op;
    f.orb.scale.setScalar(1 + f.age * 3.5);
    f.line.material.opacity = op;
    if (f.age >= f.dur) {
      scene.remove(f.orb); scene.remove(f.line);
      f.orb.geometry.dispose(); f.orb.material.dispose();
      f.line.geometry.dispose(); f.line.material.dispose();
      flashes.splice(i, 1);
    }
  }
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
    refreshContextHand();
    const cm = contextMask();
    if ((affordMask() !== lastAffordMask || cm !== lastContextMask) && !cardDrag) renderHand();
    lastContextMask = cm;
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

// v6.1: node legend toggle
(function buildLegend() {
  const vp = document.getElementById("viewport");
  const btn = document.createElement("button");
  btn.id = "btn-legend"; btn.type = "button"; btn.className = "zoom-btn small legend-btn";
  btn.textContent = "?"; btn.title = "Node legend"; btn.setAttribute("aria-label", "Node legend");
  document.querySelector(".zoom-controls").appendChild(btn);
  const box = document.createElement("div");
  box.id = "legend"; box.className = "legend hidden";
  const rows = [
    ["half", "Half cover · crouch behind low object"],
    ["full", "Full cover · hidden behind tall object"],
    ["loot", "Loot · Search here"],
    ["hide", "Hiding spot · Hide"],
    ["lookout", "Lookout · see all guards"],
    ["door", "Door"],
    ["locked", "Locked door · needs key"],
    ["vent", "Vent · Crawl"],
    ["alarm", "Alarm"],
    ["trap", "Trap slot · Set Trap"],
    ["open", "Open path"],
  ];
  box.innerHTML = '<div class="legend-title">Nodes</div>' + rows.map(([k, t]) => '<div class="legend-row"><img alt="" src="' + markerTexture(k).image.toDataURL() + '"><span>' + t + '</span></div>').join("")
    + '<div class="legend-title">Paths</div><div class="legend-paths"><span class="lp normal">walk</span><span class="lp sneak">sneak</span><span class="lp climb">climb</span><span class="lp noisy">noisy</span></div>';
  vp.appendChild(box);
  btn.addEventListener("click", () => box.classList.toggle("hidden"));
})();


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
  setOverview: (on) => { overviewMode = on; if (on) { camTarget.x = 16; camTarget.z = 1; userPanned = true; } },
  setZoom,
  cam: () => ({ zoom, overviewMode, dist: Math.round(camDist() * 10) / 10, target: [Math.round(camTarget.x), Math.round(camTarget.z)] }),
  groundLoaded: () => groundLoaded.slice(),
  actorScreen: () => [player, marta, ...companions, ...guards].filter(Boolean).map(a => { const v = new THREE.Vector3(); a.spriteMesh.getWorldPosition(v); const top = v.clone(); top.y += a.height * 0.5 * (a.visScale || 1); const p = v.project(camera), q = top.project(camera); const r = canvasEl.getBoundingClientRect(); return { id: a.id, loaded: !!(a.spriteMat.map && a.spriteMat.map.image && a.spriteMat.map.image.naturalWidth), visible: a.spriteMesh.visible, x: Math.round(r.left + (p.x + 1) / 2 * r.width), y: Math.round(r.top + (1 - p.y) / 2 * r.height), hPx: Math.round(Math.abs(p.y - q.y) / 2 * r.height * 2) }; }),
  reachExitForTest: () => openRewardScreen(),
  refresh: () => { try { return "ret " + refreshContextHand() + " " + JSON.stringify(handSlots); } catch (e) { return "ERR " + e.stack; } },
  context: () => ({ node: player?.nodeId, kind: NODE_BY_ID.get(player?.nodeId)?.kind, hand: handSlots.map(id => ({ id, reason: cardBlockReason(id) })), losLines: losLines.filter(l => l.visible).length }),
  setHand: (ids) => { handSlots = ids.slice(); handDirty = true; },
  reasons: (id) => Object.keys(CARD_DEFS).map(c => c + ":" + (cardBlockReason(c, id || player.nodeId) || "ok")).join(", "),
  los: (a, b) => { const A = NODE_BY_ID.get(a), g = guards.find(x => x.id === b); return g ? hasLineOfSight(A.x, A.z, g.x, g.z) : null; },
  nodeInfo: () => NODE_LIST.map(n => ({ id: n.id, x: n.x, z: n.z, kind: n.kind })),
  coverCheck: () => NODE_LIST.filter(n => n.kind === "half" || n.kind === "full").map(n => {
    let best = null, bd = Infinity;
    for (const p of COVER_PROPS) { const d = Math.hypot(n.x - p.x, n.z - p.z); if (d < bd) { bd = d; best = p; } }
    return { id: n.id, kind: n.kind, propKind: best && best.kind, dist: Math.round(bd * 10) / 10 };
  }),
  select: (slot) => { selectedSlot = slot; activeCardId = handSlots[slot]; renderHand(); refreshHighlights(); },
  screenOf: (id) => { const n = NODE_BY_ID.get(id); return worldToClient(n.x, n.y || 0, n.z); },
  teleport: (id) => { const n = NODE_BY_ID.get(id); player.nodeId = id; player.x = n.x; player.z = n.z; player.path = []; player.moving = false; queued = null; player.group.position.set(n.x, n.y || 0, n.z); },
  setNextDodgeRoll: (v) => { forcedDodgeRoll = v; },
  triggerGuardStrike: (gid, who = "player") => {
    const g = guards.find(x => x.id === gid) || guards.find(x => x.alive);
    if (!g) return "no-guard";
    if (who === "player") return resolveGuardStrikeOnPlayer(g);
    const c = companions.find(x => x.label.toLowerCase() === who);
    return c ? resolveGuardStrikeOnCompanion(g, c) : "no-comp";
  },
  openedDoors: () => [...openedDoors],
  playSlot: (slot, targetId, guardId) => playSlot(slot, targetId, guardId),
  animState: () => ({
    player: { animKey: player?.animKey, frame: player?.frame, hp: playerHp, maxHp: getMaxHp(), downed: player?.downed },
    companions: companions.map(c => ({ name: c.label, animKey: c.animKey, frame: c.frame, mode: c.mode })),
    guards: guards.map(g => ({ id: g.id, animKey: g.animKey, frame: g.frame, hp: g.hp, alive: g.alive, downed: g.downed })),
    pistolAmmo, slowMoEnabled,
  }),
  playAnim: (who, key, holdLast = false) => {
    const a = who === "player" ? player : companions.find(c => c.label.toLowerCase() === who) || guards.find(g => g.id === who);
    if (!a) return false;
    playActorAnim(a, key, { dur: 1.2, fps: 6, holdLast });
    return a.animKey;
  },
  spawnFlash: (gid) => {
    const g = guards.find(x => x.id === gid);
    if (g && player) spawnMuzzleFlash(player.x, player.z, g.x, g.z);
  },
  setGuardPos: (gid, nid) => {
    const g = guards.find(x => x.id === gid), n = NODE_BY_ID.get(nid);
    if (g && n) { g.nodeId = nid; g.x = n.x; g.z = n.z; g.path = []; g.group.position.set(n.x, n.y || 0, n.z); }
  },
  setStamina: (v) => { stamina = v; syncHud(); },
  setHp: (v) => { playerHp = v; syncHud(); },
  setKey: (v) => { hasKey = !!v; },
  panTo: (x, z, zm) => { userPanned = true; camTarget.x = x; camTarget.z = z; if (zm) zoom = zm; },
};

initRun();
drawMinimap();
camPos.set(camTarget.x, 15, camTarget.z + 11);
requestAnimationFrame(animate);
