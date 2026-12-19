import React, { useCallback, useEffect, useRef, useState } from "react";
import { assets } from "./assets";
import AnimationShowcase from "./AnimationShowcase";
import DialogueCard from "./DialogueCard";
import BaseExplorerCanvas from "./BaseExplorerCanvas";
import { BASE_SCENE_CONFIGS, type AptLayoutId, type BaseId, type EnvId, type FarmLayoutId, type HouseLayoutId, type SceneKey } from "./baseScenes";
import { WATERCOLOR_PRELOAD_PATHS, type DialogueChoice, type NpcId } from "./npcDialogue";
import {
  buildFarmNpcRenderList,
  createErikYardRoutine,
  createLiveFarmNpcs,
  updateErikYardRoutine,
  updateLiveFarmNpcs,
  type ErikYardRoutine,
  type LiveFarmNpc,
} from "./farmNpcs";
import {
  BUILDING_ANIM_PATHS,
  computeViewport,
  renderScene,
  screenToWorld,
  type ViewportTransform,
} from "./renderer";
import {
  FARMHOUSE_DOOR_WORLD,
  FARMHOUSE_EXIT_WORLD,
  INITIAL_OBJECTS,
  isTileBuildable,
  PRELOAD_PATHS,
  tileToWorld,
  worldToTile,
} from "./sliceData";
import { isPointOnFarmhouse } from "./powerCables";
import { findWorldPath } from "./pathfinding";
import { YARD_LEAVE_SEC, yardGatePoint, yardPose } from "./yardPose";
import {
  createPets,
  cycleDog,
  DOG_SIZE,
  CAT_SIZE,
  hitPet,
  PET_PRELOAD_PATHS,
  releaseCatFromStation,
  catIsSittingAt,
  sendCatInTheWay,
  toggleCatComfort,
  updatePets,
} from "./pets";
import type {
  BuildingPowerState,
  CharacterState,
  FarmTerrain,
  HeroObjectId,
  InteractiveTargetId,
  PlacedObject,
  PoweredBuildingId,
  StorageState,
  TimeOfDay,
  Vec2,
} from "./types";

const WALK_SPEED = 210;
const DEFAULT_ZOOM = 1.65;
const DEFAULT_PAN: Vec2 = { x: 0, y: -35 };
const MIN_ZOOM = 0.95;
const MAX_ZOOM = 3.2;

const PLAYER_HOME_TILE = { gx: 5, gy: 7 };
const MALE_HOME_TILE = { gx: 5, gy: 8 };

const DEFAULT_BUILDING_POWER: BuildingPowerState = {
  farmhouse: true,
  workbench: true,
};

const DEFAULT_STORAGE: StorageState = {
  lantern: 1,
  wood: 6,
};

function clampZoom(z: number): number {
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, z));
}

function clampPan(pan: Vec2, zoom: number, w: number, h: number): Vec2 {
  const maxX = Math.max(80, w * 0.55 * (zoom - 0.85));
  const maxY = Math.max(80, h * 0.55 * (zoom - 0.85));
  return {
    x: Math.max(-maxX, Math.min(maxX, pan.x)),
    y: Math.max(-maxY, Math.min(maxY, pan.y)),
  };
}

function getApproachPoint(obj: PlacedObject): Vec2 {
  const base = tileToWorld(obj.gx, obj.gy);
  if (obj.id === "workbench") {
    return { x: base.x + 28, y: base.y + 52 };
  }
  const meta = assets.getBuildingMeta(obj.spriteId);
  const off = meta?.interaction?.approachOffset ?? { x: -42, y: 38 };
  return {
    x: base.x + off.x * Math.max(0.85, obj.scale * 2.2),
    y: base.y + off.y * Math.max(0.85, obj.scale * 2.2),
  };
}

function beginYardLeave(ch: CharacterState, yard: PlacedObject) {
  const pose = yardPose(ch, yard);
  ch.yardFromX = pose.x;
  ch.yardFromY = pose.y;
  ch.phase = "leaving_yard";
  ch.phaseTime = 0;
  ch.waypoints = [];
}

function getExitPoint(obj: PlacedObject): Vec2 {
  const base = tileToWorld(obj.gx, obj.gy);
  if (obj.id === "workbench") {
    return { x: base.x + 48, y: base.y + 72 };
  }
  if (obj.id === "chickens") {
    return { x: base.x + 44, y: base.y + 158 };
  }
  const meta = assets.getBuildingMeta(obj.spriteId);
  const off = meta?.interaction?.exitOffset ?? { x: -50, y: 46 };
  return {
    x: base.x + off.x * Math.max(0.95, obj.scale * 2.4),
    y: base.y + off.y * Math.max(0.95, obj.scale * 2.4),
  };
}

function assignPath(
  ch: CharacterState,
  goal: Vec2,
  objects: PlacedObject[],
  terrain: FarmTerrain,
  ignoreObjectId?: string
) {
  const pts = findWorldPath({ x: ch.x, y: ch.y }, goal, objects, terrain, ignoreObjectId);
  ch.startX = ch.x;
  ch.startY = ch.y;
  ch.waypoints = pts;
  const first = pts[0] ?? goal;
  ch.targetX = first.x;
  ch.targetY = first.y;
  ch.facingLeft = first.x < ch.x;
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);
  const [terrain, setTerrain] = useState<FarmTerrain>("dry");
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>("day");
  const [powerOn, setPowerOn] = useState(true);
  const [buildingPower, setBuildingPower] = useState<BuildingPowerState>({ ...DEFAULT_BUILDING_POWER });
  const [storage, setStorage] = useState<StorageState>({ ...DEFAULT_STORAGE });
  const [indoorCooking, setIndoorCooking] = useState(false);
  const [openPanel, setOpenPanel] = useState<"power" | "storage" | "farmhouse" | null>(null);
  const [activeDialogueNpc, setActiveDialogueNpc] = useState<NpcId | null>(null);
  const [dialogueChoice, setDialogueChoice] = useState<DialogueChoice | null>(null);

  const [gridMode, setGridMode] = useState(false);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const panRef = useRef<Vec2>({ ...DEFAULT_PAN });
  const zoomRef = useRef<number>(DEFAULT_ZOOM);
  zoomRef.current = zoom;

  const [movingObjectId, setMovingObjectId] = useState<HeroObjectId | null>(null);
  const [selectedObjectId, setSelectedObjectId] = useState<InteractiveTargetId | null>(null);
  const [objects, setObjects] = useState<PlacedObject[]>(INITIAL_OBJECTS);
  const [statusText, setStatusText] = useState("Tryck på huset för köket (vedspis), eller på valfri station.");
  const [showAnims, setShowAnims] = useState(false);
  const [activeBase, setActiveBase] = useState<BaseId>("farm");
  const [activeEnv, setActiveEnv] = useState<EnvId>("outdoor");
  const [activeAptLayout, setActiveAptLayout] = useState<AptLayoutId>("apt-2");
  const [activeHouseLayout, setActiveHouseLayout] = useState<HouseLayoutId>("house-1");
  const [activeFarmLayout, setActiveFarmLayout] = useState<FarmLayoutId>("farm-1");
  const [screenshotMode, setScreenshotMode] = useState(false);
  const [furnitureMode, setFurnitureMode] = useState(false);
  const [showZoneOutlines, setShowZoneOutlines] = useState(false);
  const [showScaleInfo, setShowScaleInfo] = useState(true);
  const [explorerZoom, setExplorerZoom] = useState(1.18);
  const [explorerResetToken, setExplorerResetToken] = useState(0);

  const isFarmOutdoor = activeBase === "farm" && activeFarmLayout === "farm-classic" && activeEnv === "outdoor";
  const activeSceneKey: SceneKey | null = isFarmOutdoor
    ? null
    : activeBase === "apt"
      ? activeAptLayout
      : activeBase === "house"
        ? activeHouseLayout
        : activeFarmLayout === "farm-classic"
          ? "farm-indoor"
          : activeFarmLayout;
  const isFullTile25d = activeSceneKey !== null && activeSceneKey !== "farm-indoor";

  const selectBase = (base: BaseId) => {
    setActiveBase(base);
    setOpenPanel(null);
    setActiveDialogueNpc(null);
    setDialogueChoice(null);
    setGridMode(false);
    setMovingObjectId(null);
    if (base === "apt" || base === "house") {
      setActiveEnv("indoor");
    } else if (base === "farm") {
      setActiveEnv("outdoor");
    }
  };

  const selectAptLayout = (layout: AptLayoutId) => {
    setActiveAptLayout(layout);
    setOpenPanel(null);
    setActiveDialogueNpc(null);
    setDialogueChoice(null);
  };

  const selectHouseLayout = (layout: HouseLayoutId) => {
    setActiveHouseLayout(layout);
    setOpenPanel(null);
    setActiveDialogueNpc(null);
    setDialogueChoice(null);
  };

  const selectFarmLayout = (layout: FarmLayoutId) => {
    setActiveFarmLayout(layout);
    setOpenPanel(null);
    setActiveDialogueNpc(null);
    setDialogueChoice(null);
    setGridMode(false);
    setMovingObjectId(null);
    if (layout === "farm-classic") {
      setActiveEnv("outdoor");
    }
  };

  const selectEnv = (env: EnvId) => {
    setActiveEnv(env);
    setOpenPanel(null);
    setActiveDialogueNpc(null);
    setDialogueChoice(null);
    setGridMode(false);
    setMovingObjectId(null);
  };
  const [maleYardUI, setMaleYardUI] = useState(false);
  const maleYardUIRef = useRef(false);
  const petsRef = useRef(createPets());
  const [dogUI, setDogUI] = useState<"idle" | "combat" | "attack">("idle");
  const [catComfortUI, setCatComfortUI] = useState(false);

  // Touch & pointer gesture state (1-finger drag-pan + 2-finger pinch-to-zoom)
  const pointersRef = useRef<Map<number, Vec2>>(new Map());
  const dragStateRef = useRef<{
    active: boolean;
    moved: boolean;
    startClient: Vec2;
    startPan: Vec2;
    pinchStartDist: number;
    pinchStartZoom: number;
  }>({
    active: false,
    moved: false,
    startClient: { x: 0, y: 0 },
    startPan: { x: 0, y: 0 },
    pinchStartDist: 0,
    pinchStartZoom: DEFAULT_ZOOM,
  });

  const hoverTileRef = useRef<{ gx: number; gy: number } | null>(null);
  const viewportRef = useRef<ViewportTransform>({
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    width: 800,
    height: 600,
  });

  const startPos = tileToWorld(PLAYER_HOME_TILE.gx, PLAYER_HOME_TILE.gy);
  const maleHome = tileToWorld(MALE_HOME_TILE.gx, MALE_HOME_TILE.gy);
  const farmNpcsRef = useRef<LiveFarmNpc[]>(createLiveFarmNpcs(INITIAL_OBJECTS, "dry"));
  const erikRoutineRef = useRef<ErikYardRoutine>(createErikYardRoutine());

  const maleRef = useRef<CharacterState>({
    x: maleHome.x - 24,
    y: maleHome.y - 10,
    startX: maleHome.x - 24,
    startY: maleHome.y - 10,
    targetX: maleHome.x - 24,
    targetY: maleHome.y - 10,
    phase: "idle",
    targetObjectId: null,
    facingLeft: true,
    animTime: 0,
    phaseTime: 0,
    waypoints: [],
  });

  const charRef = useRef<CharacterState>({
    x: startPos.x,
    y: startPos.y,
    startX: startPos.x,
    startY: startPos.y,
    targetX: startPos.x,
    targetY: startPos.y,
    phase: "idle",
    targetObjectId: null,
    facingLeft: false,
    animTime: 0,
    phaseTime: 0,
    waypoints: [],
  });

  const stateRef = useRef({
    terrain,
    timeOfDay,
    powerOn,
    buildingPower,
    storage,
    indoorCooking,
    gridMode,
    zoom,
    movingObjectId,
    selectedObjectId,
    objects,
    activeDialogueNpc,
  });
  stateRef.current = {
    terrain,
    timeOfDay,
    powerOn,
    buildingPower,
    storage,
    indoorCooking,
    gridMode,
    zoom,
    movingObjectId,
    selectedObjectId,
    objects,
    activeDialogueNpc,
  };

  const [charPhaseUI, setCharPhaseUI] = useState<{
    phase: CharacterState["phase"];
    targetObjectId: InteractiveTargetId | null;
  }>({ phase: "idle", targetObjectId: null });

  const syncCharUI = useCallback(() => {
    setCharPhaseUI({
      phase: charRef.current.phase,
      targetObjectId: charRef.current.targetObjectId,
    });
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        await assets.loadManifest();
        await assets.preload([...PRELOAD_PATHS, ...PET_PRELOAD_PATHS, ...BUILDING_ANIM_PATHS, ...WATERCOLOR_PRELOAD_PATHS]);
        if (active) setReady(true);
      } catch (err) {
        console.error("Asset load error:", err);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const exitIndoorCooking = useCallback(() => {
    const ch = charRef.current;
    const st = stateRef.current;
    setIndoorCooking(false);
    ch.x = FARMHOUSE_DOOR_WORLD.x;
    ch.y = FARMHOUSE_DOOR_WORLD.y;
    assignPath(ch, FARMHOUSE_EXIT_WORLD, st.objects, st.terrain);
    ch.phase = "stepping_back";
    ch.targetObjectId = null;
    ch.phaseTime = 0;
    setStatusText("Går ut från köket på gårdsplanen…");
    syncCharUI();
  }, [syncCharUI]);

  const sendMaleOutOfYard = useCallback(() => {
    const male = maleRef.current;
    const yard = stateRef.current.objects.find((o) => o.id === "chickens");
    if (!yard) return;
    if (male.phase === "leaving_yard") return;
    if (male.phase === "interacting") {
      beginYardLeave(male, yard);
      setStatusText("Killen går ut ur hönsgården…");
      return;
    }
    const home = tileToWorld(MALE_HOME_TILE.gx, MALE_HOME_TILE.gy);
    assignPath(male, { x: home.x - 24, y: home.y - 10 }, stateRef.current.objects, stateRef.current.terrain);
    male.phase = "stepping_back";
    male.phaseTime = 0;
    setStatusText("Killen kliver ut ur hönsgården…");
  }, []);

  const startIndoorStoveCooking = useCallback(() => {
    const st = stateRef.current;
    const ch = charRef.current;

    if (st.indoorCooking || (ch.phase === "walking_to_object" && ch.targetObjectId === "farmhouse")) {
      exitIndoorCooking();
      return;
    }

    if (st.storage.wood < 1) {
      setOpenPanel("storage");
      setStatusText("🪵 Slut på ved i förrådet! Lägg till ved i Förråd för att elda i vedspisen.");
      return;
    }

    // Lämna eventuell pågående station först
    if (ch.phase === "interacting" && ch.targetObjectId && ch.targetObjectId !== "farmhouse") {
      const prevObj = st.objects.find((o) => o.id === ch.targetObjectId);
      if (prevObj?.multiLayer) {
        const ex = getExitPoint(prevObj);
        ch.x = ex.x;
        ch.y = ex.y;
      }
      if (prevObj?.id === "workbench") releaseCatFromStation(petsRef.current.cat, "workbench");
    }

    setStorage((prev) => ({ ...prev, wood: Math.max(0, prev.wood - 1) }));
    setGridMode(false);
    setMovingObjectId(null);
    setSelectedObjectId("farmhouse");
    setOpenPanel("farmhouse");

    assignPath(ch, FARMHOUSE_DOOR_WORLD, st.objects, st.terrain);
    ch.phase = "walking_to_object";
    ch.targetObjectId = "farmhouse";
    ch.phaseTime = 0;
    setStatusText("🔥 Går in i köket för att elda vedspisen (−1 ved)…");
    syncCharUI();
  }, [exitIndoorCooking, syncCharUI]);

  const toggleBuildingPower = useCallback(
    (building: PoweredBuildingId) => {
      setBuildingPower((prev) => {
        const nextVal = !prev[building];
        const next = { ...prev, [building]: nextVal };
        const label = building === "farmhouse" ? "Mangårdsbyggnaden" : "Arbetsbänken";
        setStatusText(
          nextVal
            ? stateRef.current.powerOn
              ? `⚡ ${label}: PÅ (får el via huset).`
              : `⚡ ${label}: inställd på PÅ (slå PÅ elverket för ström).`
            : `⚡ ${label}: AV.`
        );
        // Om spelaren snickrar vid arbetsbänken och slår AV strömmen, kliv tillbaka
        if (building === "workbench" && !nextVal) {
          const ch = charRef.current;
          if (ch.targetObjectId === "workbench" && (ch.phase === "interacting" || ch.phase === "walking_to_object")) {
            const wb = stateRef.current.objects.find((o) => o.id === "workbench");
            if (wb) {
              const ex = getExitPoint(wb);
              ch.x = ex.x;
              ch.y = ex.y;
              releaseCatFromStation(petsRef.current.cat, "workbench");
            }
            ch.phase = "idle";
            ch.targetObjectId = null;
            ch.waypoints = [];
            syncCharUI();
          }
        }
        return next;
      });
    },
    [syncCharUI]
  );

  const toggleMasterGenerator = useCallback(() => {
    setPowerOn((prev) => {
      const next = !prev;
      setStatusText(
        next
          ? "⚡ Elverket på elverksplatsen är PÅ — huset fördelar el till aktiva byggnader."
          : "⚡ Elverket är AV — inga byggnader får el."
      );
      if (!next) {
        const ch = charRef.current;
        if (ch.targetObjectId === "workbench" && (ch.phase === "interacting" || ch.phase === "walking_to_object")) {
          const wb = stateRef.current.objects.find((o) => o.id === "workbench");
          if (wb) {
            const ex = getExitPoint(wb);
            ch.x = ex.x;
            ch.y = ex.y;
            releaseCatFromStation(petsRef.current.cat, "workbench");
          }
          ch.phase = "idle";
          ch.targetObjectId = null;
          ch.waypoints = [];
          syncCharUI();
        }
      }
      return next;
    });
  }, [syncCharUI]);

  const triggerObjectInteraction = useCallback(
    (id: HeroObjectId) => {
      const st = stateRef.current;
      const obj = st.objects.find((o) => o.id === id);
      if (!obj) return;
      const ch = charRef.current;
      const male = maleRef.current;

      setGridMode(false);
      setMovingObjectId(null);
      setSelectedObjectId(id);

      // Kolla el om det är arbetsbänken
      if (id === "workbench" && !(st.powerOn && st.buildingPower.workbench)) {
        setOpenPanel("power");
        setStatusText("🔨 Arbetsbänken är AV — slå PÅ den under ⚡ El för att snickra.");
        return;
      }

      if (id === "generator") {
        setOpenPanel("power");
      }

      if (st.indoorCooking) {
        setIndoorCooking(false);
        ch.x = FARMHOUSE_EXIT_WORLD.x;
        ch.y = FARMHOUSE_EXIT_WORLD.y;
      }

      if (id === "chickens" && male.targetObjectId === "chickens" && male.phase !== "idle") {
        sendMaleOutOfYard();
        if (ch.phase === "interacting" && ch.targetObjectId === "chickens") {
          syncCharUI();
          return;
        }
      }

      if (id === "chickens" && ch.phase === "leaving_yard") {
        syncCharUI();
        return;
      }
      if (id === "chickens" && ch.phase === "interacting" && ch.targetObjectId === "chickens") {
        beginYardLeave(ch, obj);
        setStatusText("Tjejen går ut ur hönsgården…");
        syncCharUI();
        return;
      }

      if (ch.phase === "interacting" && ch.targetObjectId === id) {
        const exitPt = getExitPoint(obj);
        const startPt = getApproachPoint(obj);
        if (obj.multiLayer) {
          ch.x = startPt.x;
          ch.y = startPt.y;
        }
        assignPath(ch, exitPt, st.objects, st.terrain, obj.id);
        ch.phase = "stepping_back";
        ch.phaseTime = 0;
        if (id === "workbench") releaseCatFromStation(petsRef.current.cat, "workbench");
        setStatusText(`Kliver tillbaka från ${obj.name.toLowerCase()}…`);
        syncCharUI();
        return;
      }

      if (ch.phase === "interacting" && ch.targetObjectId && ch.targetObjectId !== "farmhouse") {
        const prevObj = st.objects.find((o) => o.id === ch.targetObjectId);
        if (prevObj?.multiLayer) {
          const ex = getExitPoint(prevObj);
          ch.x = ex.x;
          ch.y = ex.y;
        }
        if (prevObj?.id === "workbench") releaseCatFromStation(petsRef.current.cat, "workbench");
      }

      const approach = getApproachPoint(obj);
      assignPath(ch, approach, st.objects, st.terrain, obj.id);
      ch.phase = "walking_to_object";
      ch.targetObjectId = id;
      ch.phaseTime = 0;
      setStatusText(`Går till ${obj.name.toLowerCase()}…`);
      syncCharUI();
    },
    [sendMaleOutOfYard, syncCharUI]
  );

  const sendMaleToYard = useCallback(() => {
    const st = stateRef.current;
    const yard = st.objects.find((o) => o.id === "chickens");
    if (!yard) return;
    const male = maleRef.current;
    const ch = charRef.current;
    setGridMode(false);
    setMovingObjectId(null);

    if (male.targetObjectId === "chickens" && male.phase !== "idle") {
      sendMaleOutOfYard();
      return;
    }
    if (ch.targetObjectId === "chickens" && ch.phase !== "idle") {
      if (ch.phase === "leaving_yard") {
        // redan på väg ut
      } else if (ch.phase === "interacting") {
        beginYardLeave(ch, yard);
      } else {
        const ex = getExitPoint(yard);
        assignPath(ch, ex, st.objects, st.terrain, yard.id);
        ch.phase = "stepping_back";
        ch.phaseTime = 0;
        syncCharUI();
      }
    }
    const ap = getApproachPoint(yard);
    assignPath(male, ap, st.objects, st.terrain, yard.id);
    male.phase = "walking_to_object";
    male.targetObjectId = "chickens";
    male.phaseTime = 0;
    setStatusText("Killen går till hönsgården…");
  }, [sendMaleOutOfYard, syncCharUI]);

  const onDogButton = useCallback(() => {
    setStatusText(cycleDog(petsRef.current.dog));
  }, []);

  const onCatButton = useCallback(() => {
    setStatusText(toggleCatComfort(petsRef.current.cat));
  }, []);

  const toggleOverviewCamera = useCallback(() => {
    if (zoomRef.current > 1.25) {
      setZoom(1.0);
      panRef.current = { x: 0, y: 0 };
      setStatusText("🗺️ Helhetsvy över hela Bondgården.");
    } else {
      setZoom(DEFAULT_ZOOM);
      panRef.current = { ...DEFAULT_PAN };
      setStatusText("🔍 Närbild på gårdsplanen.");
    }
  }, []);

  const stepBackToIdle = useCallback(() => {
    if (stateRef.current.indoorCooking) {
      exitIndoorCooking();
      return;
    }
    const ch = charRef.current;
    if (ch.phase === "interacting" && ch.targetObjectId && ch.targetObjectId !== "farmhouse") {
      triggerObjectInteraction(ch.targetObjectId);
      return;
    }
    ch.phase = "idle";
    ch.targetObjectId = null;
    ch.waypoints = [];
    setSelectedObjectId(null);
    setStatusText("Står redo på gården.");
    syncCharUI();
  }, [exitIndoorCooking, syncCharUI, triggerObjectInteraction]);

  const resetLayout = useCallback(() => {
    setObjects(INITIAL_OBJECTS);
    setTerrain("dry");
    setTimeOfDay("day");
    setPowerOn(true);
    setBuildingPower({ ...DEFAULT_BUILDING_POWER });
    setStorage({ ...DEFAULT_STORAGE });
    setIndoorCooking(false);
    setOpenPanel(null);
    setGridMode(false);
    setZoom(DEFAULT_ZOOM);
    panRef.current = { ...DEFAULT_PAN };
    setMovingObjectId(null);
    setSelectedObjectId(null);
    const mHome = tileToWorld(MALE_HOME_TILE.gx, MALE_HOME_TILE.gy);
    maleRef.current = {
      x: mHome.x - 24,
      y: mHome.y - 10,
      startX: mHome.x - 24,
      startY: mHome.y - 10,
      targetX: mHome.x - 24,
      targetY: mHome.y - 10,
      phase: "idle",
      targetObjectId: null,
      facingLeft: true,
      animTime: 0,
      phaseTime: 0,
      waypoints: [],
    };
    const home = tileToWorld(PLAYER_HOME_TILE.gx, PLAYER_HOME_TILE.gy);
    charRef.current = {
      x: home.x,
      y: home.y,
      startX: home.x,
      startY: home.y,
      targetX: home.x,
      targetY: home.y,
      phase: "idle",
      targetObjectId: null,
      facingLeft: false,
      animTime: 0,
      phaseTime: 0,
      waypoints: [],
    };
    petsRef.current = createPets();
    setStatusText("Återställd till startläge.");
    syncCharUI();
  }, [syncCharUI]);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const advanceCharacterWalk = (ch: CharacterState, dt: number): boolean => {
      const dx = ch.targetX - ch.x;
      const dy = ch.targetY - ch.y;
      const dist = Math.hypot(dx, dy);
      const step = WALK_SPEED * dt;
      if (dist <= step + 2) {
        ch.x = ch.targetX;
        ch.y = ch.targetY;
        if (ch.waypoints && ch.waypoints.length > 0) {
          ch.waypoints.shift();
          if (ch.waypoints.length > 0) {
            const next = ch.waypoints[0];
            ch.targetX = next.x;
            ch.targetY = next.y;
            ch.facingLeft = next.x < ch.x;
            return false;
          }
        }
        return true;
      }
      ch.x += (dx / dist) * step;
      ch.y += (dy / dist) * step;
      if (Math.abs(dx) > 0.8) ch.facingLeft = dx < 0;
      return false;
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const st = stateRef.current;

      const pets = petsRef.current;
      updatePets(pets, dt, st.objects, st.terrain);
      {
        const ch = charRef.current;
        const cat = pets.cat;
        if (ch.phase === "interacting" && ch.targetObjectId === "workbench") {
          if (catIsSittingAt(cat, "workbench")) {
            cat.comfortHold = Math.max(cat.comfortHold, 2);
          } else if (cat.inTheWayOf !== "workbench") {
            const wb = st.objects.find((o) => o.id === "workbench");
            if (wb) sendCatInTheWay(cat, wb, st.objects, st.terrain);
          }
        }
      }
      setDogUI((cur) => (cur === pets.dog.state ? cur : pets.dog.state));
      const catComfy = pets.cat.state === "comfort";
      setCatComfortUI((cur) => (cur === catComfy ? cur : catComfy));

      const ch = charRef.current;
      ch.animTime += dt;
      ch.phaseTime += dt;
      if (ch.phase === "leaving_yard") {
        if (ch.phaseTime >= YARD_LEAVE_SEC) {
          const yard = st.objects.find((o) => o.id === "chickens");
          const gate = yard ? yardGatePoint(yard) : { x: ch.x, y: ch.y };
          const ex = yard ? getExitPoint(yard) : gate;
          ch.x = gate.x;
          ch.y = gate.y;
          assignPath(ch, ex, st.objects, st.terrain, yard?.id);
          ch.phase = "stepping_back";
          ch.phaseTime = 0;
          setStatusText("Tjejen kliver ut ur hönsgården…");
          syncCharUI();
        }
      }

      // Killen (NPC)
      const male = maleRef.current;
      const maleBusy = male.targetObjectId === "chickens" && male.phase !== "idle";
      if (maleBusy !== maleYardUIRef.current) {
        maleYardUIRef.current = maleBusy;
        setMaleYardUI(maleBusy);
      }
      male.animTime += dt;
      male.phaseTime += dt;
      if (male.phase === "leaving_yard") {
        if (male.phaseTime >= YARD_LEAVE_SEC) {
          const yard = st.objects.find((o) => o.id === "chickens");
          const gate = yard ? yardGatePoint(yard) : { x: male.x, y: male.y };
          const home = tileToWorld(MALE_HOME_TILE.gx, MALE_HOME_TILE.gy);
          male.x = gate.x;
          male.y = gate.y;
          assignPath(male, { x: home.x - 24, y: home.y - 10 }, st.objects, st.terrain, yard?.id);
          male.phase = "stepping_back";
          male.phaseTime = 0;
        }
      }
      if (
        male.phase === "walking_to_object" ||
        male.phase === "stepping_back" ||
        male.phase === "walking_free"
      ) {
        if (advanceCharacterWalk(male, dt)) {
          if (male.phase === "walking_to_object" && male.targetObjectId === "chickens") {
            male.phase = "interacting";
            male.phaseTime = 0;
            const yardObj = st.objects.find((o) => o.id === "chickens");
            if (yardObj && Math.random() < 0.55) {
              sendCatInTheWay(pets.cat, yardObj, st.objects, st.terrain);
            }
            setStatusText("🐔 Killen är inne i hönsgården — tryck Killen → höns igen för att gå ut.");
          } else {
            const wasFromYard = male.phase === "stepping_back";
            male.phase = "idle";
            male.targetObjectId = null;
            male.phaseTime = 0;
            if (wasFromYard) {
              setStatusText("Killen är tillbaka på gårdsplanen.");
            } else {
              erikRoutineRef.current.mode = "activity";
              erikRoutineRef.current.modeTimer = 8.0;
            }
          }
        }
      }

      if (
        ch.phase === "walking_to_object" ||
        ch.phase === "stepping_back" ||
        ch.phase === "walking_free"
      ) {
        if (advanceCharacterWalk(ch, dt)) {
          if (ch.phase === "walking_to_object" && ch.targetObjectId === "farmhouse") {
            ch.phase = "interacting";
            ch.phaseTime = 0;
            setIndoorCooking(true);
            setStatusText("🔥 Lagar mat inomhus på husets vedspis — skorstenen ryker varmt!");
            syncCharUI();
          } else if (ch.phase === "walking_to_object" && ch.targetObjectId) {
            const obj = st.objects.find((o) => o.id === ch.targetObjectId);
            ch.phase = "interacting";
            ch.phaseTime = 0;
            if (obj) {
              const objPos = tileToWorld(obj.gx, obj.gy);
              ch.facingLeft = objPos.x < ch.x;
              if (obj.id === "workbench" || (obj.id !== "generator" && Math.random() < 0.55)) {
                sendCatInTheWay(pets.cat, obj, st.objects, st.terrain);
              }
              setStatusText(`${obj.icon} ${obj.activeLabel} — tryck igen för att kliva tillbaka.`);
            }
            syncCharUI();
          } else {
            ch.phase = "idle";
            ch.targetObjectId = null;
            ch.phaseTime = 0;
            setStatusText("Står redo på gården.");
            syncCharUI();
          }
        }
      }

      updateErikYardRoutine(
        male,
        erikRoutineRef.current,
        dt,
        st.objects,
        st.terrain,
        MALE_HOME_TILE,
        st.activeDialogueNpc
      );
      updateLiveFarmNpcs(
        farmNpcsRef.current,
        dt,
        st.objects,
        st.terrain,
        st.activeDialogueNpc
      );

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
          panRef.current = clampPan(panRef.current, zoomRef.current, w, h);
          const vp = computeViewport(w, h, zoomRef.current, panRef.current.x, panRef.current.y);
          viewportRef.current = vp;
          renderScene(ctx, vp, {
            terrain: st.terrain,
            timeOfDay: st.timeOfDay,
            powerOn: st.powerOn,
            buildingPower: st.buildingPower,
            hasLantern: st.storage.lantern > 0,
            indoorCooking: st.indoorCooking,
            gridMode: st.gridMode,
            movingObjectId: st.movingObjectId,
            selectedObjectId: st.selectedObjectId,
            hoverTile: hoverTileRef.current,
            objects: st.objects,
            character: ch,
            npcMale: male,
            timeSec: now / 1000,
            pets: petsRef.current,
            farmNpcs: buildFarmNpcRenderList(farmNpcsRef.current),
            erikRoutineMode: erikRoutineRef.current.mode,
            activeDialogueNpcId: st.activeDialogueNpc,
          });
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [syncCharUI]);

  const handleTapAtScreen = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const wp = screenToWorld(clientX - rect.left, clientY - rect.top, viewportRef.current);
    const tile = worldToTile(wp.x, wp.y);
    const st = stateRef.current;

    if (st.gridMode) {
      if (!tile) return;
      const occupant = st.objects.find((o) => o.gx === tile.gx && o.gy === tile.gy);

      if (occupant) {
        if (occupant.fixedSlot) {
          setMovingObjectId(null);
          setSelectedObjectId(occupant.id);
          setStatusText("⚡ Elverket står på sin fasta elverksplats vid huset — därifrån förser det hela gården med el.");
          return;
        }
        setMovingObjectId(occupant.id);
        setSelectedObjectId(occupant.id);
        setStatusText(`Vald: ${occupant.name}. Tryck på en grön ruta för att flytta.`);
        return;
      }

      if (st.movingObjectId && isTileBuildable(tile.gx, tile.gy, st.terrain)) {
        const targetId = st.movingObjectId;
        setObjects((prev) =>
          prev.map((o) => (o.id === targetId ? { ...o, gx: tile.gx, gy: tile.gy } : o))
        );
        if (charRef.current.targetObjectId === targetId) {
          charRef.current.phase = "idle";
          charRef.current.targetObjectId = null;
          charRef.current.waypoints = [];
          syncCharUI();
        }
        const movedObj = st.objects.find((o) => o.id === targetId);
        setStatusText(`Flyttade ${movedObj?.name ?? "objekt"} till ruta (${tile.gx + 1}, ${tile.gy + 1}).`);
        return;
      }
      return;
    }

    // Pet taps take priority
    const pets = petsRef.current;
    if (hitPet(wp.x, wp.y, pets.dog.x, pets.dog.y, DOG_SIZE)) {
      setStatusText(cycleDog(pets.dog));
      return;
    }
    if (hitPet(wp.x, wp.y, pets.cat.x, pets.cat.y, CAT_SIZE)) {
      setStatusText(toggleCatComfort(pets.cat));
      return;
    }

    // v8.5.4: Watercolor NPC taps (Erik, Jonas, Maja, Elin) -> open compact English dialogue card
    const male = maleRef.current;
    const hitNpc = (nx: number, ny: number) =>
      Math.abs(wp.x - nx) <= 38 && wp.y >= ny - 100 && wp.y <= ny + 26;

    if (hitNpc(male.x, male.y)) {
      setOpenPanel(null);
      setActiveDialogueNpc("erik");
      setDialogueChoice(null);
      return;
    }
    for (const npc of farmNpcsRef.current) {
      if (hitNpc(npc.x, npc.y)) {
        setOpenPanel(null);
        setActiveDialogueNpc(npc.id);
        setDialogueChoice(null);
        return;
      }
    }

    // Placed object taps
    let tappedObj: PlacedObject | null = null;
    let bestDist = 92;
    for (const obj of st.objects) {
      const pos = tileToWorld(obj.gx, obj.gy);
      const hitR = Math.max(58, obj.scale * 230);
      const d = Math.hypot(wp.x - pos.x, wp.y - (pos.y - 20));
      if (d < hitR && d < bestDist) {
        bestDist = d;
        tappedObj = obj;
      }
    }

    if (tappedObj) {
      triggerObjectInteraction(tappedObj.id);
      return;
    }

    // Farmhouse tap -> open Indoor Kitchen (Vedeldad spis) & house info
    if (isPointOnFarmhouse(wp)) {
      setSelectedObjectId("farmhouse");
      setOpenPanel("farmhouse");
      setStatusText("🏠 Mangårdsbyggnaden — här inne finns köket med vedeldad spis.");
      return;
    }

    if (tile && isTileBuildable(tile.gx, tile.gy, st.terrain)) {
      const dest = tileToWorld(tile.gx, tile.gy);
      const ch = charRef.current;
      if (st.indoorCooking) {
        setIndoorCooking(false);
        ch.x = FARMHOUSE_EXIT_WORLD.x;
        ch.y = FARMHOUSE_EXIT_WORLD.y;
      }
      if (ch.phase === "interacting" && ch.targetObjectId === "chickens") {
        const yard = st.objects.find((o) => o.id === "chickens");
        if (yard) {
          beginYardLeave(ch, yard);
          setStatusText("Tjejen går ut ur hönsgården…");
          syncCharUI();
          return;
        }
      }
      if (ch.phase === "interacting" && ch.targetObjectId && ch.targetObjectId !== "farmhouse") {
        const prev = st.objects.find((o) => o.id === ch.targetObjectId);
        if (prev?.multiLayer) {
          const ex = getExitPoint(prev);
          ch.x = ex.x;
          ch.y = ex.y;
        }
      }
      assignPath(ch, dest, st.objects, st.terrain);
      ch.phase = "walking_free";
      ch.targetObjectId = null;
      ch.phaseTime = 0;
      setSelectedObjectId(null);
      setOpenPanel(null);
      setStatusText("Går över gårdsplanen…");
      syncCharUI();
    }
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pts = pointersRef.current;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const dg = dragStateRef.current;

    if (pts.size === 1) {
      dg.active = true;
      dg.moved = false;
      dg.startClient = { x: e.clientX, y: e.clientY };
      dg.startPan = { ...panRef.current };
    } else if (pts.size === 2) {
      const [a, b] = Array.from(pts.values());
      dg.active = true;
      dg.moved = true;
      dg.pinchStartDist = Math.max(10, Math.hypot(b.x - a.x, b.y - a.y));
      dg.pinchStartZoom = zoomRef.current;
    }
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const wp = screenToWorld(e.clientX - rect.left, e.clientY - rect.top, viewportRef.current);
    hoverTileRef.current = worldToTile(wp.x, wp.y);

    const pts = pointersRef.current;
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const dg = dragStateRef.current;
    if (!dg.active) return;

    if (pts.size === 2) {
      const [a, b] = Array.from(pts.values());
      const dist = Math.max(10, Math.hypot(b.x - a.x, b.y - a.y));
      const nextZoom = clampZoom(dg.pinchStartZoom * (dist / dg.pinchStartDist));
      zoomRef.current = nextZoom;
      setZoom(Number(nextZoom.toFixed(2)));
      return;
    }

    if (pts.size === 1) {
      const dx = e.clientX - dg.startClient.x;
      const dy = e.clientY - dg.startClient.y;
      if (Math.hypot(dx, dy) > 8) {
        dg.moved = true;
      }
      if (dg.moved) {
        panRef.current = clampPan(
          { x: dg.startPan.x + dx, y: dg.startPan.y + dy },
          zoomRef.current,
          rect.width,
          rect.height
        );
      }
    }
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pts = pointersRef.current;
    const wasMoved = dragStateRef.current.moved;
    const countBefore = pts.size;
    pts.delete(e.pointerId);

    if (pts.size === 0) {
      dragStateRef.current.active = false;
      if (countBefore === 1 && !wasMoved) {
        handleTapAtScreen(e.clientX, e.clientY);
      }
    } else if (pts.size === 1) {
      const [rem] = Array.from(pts.values());
      dragStateRef.current.startClient = { ...rem };
      dragStateRef.current.startPan = { ...panRef.current };
      dragStateRef.current.moved = true;
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      const next = clampZoom(zoomRef.current * factor);
      zoomRef.current = next;
      setZoom(Number(next.toFixed(2)));
    };
    canvas.addEventListener("wheel", onWheel, { passive: false });
    return () => canvas.removeEventListener("wheel", onWheel);
  }, [isFarmOutdoor]);

  const housePowered = powerOn && buildingPower.farmhouse;
  const workbenchPowered = powerOn && buildingPower.workbench;
  const houseActive =
    indoorCooking ||
    (charPhaseUI.targetObjectId === "farmhouse" && charPhaseUI.phase === "walking_to_object");

  return (
    <div className="app-shell">
      {!screenshotMode && (
      <header className="top-bar">
        <div className="brand">
          <span className="brand-dot" />
          <span className="brand-title">Solstorm</span>
          <span className="brand-sub">{activeBase === "farm" ? (activeFarmLayout === "farm-1" ? "Gård · Kringbyggd gård" : activeFarmLayout === "farm-2" ? "Gård · Sluttande småbruk" : activeFarmLayout === "farm-3" ? "Gård · Gård vid bäck" : "Bondgården (klassisk)") : activeBase === "house" ? (activeHouseLayout === "house-1" ? "Hus · Villan" : activeHouseLayout === "house-2" ? "Hus · Bungalowen" : "Hus · Torpet") : (activeAptLayout === "apt-2" ? "Lägenhet · L-form" : activeAptLayout === "apt-3" ? "Lägenhet · Central hall" : "Lägenhet · Hörnlägenhet")}</span>
        </div>

        <div className="top-actions">
          <button
            type="button"
            className={`chip ${activeDialogueNpc ? "chip-active-amber" : ""}`}
            onClick={() => {
              if (activeDialogueNpc) {
                setActiveDialogueNpc(null);
                setDialogueChoice(null);
              } else {
                setOpenPanel(null);
                setActiveDialogueNpc("erik");
                setDialogueChoice(null);
              }
            }}
            data-testid="toggle-talk"
          >
            💬 Talk
          </button>

          <button
            type="button"
            className={`chip ${timeOfDay === "night" ? "chip-active-blue" : ""}`}
            onClick={() => {
              setTimeOfDay((t) => {
                const next = t === "day" ? "night" : "day";
                if (isFarmOutdoor) {
                  if (next === "night") {
                    setStatusText(
                      storage.lantern > 0
                        ? "🌙 Natt — lyktan i förrådet tänder husets mysiga nattljus."
                        : housePowered
                          ? "🌙 Natt — elverket och huset är PÅ, så fönstren lyser."
                          : "🌙 Natt — ingen lykta i förrådet och ingen el, huset är mörkt."
                    );
                  } else {
                    setStatusText("☀️ Dagsljus på Bondgården.");
                  }
                }
                return next;
              });
            }}
            data-testid="toggle-day-night"
          >
            {timeOfDay === "day" ? "🌙 Natt" : "☀️ Dag"}
          </button>

          {isFarmOutdoor ? (
            <>
              <button
                type="button"
                className={`chip ${openPanel === "power" ? "chip-active-amber" : powerOn ? "chip-amber" : ""}`}
                onClick={() => setOpenPanel((p) => (p === "power" ? null : "power"))}
                data-testid="toggle-power-panel"
              >
                {powerOn ? "⚡ El: PÅ" : "⚡ El: AV"}
              </button>

              <button
                type="button"
                className={`chip ${openPanel === "storage" ? "chip-active-amber" : ""}`}
                onClick={() => setOpenPanel((p) => (p === "storage" ? null : "storage"))}
                data-testid="toggle-storage-panel"
              >
                📦 Förråd ({storage.lantern > 0 ? "🏮" : ""}{storage.wood}🪵)
              </button>

              <button
                type="button"
                className={`chip ${gridMode ? "chip-active-amber" : ""}`}
                onClick={() => {
                  setGridMode((g) => !g);
                  setMovingObjectId(null);
                  setOpenPanel(null);
                }}
                data-testid="toggle-grid"
              >
                {gridMode ? "✓ Klar" : "⊞ Flytta"}
              </button>

              <button
                type="button"
                className={`chip ${terrain === "stream" ? "chip-active-blue" : ""}`}
                onClick={() => setTerrain((t) => (t === "dry" ? "stream" : "dry"))}
                data-testid="toggle-terrain"
              >
                {terrain === "dry" ? "🌾 Tomt" : "💧 Bäck"}
              </button>
            </>
          ) : (
            <>
              {isFullTile25d ? (
                <button
                  type="button"
                  className={`chip ${showZoneOutlines ? "chip-active-amber" : ""}`}
                  onClick={() => setShowZoneOutlines((z) => !z)}
                  data-testid="toggle-zone-outlines"
                >
                  📐 Zoner
                </button>
              ) : (
                <button
                  type="button"
                  className={`chip ${furnitureMode ? "chip-active-amber" : ""}`}
                  onClick={() => setFurnitureMode((f) => !f)}
                  data-testid="toggle-furniture"
                >
                  🪑 Möbler
                </button>
              )}

              <button
                type="button"
                className={`chip ${showScaleInfo ? "chip-active-blue" : ""}`}
                onClick={() => setShowScaleInfo((s) => !s)}
                data-testid="toggle-scale-info"
              >
                📏 Skala
              </button>
            </>
          )}

          <button
            type="button"
            className="chip"
            onClick={() => setShowAnims(true)}
            data-testid="toggle-anims"
          >
            🎬 Anim
          </button>

          <button
            type="button"
            className={`chip ${(isFarmOutdoor ? zoom <= 1.25 : explorerZoom <= 1.05) ? "chip-active-amber" : ""}`}
            onClick={() => {
              if (isFarmOutdoor) {
                toggleOverviewCamera();
              } else if (activeSceneKey) {
                const cfg = BASE_SCENE_CONFIGS[activeSceneKey];
                setExplorerZoom((z) => (z > 1.08 ? 0.96 : Math.max(1.35, cfg.defaultZoom + 0.25)));
              }
            }}
            title="Växla mellan helhetsvy och närbild"
            data-testid="toggle-zoom"
          >
            {(isFarmOutdoor ? zoom > 1.25 : explorerZoom > 1.08) ? "🗺️ Översikt" : "🔍 Närbild"}
          </button>

          <button
            type="button"
            className="chip chip-icon"
            onClick={() => {
              if (isFarmOutdoor) resetLayout();
              else setExplorerResetToken((t) => t + 1);
            }}
            title="Återställ startläge"
            data-testid="reset-btn"
          >
            ↺
          </button>
        </div>
      </header>
      )}

      {!screenshotMode && (
      <nav className="base-switcher-bar" aria-label="Bas- och miljöval" data-testid="base-switcher-bar">
        <div className="seg-group" role="group" aria-label="Välj bas">
          <button
            type="button"
            className={`seg-btn ${activeBase === "apt" ? "seg-btn-active" : ""}`}
            onClick={() => selectBase("apt")}
            data-testid="base-apt"
          >
            Lägenheter
          </button>
          <button
            type="button"
            className={`seg-btn ${activeBase === "house" ? "seg-btn-active" : ""}`}
            onClick={() => selectBase("house")}
            data-testid="base-house"
          >
            Hus
          </button>
          <button
            type="button"
            className={`seg-btn ${activeBase === "farm" ? "seg-btn-active" : ""}`}
            onClick={() => selectBase("farm")}
            data-testid="base-farm"
          >
            Gårdar
          </button>
        </div>

        {activeBase === "apt" ? (
          <div className="seg-group" role="group" aria-label="Välj lägenhetsritning">
            <button
              type="button"
              className={`seg-btn ${activeAptLayout === "apt-2" ? "seg-btn-active-env" : ""}`}
              onClick={() => selectAptLayout("apt-2")}
              data-testid="apt-layout-2"
            >
              L-form
            </button>
            <button
              type="button"
              className={`seg-btn ${activeAptLayout === "apt-3" ? "seg-btn-active-env" : ""}`}
              onClick={() => selectAptLayout("apt-3")}
              data-testid="apt-layout-3"
            >
              Central hall
            </button>
            <button
              type="button"
              className={`seg-btn ${activeAptLayout === "apt-corner" ? "seg-btn-active-env" : ""}`}
              onClick={() => selectAptLayout("apt-corner")}
              data-testid="apt-layout-corner"
            >
              Hörnlägenhet
            </button>
          </div>
        ) : activeBase === "house" ? (
          <div className="seg-group" role="group" aria-label="Välj husritning">
            <button
              type="button"
              className={`seg-btn ${activeHouseLayout === "house-1" ? "seg-btn-active-env" : ""}`}
              onClick={() => selectHouseLayout("house-1")}
              data-testid="house-layout-1"
            >
              Villan
            </button>
            <button
              type="button"
              className={`seg-btn ${activeHouseLayout === "house-2" ? "seg-btn-active-env" : ""}`}
              onClick={() => selectHouseLayout("house-2")}
              data-testid="house-layout-2"
            >
              Bungalowen
            </button>
            <button
              type="button"
              className={`seg-btn ${activeHouseLayout === "house-3" ? "seg-btn-active-env" : ""}`}
              onClick={() => selectHouseLayout("house-3")}
              data-testid="house-layout-3"
            >
              Torpet
            </button>
          </div>
        ) : (
          <>
            <div className="seg-group" role="group" aria-label="Välj gård">
              <button
                type="button"
                className={`seg-btn ${activeFarmLayout === "farm-1" ? "seg-btn-active-env" : ""}`}
                onClick={() => selectFarmLayout("farm-1")}
                data-testid="farm-layout-1"
              >
                Kringbyggd gård
              </button>
              <button
                type="button"
                className={`seg-btn ${activeFarmLayout === "farm-2" ? "seg-btn-active-env" : ""}`}
                onClick={() => selectFarmLayout("farm-2")}
                data-testid="farm-layout-2"
              >
                Sluttande småbruk
              </button>
              <button
                type="button"
                className={`seg-btn ${activeFarmLayout === "farm-3" ? "seg-btn-active-env" : ""}`}
                onClick={() => selectFarmLayout("farm-3")}
                data-testid="farm-layout-3"
              >
                Gård vid bäck
              </button>
              <button
                type="button"
                className={`seg-btn ${activeFarmLayout === "farm-classic" ? "seg-btn-active-env" : ""}`}
                onClick={() => selectFarmLayout("farm-classic")}
                data-testid="farm-layout-classic"
              >
                Bondgården
              </button>
            </div>
            {activeFarmLayout === "farm-classic" && (
              <div className="seg-group" role="group" aria-label="Ute eller inomhus">
                <button
                  type="button"
                  className={`seg-btn ${activeEnv === "outdoor" ? "seg-btn-active-env" : ""}`}
                  onClick={() => selectEnv("outdoor")}
                  data-testid="env-outdoor"
                >
                  Ute
                </button>
                <button
                  type="button"
                  className={`seg-btn ${activeEnv === "indoor" ? "seg-btn-active-env" : ""}`}
                  onClick={() => selectEnv("indoor")}
                  data-testid="env-indoor"
                >
                  Inomhus
                </button>
              </div>
            )}
          </>
        )}

        <button
          type="button"
          className="seg-camera-btn"
          onClick={() => {
            setScreenshotMode(true);
            setOpenPanel(null);
            setActiveDialogueNpc(null);
          }}
          title="Skärmdumpsläge (göm UI)"
          data-testid="toggle-screenshot-mode"
        >
          📸
        </button>
      </nav>
      )}

      <main className="stage">
        {isFarmOutdoor ? (
          <>
            <canvas
              ref={canvasRef}
              className="stage-canvas"
              style={{ touchAction: "none" }}
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerCancel={handleCanvasPointerUp}
              onPointerLeave={() => {
                hoverTileRef.current = null;
              }}
              data-testid="sandbox-canvas"
            />
            {!ready && <div className="loading-badge">Laddar Bondgården…</div>}
          </>
        ) : (
          activeSceneKey && (
            <BaseExplorerCanvas
              sceneKey={activeSceneKey}
              timeOfDay={timeOfDay}
              screenshotMode={screenshotMode}
              furnitureMode={isFullTile25d ? false : furnitureMode}
              showZoneOutlines={showZoneOutlines}
              showScaleInfo={showScaleInfo}
              zoom={explorerZoom}
              onZoomChange={setExplorerZoom}
              resetToken={explorerResetToken}
              onStatusChange={setStatusText}
              onOpenNpcDialogue={(npcId) => {
                setOpenPanel(null);
                setActiveDialogueNpc(npcId);
                setDialogueChoice(null);
              }}
            />
          )
        )}

        {screenshotMode && (
          <button
            type="button"
            className="exit-screenshot-btn"
            onClick={() => setScreenshotMode(false)}
            data-testid="exit-screenshot-mode"
          >
            ✕ Visa UI
          </button>
        )}

        {/* Kompakt El & Byggnader-panel (fast elverksplats + PÅ/AV per byggnad) */}
        {openPanel === "power" && (
          <section className="overlay-card" data-testid="power-panel">
            <div className="overlay-head">
              <div>
                <div className="overlay-title">⚡ El & Byggnader</div>
                <div className="overlay-sub">
                  Elverket på husets fasta elverksplats fördelar el till hela gården (inga kablar).
                </div>
              </div>
              <button type="button" className="overlay-close" onClick={() => setOpenPanel(null)} aria-label="Stäng">
                ✕
              </button>
            </div>

            <div className="toggle-list">
              <div className="toggle-row">
                <div className="toggle-meta">
                  <span className="toggle-name">⚡ Elgenerator (fast plats vid huset)</span>
                  <span className="toggle-hint">{powerOn ? "Matar huset med ström" : "Avstängd — ingen el till gården"}</span>
                </div>
                <button
                  type="button"
                  className={`switch-pill ${powerOn ? "switch-on" : "switch-off"}`}
                  onClick={toggleMasterGenerator}
                  data-testid="toggle-power-master"
                >
                  {powerOn ? "PÅ" : "AV"}
                </button>
              </div>

              <div className="toggle-row">
                <div className="toggle-meta">
                  <span className="toggle-name">🏠 Mangårdsbyggnaden</span>
                  <span className="toggle-hint">
                    {housePowered ? "Ström PÅ via huset" : powerOn ? "Avstängd av dig" : "Väntar på elverket"}
                  </span>
                </div>
                <button
                  type="button"
                  className={`switch-pill ${buildingPower.farmhouse ? "switch-on" : "switch-off"}`}
                  onClick={() => toggleBuildingPower("farmhouse")}
                  data-testid="toggle-power-farmhouse"
                >
                  {buildingPower.farmhouse ? "PÅ" : "AV"}
                </button>
              </div>

              <div className="toggle-row">
                <div className="toggle-meta">
                  <span className="toggle-name">🔨 Arbetsbänken</span>
                  <span className="toggle-hint">
                    {workbenchPowered ? "Ström PÅ — redo att snickra" : powerOn ? "Avstängd av dig" : "Väntar på elverket"}
                  </span>
                </div>
                <button
                  type="button"
                  className={`switch-pill ${buildingPower.workbench ? "switch-on" : "switch-off"}`}
                  onClick={() => toggleBuildingPower("workbench")}
                  data-testid="toggle-power-workbench"
                >
                  {buildingPower.workbench ? "PÅ" : "AV"}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Kompakt Förråd-panel (Lykta för nattljus + Ved för vedeldad spis) */}
        {openPanel === "storage" && (
          <section className="overlay-card" data-testid="storage-panel">
            <div className="overlay-head">
              <div>
                <div className="overlay-title">📦 Förråd</div>
                <div className="overlay-sub">Saker i ditt förråd som påverkar huset och köket.</div>
              </div>
              <button type="button" className="overlay-close" onClick={() => setOpenPanel(null)} aria-label="Stäng">
                ✕
              </button>
            </div>

            <div className="toggle-list">
              <div className="toggle-row">
                <div className="toggle-meta">
                  <span className="toggle-name">🏮 Lykta ({storage.lantern} st)</span>
                  <span className="toggle-hint">Lykta i förrådet: lyser upp huset på natten</span>
                </div>
                <div className="stepper">
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => {
                      setStorage((s) => ({ ...s, lantern: Math.max(0, s.lantern - 1) }));
                      setStatusText("🏮 Tog bort lykta ur förrådet.");
                    }}
                    data-testid="lantern-dec"
                  >
                    −
                  </button>
                  <span className="step-val" data-testid="lantern-count">{storage.lantern}</span>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => {
                      setStorage((s) => ({ ...s, lantern: s.lantern + 1 }));
                      setStatusText("🏮 Lade till lykta i förrådet — lyser upp huset på natten!");
                    }}
                    data-testid="lantern-inc"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="toggle-row">
                <div className="toggle-meta">
                  <span className="toggle-name">🪵 Ved ({storage.wood} st)</span>
                  <span className="toggle-hint">Används i husets vedeldade spis (−1 ved)</span>
                </div>
                <div className="stepper">
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => setStorage((s) => ({ ...s, wood: Math.max(0, s.wood - 1) }))}
                    data-testid="wood-dec"
                  >
                    −
                  </button>
                  <span className="step-val" data-testid="wood-count">{storage.wood}</span>
                  <button
                    type="button"
                    className="step-btn"
                    onClick={() => setStorage((s) => ({ ...s, wood: s.wood + 1 }))}
                    data-testid="wood-inc"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Kompakt Hus- & Kökspanel (Köket med vedeldad spis inomhus) */}
        {openPanel === "farmhouse" && (
          <section className="overlay-card" data-testid="farmhouse-panel">
            <div className="overlay-head">
              <div>
                <div className="overlay-title">🏠 Köket (vedeldad spis)</div>
                <div className="overlay-sub">
                  Inomhuskök (lategame) — inget utekök behövs. Eldas med ved och får skorstenen att ryka.
                </div>
              </div>
              <button type="button" className="overlay-close" onClick={() => setOpenPanel(null)} aria-label="Stäng">
                ✕
              </button>
            </div>

            <div className="farmhouse-stats">
              <span className="mini-badge">🪵 {storage.wood} ved i förrådet</span>
              <span className="mini-badge">
                🏮 {storage.lantern > 0 ? "Lykta i förrådet (nattljus)" : "Ingen lykta (mörkt på natten)"}
              </span>
            </div>

            <div className="farmhouse-actions">
              <button
                type="button"
                className={`primary-action-btn ${houseActive ? "primary-action-stop" : ""}`}
                onClick={startIndoorStoveCooking}
                data-testid="cook-indoor-btn"
              >
                {houseActive ? "✓ Klar (gå ut från köket)" : "🔥 Laga mat på vedspisen (−1 ved)"}
              </button>

              <button
                type="button"
                className="primary-action-btn"
                onClick={() => {
                  setOpenPanel(null);
                  setActiveBase("farm");
                  setActiveFarmLayout("farm-classic");
                  setActiveEnv("indoor");
                }}
                data-testid="enter-farmhouse-indoor-btn"
              >
                🚪 Gå in i huset
              </button>

              <button
                type="button"
                className={`switch-pill ${buildingPower.farmhouse ? "switch-on" : "switch-off"}`}
                onClick={() => toggleBuildingPower("farmhouse")}
                data-testid="farmhouse-power-inline"
                title="Slå på eller av elen i huset"
              >
                ⚡ Huset: {buildingPower.farmhouse ? "PÅ" : "AV"}
              </button>
            </div>
          </section>
        )}

        {!screenshotMode && (
          <div className="status-pill" data-testid="status-pill">
            {statusText}
          </div>
        )}
      </main>

      {activeDialogueNpc && (
        <DialogueCard
          npcId={activeDialogueNpc}
          selectedChoice={dialogueChoice}
          onSelectNpc={(id) => {
            setActiveDialogueNpc(id);
            setDialogueChoice(null);
          }}
          onChoose={(choice) => setDialogueChoice(choice)}
          onResetChoices={() => setDialogueChoice(null)}
          onClose={() => {
            setActiveDialogueNpc(null);
            setDialogueChoice(null);
          }}
        />
      )}

      {isFarmOutdoor && !activeDialogueNpc && !screenshotMode && (
      <footer className="bottom-dock">
        {gridMode ? (
          <div className="dock-row">
            {objects.map((obj) => (
              <button
                key={obj.id}
                type="button"
                className={`dock-btn ${movingObjectId === obj.id ? "dock-btn-active" : ""} ${obj.fixedSlot ? "dock-btn-fixed" : ""}`}
                onClick={() => {
                  if (obj.fixedSlot) {
                    setMovingObjectId(null);
                    setSelectedObjectId(obj.id);
                    setStatusText("⚡ Elverket står på sin fasta elverksplats vid huset — därifrån förser det hela gården med el.");
                    return;
                  }
                  setMovingObjectId(obj.id);
                  setSelectedObjectId(obj.id);
                  setStatusText(`Vald: ${obj.name}. Tryck på en grön ruta för att flytta.`);
                }}
                data-testid={`select-move-${obj.id}`}
              >
                <span className="dock-icon">{obj.icon}</span>
                <span>{obj.fixedSlot ? `${obj.shortName} (fast)` : obj.shortName}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="dock-stack">
            <div className="dock-row dock-row-yard" data-testid="yard-test-row">
              <button
                type="button"
                className={`dock-btn ${charPhaseUI.targetObjectId === "chickens" && charPhaseUI.phase !== "idle" ? "dock-btn-active" : ""}`}
                onClick={() => triggerObjectInteraction("chickens")}
                data-testid="yard-female-btn"
              >
                <span className="dock-icon">👩</span>
                <span>
                  {charPhaseUI.targetObjectId === "chickens" && charPhaseUI.phase !== "idle"
                    ? "Tjejen ut"
                    : "Tjejen → höns"}
                </span>
              </button>
              <button
                type="button"
                className={`dock-btn ${maleYardUI ? "dock-btn-active" : ""}`}
                onClick={sendMaleToYard}
                data-testid="yard-male-btn"
              >
                <span className="dock-icon">👨</span>
                <span>{maleYardUI ? "Killen ut" : "Killen → höns"}</span>
              </button>
              <button
                type="button"
                className={`dock-btn ${dogUI !== "idle" ? "dock-btn-active" : ""}`}
                onClick={onDogButton}
                data-testid="pet-dog-btn"
              >
                <span className="dock-icon">🐕</span>
                <span>{dogUI === "attack" ? "Attack" : dogUI === "combat" ? "Strid" : "Hund"}</span>
              </button>
              <button
                type="button"
                className={`dock-btn ${catComfortUI ? "dock-btn-active" : ""}`}
                onClick={onCatButton}
                data-testid="pet-cat-btn"
              >
                <span className="dock-icon">🐈</span>
                <span>{catComfortUI ? "Myser" : "Katt"}</span>
              </button>
            </div>
            <div className="dock-row">
              <button
                type="button"
                className={`dock-btn ${houseActive || openPanel === "farmhouse" ? "dock-btn-active" : ""}`}
                onClick={() => {
                  setSelectedObjectId("farmhouse");
                  setOpenPanel((p) => (p === "farmhouse" ? null : "farmhouse"));
                }}
                data-testid="action-farmhouse"
              >
                <span className="dock-icon">🏠</span>
                <span>{houseActive ? "Köket (eldar)" : "Köket (vedspis)"}</span>
              </button>
              {objects.map((obj) => {
                const isActive =
                  charPhaseUI.targetObjectId === obj.id &&
                  (charPhaseUI.phase === "interacting" || charPhaseUI.phase === "walking_to_object");
                const isOff = obj.id === "workbench" && !workbenchPowered;
                return (
                  <button
                    key={obj.id}
                    type="button"
                    className={`dock-btn ${isActive ? "dock-btn-active" : ""} ${isOff ? "dock-btn-off" : ""}`}
                    onClick={() => triggerObjectInteraction(obj.id)}
                    data-testid={`action-${obj.id}`}
                  >
                    <span className="dock-icon">{obj.icon}</span>
                    <span>
                      {isActive ? "Klar" : isOff ? `${obj.actionLabel} (AV)` : obj.actionLabel}
                    </span>
                  </button>
                );
              })}
              {(charPhaseUI.phase !== "idle" || indoorCooking) && (
                <button
                  type="button"
                  className="dock-btn dock-btn-subtle"
                  onClick={stepBackToIdle}
                  data-testid="action-stand"
                >
                  <span className="dock-icon">🧍</span>
                  <span>Stå</span>
                </button>
              )}
            </div>
          </div>
        )}
      </footer>
      )}

      {showAnims && <AnimationShowcase onClose={() => setShowAnims(false)} />}
    </div>
  );
}
