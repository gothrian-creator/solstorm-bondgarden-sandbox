export type FarmTerrain = "dry" | "stream";
export type TimeOfDay = "day" | "night";

export type HeroObjectId =
  | "bed"
  | "workbench"
  | "generator"
  | "well"
  | "shower"
  | "storage"
  | "chickens";

export type InteractiveTargetId = HeroObjectId | "farmhouse";

export type PoweredBuildingId = "farmhouse" | "workbench";
export type BuildingPowerState = Record<PoweredBuildingId, boolean>;

export interface StorageState {
  lantern: number;
  wood: number;
}

export interface Vec2 {
  x: number;
  y: number;
}

export interface ContactPoint {
  x: number;
  y: number;
  r: number;
}

export interface BuildingMultiLayerSpec {
  backPath: string;
  frontPath: string;
  fxPath?: string;
  charStripPath: string;
  fps: number;
  /** Character foot position inside the 512×512 building sprite coordinate space. */
  cx: number;
  cy: number;
  /** Character scale relative to 256px frame inside the 512×512 building coordinate space. */
  cscale: number;
  flip?: boolean;
  /** True for sleep furniture where charStrip is already drawn in full 512×512 furniture coords. */
  fullFrameChar?: boolean;
}

export interface ManifestBuilding {
  id: string;
  baseId: string;
  state: "intact" | "damaged" | "demolished";
  path: string;
  width: number;
  height: number;
  objectKind: "building" | "furniture" | "prop";
  anchor: Vec2;
  footprint: {
    type: string;
    center: Vec2;
    halfW: number;
    halfH: number;
    contactPoints: ContactPoint[];
    polygon: Vec2[];
  };
  interaction?: {
    mode: "stand-beside" | "multi-layer";
    approachOffset: Vec2;
    seatOffset: Vec2;
    exitOffset: Vec2;
    facing: string;
    characterAnim: string;
    characterLayer: "ysort" | "between";
    backPath?: string;
    frontPath?: string;
    fxPath?: string;
  };
  bbox: [number, number, number, number];
  terrainBlend?: {
    outdoor?: { mode: string; radiusScale: number; featherPx: number };
    indoor?: { mode: string; shadowOpacity: number };
  };
}

export interface ManifestData {
  bases: { id: string; path: string; width: number; height: number }[];
  buildings: ManifestBuilding[];
  animations: unknown[];
}

export interface IsoGridConfig {
  cols: number;
  rows: number;
  origin: Vec2;
  stepX: Vec2; // +gx (SE)
  stepY: Vec2; // +gy (SW)
  blocked: Set<string>;
  streamBlocked: Set<string>;
}

export interface PlacedObject {
  id: HeroObjectId;
  name: string;
  shortName: string;
  icon: string;
  spriteId: string;
  gx: number;
  gy: number;
  scale: number;
  actionLabel: string;
  activeLabel: string;
  interactionType: "sleep" | "craft" | "power" | "water" | "wash" | "storage" | "chickens";
  /** Fast byggpunkt som inte kan flyttas fritt (t.ex. elverkets elverksplats vid huset). */
  fixedSlot?: boolean;
  multiLayer?: BuildingMultiLayerSpec;
  /** v8.3.2 hönsgård: EN delad bakgrundsloop (rörliga höns) + riktig figur + främre staket. */
  yardAnim?: YardAnimSpec;
}

export type YardOccupant = "female" | "male" | null;

/**
 * v8.3.2: hönsgården i tre lager:
 *   1) backStripPath  – animerad 8-bildersloop: hönshus, mark, bakre staket, rörliga höns
 *   2) figur          – den riktiga figurens arbetsanimation (tjejen eller killen)
 *   3) frontPath      – främre staketet ritas framför figurens ben
 */
export interface YardAnimSpec {
  backStripPath: string;
  frontPath: string;
  femaleWorkPath: string;
  maleWorkPath: string;
  fps: number;
  frames: number;
  workFps: number;
  /** Arbetsplats inne i hagen, i byggnadens 512-koordinater (fötternas punkt). */
  workX: number;
  workY: number;
}

export type CharacterPhase =
  | "idle"
  | "walking_to_object"
  | "interacting"
  | "stepping_back"
  | "leaving_yard"
  | "walking_free";

export interface CharacterState {
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  phase: CharacterPhase;
  targetObjectId: InteractiveTargetId | null;
  facingLeft: boolean;
  animTime: number;
  phaseTime: number;
  /** v8.3.2 hönsgård: punkt inne i hagen där utgåendet börjar (för mjuk övergång). */
  yardFromX?: number;
  yardFromY?: number;
  /** 0..1 hur långt in i hagen figuren var när den började gå ut. */
  yardFromU?: number;
  /** v8.5.0: A* waypoints for obstacle-free walking around buildings. */
  waypoints?: Vec2[];
}
