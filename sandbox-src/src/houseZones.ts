import type { Vec2 } from "./types";

export type HouseTier = 0 | 1 | 2;

export type HouseFixedZoneId = "house-kitchen" | "house-hallway" | "house-bath";

export type HouseFlexRoomId =
  | "flex-north"
  | "flex-east"
  | "flex-cellar"
  | "flex-south"
  | "flex-west";

export type HouseFlexRoleId =
  | "empty"
  | "sleep"
  | "storage"
  | "medical"
  | "radio"
  | "workshop";

export type HouseGardenZoneId =
  | "garden-farming"
  | "garden-coop"
  | "garden-workshop"
  | "garden-storage"
  | "garden-water"
  | "garden-power"
  | "garden-defense";

export interface HousePatch {
  path: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface HouseFixedZoneDef {
  id: HouseFixedZoneId;
  label: string;
  shortLabel: string;
  icon: string;
  tierLabels: [string, string, string];
  polygon: Vec2[];
  labelPos: Vec2;
  t1Patch: HousePatch;
  t2Patch: HousePatch;
}

export interface HouseFlexRoleDef {
  id: HouseFlexRoleId;
  label: string;
  shortLabel: string;
  icon: string;
  t1Label: string;
  t2Label: string;
  t1Path?: string;
  t2Path?: string;
  /** Optional width scale multiplier for this role so furniture proportions match doorways */
  scaleMult?: number;
}

export interface HouseFlexRoomDef {
  id: HouseFlexRoomId;
  label: string;
  shortLabel: string;
  polygon: Vec2[];
  labelPos: Vec2;
  /** Center point where the chosen flex role furniture is grounded */
  anchor: Vec2;
  /** Target sprite width in image px */
  targetW: number;
  /** Optional seamless floor/wall erase patch to remove baked base furniture when empty or swapped */
  emptyPatch?: HousePatch;
}

export interface HouseGardenSpriteSpec {
  path: string;
  /** Ground contact center X in 1280x1280 image px */
  x: number;
  /** Ground contact base Y in 1280x1280 image px (also used for depth sorting with characters) */
  y: number;
  /** Draw width/height in image px */
  size: number;
  shadowRx: number;
  shadowRy: number;
  shadowDy?: number;
  /** Normalized anchor Y inside sprite (default 0.72) */
  anchorY?: number;
}

export interface HouseGardenZoneDef {
  id: HouseGardenZoneId;
  label: string;
  shortLabel: string;
  icon: string;
  tierLabels: [string, string, string];
  polygon: Vec2[];
  labelPos: Vec2;
  t1Sprites: HouseGardenSpriteSpec[];
  t2Sprites: HouseGardenSpriteSpec[];
}

export interface HouseFlexSlotState {
  role: HouseFlexRoleId;
  tier: 1 | 2;
}

export interface HouseState {
  fixed: Record<HouseFixedZoneId, HouseTier>;
  flex: Record<HouseFlexRoomId, HouseFlexSlotState>;
  garden: Record<HouseGardenZoneId, HouseTier>;
}

/**
 * 3 Fixed Indoor Rooms for Bas 2: Villahuset
 * Coordinates calibrated against 1280x1280 house-interior-overview.webp
 */
export const HOUSE_FIXED_ZONES: HouseFixedZoneDef[] = [
  {
    id: "house-kitchen",
    label: "Kök",
    shortLabel: "Kök",
    icon: "🍳",
    tierLabels: ["Dött kök", "Stormkök", "Elverksdrivet kök"],
    polygon: [
      { x: 240, y: 390 },
      { x: 425, y: 270 },
      { x: 545, y: 365 },
      { x: 455, y: 550 },
      { x: 245, y: 585 },
    ],
    labelPos: { x: 375, y: 455 },
    t1Patch: {
      path: "assets/bases/house-zones/house-kitchen-t1.webp",
      x: 255,
      y: 355,
      w: 230,
      h: 175,
    },
    t2Patch: {
      path: "assets/bases/house-zones/house-kitchen-t2.webp",
      x: 262,
      y: 341,
      w: 230,
      h: 240,
    },
  },
  {
    id: "house-hallway",
    label: "Entréhall",
    shortLabel: "Entré",
    icon: "🚪",
    tierLabels: ["Standarddörr", "Barrikaderad entré", "Förstärkt hall & spärr"],
    polygon: [
      { x: 55, y: 440 },
      { x: 245, y: 395 },
      { x: 275, y: 635 },
      { x: 145, y: 745 },
      { x: 55, y: 645 },
    ],
    labelPos: { x: 155, y: 585 },
    t1Patch: {
      path: "assets/bases/house-zones/house-hallway-t1.webp",
      x: 72,
      y: 405,
      w: 170,
      h: 265,
    },
    t2Patch: {
      path: "assets/bases/house-zones/house-hallway-t2.webp",
      x: 72,
      y: 405,
      w: 170,
      h: 265,
    },
  },
  {
    id: "house-bath",
    label: "Tvätt & Bastu",
    shortLabel: "Tvätt/Bastu",
    icon: "🛁",
    tierLabels: ["Avstängt bad/tvätt", "Nödvatten & tvättbalja", "Varmvatten & bastuvärme"],
    polygon: [
      { x: 915, y: 495 },
      { x: 1055, y: 395 },
      { x: 1215, y: 515 },
      { x: 1085, y: 735 },
      { x: 905, y: 620 },
    ],
    labelPos: { x: 1055, y: 590 },
    t1Patch: {
      path: "assets/bases/house-zones/house-bath-t1.webp",
      x: 915,
      y: 455,
      w: 270,
      h: 255,
    },
    t2Patch: {
      path: "assets/bases/house-zones/house-bath-t2.webp",
      x: 915,
      y: 455,
      w: 270,
      h: 255,
    },
  },
];

/**
 * Available Room Roles for the 5 Selectable Flex Rooms in Villahuset
 */
export const HOUSE_FLEX_ROLES: HouseFlexRoleDef[] = [
  {
    id: "empty",
    label: "Tomt rum",
    shortLabel: "Tomt",
    icon: "⬜",
    t1Label: "Tomt rum",
    t2Label: "Tomt rum",
  },
  {
    id: "sleep",
    label: "Sovrum",
    shortLabel: "Sovrum",
    icon: "🛏️",
    t1Label: "Golv-madrasser",
    t2Label: "Isolerat sovrum",
    t1Path: "assets/buildings/sleep-t1-floor-mat-pillow.webp",
    t2Path: "assets/buildings/sleep-t3-wooden-bed.webp",
    scaleMult: 0.98,
  },
  {
    id: "storage",
    label: "Förråd & frys",
    shortLabel: "Förråd",
    icon: "📦",
    t1Label: "Förrådslådor",
    t2Label: "Frysbox & skafferi",
    t1Path: "assets/bases/house-zones/flex-storage-t1.webp",
    t2Path: "assets/bases/house-zones/flex-storage-t2.webp",
    scaleMult: 0.95,
  },
  {
    id: "medical",
    label: "Sjukvrå",
    shortLabel: "Sjukvrå",
    icon: "🩹",
    t1Label: "Första hjälpen",
    t2Label: "Utrustad sjukvrå",
    t1Path: "assets/bases/house-zones/flex-medical-t1.webp",
    t2Path: "assets/bases/house-zones/flex-medical-t2.webp",
    scaleMult: 1.04,
  },
  {
    id: "radio",
    label: "Radiostation",
    shortLabel: "Radio",
    icon: "📻",
    t1Label: "Fönsterradio",
    t2Label: "Komplett radiostation",
    t1Path: "assets/bases/house-zones/flex-radio-t1.webp",
    t2Path: "assets/bases/house-zones/flex-radio-t2.webp",
    scaleMult: 0.98,
  },
  {
    id: "workshop",
    label: "Inomhusverkstad",
    shortLabel: "Verkstad",
    icon: "🔨",
    t1Label: "Verktygsbord",
    t2Label: "Arbetsbänk",
    t1Path: "assets/buildings/workshop-t1-makeshift-tool-table.webp",
    t2Path: "assets/buildings/workshop-t2-covered-workbench.webp",
    scaleMult: 0.94,
  },
];

export const HOUSE_FLEX_ROLE_MAP = new Map<HouseFlexRoleId, HouseFlexRoleDef>(
  HOUSE_FLEX_ROLES.map((r) => [r.id, r])
);

/**
 * 5 Selectable Flex Rooms indoors in Bas 2: Villahuset
 */
export const HOUSE_FLEX_ROOMS: HouseFlexRoomDef[] = [
  {
    id: "flex-north",
    label: "Övre fönsterrummet",
    shortLabel: "Övre rum",
    polygon: [
      { x: 545, y: 265 },
      { x: 685, y: 175 },
      { x: 845, y: 275 },
      { x: 705, y: 385 },
    ],
    labelPos: { x: 685, y: 280 },
    anchor: { x: 675, y: 295 },
    targetW: 162,
  },
  {
    id: "flex-east",
    label: "Östra kammaren",
    shortLabel: "Kammare",
    polygon: [
      { x: 690, y: 465 },
      { x: 835, y: 355 },
      { x: 965, y: 445 },
      { x: 835, y: 635 },
      { x: 680, y: 545 },
    ],
    labelPos: { x: 805, y: 505 },
    anchor: { x: 805, y: 500 },
    targetW: 165,
    emptyPatch: {
      path: "assets/bases/house-zones/house-flex-east-empty.webp",
      x: 680,
      y: 370,
      w: 265,
      h: 345,
    },
  },
  {
    id: "flex-cellar",
    label: "Källarförråd",
    shortLabel: "Källare",
    polygon: [
      { x: 815, y: 720 },
      { x: 925, y: 640 },
      { x: 1045, y: 725 },
      { x: 930, y: 835 },
    ],
    labelPos: { x: 928, y: 745 },
    anchor: { x: 928, y: 742 },
    targetW: 124,
  },
  {
    id: "flex-south",
    label: "Stora allrummet",
    shortLabel: "Allrum",
    polygon: [
      { x: 445, y: 845 },
      { x: 615, y: 715 },
      { x: 785, y: 835 },
      { x: 605, y: 1005 },
    ],
    labelPos: { x: 605, y: 860 },
    anchor: { x: 605, y: 855 },
    targetW: 196,
    emptyPatch: {
      path: "assets/bases/house-zones/house-flex-south-empty.webp",
      x: 415,
      y: 670,
      w: 395,
      h: 365,
    },
  },
  {
    id: "flex-west",
    label: "Spisvrån",
    shortLabel: "Spisvrå",
    polygon: [
      { x: 245, y: 755 },
      { x: 395, y: 655 },
      { x: 505, y: 745 },
      { x: 375, y: 865 },
    ],
    labelPos: { x: 375, y: 765 },
    anchor: { x: 375, y: 760 },
    targetW: 152,
  },
];

/**
 * 7 Outdoor Garden / Yard Zones for Bas 2: Villahuset (Hybridgård — NO cattle or horses!)
 * Coordinates calibrated against 1280x1280 base-house-plot-overview.webp
 */
export const HOUSE_GARDEN_ZONES: HouseGardenZoneDef[] = [
  {
    id: "garden-farming",
    label: "Trädgårdsland",
    shortLabel: "Odling",
    icon: "🌱",
    tierLabels: ["Öppen gräsmatta", "Odlingslådor", "Upphöjda odlingsbäddar"],
    polygon: [
      { x: 175, y: 695 },
      { x: 275, y: 615 },
      { x: 385, y: 695 },
      { x: 275, y: 775 },
    ],
    labelPos: { x: 275, y: 695 },
    t1Sprites: [
      {
        path: "assets/buildings/farming-t1-planter-boxes.webp",
        x: 275,
        y: 725,
        size: 148,
        shadowRx: 52,
        shadowRy: 24,
        shadowDy: -6,
        anchorY: 0.72,
      },
    ],
    t2Sprites: [
      {
        path: "assets/buildings/farming-t2-raised-garden-beds.webp",
        x: 275,
        y: 735,
        size: 168,
        shadowRx: 62,
        shadowRy: 28,
        shadowDy: -6,
        anchorY: 0.74,
      },
    ],
  },
  {
    id: "garden-coop",
    label: "Litet hönshus",
    shortLabel: "Hönshus",
    icon: "🐔",
    tierLabels: ["Ingen hönsgård", "Kompakt hönshus", "Villagårdens hönshus"],
    polygon: [
      { x: 355, y: 840 },
      { x: 455, y: 765 },
      { x: 560, y: 840 },
      { x: 455, y: 920 },
    ],
    labelPos: { x: 455, y: 845 },
    t1Sprites: [
      {
        path: "assets/buildings/house-chickens-t1-compact-coop.webp",
        x: 455,
        y: 878,
        size: 158,
        shadowRx: 58,
        shadowRy: 26,
        shadowDy: -8,
        anchorY: 0.74,
      },
    ],
    t2Sprites: [
      {
        path: "assets/buildings/house-chickens-t2-backyard-coop-run.webp",
        x: 455,
        y: 882,
        size: 172,
        shadowRx: 64,
        shadowRy: 28,
        shadowDy: -8,
        anchorY: 0.74,
      },
    ],
  },
  {
    id: "garden-workshop",
    label: "Verkstadsbod",
    shortLabel: "Verkstad",
    icon: "🔨",
    tierLabels: ["Ingen uteverkstad", "Verktygsbord", "Täckt arbetsbänk"],
    polygon: [
      { x: 535, y: 945 },
      { x: 625, y: 875 },
      { x: 720, y: 945 },
      { x: 625, y: 1020 },
    ],
    labelPos: { x: 625, y: 950 },
    t1Sprites: [
      {
        path: "assets/buildings/workshop-t1-makeshift-tool-table.webp",
        x: 625,
        y: 978,
        size: 122,
        shadowRx: 44,
        shadowRy: 20,
        shadowDy: -8,
        anchorY: 0.76,
      },
    ],
    t2Sprites: [
      {
        path: "assets/buildings/workshop-t2-covered-workbench.webp",
        x: 625,
        y: 985,
        size: 142,
        shadowRx: 52,
        shadowRy: 22,
        shadowDy: -8,
        anchorY: 0.78,
      },
    ],
  },
  {
    id: "garden-storage",
    label: "Förråd & vedskjul",
    shortLabel: "Förråd",
    icon: "📦",
    tierLabels: ["Inget skjul", "Presenningsställ", "Förstärkt förrådsbod"],
    polygon: [
      { x: 655, y: 815 },
      { x: 740, y: 745 },
      { x: 830, y: 815 },
      { x: 740, y: 885 },
    ],
    labelPos: { x: 740, y: 820 },
    t1Sprites: [
      {
        path: "assets/buildings/storage-t1-tarp-supply-rack.webp",
        x: 740,
        y: 852,
        size: 142,
        shadowRx: 50,
        shadowRy: 22,
        shadowDy: -8,
        anchorY: 0.74,
      },
    ],
    t2Sprites: [
      {
        path: "assets/buildings/storage-t2-reinforced-supply-shed.webp",
        x: 740,
        y: 856,
        size: 156,
        shadowRx: 56,
        shadowRy: 25,
        shadowDy: -8,
        anchorY: 0.75,
      },
    ],
  },
  {
    id: "garden-water",
    label: "Regnvatten & brunn",
    shortLabel: "Regnvatten",
    icon: "💧",
    tierLabels: ["Bara gårdsbrunn", "Regntunnor", "Filtrerad vattencistern"],
    polygon: [
      { x: 865, y: 675 },
      { x: 930, y: 620 },
      { x: 995, y: 675 },
      { x: 930, y: 730 },
    ],
    labelPos: { x: 930, y: 675 },
    t1Sprites: [
      {
        path: "assets/buildings/water-t1-rain-barrels.webp",
        x: 930,
        y: 710,
        size: 112,
        shadowRx: 38,
        shadowRy: 18,
        shadowDy: -6,
        anchorY: 0.78,
      },
    ],
    t2Sprites: [
      {
        path: "assets/buildings/water-t2-filtered-water-cistern.webp",
        x: 930,
        y: 714,
        size: 122,
        shadowRx: 42,
        shadowRy: 20,
        shadowDy: -6,
        anchorY: 0.8,
      },
    ],
  },
  {
    id: "garden-power",
    label: "Elverk & solcell",
    shortLabel: "Elverk",
    icon: "⚡",
    tierLabels: ["Ingen ström", "Bensinelverk", "Elverk + 12V solcell"],
    polygon: [
      { x: 785, y: 525 },
      { x: 855, y: 480 },
      { x: 920, y: 535 },
      { x: 850, y: 580 },
    ],
    labelPos: { x: 852, y: 528 },
    t1Sprites: [
      {
        path: "assets/buildings/power-generator.webp",
        x: 828,
        y: 544,
        size: 74,
        shadowRx: 26,
        shadowRy: 12,
        shadowDy: -4,
        anchorY: 0.78,
      },
    ],
    t2Sprites: [
      {
        path: "assets/buildings/power-generator.webp",
        x: 824,
        y: 542,
        size: 72,
        shadowRx: 25,
        shadowRy: 12,
        shadowDy: -4,
        anchorY: 0.78,
      },
      {
        path: "assets/buildings/power-solar-12v-battery.webp",
        x: 880,
        y: 562,
        size: 70,
        shadowRx: 24,
        shadowRy: 12,
        shadowDy: -4,
        anchorY: 0.76,
      },
    ],
  },
  {
    id: "garden-defense",
    label: "Mur & infartsport",
    shortLabel: "Mur & port",
    icon: "🛡️",
    tierLabels: ["Öppen infart", "Barrikaderad träport", "Förstärkt stålport"],
    polygon: [
      { x: 845, y: 785 },
      { x: 915, y: 730 },
      { x: 985, y: 785 },
      { x: 915, y: 845 },
    ],
    labelPos: { x: 915, y: 785 },
    t1Sprites: [
      {
        path: "assets/buildings/gate-t1-barricaded-wooden-gate.webp",
        x: 915,
        y: 820,
        size: 132,
        shadowRx: 48,
        shadowRy: 22,
        shadowDy: -8,
        anchorY: 0.76,
      },
    ],
    t2Sprites: [
      {
        path: "assets/buildings/gate-t2-reinforced-steel-gate.webp",
        x: 915,
        y: 822,
        size: 136,
        shadowRx: 50,
        shadowRy: 22,
        shadowDy: -8,
        anchorY: 0.76,
      },
    ],
  },
];

export const DEFAULT_HOUSE_STATE: HouseState = {
  fixed: {
    "house-kitchen": 1,
    "house-hallway": 1,
    "house-bath": 1,
  },
  flex: {
    "flex-north": { role: "radio", tier: 1 },
    "flex-east": { role: "sleep", tier: 2 },
    "flex-cellar": { role: "storage", tier: 2 },
    "flex-south": { role: "medical", tier: 1 },
    "flex-west": { role: "workshop", tier: 1 },
  },
  garden: {
    "garden-farming": 1,
    "garden-coop": 1,
    "garden-workshop": 1,
    "garden-storage": 1,
    "garden-water": 1,
    "garden-power": 1,
    "garden-defense": 1,
  },
};

export function makeHouseIndoorPreset(mode: "empty" | "t1" | "t2"): HouseState["fixed"] & {} extends never ? never : Pick<HouseState, "fixed" | "flex"> {
  if (mode === "empty") {
    return {
      fixed: { "house-kitchen": 0, "house-hallway": 0, "house-bath": 0 },
      flex: {
        "flex-north": { role: "empty", tier: 1 },
        "flex-east": { role: "empty", tier: 1 },
        "flex-cellar": { role: "empty", tier: 1 },
        "flex-south": { role: "empty", tier: 1 },
        "flex-west": { role: "empty", tier: 1 },
      },
    };
  }
  const tier: 1 | 2 = mode === "t1" ? 1 : 2;
  return {
    fixed: { "house-kitchen": tier, "house-hallway": tier, "house-bath": tier },
    flex: {
      "flex-north": { role: "radio", tier },
      "flex-east": { role: "sleep", tier },
      "flex-cellar": { role: "storage", tier },
      "flex-south": { role: "medical", tier },
      "flex-west": { role: "workshop", tier },
    },
  };
}

export function makeHouseGardenPreset(tier: HouseTier): HouseState["garden"] {
  return {
    "garden-farming": tier,
    "garden-coop": tier,
    "garden-workshop": tier,
    "garden-storage": tier,
    "garden-water": tier,
    "garden-power": tier,
    "garden-defense": tier,
  };
}

export const HOUSE_ZONE_PRELOAD_PATHS: string[] = Array.from(
  new Set([
    ...HOUSE_FIXED_ZONES.flatMap((z) => [z.t1Patch.path, z.t2Patch.path]),
    ...HOUSE_FLEX_ROOMS.flatMap((r) => (r.emptyPatch ? [r.emptyPatch.path] : [])),
    ...HOUSE_FLEX_ROLES.flatMap((r) => [r.t1Path, r.t2Path].filter((p): p is string => Boolean(p))),
    ...HOUSE_GARDEN_ZONES.flatMap((z) => [
      ...z.t1Sprites.map((s) => s.path),
      ...z.t2Sprites.map((s) => s.path),
    ]),
  ])
);
