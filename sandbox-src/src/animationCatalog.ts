// Katalog över ALLA animationsremsor i public/assets/animations.
// Remsorna har kvadratiska 256×256-rutor (t.ex. 4 rutor = 1024×256, 6 rutor = 1536×256, 8 rutor = 2048×256).
// Antalet rutor räknas ut dynamiskt från bildens riktiga storlek (naturalWidth / naturalHeight) vid körning.

export type AnimGroupId = "grund" | "bybor" | "somn" | "hantverk" | "mat" | "sjukvard" | "husdjur" | "byggnader";

export interface AnimGroup {
  id: AnimGroupId;
  label: string;
  icon: string;
}

export const ANIM_GROUPS: AnimGroup[] = [
  { id: "grund", label: "Grundrörelser", icon: "🧍" },
  { id: "bybor", label: "Bybor: Erik, Jonas, Maja & Elin (v8.6)", icon: "🧑‍🌾" },
  { id: "somn", label: "Sömn & vila", icon: "🛏️" },
  { id: "hantverk", label: "Hantverk & arbete", icon: "🔨" },
  { id: "mat", label: "Mat, vatten & odling", icon: "🥕" },
  { id: "sjukvard", label: "Sjukvård, radio & vakt", icon: "📻" },
  { id: "husdjur", label: "Husdjur: hund & katt", icon: "🐾" },
  { id: "byggnader", label: "Byggnader som lever (v8.5.1)", icon: "🏠" },
];

export interface FurnitureLayers {
  /** Möbelns bakre lager (ritas först). */
  back: string;
  /** Möbelns främre lager, t.ex. täcket (ritas sist). */
  front: string;
  label: string;
}

export interface BuildingLayers {
  back: string;
  front: string;
  fx: string;
  cx: number;
  cy: number;
  cscale: number;
  flip?: boolean;
  label: string;
}

export interface AnimEntry {
  id: string;
  path: string;
  name: string;
  group: AnimGroupId;
  fps: number;
  sleep?: {
    kind: "furniture" | "baked";
    furniture: FurnitureLayers;
    charOnlyId?: string;
  };
  /** 3-lagers byggnadsinteraktion + 6-rutors animerad FX-remsa (Batch A). */
  building?: BuildingLayers;
  /** v8.3.2: hönsgården i tre lager: animerad bakgrund + riktig figur + främre staket. */
  yard?: { back: string; front: string; female: string; male: string };
  note?: string;
}

const BED: FurnitureLayers = {
  back: "assets/buildings/sleep-t3-wooden-bed-back.webp",
  front: "assets/buildings/sleep-t3-wooden-bed-front.webp",
  label: "Träsäng",
};
const SOFA: FurnitureLayers = {
  back: "assets/buildings/sleep-t2-sofa-couch-back.webp",
  front: "assets/buildings/sleep-t2-sofa-couch-front.webp",
  label: "Soffa",
};
const MAT: FurnitureLayers = {
  back: "assets/buildings/sleep-t1-floor-mat-pillow-back.webp",
  front: "assets/buildings/sleep-t1-floor-mat-pillow-front.webp",
  label: "Golvmatta",
};
const COT: FurnitureLayers = {
  back: "assets/buildings/apt-medical-t1-first-aid-corner-back.webp",
  front: "assets/buildings/apt-medical-t1-first-aid-corner-front.webp",
  label: "Sjukbädd",
};

const B = "assets/buildings/";
const L = "assets/animations/life/";
const S = "assets/animations/stations/";
const C = "assets/animations/combat/";

export const ANIMATIONS: AnimEntry[] = [
  // Grundrörelser
  { id: "player-idle-strip", path: L + "player-idle-strip.webp", name: "Spelare — står stilla (akvarell)", group: "grund", fps: 4.5, note: "6 rutor, 256×256. Sagoboks-akvarell med lugn andning och låst fotbas." },
  { id: "player-walk-strip", path: L + "player-walk-strip.webp", name: "Spelare — går (akvarell)", group: "grund", fps: 8, note: "6 rutor, 256×256. Sagoboks-akvarell med mjuk 3/4-gångcykel." },

  // v8.6.0 Bybor — svensk sagoboks-akvarell (6 rutor × 256×256, låst fotbas y=237)
  { id: "erik-idle-strip", path: L + "erik-idle-strip.webp", name: "Erik — står stilla", group: "bybor", fps: 4.5, note: "6 rutor, 256×256. Lugn andning på gårdsplanen." },
  { id: "erik-walk-strip", path: L + "erik-walk-strip.webp", name: "Erik — går", group: "bybor", fps: 8, note: "6 rutor, 256×256. Stadig gång över gården." },
  { id: "erik-chop-wood-strip", path: L + "erik-chop-wood-strip.webp", name: "Erik — hugger ved", group: "bybor", fps: 7, note: "6 rutor, 256×256. Klyver björkved vid huggkubben." },
  { id: "jonas-idle-strip", path: L + "jonas-idle-strip.webp", name: "Jonas — står stilla", group: "bybor", fps: 4, note: "6 rutor, 256×256. Lugn väntan på gårdsplanen." },
  { id: "jonas-walk-strip", path: L + "jonas-walk-strip.webp", name: "Jonas — går", group: "bybor", fps: 7.5, note: "6 rutor, 256×256. Promenerar runt på gården." },
  { id: "jonas-repair-talk-strip", path: L + "jonas-repair-talk-strip.webp", name: "Jonas — lagar & pratar", group: "bybor", fps: 5.5, note: "6 rutor, 256×256. Inspekterar verktyg och berättar." },
  { id: "maja-idle-strip", path: L + "maja-idle-strip.webp", name: "Maja — står stilla", group: "bybor", fps: 4.5, note: "6 rutor, 256×256. Lugn paus på gården." },
  { id: "maja-walk-strip", path: L + "maja-walk-strip.webp", name: "Maja — går", group: "bybor", fps: 8, note: "6 rutor, 256×256. Lätt gång över gårdsplanen." },
  { id: "maja-carry-basket-strip", path: L + "maja-carry-basket-strip.webp", name: "Maja — bär korg", group: "bybor", fps: 5.5, note: "6 rutor, 256×256. Bär flätad korg med skörd." },
  { id: "elin-idle-strip", path: L + "elin-idle-strip.webp", name: "Elin — står stilla", group: "bybor", fps: 4, note: "6 rutor, 256×256. Lugn andning på gården." },
  { id: "elin-walk-strip", path: L + "elin-walk-strip.webp", name: "Elin — går", group: "bybor", fps: 7.5, note: "6 rutor, 256×256. Rör sig mjukt mellan gårdens zoner." },
  { id: "elin-talk-gesture-strip", path: L + "elin-talk-gesture-strip.webp", name: "Elin — pratar & gestikulerar", group: "bybor", fps: 5.5, note: "6 rutor, 256×256. Varm samtalspose med handgester." },
  { id: "player-block-guard-strip", path: C + "player-block-guard-strip.webp", name: "Blockerar med sköld", group: "grund", fps: 5 },
  { id: "player-dodge-evade-strip", path: C + "player-dodge-evade-strip.webp", name: "Viker undan", group: "grund", fps: 5 },
  { id: "player-hit-stagger-strip", path: C + "player-hit-stagger-strip.webp", name: "Blir träffad", group: "grund", fps: 5 },
  { id: "player-melee-light-strip", path: C + "player-melee-light-strip.webp", name: "Lätt närstridsslag", group: "grund", fps: 5 },
  { id: "player-melee-heavy-strip", path: C + "player-melee-heavy-strip.webp", name: "Tungt närstridsslag", group: "grund", fps: 5 },
  { id: "player-ranged-fire-strip", path: C + "player-ranged-fire-strip.webp", name: "Skjuter", group: "grund", fps: 5 },
  { id: "player-throwable-toss-strip", path: C + "player-throwable-toss-strip.webp", name: "Kastar", group: "grund", fps: 5 },

  // Sömn & vila (3-lagers karaktärssplittar)
  {
    id: "player-lying-bed-char-strip",
    path: L + "player-lying-bed-char-strip.webp",
    name: "Ligger i sängen (karaktärslager)",
    group: "somn",
    fps: 2.5,
    sleep: { kind: "furniture", furniture: BED },
    note: "Godkänd 3-lagerssplit (bak + karaktär + täcke).",
  },
  {
    id: "player-lying-sofa-char-strip",
    path: L + "player-lying-sofa-char-strip.webp",
    name: "Ligger i soffan (karaktärslager)",
    group: "somn",
    fps: 3,
    sleep: { kind: "furniture", furniture: SOFA },
    note: "Ombyggd 6-rutors 3-lagerssplit med hela skor, naturlig filt och lugn andning.",
  },
  {
    id: "player-lying-mat-char-strip",
    path: L + "player-lying-mat-char-strip.webp",
    name: "Ligger på golvmattan (karaktärslager)",
    group: "somn",
    fps: 3,
    sleep: { kind: "furniture", furniture: MAT },
    note: "Ombyggd 6-rutors 3-lagerssplit med lugn andning under filten.",
  },
  {
    id: "player-lying-cot-char-strip",
    path: S + "player-lying-cot-char-strip.webp",
    name: "Ligger i sjukbädden (karaktärslager)",
    group: "somn",
    fps: 3,
    sleep: { kind: "furniture", furniture: COT },
    note: "Ombyggd 6-rutors 3-lagerssplit som passar sjuksängen med egen filt.",
  },

  // Hantverk & arbete (Batch A — byggnadsintegrerade 3-lager + FX)
  {
    id: "player-workshop-craft-strip",
    path: S + "player-workshop-craft-strip.webp",
    name: "Snickrar vid arbetsbänken (byggnad + FX)",
    group: "hantverk",
    fps: 6,
    building: {
      back: B + "workshop-t2-covered-workbench-back.webp",
      front: B + "workshop-t2-covered-workbench-front.webp",
      fx: B + "workshop-t2-covered-workbench-fx-strip.webp",
      cx: 315,
      cy: 382,
      cscale: 0.68,
      flip: true,
      label: "Arbetsbänk T2",
    },
    note: "Batch A: 3-lagerssplit med främre pall + flygande träspån & hammargnistor.",
  },
  {
    id: "player-storage-sort-strip",
    path: S + "player-storage-sort-strip.webp",
    name: "Sorterar i förrådsboden (byggnad + FX)",
    group: "hantverk",
    fps: 6,
    building: {
      back: B + "storage-t2-reinforced-supply-shed-back.webp",
      front: B + "storage-t2-reinforced-supply-shed-front.webp",
      fx: B + "storage-t2-reinforced-supply-shed-fx-strip.webp",
      cx: 196,
      cy: 352,
      cscale: 0.60,
      flip: true,
      label: "Förrådsbod T2",
    },
    note: "Batch A: står inne i bodporten med tänd lykta och dammkorn.",
  },
  {
    id: "player-wash-shower-strip",
    path: S + "player-wash-shower-strip.webp",
    name: "Duschar i uteduschen (byggnad + FX)",
    group: "hantverk",
    fps: 6,
    building: {
      back: B + "wash-t2-privacy-outdoor-shower-back.webp",
      front: B + "wash-t2-privacy-outdoor-shower-front.webp",
      fx: B + "wash-t2-privacy-outdoor-shower-fx-strip.webp",
      cx: 296,
      cy: 378,
      cscale: 0.66,
      flip: false,
      label: "Utedusch T2",
    },
    note: "Batch A: spelaren står inuti duschen bakom dörren med vattenstråle, stänk och lätt ånga.",
  },

  // Mat, vatten & odling (Batch A — byggnadsintegrerade 3-lager + FX)
  {
    id: "player-cook-stove-strip",
    path: S + "player-cook-stove-strip.webp",
    name: "Lagar mat vid vedspisen (byggnad + FX)",
    group: "mat",
    fps: 5,
    building: {
      back: B + "hearth-t2-cast-iron-wood-stove-back.webp",
      front: B + "hearth-t2-cast-iron-wood-stove-front.webp",
      fx: B + "hearth-t2-cast-iron-wood-stove-fx-strip.webp",
      cx: 330,
      cy: 425,
      cscale: 0.66,
      flip: true,
      label: "Vedspis T2",
    },
    note: "Batch A: fladdrande eld i luckan, kaffekanna som ångar och skorstensrök.",
  },
  { id: "player-eat-strip", path: L + "player-eat-strip.webp", name: "Äter", group: "mat", fps: 5 },
  {
    id: "player-drink-strip",
    path: L + "player-drink-strip.webp",
    name: "Dricker",
    group: "mat",
    fps: 6,
    note: "Ombyggd 8-rutorsloop: samma högerhand håller muggen hela tiden, ingen servett.",
  },
  {
    id: "player-water-fetch-strip",
    path: S + "player-water-fetch-strip.webp",
    name: "Hämtar vatten vid brunnen (byggnad + FX)",
    group: "mat",
    fps: 6,
    building: {
      back: B + "water-t3-water-tower-well-back.webp",
      front: B + "water-t3-water-tower-well-front.webp",
      fx: B + "water-t3-water-tower-well-fx-strip.webp",
      cx: 360,
      cy: 395,
      cscale: 0.62,
      flip: true,
      label: "Vattentorn & brunn T3",
    },
    note: "Batch A: rinnande vatten ur pump & brunn, krusningar och vattenstänk i hinken.",
  },
  { id: "player-farm-tend-strip", path: S + "player-farm-tend-strip.webp", name: "Sköter odlingen", group: "mat", fps: 5 },
  {
    id: "player-tend-chickens-strip",
    path: S + "player-tend-chickens-strip.webp",
    name: "Hönsgården sköts (riktig figur inne i hagen + rörliga höns)",
    group: "mat",
    fps: 6,
    building: {
      back: B + "chickens-t2-reinforced-chicken-yard-back.webp",
      front: B + "chickens-t2-reinforced-chicken-yard-front.webp",
      fx: B + "chickens-t2-reinforced-chicken-yard-fx-strip.webp",
      cx: 282,
      cy: 352,
      cscale: 0.58,
      flip: false,
      label: "Hönsgård T2",
    },
    yard: {
      back: B + "chickens-t2-reinforced-chicken-yard-back-anim-strip.webp",
      front: B + "chickens-t2-reinforced-chicken-yard-front-clean.webp",
      female: S + "player-tend-chickens-strip.webp",
      male: "assets/animations/life/npc-male-erik-tend-chickens-strip.webp",
    },
    note: "Batch A: står inne i hönsgården bakom främre staketet, kastar foderkorn bland hönsen.",
  },
  {
    id: "player-tend-livestock-strip",
    path: S + "player-tend-livestock-strip.webp",
    name: "Sköter djuren",
    group: "mat",
    fps: 6,
    note: "Ombyggd 8-rutorsloop: konsekvent 3-tandad högaffel som lyfter och lägger ner hö.",
  },

  // Sjukvård, radio & vakt
  {
    id: "player-medical-treat-strip",
    path: S + "player-medical-treat-strip.webp",
    name: "Ger sjukvård",
    group: "sjukvard",
    fps: 6,
    note: "Ombyggd 8-rutorsloop: fast vit/röd första hjälpen-väska, öppna → ta fram → linda → stäng.",
  },
  { id: "player-radio-operate-strip", path: S + "player-radio-operate-strip.webp", name: "Sköter radion", group: "sjukvard", fps: 4 },
  { id: "player-watchpost-guard-strip", path: S + "player-watchpost-guard-strip.webp", name: "Håller vakt", group: "sjukvard", fps: 4 },

  // v8.4.0 Husdjur
  { id: "dog-guard-idle-strip", path: L + "dog-guard-idle-strip.webp", name: "Gårdshund — vilar (vaken)", group: "husdjur", fps: 4, note: "6 rutor. Står alert, andas, viftar på svansen." },
  { id: "dog-guard-combat-strip", path: L + "dog-guard-combat-strip.webp", name: "Gårdshund — stridsställning", group: "husdjur", fps: 5, note: "6 rutor. Låg, spänd ställning med morr." },
  { id: "dog-guard-attack-strip", path: L + "dog-guard-attack-strip.webp", name: "Gårdshund — bett-utfall (attack)", group: "husdjur", fps: 8, note: "6 rutor. Sats → utfall med bett → rekyl." },
  { id: "cat-tabby-idle-strip", path: L + "cat-tabby-idle-strip.webp", name: "Bondkatt — står stilla", group: "husdjur", fps: 3.5, note: "6 rutor. Lugn paus med svansrörelse och blinkning." },
  { id: "cat-tabby-roam-strip", path: L + "cat-tabby-roam-strip.webp", name: "Bondkatt — strövar (går)", group: "husdjur", fps: 8, note: "8 rutor. Mjuk gångcykel." },
  // v8.5.1 Byggnadsdrivna animationer: figuren försvinner in, byggnaden själv animeras.
  {
    id: "mangardsbyggnad-occupied-anim-strip",
    path: B + "mangardsbyggnad-occupied-anim-strip.webp",
    name: "Mangårdsbyggnaden — bebodd (varma fönster + skorstensrök)",
    group: "byggnader",
    fps: 6,
    note: "8 rutor, 512×512. Spelas när strömmen är på. Ingen figur syns — huset självt visar att någon är hemma.",
  },
  {
    id: "power-generator-running-anim-strip",
    path: B + "power-generator-running-anim-strip.webp",
    name: "Elgeneratorn — igång (avgaser + blinkande lampa)",
    group: "byggnader",
    fps: 8,
    note: "8 rutor, 512×512. Ersätter det gamla kodritade skenet när strömmen är på.",
  },
  {
    id: "sleep-t3-wooden-bed-occupied-anim-strip",
    path: B + "sleep-t3-wooden-bed-occupied-anim-strip.webp",
    name: "Träsängen — någon sover under täcket (andning)",
    group: "byggnader",
    fps: 3,
    note: "8 rutor, 512×512. Figuren går fram och försvinner under täcket; sängen själv andas lugnt.",
  },
  {
    id: "workbench-cat-in-the-way-strip",
    path: B + "workbench-cat-in-the-way-strip.webp",
    name: "Arbetsbänken — katten lägger sig i vägen",
    group: "byggnader",
    fps: 5.5,
    note: "8 rutor, 512×512. När katten kommer fram medan någon snickrar spelas hela scenen som bänkens egen animation.",
  },

  { id: "cat-tabby-comfort-strip", path: L + "cat-tabby-comfort-strip.webp", name: "Bondkatt — myser (moral)", group: "husdjur", fps: 3.5, note: "6 rutor. Sitter och spinner med nöjda ögon." },
];

export function groupLabel(id: AnimGroupId): string {
  return ANIM_GROUPS.find((g) => g.id === id)?.label ?? id;
}
