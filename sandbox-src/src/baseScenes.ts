import type { NpcId } from "./npcDialogue";
import type { Vec2 } from "./types";

export type BaseId = "apt" | "house" | "farm";
export type EnvId = "outdoor" | "indoor";
export type AptLayoutId = "apt-2" | "apt-3" | "apt-corner";
export type HouseLayoutId = "house-1" | "house-2" | "house-3";
export type FarmLayoutId = "farm-1" | "farm-2" | "farm-3" | "farm-classic";
export type SceneKey = AptLayoutId | HouseLayoutId | "farm-1" | "farm-2" | "farm-3" | "farm-indoor";

export interface PolygonZone {
  id: string;
  label?: string;
  points: Vec2[];
}

export interface RoomWaypoint {
  id: string;
  x: number;
  y: number;
  neighbors: string[];
}

export interface SceneNpcSeed {
  id: NpcId;
  name: string;
  x: number;
  y: number;
  facingLeft?: boolean;
  /** Keep indoor activities realistic (e.g. no outdoor wood-chopping indoors) */
  allowActivity: boolean;
  preferredNodes: string[];
}

export interface TestPropTemplate {
  id: string;
  label: string;
  icon: string;
  path: string;
  /** Multiplier relative to scene's charDrawSize so props automatically match doorway scale */
  scaleVsChar: number;
  /** Normalized foot/base y inside 512x512 sprite */
  footRatio: number;
}

export interface PlacedTestProp {
  uid: string;
  templateId: string;
  x: number;
  y: number;
  scaleMult: number;
}

export interface BaseSceneConfig {
  key: SceneKey;
  baseId: BaseId;
  envId: EnvId;
  title: string;
  subtitle: string;
  imagePath: string;
  width: number;
  height: number;
  /** Measured doorway height in image px */
  doorwayPx: number;
  /** Calibrated visible player height in image px (~88-90% of doorway height) */
  playerVisiblePx: number;
  /** Draw size of 256x256 character strip cell in image px (playerVisiblePx / 0.887) */
  charDrawSize: number;
  /** Walk speed in image px/sec */
  walkSpeed: number;
  defaultZoom: number;
  /** Optional closer default zoom on narrow phone screens (<=600px) */
  mobileDefaultZoom?: number;
  defaultPan: Vec2;
  playerSpawn: Vec2;
  walkZones: PolygonZone[];
  blockedZones?: PolygonZone[];
  waypoints: RoomWaypoint[];
  npcs: SceneNpcSeed[];
  defaultProps: Omit<PlacedTestProp, "uid">[];
}

export const CHARACTER_FOOT_RATIO = 237 / 256; // 0.9258 locked foot_y
export const CHARACTER_VIS_RATIO = 227 / 256;  // 0.8867 visible character height ratio

export const TEST_PROP_TEMPLATES: TestPropTemplate[] = [
  {
    id: "wooden-bed",
    label: "Träsäng",
    icon: "🛏️",
    path: "assets/buildings/sleep-t3-wooden-bed.webp",
    scaleVsChar: 1.08,
    footRatio: 0.924,
  },
  {
    id: "sofa",
    label: "Soffa",
    icon: "🛋️",
    path: "assets/buildings/sleep-t2-sofa-couch.webp",
    scaleVsChar: 1.02,
    footRatio: 0.891,
  },
  {
    id: "floor-mat",
    label: "Golvmatta",
    icon: "🧶",
    path: "assets/buildings/sleep-t1-floor-mat-pillow.webp",
    scaleVsChar: 0.95,
    footRatio: 0.799,
  },
  {
    id: "wood-stove",
    label: "Vedspis",
    icon: "🔥",
    path: "assets/buildings/hearth-t2-cast-iron-wood-stove.webp",
    scaleVsChar: 0.92,
    footRatio: 0.928,
  },
  {
    id: "medical-corner",
    label: "Första hjälpen",
    icon: "🩹",
    path: "assets/buildings/apt-medical-t1-first-aid-corner.webp",
    scaleVsChar: 0.96,
    footRatio: 0.947,
  },
  {
    id: "radio-table",
    label: "Radiobord",
    icon: "📻",
    path: "assets/buildings/apt-radio-t1-window-radio-table.webp",
    scaleVsChar: 0.96,
    footRatio: 0.945,
  },
  {
    id: "storage-crates",
    label: "Förrådslådor",
    icon: "📦",
    path: "assets/buildings/apt-storage-t1-stacked-crates-shelf.webp",
    scaleVsChar: 0.98,
    footRatio: 0.947,
  },
  {
    id: "tool-table",
    label: "Verktygsbord",
    icon: "🔨",
    path: "assets/buildings/workshop-t1-makeshift-tool-table.webp",
    scaleVsChar: 0.96,
    footRatio: 0.875,
  },
];

export const TEST_PROP_MAP = new Map<string, TestPropTemplate>(
  TEST_PROP_TEMPLATES.map((t) => [t.id, t])
);

export const BASE_SCENE_CONFIGS: Record<SceneKey, BaseSceneConfig> = {
  "farm-indoor": {
    key: "farm-indoor",
    baseId: "farm",
    envId: "indoor",
    title: "Bondgården — Inomhus",
    subtitle: "Mangårdsbyggnaden: kök, kakelugn, matsal & sovrum",
    imagePath: "assets/bases/farm-house-interior-overview.webp",
    width: 1280,
    height: 1280,
    doorwayPx: 155,
    playerVisiblePx: 138,
    charDrawSize: 156,
    walkSpeed: 185,
    defaultZoom: 1.18,
    defaultPan: { x: 0, y: -12 },
    playerSpawn: { x: 488, y: 745 },
    walkZones: [
      {
        id: "kitchen",
        label: "Kök & entré",
        points: [
          { x: 155, y: 605 },
          { x: 350, y: 495 },
          { x: 465, y: 575 },
          { x: 255, y: 695 },
        ],
      },
      {
        id: "living",
        label: "Allrum & matsal",
        points: [
          { x: 365, y: 710 },
          { x: 645, y: 545 },
          { x: 865, y: 685 },
          { x: 565, y: 970 },
          { x: 355, y: 855 },
        ],
      },
      {
        id: "hallway",
        label: "Övre korridor",
        points: [
          { x: 580, y: 415 },
          { x: 690, y: 460 },
          { x: 705, y: 575 },
          { x: 585, y: 555 },
        ],
      },
      {
        id: "porch",
        label: "Veranda & hall",
        points: [
          { x: 360, y: 825 },
          { x: 495, y: 830 },
          { x: 525, y: 940 },
          { x: 375, y: 945 },
        ],
      },
    ],
    blockedZones: [
      {
        id: "farm_dining_table",
        label: "Matbord",
        points: [
          { x: 515, y: 745 },
          { x: 645, y: 665 },
          { x: 735, y: 735 },
          { x: 605, y: 845 },
        ],
      },
    ],
    waypoints: [
      { id: "k1", x: 235, y: 635, neighbors: ["k2"] },
      { id: "k2", x: 365, y: 585, neighbors: ["k1", "door_mid"] },
      { id: "door_mid", x: 485, y: 680, neighbors: ["k2", "liv_w", "liv_n"] },
      { id: "liv_w", x: 470, y: 770, neighbors: ["door_mid", "liv_s", "porch"] },
      { id: "porch", x: 445, y: 875, neighbors: ["liv_w", "liv_s"] },
      { id: "liv_s", x: 575, y: 905, neighbors: ["liv_w", "porch", "liv_e"] },
      { id: "liv_e", x: 745, y: 720, neighbors: ["liv_s", "liv_n"] },
      { id: "liv_n", x: 660, y: 605, neighbors: ["door_mid", "liv_e", "hall"] },
      { id: "hall", x: 630, y: 505, neighbors: ["liv_n"] },
    ],
    npcs: [
      { id: "erik", name: "Erik", x: 305, y: 625, facingLeft: false, allowActivity: false, preferredNodes: ["k1", "k2", "door_mid"] },
      { id: "maja", name: "Maja", x: 685, y: 615, facingLeft: true, allowActivity: true, preferredNodes: ["liv_n", "liv_e", "hall"] },
      { id: "jonas", name: "Jonas", x: 495, y: 895, facingLeft: false, allowActivity: true, preferredNodes: ["liv_s", "porch", "liv_w"] },
      { id: "elin", name: "Elin", x: 635, y: 515, facingLeft: false, allowActivity: true, preferredNodes: ["hall", "liv_n", "door_mid"] },
    ],
    defaultProps: [],
  },

  "apt-corner": {
    "key": "apt-corner",
    "baseId": "apt",
    "envId": "indoor",
    "title": "Lägenhet 3 — Hörnlägenhet",
    "subtitle": "Stegvis hörnlägenhet i svensk innegård med 6 rum, central hall, hörnbalkong & bröte i basläge",
    "imagePath": "assets/bases/apt-25d-corner/empty.webp",
    "width": 1280,
    "height": 720,
    "doorwayPx": 128,
    "playerVisiblePx": 104,
    "charDrawSize": 106,
    "walkSpeed": 155,
    "defaultZoom": 1,
    "mobileDefaultZoom": 1.55,
    "defaultPan": {
      "x": 0,
      "y": 0
    },
    "playerSpawn": {
      "x": 580,
      "y": 342
    },
    "walkZones": [
      {
        "id": "wz-hall",
        "points": [
          {
            "x": 285,
            "y": 308
          },
          {
            "x": 1035,
            "y": 308
          },
          {
            "x": 1035,
            "y": 374
          },
          {
            "x": 285,
            "y": 374
          }
        ]
      },
      {
        "id": "wz-badrum",
        "points": [
          {
            "x": 355,
            "y": 225
          },
          {
            "x": 455,
            "y": 225
          },
          {
            "x": 455,
            "y": 322
          },
          {
            "x": 355,
            "y": 322
          }
        ]
      },
      {
        "id": "wz-forrad",
        "points": [
          {
            "x": 575,
            "y": 230
          },
          {
            "x": 695,
            "y": 230
          },
          {
            "x": 695,
            "y": 322
          },
          {
            "x": 575,
            "y": 322
          }
        ]
      },
      {
        "id": "wz-kok",
        "points": [
          {
            "x": 850,
            "y": 235
          },
          {
            "x": 1005,
            "y": 235
          },
          {
            "x": 1005,
            "y": 322
          },
          {
            "x": 850,
            "y": 322
          }
        ]
      },
      {
        "id": "wz-sjukvra",
        "points": [
          {
            "x": 285,
            "y": 360
          },
          {
            "x": 382,
            "y": 360
          },
          {
            "x": 382,
            "y": 545
          },
          {
            "x": 285,
            "y": 545
          }
        ]
      },
      {
        "id": "wz-radio",
        "points": [
          {
            "x": 575,
            "y": 360
          },
          {
            "x": 665,
            "y": 360
          },
          {
            "x": 665,
            "y": 565
          },
          {
            "x": 575,
            "y": 565
          }
        ]
      },
      {
        "id": "wz-verkstad",
        "points": [
          {
            "x": 855,
            "y": 360
          },
          {
            "x": 925,
            "y": 360
          },
          {
            "x": 925,
            "y": 545
          },
          {
            "x": 855,
            "y": 545
          }
        ]
      },
      {
        "id": "wz-balkong",
        "points": [
          {
            "x": 1030,
            "y": 310
          },
          {
            "x": 1135,
            "y": 310
          },
          {
            "x": 1135,
            "y": 378
          },
          {
            "x": 1030,
            "y": 378
          }
        ]
      }
    ],
    "waypoints": [
      {
        "id": "hall_west",
        "x": 335,
        "y": 342,
        "neighbors": [
          "hall_mid",
          "badrum_mid",
          "sjukvra_mid"
        ]
      },
      {
        "id": "hall_mid",
        "x": 620,
        "y": 342,
        "neighbors": [
          "hall_west",
          "hall_east",
          "forrad_mid",
          "radio_mid"
        ]
      },
      {
        "id": "hall_east",
        "x": 890,
        "y": 342,
        "neighbors": [
          "hall_mid",
          "kok_mid",
          "verkstad_mid",
          "balcony_door"
        ]
      },
      {
        "id": "badrum_mid",
        "x": 405,
        "y": 268,
        "neighbors": [
          "hall_west"
        ]
      },
      {
        "id": "forrad_mid",
        "x": 635,
        "y": 272,
        "neighbors": [
          "hall_mid"
        ]
      },
      {
        "id": "kok_mid",
        "x": 918,
        "y": 272,
        "neighbors": [
          "hall_east",
          "balcony_door"
        ]
      },
      {
        "id": "sjukvra_mid",
        "x": 332,
        "y": 500,
        "neighbors": [
          "hall_west"
        ]
      },
      {
        "id": "radio_mid",
        "x": 618,
        "y": 518,
        "neighbors": [
          "hall_mid"
        ]
      },
      {
        "id": "verkstad_mid",
        "x": 888,
        "y": 500,
        "neighbors": [
          "hall_east"
        ]
      },
      {
        "id": "balcony_door",
        "x": 1018,
        "y": 320,
        "neighbors": [
          "hall_east",
          "kok_mid",
          "balcony_mid"
        ]
      },
      {
        "id": "balcony_mid",
        "x": 1085,
        "y": 348,
        "neighbors": [
          "balcony_door"
        ]
      }
    ],
    "npcs": [
      {
        "id": "erik",
        "name": "Erik",
        "x": 332,
        "y": 500,
        "facingLeft": false,
        "allowActivity": true,
        "preferredNodes": [
          "sjukvra_mid",
          "hall_west",
          "hall_mid"
        ]
      },
      {
        "id": "maja",
        "name": "Maja",
        "x": 618,
        "y": 518,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "radio_mid",
          "hall_mid",
          "kok_mid"
        ]
      },
      {
        "id": "jonas",
        "name": "Jonas",
        "x": 888,
        "y": 500,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "verkstad_mid",
          "hall_east",
          "forrad_mid"
        ]
      }
    ],
    "defaultProps": []
  },
  "house-1": {
    "key": "house-1",
    "baseId": "house",
    "envId": "indoor",
    "title": "Hus 1 — Villan",
    "subtitle": "Klassisk svensk faluröd villa med 6 rum, utekök vid köksdörren, hönsgård & odling med elverksplats",
    "imagePath": "assets/bases/house-25d-1/empty.webp",
    "width": 1280,
    "height": 720,
    "doorwayPx": 114,
    "playerVisiblePx": 94,
    "charDrawSize": 96,
    "walkSpeed": 155,
    "defaultZoom": 1,
    "mobileDefaultZoom": 1.55,
    "defaultPan": {
      "x": 0,
      "y": 0
    },
    "playerSpawn": {
      "x": 365,
      "y": 405
    },
    "walkZones": [
      {
        "id": "wz-corridor",
        "points": [
          {
            "x": 220,
            "y": 215
          },
          {
            "x": 775,
            "y": 215
          },
          {
            "x": 775,
            "y": 272
          },
          {
            "x": 220,
            "y": 272
          }
        ]
      },
      {
        "id": "wz-front-hall",
        "points": [
          {
            "x": 325,
            "y": 265
          },
          {
            "x": 420,
            "y": 265
          },
          {
            "x": 420,
            "y": 530
          },
          {
            "x": 315,
            "y": 530
          }
        ]
      },
      {
        "id": "wz-workshop",
        "points": [
          {
            "x": 215,
            "y": 265
          },
          {
            "x": 285,
            "y": 265
          },
          {
            "x": 295,
            "y": 415
          },
          {
            "x": 195,
            "y": 415
          }
        ]
      },
      {
        "id": "wz-bathroom",
        "points": [
          {
            "x": 640,
            "y": 265
          },
          {
            "x": 705,
            "y": 265
          },
          {
            "x": 700,
            "y": 425
          },
          {
            "x": 625,
            "y": 425
          }
        ]
      },
      {
        "id": "wz-yard-path",
        "points": [
          {
            "x": 310,
            "y": 525
          },
          {
            "x": 890,
            "y": 525
          },
          {
            "x": 910,
            "y": 640
          },
          {
            "x": 310,
            "y": 640
          }
        ]
      },
      {
        "id": "wz-side-yard",
        "points": [
          {
            "x": 815,
            "y": 255
          },
          {
            "x": 935,
            "y": 255
          },
          {
            "x": 915,
            "y": 565
          },
          {
            "x": 810,
            "y": 565
          }
        ]
      }
    ],
    "waypoints": [
      {
        "id": "hall_entry",
        "x": 365,
        "y": 420,
        "neighbors": [
          "hall_center",
          "front_steps"
        ]
      },
      {
        "id": "hall_center",
        "x": 370,
        "y": 255,
        "neighbors": [
          "hall_entry",
          "bedroom_mid",
          "radio_mid",
          "storage_front"
        ]
      },
      {
        "id": "bedroom_mid",
        "x": 255,
        "y": 248,
        "neighbors": [
          "hall_center",
          "workshop_door"
        ]
      },
      {
        "id": "workshop_door",
        "x": 248,
        "y": 310,
        "neighbors": [
          "bedroom_mid",
          "workshop_mid"
        ]
      },
      {
        "id": "workshop_mid",
        "x": 235,
        "y": 385,
        "neighbors": [
          "workshop_door"
        ]
      },
      {
        "id": "radio_mid",
        "x": 470,
        "y": 248,
        "neighbors": [
          "hall_center",
          "kitchen_mid",
          "storage_front"
        ]
      },
      {
        "id": "storage_front",
        "x": 412,
        "y": 340,
        "neighbors": [
          "hall_center",
          "radio_mid"
        ]
      },
      {
        "id": "kitchen_mid",
        "x": 675,
        "y": 248,
        "neighbors": [
          "radio_mid",
          "bathroom_door",
          "back_door_in"
        ]
      },
      {
        "id": "bathroom_door",
        "x": 672,
        "y": 305,
        "neighbors": [
          "kitchen_mid",
          "bathroom_mid"
        ]
      },
      {
        "id": "bathroom_mid",
        "x": 655,
        "y": 395,
        "neighbors": [
          "bathroom_door"
        ]
      },
      {
        "id": "back_door_in",
        "x": 768,
        "y": 255,
        "neighbors": [
          "kitchen_mid",
          "back_steps_out"
        ]
      },
      {
        "id": "back_steps_out",
        "x": 895,
        "y": 370,
        "neighbors": [
          "back_door_in",
          "outdoor_kitchen_spot",
          "yard_mid"
        ]
      },
      {
        "id": "outdoor_kitchen_spot",
        "x": 895,
        "y": 265,
        "neighbors": [
          "back_steps_out"
        ]
      },
      {
        "id": "yard_mid",
        "x": 875,
        "y": 465,
        "neighbors": [
          "back_steps_out",
          "yard_garden_corner"
        ]
      },
      {
        "id": "yard_garden_corner",
        "x": 845,
        "y": 575,
        "neighbors": [
          "yard_mid",
          "yard_front_path"
        ]
      },
      {
        "id": "yard_front_path",
        "x": 600,
        "y": 605,
        "neighbors": [
          "yard_garden_corner",
          "front_steps"
        ]
      },
      {
        "id": "front_steps",
        "x": 365,
        "y": 565,
        "neighbors": [
          "hall_entry",
          "yard_front_path"
        ]
      }
    ],
    "npcs": [
      {
        "id": "erik",
        "name": "Erik",
        "x": 365,
        "y": 420,
        "facingLeft": false,
        "allowActivity": true,
        "preferredNodes": [
          "hall_entry",
          "hall_center",
          "storage_front",
          "front_steps"
        ]
      },
      {
        "id": "maja",
        "name": "Maja",
        "x": 675,
        "y": 248,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "kitchen_mid",
          "radio_mid",
          "outdoor_kitchen_spot",
          "back_steps_out"
        ]
      },
      {
        "id": "jonas",
        "name": "Jonas",
        "x": 875,
        "y": 465,
        "facingLeft": false,
        "allowActivity": true,
        "preferredNodes": [
          "yard_mid",
          "yard_garden_corner",
          "workshop_mid",
          "back_steps_out"
        ]
      }
    ],
    "defaultProps": []
  },
  "house-2": {
    "key": "house-2",
    "baseId": "house",
    "envId": "indoor",
    "title": "Hus 2 — Bungalowen",
    "subtitle": "Gul enplansvilla i L-form med 6 inomhusrum, utekök, odling & hönsgård",
    "imagePath": "assets/bases/house-25d-2/empty.webp",
    "width": 1280,
    "height": 720,
    "doorwayPx": 106,
    "playerVisiblePx": 90,
    "charDrawSize": 102,
    "walkSpeed": 150,
    "defaultZoom": 1,
    "mobileDefaultZoom": 1.48,
    "defaultPan": {
      "x": 0,
      "y": 0
    },
    "playerSpawn": {
      "x": 385,
      "y": 323
    },
    "walkZones": [
      {
        "id": "corridor_main",
        "label": "Hall",
        "points": [
          {
            "x": 325,
            "y": 195
          },
          {
            "x": 455,
            "y": 195
          },
          {
            "x": 445,
            "y": 385
          },
          {
            "x": 395,
            "y": 565
          },
          {
            "x": 265,
            "y": 565
          },
          {
            "x": 310,
            "y": 360
          }
        ]
      },
      {
        "id": "bedroom_walk",
        "label": "Sovrum",
        "points": [
          {
            "x": 310,
            "y": 125
          },
          {
            "x": 420,
            "y": 125
          },
          {
            "x": 420,
            "y": 215
          },
          {
            "x": 310,
            "y": 215
          }
        ]
      },
      {
        "id": "kitchen_walk",
        "label": "Kök",
        "points": [
          {
            "x": 500,
            "y": 140
          },
          {
            "x": 790,
            "y": 140
          },
          {
            "x": 790,
            "y": 260
          },
          {
            "x": 500,
            "y": 260
          }
        ]
      },
      {
        "id": "radio_walk",
        "label": "Radio",
        "points": [
          {
            "x": 800,
            "y": 135
          },
          {
            "x": 1030,
            "y": 135
          },
          {
            "x": 1030,
            "y": 220
          },
          {
            "x": 800,
            "y": 220
          }
        ]
      },
      {
        "id": "bathroom_walk",
        "label": "Badrum",
        "points": [
          {
            "x": 235,
            "y": 285
          },
          {
            "x": 350,
            "y": 285
          },
          {
            "x": 350,
            "y": 340
          },
          {
            "x": 235,
            "y": 340
          }
        ]
      },
      {
        "id": "courtyard_walk",
        "label": "Innergård",
        "points": [
          {
            "x": 430,
            "y": 270
          },
          {
            "x": 910,
            "y": 270
          },
          {
            "x": 960,
            "y": 565
          },
          {
            "x": 415,
            "y": 565
          }
        ]
      },
      {
        "id": "chicken_walk",
        "label": "Hönsgård",
        "points": [
          {
            "x": 965,
            "y": 390
          },
          {
            "x": 1165,
            "y": 390
          },
          {
            "x": 1165,
            "y": 500
          },
          {
            "x": 965,
            "y": 500
          }
        ]
      }
    ],
    "waypoints": [
      {
        "id": "bedroom_mid",
        "x": 365,
        "y": 158,
        "neighbors": [
          "hall_top"
        ]
      },
      {
        "id": "hall_top",
        "x": 395,
        "y": 225,
        "neighbors": [
          "bedroom_mid",
          "hall_upper"
        ]
      },
      {
        "id": "hall_upper",
        "x": 385,
        "y": 323,
        "neighbors": [
          "hall_top",
          "bathroom_mid",
          "hall_mid",
          "side_door"
        ]
      },
      {
        "id": "bathroom_mid",
        "x": 284,
        "y": 323,
        "neighbors": [
          "hall_upper"
        ]
      },
      {
        "id": "hall_mid",
        "x": 339,
        "y": 438,
        "neighbors": [
          "hall_upper",
          "hall_lower"
        ]
      },
      {
        "id": "hall_lower",
        "x": 300,
        "y": 543,
        "neighbors": [
          "hall_mid"
        ]
      },
      {
        "id": "side_door",
        "x": 495,
        "y": 453,
        "neighbors": [
          "hall_upper",
          "kitchen_door",
          "yard_south"
        ]
      },
      {
        "id": "kitchen_mid",
        "x": 640,
        "y": 208,
        "neighbors": [
          "kitchen_door",
          "radio_mid"
        ]
      },
      {
        "id": "radio_mid",
        "x": 920,
        "y": 173,
        "neighbors": [
          "kitchen_mid"
        ]
      },
      {
        "id": "kitchen_door",
        "x": 639,
        "y": 296,
        "neighbors": [
          "kitchen_mid",
          "side_door",
          "utekok_path"
        ]
      },
      {
        "id": "utekok_path",
        "x": 765,
        "y": 330,
        "neighbors": [
          "kitchen_door",
          "yard_east"
        ]
      },
      {
        "id": "yard_south",
        "x": 695,
        "y": 555,
        "neighbors": [
          "side_door",
          "yard_east"
        ]
      },
      {
        "id": "yard_east",
        "x": 910,
        "y": 455,
        "neighbors": [
          "utekok_path",
          "yard_south",
          "chicken_mid"
        ]
      },
      {
        "id": "chicken_mid",
        "x": 1025,
        "y": 452,
        "neighbors": [
          "yard_east"
        ]
      }
    ],
    "npcs": [
      {
        "id": "erik",
        "name": "Erik",
        "x": 339,
        "y": 438,
        "facingLeft": false,
        "allowActivity": false,
        "preferredNodes": [
          "hall_upper",
          "hall_mid",
          "hall_lower",
          "bedroom_mid"
        ]
      },
      {
        "id": "maja",
        "name": "Maja",
        "x": 640,
        "y": 208,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "kitchen_mid",
          "kitchen_door",
          "utekok_path",
          "side_door"
        ]
      },
      {
        "id": "jonas",
        "name": "Jonas",
        "x": 920,
        "y": 173,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "radio_mid",
          "yard_east",
          "chicken_mid",
          "yard_south"
        ]
      }
    ],
    "defaultProps": []
  },
  "house-3": {
    "key": "house-3",
    "baseId": "house",
    "envId": "indoor",
    "title": "Hus 3 — Torpet",
    "subtitle": "Falurött svenskt torp med 6 inomhusrum, utekök, odling & elverksplats, hönsgård och bröte i basläge",
    "imagePath": "assets/bases/house-25d-3/empty.webp",
    "width": 1280,
    "height": 720,
    "doorwayPx": 120,
    "playerVisiblePx": 96,
    "charDrawSize": 98,
    "walkSpeed": 155,
    "defaultZoom": 1,
    "mobileDefaultZoom": 1.55,
    "defaultPan": {
      "x": 0,
      "y": 0
    },
    "playerSpawn": {
      "x": 615,
      "y": 465
    },
    "walkZones": [
      {
        "id": "wz-hall",
        "points": [
          {
            "x": 455,
            "y": 400
          },
          {
            "x": 695,
            "y": 400
          },
          {
            "x": 695,
            "y": 580
          },
          {
            "x": 455,
            "y": 580
          }
        ]
      },
      {
        "id": "wz-kitchen",
        "points": [
          {
            "x": 385,
            "y": 240
          },
          {
            "x": 520,
            "y": 240
          },
          {
            "x": 505,
            "y": 380
          },
          {
            "x": 385,
            "y": 380
          }
        ]
      },
      {
        "id": "wz-storage",
        "points": [
          {
            "x": 355,
            "y": 455
          },
          {
            "x": 480,
            "y": 455
          },
          {
            "x": 480,
            "y": 505
          },
          {
            "x": 355,
            "y": 505
          }
        ]
      },
      {
        "id": "wz-radio",
        "points": [
          {
            "x": 555,
            "y": 320
          },
          {
            "x": 725,
            "y": 320
          },
          {
            "x": 725,
            "y": 415
          },
          {
            "x": 555,
            "y": 415
          }
        ]
      },
      {
        "id": "wz-bathroom",
        "points": [
          {
            "x": 790,
            "y": 460
          },
          {
            "x": 895,
            "y": 460
          },
          {
            "x": 900,
            "y": 585
          },
          {
            "x": 790,
            "y": 585
          }
        ]
      },
      {
        "id": "wz-bedroom",
        "points": [
          {
            "x": 825,
            "y": 240
          },
          {
            "x": 975,
            "y": 240
          },
          {
            "x": 975,
            "y": 365
          },
          {
            "x": 825,
            "y": 365
          }
        ]
      },
      {
        "id": "wz-crafting",
        "points": [
          {
            "x": 915,
            "y": 470
          },
          {
            "x": 1140,
            "y": 470
          },
          {
            "x": 1160,
            "y": 530
          },
          {
            "x": 915,
            "y": 530
          }
        ]
      },
      {
        "id": "wz-front-yard",
        "points": [
          {
            "x": 540,
            "y": 600
          },
          {
            "x": 740,
            "y": 600
          },
          {
            "x": 740,
            "y": 700
          },
          {
            "x": 540,
            "y": 700
          }
        ]
      },
      {
        "id": "wz-rear-yard",
        "points": [
          {
            "x": 180,
            "y": 135
          },
          {
            "x": 1060,
            "y": 135
          },
          {
            "x": 1060,
            "y": 185
          },
          {
            "x": 180,
            "y": 185
          }
        ]
      }
    ],
    "waypoints": [
      {
        "id": "front_yard",
        "x": 638,
        "y": 655,
        "neighbors": [
          "front_door"
        ]
      },
      {
        "id": "front_door",
        "x": 638,
        "y": 545,
        "neighbors": [
          "front_yard",
          "hall_center"
        ]
      },
      {
        "id": "hall_center",
        "x": 615,
        "y": 465,
        "neighbors": [
          "front_door",
          "hall_left",
          "radio_mid",
          "bathroom_entry"
        ]
      },
      {
        "id": "hall_left",
        "x": 495,
        "y": 470,
        "neighbors": [
          "hall_center",
          "storage_mid",
          "kitchen_entry"
        ]
      },
      {
        "id": "storage_mid",
        "x": 430,
        "y": 478,
        "neighbors": [
          "hall_left"
        ]
      },
      {
        "id": "kitchen_entry",
        "x": 475,
        "y": 365,
        "neighbors": [
          "hall_left",
          "kitchen_mid"
        ]
      },
      {
        "id": "kitchen_mid",
        "x": 448,
        "y": 300,
        "neighbors": [
          "kitchen_entry",
          "kitchen_backdoor"
        ]
      },
      {
        "id": "kitchen_backdoor",
        "x": 495,
        "y": 235,
        "neighbors": [
          "kitchen_mid",
          "utekok_path"
        ]
      },
      {
        "id": "utekok_path",
        "x": 385,
        "y": 168,
        "neighbors": [
          "kitchen_backdoor",
          "garden_path"
        ]
      },
      {
        "id": "garden_path",
        "x": 555,
        "y": 168,
        "neighbors": [
          "utekok_path",
          "chicken_path"
        ]
      },
      {
        "id": "chicken_path",
        "x": 850,
        "y": 168,
        "neighbors": [
          "garden_path",
          "bedroom_backdoor"
        ]
      },
      {
        "id": "radio_mid",
        "x": 645,
        "y": 355,
        "neighbors": [
          "hall_center"
        ]
      },
      {
        "id": "bathroom_entry",
        "x": 835,
        "y": 515,
        "neighbors": [
          "hall_center",
          "bedroom_entry",
          "crafting_entry"
        ]
      },
      {
        "id": "bedroom_entry",
        "x": 855,
        "y": 370,
        "neighbors": [
          "bathroom_entry",
          "bedroom_mid"
        ]
      },
      {
        "id": "bedroom_mid",
        "x": 890,
        "y": 305,
        "neighbors": [
          "bedroom_entry",
          "bedroom_backdoor"
        ]
      },
      {
        "id": "bedroom_backdoor",
        "x": 845,
        "y": 235,
        "neighbors": [
          "bedroom_mid",
          "chicken_path"
        ]
      },
      {
        "id": "crafting_entry",
        "x": 955,
        "y": 505,
        "neighbors": [
          "bathroom_entry",
          "crafting_mid"
        ]
      },
      {
        "id": "crafting_mid",
        "x": 955,
        "y": 515,
        "neighbors": [
          "crafting_entry"
        ]
      }
    ],
    "npcs": [
      {
        "id": "erik",
        "name": "Erik",
        "x": 615,
        "y": 465,
        "facingLeft": false,
        "allowActivity": false,
        "preferredNodes": [
          "hall_center",
          "front_door",
          "radio_mid"
        ]
      },
      {
        "id": "maja",
        "name": "Maja",
        "x": 448,
        "y": 300,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "kitchen_mid",
          "utekok_path",
          "garden_path"
        ]
      },
      {
        "id": "jonas",
        "name": "Jonas",
        "x": 955,
        "y": 515,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "crafting_mid",
          "bedroom_mid",
          "chicken_path"
        ]
      }
    ],
    "defaultProps": []
  },
  "apt-2": {
    "key": "apt-2",
    "baseId": "apt",
    "envId": "indoor",
    "title": "Lägenhet — L-form",
    "subtitle": "L-formad stadslägenhet i svensk innegård med 6 rum, hall, balkong & bröte i basläge",
    "imagePath": "assets/bases/apt-25d-2/empty.webp",
    "width": 1280,
    "height": 720,
    "doorwayPx": 118,
    "playerVisiblePx": 98,
    "charDrawSize": 100,
    "walkSpeed": 155,
    "defaultZoom": 1,
    "mobileDefaultZoom": 1.55,
    "defaultPan": {
      "x": 0,
      "y": 0
    },
    "playerSpawn": {
      "x": 595,
      "y": 430
    },
    "walkZones": [
      {
        "id": "wz-forrad",
        "label": "wz-forrad",
        "points": [
          {
            "x": 510,
            "y": 395
          },
          {
            "x": 665,
            "y": 395
          },
          {
            "x": 695,
            "y": 475
          },
          {
            "x": 495,
            "y": 475
          }
        ]
      },
      {
        "id": "wz-radio-door",
        "label": "wz-radio-door",
        "points": [
          {
            "x": 580,
            "y": 255
          },
          {
            "x": 642,
            "y": 255
          },
          {
            "x": 642,
            "y": 405
          },
          {
            "x": 580,
            "y": 405
          }
        ]
      },
      {
        "id": "wz-top-corridor",
        "label": "wz-top-corridor",
        "points": [
          {
            "x": 335,
            "y": 245
          },
          {
            "x": 960,
            "y": 245
          },
          {
            "x": 960,
            "y": 292
          },
          {
            "x": 335,
            "y": 292
          }
        ]
      },
      {
        "id": "wz-badrum",
        "label": "wz-badrum",
        "points": [
          {
            "x": 685,
            "y": 430
          },
          {
            "x": 865,
            "y": 430
          },
          {
            "x": 885,
            "y": 490
          },
          {
            "x": 685,
            "y": 490
          }
        ]
      },
      {
        "id": "wz-verkstad",
        "label": "wz-verkstad",
        "points": [
          {
            "x": 565,
            "y": 470
          },
          {
            "x": 650,
            "y": 470
          },
          {
            "x": 645,
            "y": 645
          },
          {
            "x": 545,
            "y": 645
          }
        ]
      },
      {
        "id": "wz-balkong",
        "label": "wz-balkong",
        "points": [
          {
            "x": 1030,
            "y": 355
          },
          {
            "x": 1130,
            "y": 355
          },
          {
            "x": 1145,
            "y": 410
          },
          {
            "x": 1030,
            "y": 410
          }
        ]
      }
    ],
    "waypoints": [
      {
        "id": "hall_center",
        "x": 595,
        "y": 435,
        "neighbors": [
          "hall_door",
          "hall_north",
          "hall_east",
          "hall_south"
        ]
      },
      {
        "id": "hall_door",
        "x": 525,
        "y": 440,
        "neighbors": [
          "hall_center"
        ]
      },
      {
        "id": "hall_north",
        "x": 612,
        "y": 355,
        "neighbors": [
          "hall_center",
          "radio_mid"
        ]
      },
      {
        "id": "radio_mid",
        "x": 612,
        "y": 272,
        "neighbors": [
          "hall_north",
          "sjukvra_mid",
          "kok_mid"
        ]
      },
      {
        "id": "sjukvra_mid",
        "x": 395,
        "y": 272,
        "neighbors": [
          "radio_mid"
        ]
      },
      {
        "id": "kok_mid",
        "x": 895,
        "y": 272,
        "neighbors": [
          "radio_mid",
          "kok_balcony_door"
        ]
      },
      {
        "id": "kok_balcony_door",
        "x": 965,
        "y": 275,
        "neighbors": [
          "kok_mid"
        ]
      },
      {
        "id": "hall_east",
        "x": 695,
        "y": 462,
        "neighbors": [
          "hall_center",
          "badrum_mid"
        ]
      },
      {
        "id": "badrum_mid",
        "x": 805,
        "y": 462,
        "neighbors": [
          "hall_east"
        ]
      },
      {
        "id": "hall_south",
        "x": 600,
        "y": 510,
        "neighbors": [
          "hall_center",
          "verkstad_mid"
        ]
      },
      {
        "id": "verkstad_mid",
        "x": 595,
        "y": 605,
        "neighbors": [
          "hall_south"
        ]
      },
      {
        "id": "balcony_mid",
        "x": 1075,
        "y": 388,
        "neighbors": []
      }
    ],
    "npcs": [
      {
        "id": "erik",
        "name": "Erik",
        "x": 540,
        "y": 440,
        "facingLeft": false,
        "allowActivity": false,
        "preferredNodes": [
          "hall_center",
          "hall_door",
          "hall_south"
        ]
      },
      {
        "id": "maja",
        "name": "Maja",
        "x": 620,
        "y": 272,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "radio_mid",
          "sjukvra_mid",
          "kok_mid"
        ]
      },
      {
        "id": "jonas",
        "name": "Jonas",
        "x": 595,
        "y": 605,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "verkstad_mid",
          "hall_south",
          "hall_center"
        ]
      }
    ],
    "defaultProps": []
  },

  "apt-3": {
    "key": "apt-3",
    "baseId": "apt",
    "envId": "indoor",
    "title": "Lägenhet — Central hall",
    "subtitle": "Stadslägenhet i svensk innegård med central hall, 6 rum, balkong & bröte i basläge",
    "imagePath": "assets/bases/apt-25d-3/empty.webp",
    "width": 1280,
    "height": 720,
    "doorwayPx": 128,
    "playerVisiblePx": 104,
    "charDrawSize": 106,
    "walkSpeed": 155,
    "defaultZoom": 1,
    "mobileDefaultZoom": 1.55,
    "defaultPan": {
      "x": 0,
      "y": 0
    },
    "playerSpawn": {
      "x": 385,
      "y": 348
    },
    "walkZones": [
      {
        "id": "wz-hall",
        "label": "wz-hall",
        "points": [
          {
            "x": 265,
            "y": 312
          },
          {
            "x": 958,
            "y": 312
          },
          {
            "x": 958,
            "y": 374
          },
          {
            "x": 265,
            "y": 374
          }
        ]
      },
      {
        "id": "wz-badrum",
        "label": "wz-badrum",
        "points": [
          {
            "x": 350,
            "y": 230
          },
          {
            "x": 452,
            "y": 230
          },
          {
            "x": 452,
            "y": 325
          },
          {
            "x": 350,
            "y": 325
          }
        ]
      },
      {
        "id": "wz-forrad",
        "label": "wz-forrad",
        "points": [
          {
            "x": 540,
            "y": 235
          },
          {
            "x": 670,
            "y": 235
          },
          {
            "x": 670,
            "y": 325
          },
          {
            "x": 540,
            "y": 325
          }
        ]
      },
      {
        "id": "wz-radio",
        "label": "wz-radio",
        "points": [
          {
            "x": 815,
            "y": 235
          },
          {
            "x": 918,
            "y": 235
          },
          {
            "x": 918,
            "y": 325
          },
          {
            "x": 815,
            "y": 325
          }
        ]
      },
      {
        "id": "wz-sjukvra",
        "label": "wz-sjukvra",
        "points": [
          {
            "x": 315,
            "y": 360
          },
          {
            "x": 405,
            "y": 360
          },
          {
            "x": 405,
            "y": 545
          },
          {
            "x": 315,
            "y": 545
          }
        ]
      },
      {
        "id": "wz-verkstad",
        "label": "wz-verkstad",
        "points": [
          {
            "x": 565,
            "y": 360
          },
          {
            "x": 642,
            "y": 360
          },
          {
            "x": 642,
            "y": 545
          },
          {
            "x": 565,
            "y": 545
          }
        ]
      },
      {
        "id": "wz-kok",
        "label": "wz-kok",
        "points": [
          {
            "x": 826,
            "y": 360
          },
          {
            "x": 914,
            "y": 360
          },
          {
            "x": 914,
            "y": 545
          },
          {
            "x": 826,
            "y": 545
          }
        ]
      },
      {
        "id": "wz-balkong",
        "label": "wz-balkong",
        "points": [
          {
            "x": 1005,
            "y": 240
          },
          {
            "x": 1070,
            "y": 240
          },
          {
            "x": 1110,
            "y": 510
          },
          {
            "x": 1035,
            "y": 510
          }
        ]
      }
    ],
    "waypoints": [
      {
        "id": "hall_west",
        "x": 355,
        "y": 345,
        "neighbors": [
          "hall_mid",
          "badrum_mid",
          "sjukvra_mid"
        ]
      },
      {
        "id": "hall_mid",
        "x": 605,
        "y": 345,
        "neighbors": [
          "hall_west",
          "hall_east",
          "forrad_mid",
          "verkstad_mid"
        ]
      },
      {
        "id": "hall_east",
        "x": 865,
        "y": 345,
        "neighbors": [
          "hall_mid",
          "radio_mid",
          "kok_mid",
          "balcony_door"
        ]
      },
      {
        "id": "badrum_mid",
        "x": 398,
        "y": 275,
        "neighbors": [
          "hall_west"
        ]
      },
      {
        "id": "forrad_mid",
        "x": 605,
        "y": 275,
        "neighbors": [
          "hall_mid"
        ]
      },
      {
        "id": "radio_mid",
        "x": 865,
        "y": 275,
        "neighbors": [
          "hall_east"
        ]
      },
      {
        "id": "sjukvra_mid",
        "x": 355,
        "y": 485,
        "neighbors": [
          "hall_west"
        ]
      },
      {
        "id": "verkstad_mid",
        "x": 605,
        "y": 485,
        "neighbors": [
          "hall_mid"
        ]
      },
      {
        "id": "kok_mid",
        "x": 875,
        "y": 495,
        "neighbors": [
          "hall_east"
        ]
      },
      {
        "id": "balcony_door",
        "x": 965,
        "y": 345,
        "neighbors": [
          "hall_east",
          "balcony_mid"
        ]
      },
      {
        "id": "balcony_mid",
        "x": 1060,
        "y": 415,
        "neighbors": [
          "balcony_door"
        ]
      }
    ],
    "npcs": [
      {
        "id": "erik",
        "name": "Erik",
        "x": 360,
        "y": 485,
        "facingLeft": false,
        "allowActivity": true,
        "preferredNodes": [
          "sjukvra_mid",
          "hall_west",
          "hall_mid"
        ]
      },
      {
        "id": "maja",
        "name": "Maja",
        "x": 865,
        "y": 275,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "radio_mid",
          "hall_east",
          "kok_mid"
        ]
      },
      {
        "id": "jonas",
        "name": "Jonas",
        "x": 605,
        "y": 485,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "verkstad_mid",
          "hall_mid",
          "forrad_mid"
        ]
      }
    ],
    "defaultProps": []
  },
  "farm-1": {
    "key": "farm-1",
    "baseId": "farm",
    "envId": "outdoor",
    "title": "Gård 1 — Kringbyggd gård (2.5D)",
    "subtitle": "Svensk kringbyggd gård i öppen genomskärning med 4 inomhusrum, bastuhus, vattentorn, elverksplats, odling, hönsgård, kohage & hästhage",
    "imagePath": "assets/bases/farm-25d-1/empty.webp",
    "width": 1280,
    "height": 720,
    "doorwayPx": 102,
    "playerVisiblePx": 88,
    "charDrawSize": 90,
    "walkSpeed": 155,
    "defaultZoom": 1,
    "mobileDefaultZoom": 1.55,
    "defaultPan": {
      "x": 0,
      "y": 0
    },
    "playerSpawn": {
      "x": 555,
      "y": 335
    },
    "walkZones": [
      {
        "id": "wz-top-wing",
        "points": [
          {
            "x": 225,
            "y": 145
          },
          {
            "x": 700,
            "y": 145
          },
          {
            "x": 700,
            "y": 218
          },
          {
            "x": 225,
            "y": 218
          }
        ]
      },
      {
        "id": "wz-workshop",
        "points": [
          {
            "x": 195,
            "y": 215
          },
          {
            "x": 295,
            "y": 215
          },
          {
            "x": 275,
            "y": 395
          },
          {
            "x": 185,
            "y": 395
          }
        ]
      },
      {
        "id": "wz-courtyard-top",
        "points": [
          {
            "x": 345,
            "y": 215
          },
          {
            "x": 855,
            "y": 215
          },
          {
            "x": 855,
            "y": 300
          },
          {
            "x": 345,
            "y": 300
          }
        ]
      },
      {
        "id": "wz-courtyard-mid",
        "points": [
          {
            "x": 315,
            "y": 295
          },
          {
            "x": 865,
            "y": 295
          },
          {
            "x": 865,
            "y": 595
          },
          {
            "x": 315,
            "y": 595
          }
        ]
      },
      {
        "id": "wz-gate-road",
        "points": [
          {
            "x": 455,
            "y": 560
          },
          {
            "x": 545,
            "y": 560
          },
          {
            "x": 545,
            "y": 710
          },
          {
            "x": 455,
            "y": 710
          }
        ]
      },
      {
        "id": "wz-right-path",
        "points": [
          {
            "x": 792,
            "y": 55
          },
          {
            "x": 875,
            "y": 55
          },
          {
            "x": 885,
            "y": 710
          },
          {
            "x": 792,
            "y": 710
          }
        ]
      }
    ],
    "waypoints": [
      {
        "id": "bedroom_mid",
        "x": 295,
        "y": 195,
        "neighbors": [
          "workshop_door",
          "kitchen_mid"
        ]
      },
      {
        "id": "workshop_door",
        "x": 255,
        "y": 248,
        "neighbors": [
          "bedroom_mid",
          "workshop_mid"
        ]
      },
      {
        "id": "workshop_mid",
        "x": 235,
        "y": 355,
        "neighbors": [
          "workshop_door"
        ]
      },
      {
        "id": "kitchen_mid",
        "x": 475,
        "y": 195,
        "neighbors": [
          "bedroom_mid",
          "radio_mid",
          "kitchen_door"
        ]
      },
      {
        "id": "kitchen_door",
        "x": 495,
        "y": 265,
        "neighbors": [
          "kitchen_mid",
          "courtyard_center"
        ]
      },
      {
        "id": "radio_mid",
        "x": 630,
        "y": 195,
        "neighbors": [
          "kitchen_mid",
          "radio_door"
        ]
      },
      {
        "id": "radio_door",
        "x": 655,
        "y": 265,
        "neighbors": [
          "radio_mid",
          "courtyard_center",
          "path_north"
        ]
      },
      {
        "id": "courtyard_center",
        "x": 555,
        "y": 335,
        "neighbors": [
          "kitchen_door",
          "radio_door",
          "well_west",
          "courtyard_south",
          "path_mid"
        ]
      },
      {
        "id": "well_west",
        "x": 345,
        "y": 465,
        "neighbors": [
          "courtyard_center",
          "generator_spot",
          "courtyard_south"
        ]
      },
      {
        "id": "generator_spot",
        "x": 275,
        "y": 555,
        "neighbors": [
          "well_west",
          "gate_inner"
        ]
      },
      {
        "id": "courtyard_south",
        "x": 535,
        "y": 555,
        "neighbors": [
          "courtyard_center",
          "well_west",
          "gate_inner",
          "path_south"
        ]
      },
      {
        "id": "gate_inner",
        "x": 495,
        "y": 595,
        "neighbors": [
          "generator_spot",
          "courtyard_south",
          "gate_outer"
        ]
      },
      {
        "id": "gate_outer",
        "x": 495,
        "y": 680,
        "neighbors": [
          "gate_inner"
        ]
      },
      {
        "id": "path_north",
        "x": 822,
        "y": 175,
        "neighbors": [
          "radio_door",
          "path_mid"
        ]
      },
      {
        "id": "path_mid",
        "x": 830,
        "y": 355,
        "neighbors": [
          "path_north",
          "courtyard_center",
          "path_south"
        ]
      },
      {
        "id": "path_south",
        "x": 838,
        "y": 565,
        "neighbors": [
          "path_mid",
          "courtyard_south",
          "path_exit"
        ]
      },
      {
        "id": "path_exit",
        "x": 842,
        "y": 685,
        "neighbors": [
          "path_south"
        ]
      }
    ],
    "npcs": [
      {
        "id": "erik",
        "name": "Erik",
        "x": 555,
        "y": 335,
        "facingLeft": false,
        "allowActivity": true,
        "preferredNodes": [
          "courtyard_center",
          "well_west",
          "courtyard_south",
          "workshop_mid"
        ]
      },
      {
        "id": "maja",
        "name": "Maja",
        "x": 475,
        "y": 195,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "kitchen_mid",
          "radio_mid",
          "bedroom_mid",
          "path_north"
        ]
      },
      {
        "id": "jonas",
        "name": "Jonas",
        "x": 830,
        "y": 355,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "path_mid",
          "path_north",
          "path_south",
          "generator_spot"
        ]
      }
    ],
    "defaultProps": []
  },
  "farm-2": {
    "key": "farm-2",
    "baseId": "farm",
    "envId": "outdoor",
    "title": "Gård 2 — Sluttande småbruk (2.5D)",
    "subtitle": "Svenskt sluttande småbruk med öppen genomskärning, stenterrass, bastuhus, vattentorn, terrassodling, hagar & elverksplats (T1–T3)",
    "imagePath": "assets/bases/farm-25d-2/empty.webp",
    "width": 1280,
    "height": 720,
    "doorwayPx": 108,
    "playerVisiblePx": 90,
    "charDrawSize": 92,
    "walkSpeed": 150,
    "defaultZoom": 1,
    "mobileDefaultZoom": 1.55,
    "defaultPan": {
      "x": 0,
      "y": 0
    },
    "playerSpawn": {
      "x": 465,
      "y": 335
    },
    "walkZones": [
      {
        "id": "wz-hall",
        "points": [
          {
            "x": 385,
            "y": 195
          },
          {
            "x": 675,
            "y": 195
          },
          {
            "x": 675,
            "y": 345
          },
          {
            "x": 385,
            "y": 345
          }
        ]
      },
      {
        "id": "wz-left-rooms",
        "points": [
          {
            "x": 280,
            "y": 175
          },
          {
            "x": 395,
            "y": 175
          },
          {
            "x": 395,
            "y": 320
          },
          {
            "x": 280,
            "y": 320
          }
        ]
      },
      {
        "id": "wz-front-steps",
        "points": [
          {
            "x": 405,
            "y": 340
          },
          {
            "x": 530,
            "y": 340
          },
          {
            "x": 530,
            "y": 510
          },
          {
            "x": 405,
            "y": 510
          }
        ]
      },
      {
        "id": "wz-yard-front",
        "points": [
          {
            "x": 355,
            "y": 505
          },
          {
            "x": 595,
            "y": 505
          },
          {
            "x": 595,
            "y": 670
          },
          {
            "x": 355,
            "y": 670
          }
        ]
      },
      {
        "id": "wz-yard-south",
        "points": [
          {
            "x": 560,
            "y": 635
          },
          {
            "x": 925,
            "y": 635
          },
          {
            "x": 925,
            "y": 700
          },
          {
            "x": 560,
            "y": 700
          }
        ]
      },
      {
        "id": "wz-side-path",
        "points": [
          {
            "x": 855,
            "y": 195
          },
          {
            "x": 945,
            "y": 195
          },
          {
            "x": 945,
            "y": 665
          },
          {
            "x": 855,
            "y": 665
          }
        ]
      }
    ],
    "waypoints": [
      {
        "id": "hall_entry",
        "x": 465,
        "y": 335,
        "neighbors": [
          "hall_center",
          "front_steps",
          "storage_front"
        ]
      },
      {
        "id": "hall_center",
        "x": 475,
        "y": 245,
        "neighbors": [
          "hall_entry",
          "radio_mid",
          "bedroom_passage",
          "kitchen_mid"
        ]
      },
      {
        "id": "radio_mid",
        "x": 495,
        "y": 195,
        "neighbors": [
          "hall_center"
        ]
      },
      {
        "id": "bedroom_passage",
        "x": 355,
        "y": 230,
        "neighbors": [
          "hall_center",
          "bedroom_mid",
          "workshop_mid"
        ]
      },
      {
        "id": "bedroom_mid",
        "x": 310,
        "y": 190,
        "neighbors": [
          "bedroom_passage"
        ]
      },
      {
        "id": "workshop_mid",
        "x": 315,
        "y": 295,
        "neighbors": [
          "bedroom_passage"
        ]
      },
      {
        "id": "kitchen_mid",
        "x": 655,
        "y": 205,
        "neighbors": [
          "hall_center",
          "storage_front"
        ]
      },
      {
        "id": "storage_front",
        "x": 615,
        "y": 295,
        "neighbors": [
          "hall_entry",
          "kitchen_mid"
        ]
      },
      {
        "id": "front_steps",
        "x": 465,
        "y": 465,
        "neighbors": [
          "hall_entry",
          "yard_front"
        ]
      },
      {
        "id": "yard_front",
        "x": 475,
        "y": 575,
        "neighbors": [
          "front_steps",
          "garden_edge",
          "generator_front",
          "yard_south_cross"
        ]
      },
      {
        "id": "garden_edge",
        "x": 370,
        "y": 575,
        "neighbors": [
          "yard_front"
        ]
      },
      {
        "id": "generator_front",
        "x": 575,
        "y": 595,
        "neighbors": [
          "yard_front",
          "yard_south_cross"
        ]
      },
      {
        "id": "yard_south_cross",
        "x": 885,
        "y": 605,
        "neighbors": [
          "generator_front",
          "yard_front",
          "chicken_front",
          "side_path_mid"
        ]
      },
      {
        "id": "chicken_front",
        "x": 910,
        "y": 565,
        "neighbors": [
          "yard_south_cross"
        ]
      },
      {
        "id": "side_path_mid",
        "x": 895,
        "y": 430,
        "neighbors": [
          "yard_south_cross",
          "horse_front",
          "side_path_upper"
        ]
      },
      {
        "id": "horse_front",
        "x": 925,
        "y": 415,
        "neighbors": [
          "side_path_mid"
        ]
      },
      {
        "id": "side_path_upper",
        "x": 900,
        "y": 275,
        "neighbors": [
          "side_path_mid",
          "cow_front",
          "well_front"
        ]
      },
      {
        "id": "cow_front",
        "x": 930,
        "y": 275,
        "neighbors": [
          "side_path_upper"
        ]
      },
      {
        "id": "well_front",
        "x": 915,
        "y": 215,
        "neighbors": [
          "side_path_upper",
          "sauna_front"
        ]
      },
      {
        "id": "sauna_front",
        "x": 1005,
        "y": 225,
        "neighbors": [
          "well_front"
        ]
      }
    ],
    "npcs": [
      {
        "id": "erik",
        "name": "Erik",
        "x": 465,
        "y": 335,
        "facingLeft": false,
        "allowActivity": true,
        "preferredNodes": [
          "hall_entry",
          "hall_center",
          "front_steps",
          "yard_front"
        ]
      },
      {
        "id": "maja",
        "name": "Maja",
        "x": 655,
        "y": 205,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "kitchen_mid",
          "storage_front",
          "radio_mid",
          "garden_edge"
        ]
      },
      {
        "id": "jonas",
        "name": "Jonas",
        "x": 895,
        "y": 430,
        "facingLeft": false,
        "allowActivity": true,
        "preferredNodes": [
          "side_path_mid",
          "side_path_upper",
          "well_front",
          "sauna_front",
          "workshop_mid"
        ]
      }
    ],
    "defaultProps": []
  },
  "farm-3": {
    "key": "farm-3",
    "baseId": "farm",
    "envId": "outdoor",
    "title": "Gård 3 — Gård vid bäck (2.5D)",
    "subtitle": "Öppen genomskuren mangårdsbyggnad vid porlande bäck med träbro, bastuhus, vattentorn, rymliga hagar & elverksplats utan kablar (T1–T3)",
    "imagePath": "assets/bases/farm-25d-3/empty.webp",
    "width": 1280,
    "height": 720,
    "doorwayPx": 98,
    "playerVisiblePx": 84,
    "charDrawSize": 88,
    "walkSpeed": 150,
    "defaultZoom": 1,
    "mobileDefaultZoom": 1.55,
    "defaultPan": {
      "x": 0,
      "y": 0
    },
    "playerSpawn": {
      "x": 605,
      "y": 395
    },
    "walkZones": [
      {
        "id": "indoors",
        "points": [
          {
            "x": 380,
            "y": 195
          },
          {
            "x": 850,
            "y": 195
          },
          {
            "x": 850,
            "y": 335
          },
          {
            "x": 380,
            "y": 335
          }
        ]
      },
      {
        "id": "yard_main",
        "points": [
          {
            "x": 275,
            "y": 340
          },
          {
            "x": 995,
            "y": 340
          },
          {
            "x": 1015,
            "y": 715
          },
          {
            "x": 360,
            "y": 715
          }
        ]
      },
      {
        "id": "bridge_west_bank",
        "points": [
          {
            "x": 20,
            "y": 240
          },
          {
            "x": 295,
            "y": 330
          },
          {
            "x": 295,
            "y": 395
          },
          {
            "x": 20,
            "y": 395
          }
        ]
      },
      {
        "id": "pasture_lane",
        "points": [
          {
            "x": 880,
            "y": 80
          },
          {
            "x": 985,
            "y": 80
          },
          {
            "x": 1015,
            "y": 715
          },
          {
            "x": 895,
            "y": 715
          }
        ]
      }
    ],
    "waypoints": [
      {
        "id": "bedroom_mid",
        "x": 465,
        "y": 230,
        "neighbors": [
          "hall_center"
        ]
      },
      {
        "id": "hall_center",
        "x": 605,
        "y": 270,
        "neighbors": [
          "bedroom_mid",
          "workshop_mid",
          "front_steps_top"
        ]
      },
      {
        "id": "workshop_mid",
        "x": 755,
        "y": 225,
        "neighbors": [
          "hall_center",
          "side_door_out"
        ]
      },
      {
        "id": "front_steps_top",
        "x": 605,
        "y": 335,
        "neighbors": [
          "hall_center",
          "yard_north"
        ]
      },
      {
        "id": "side_door_out",
        "x": 850,
        "y": 370,
        "neighbors": [
          "workshop_mid",
          "yard_east",
          "lane_mid"
        ]
      },
      {
        "id": "yard_north",
        "x": 605,
        "y": 395,
        "neighbors": [
          "front_steps_top",
          "yard_west",
          "yard_east",
          "yard_center"
        ]
      },
      {
        "id": "yard_west",
        "x": 385,
        "y": 395,
        "neighbors": [
          "yard_north",
          "bridge_east",
          "sauna_front"
        ]
      },
      {
        "id": "bridge_east",
        "x": 275,
        "y": 370,
        "neighbors": [
          "yard_west",
          "bridge_mid"
        ]
      },
      {
        "id": "bridge_mid",
        "x": 155,
        "y": 372,
        "neighbors": [
          "bridge_east",
          "bridge_west"
        ]
      },
      {
        "id": "bridge_west",
        "x": 55,
        "y": 365,
        "neighbors": [
          "bridge_mid",
          "garden_path"
        ]
      },
      {
        "id": "garden_path",
        "x": 85,
        "y": 275,
        "neighbors": [
          "bridge_west"
        ]
      },
      {
        "id": "sauna_front",
        "x": 385,
        "y": 540,
        "neighbors": [
          "yard_west",
          "yard_south_west"
        ]
      },
      {
        "id": "yard_south_west",
        "x": 425,
        "y": 675,
        "neighbors": [
          "sauna_front",
          "yard_south"
        ]
      },
      {
        "id": "yard_south",
        "x": 655,
        "y": 675,
        "neighbors": [
          "yard_south_west",
          "yard_center",
          "yard_south_east"
        ]
      },
      {
        "id": "yard_center",
        "x": 665,
        "y": 465,
        "neighbors": [
          "yard_north",
          "yard_east",
          "yard_south"
        ]
      },
      {
        "id": "yard_east",
        "x": 855,
        "y": 430,
        "neighbors": [
          "yard_north",
          "side_door_out",
          "yard_center",
          "lane_south"
        ]
      },
      {
        "id": "lane_north",
        "x": 910,
        "y": 145,
        "neighbors": [
          "lane_mid"
        ]
      },
      {
        "id": "lane_mid",
        "x": 930,
        "y": 310,
        "neighbors": [
          "lane_north",
          "side_door_out",
          "lane_south"
        ]
      },
      {
        "id": "lane_south",
        "x": 965,
        "y": 500,
        "neighbors": [
          "lane_mid",
          "yard_east",
          "yard_south_east"
        ]
      },
      {
        "id": "yard_south_east",
        "x": 985,
        "y": 675,
        "neighbors": [
          "lane_south",
          "yard_south"
        ]
      }
    ],
    "npcs": [
      {
        "id": "erik",
        "name": "Erik",
        "x": 605,
        "y": 395,
        "facingLeft": false,
        "allowActivity": true,
        "preferredNodes": [
          "yard_north",
          "hall_center",
          "front_steps_top",
          "yard_center"
        ]
      },
      {
        "id": "maja",
        "name": "Maja",
        "x": 155,
        "y": 372,
        "facingLeft": false,
        "allowActivity": true,
        "preferredNodes": [
          "bridge_mid",
          "garden_path",
          "sauna_front",
          "bedroom_mid"
        ]
      },
      {
        "id": "jonas",
        "name": "Jonas",
        "x": 930,
        "y": 310,
        "facingLeft": true,
        "allowActivity": true,
        "preferredNodes": [
          "lane_mid",
          "lane_north",
          "lane_south",
          "workshop_mid"
        ]
      }
    ],
    "defaultProps": []
  },
};

export function pointInPolygon(p: Vec2, poly: Vec2[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    const intersect =
      yi > p.y !== yj > p.y &&
      p.x < ((xj - xi) * (p.y - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function isPointWalkableInScene(p: Vec2, scene: BaseSceneConfig): boolean {
  const inWalk = scene.walkZones.some((z) => pointInPolygon(p, z.points));
  if (!inWalk) return false;
  if (scene.blockedZones && scene.blockedZones.some((b) => pointInPolygon(p, b.points))) {
    return false;
  }
  return true;
}

function closestPointOnSegment(p: Vec2, a: Vec2, b: Vec2): Vec2 {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-6) return { ...a };
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
  return { x: a.x + t * dx, y: a.y + t * dy };
}

export function clampPointToWalkable(p: Vec2, scene: BaseSceneConfig): Vec2 {
  if (isPointWalkableInScene(p, scene)) return p;
  if (scene.blockedZones) {
    for (const b of scene.blockedZones) {
      if (pointInPolygon(p, b.points)) {
        let bestB = p;
        let bestBD2 = Infinity;
        for (let i = 0; i < b.points.length; i++) {
          const q = closestPointOnSegment(p, b.points[i], b.points[(i + 1) % b.points.length]);
          const d2 = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
          if (d2 < bestBD2) {
            bestBD2 = d2;
            bestB = q;
          }
        }
        return bestB;
      }
    }
  }
  let best = p;
  let bestD2 = Infinity;
  for (const z of scene.walkZones) {
    const pts = z.points;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const q = closestPointOnSegment(p, a, b);
      const d2 = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
      if (d2 < bestD2) {
        bestD2 = d2;
        best = q;
      }
    }
  }
  return best;
}

/** Shortest room-aware path using scene waypoints so characters walk through doorways instead of walls/tables. */
export function findScenePath(from: Vec2, to: Vec2, scene: BaseSceneConfig): Vec2[] {
  const goal = clampPointToWalkable(to, scene);
  const samples = 10;
  let directOk = true;
  for (let i = 1; i < samples; i++) {
    const t = i / samples;
    const pt = { x: from.x + (goal.x - from.x) * t, y: from.y + (goal.y - from.y) * t };
    if (!isPointWalkableInScene(pt, scene)) {
      directOk = false;
      break;
    }
  }
  if (directOk) return [goal];

  const nodes = scene.waypoints;
  if (nodes.length === 0) return [goal];

  const nearestNode = (p: Vec2) => {
    let best = nodes[0];
    let bestD2 = Infinity;
    for (const n of nodes) {
      const d2 = (n.x - p.x) ** 2 + (n.y - p.y) ** 2;
      if (d2 < bestD2) {
        bestD2 = d2;
        best = n;
      }
    }
    return best;
  };

  const startNode = nearestNode(from);
  const endNode = nearestNode(goal);
  if (startNode.id === endNode.id) return [{ x: startNode.x, y: startNode.y }, goal];

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const dist = new Map<string, number>();
  const prev = new Map<string, string>();
  const unvisited = new Set<string>(nodes.map((n) => n.id));
  dist.set(startNode.id, 0);

  while (unvisited.size > 0) {
    let uId: string | null = null;
    let bestD = Infinity;
    for (const id of unvisited) {
      const d = dist.get(id) ?? Infinity;
      if (d < bestD) {
        bestD = d;
        uId = id;
      }
    }
    if (!uId || uId === endNode.id) break;
    unvisited.delete(uId);
    const u = nodeMap.get(uId)!;
    for (const nbId of u.neighbors) {
      if (!unvisited.has(nbId)) continue;
      const nb = nodeMap.get(nbId);
      if (!nb) continue;
      const alt = bestD + Math.hypot(nb.x - u.x, nb.y - u.y);
      if (alt < (dist.get(nbId) ?? Infinity)) {
        dist.set(nbId, alt);
        prev.set(nbId, uId);
      }
    }
  }

  const chain: Vec2[] = [];
  let cur: string | undefined = endNode.id;
  while (cur) {
    const n = nodeMap.get(cur);
    if (n) chain.unshift({ x: n.x, y: n.y });
    cur = prev.get(cur);
  }
  chain.push(goal);
  return chain;
}
