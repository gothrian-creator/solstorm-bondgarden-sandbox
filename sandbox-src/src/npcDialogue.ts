import type { FarmTerrain, PlacedObject, Vec2 } from "./types";
import { FARM_GRID, isTileBuildable, tileToWorld } from "./sliceData";
import { WATERCOLOR_NPC_STRIP_PATHS } from "./farmNpcs";

export type NpcId = "erik" | "jonas" | "maja" | "elin";
export type DialogueTone = "warmth" | "compromise" | "firm";

export interface DialogueChoice {
  id: string;
  tone: DialogueTone;
  toneLabel: string;
  text: string;
  replyLine: string;
  replyClue: string;
  nextPortraitPath: string;
  expressionTag?: string;
}

export interface NpcProfile {
  id: NpcId;
  name: string;
  role: string;
  homeTile: { gx: number; gy: number };
  facingLeft: boolean;
  spritePath: string;
  defaultPortraitPath: string;
  openingLine: string;
  openingClue: string;
  choices: [DialogueChoice, DialogueChoice, DialogueChoice];
}

const WS = "assets/watercolor/sprites/";
const WC = "assets/watercolor/cards/";

export const WATERCOLOR_SPRITES = {
  playerIdle: WS + "player-idle.png",
  playerWalk: WS + "player-walk.png",
  playerWork: WS + "player-work.png",
  playerCombat: WS + "player-combat.png",
  erikIdle: WS + "erik-idle.png",
  erikWalk: WS + "erik-walk.png",
  erikWork: WS + "erik-work.png",
  erikCombat: WS + "erik-combat.png",
  npcErik: WS + "npc-erik.png",
  npcJonas: WS + "npc-jonas.png",
  npcMaja: WS + "npc-maja.png",
  npcElin: WS + "npc-elin.png",
} as const;

export const WATERCOLOR_CARDS = {
  player: WC + "card-player.png",
  erikCalm: WC + "card-erik-calm.png",
  erikWorried: WC + "card-erik-worried.png",
  erikWarm: WC + "card-erik-warm.png",
  jonas: WC + "card-jonas.png",
  maja: WC + "card-maja.png",
  elin: WC + "card-elin.png",
} as const;

export const WATERCOLOR_PRELOAD_PATHS: string[] = [
  ...Object.values(WATERCOLOR_SPRITES),
  ...Object.values(WATERCOLOR_CARDS),
  ...WATERCOLOR_NPC_STRIP_PATHS,
];

export const NPC_PROFILES: Record<NpcId, NpcProfile> = {
  erik: {
    id: "erik",
    name: "Erik",
    role: "Farmhand",
    homeTile: { gx: 5, gy: 8 },
    facingLeft: false,
    spritePath: WATERCOLOR_SPRITES.erikIdle,
    defaultPortraitPath: WATERCOLOR_CARDS.erikWorried,
    openingLine:
      "We're burning through dry birch faster than I can split it, and something was scratching by the henhouse fence before dawn.",
    openingClue:
      "He grips the axe handle tighter and avoids glancing toward the henhouse.",
    choices: [
      {
        id: "erik-warmth",
        tone: "warmth",
        toneLabel: "WARMTH & TRUST",
        text: "You've kept this yard standing all week, Erik. Take a breather — we'll check the fence together.",
        replyLine:
          "Appreciate that. Truly. Knowing you've got my back out here makes the dark nights a lot easier to stomach.",
        replyClue:
          "The tension leaves his shoulders and a genuine, relieved smile breaks through.",
        nextPortraitPath: WATERCOLOR_CARDS.erikWarm,
        expressionTag: "warm",
      },
      {
        id: "erik-compromise",
        tone: "compromise",
        toneLabel: "COMPROMISE",
        text: "Split half the load now and leave the rest for Jonas. We rotate watch at the henhouse tonight.",
        replyLine:
          "Fair enough. Splitting the shifts keeps both of us sharp without running the woodpile dry.",
        replyClue:
          "He nods slowly, weighing the plan and steadying his grip on the axe.",
        nextPortraitPath: WATERCOLOR_CARDS.erikCalm,
        expressionTag: "calm",
      },
      {
        id: "erik-firm",
        tone: "firm",
        toneLabel: "FIRM · STRENGTH",
        text: "Keep that axe close and reinforce the gate before sundown. Whatever tested the fence won't get a second chance.",
        replyLine:
          "Understood. If anything comes sniffing around the hens tonight, it's going to regret it.",
        replyClue:
          "His jaw sets with quiet resolve — rattled no longer, just focused on the job.",
        nextPortraitPath: WATERCOLOR_CARDS.erikCalm,
        expressionTag: "calm",
      },
    ],
  },
  jonas: {
    id: "jonas",
    name: "Jonas",
    role: "Woodcutter",
    homeTile: { gx: 8, gy: 6 },
    facingLeft: true,
    spritePath: WATERCOLOR_SPRITES.npcJonas,
    defaultPortraitPath: WATERCOLOR_CARDS.jonas,
    openingLine:
      "Saw fresh boot tracks past the birch ridge this morning. Wrapped some extra wire on the bat, just in case.",
    openingClue:
      "He tries to look easygoing, though his thumb keeps tapping the barbed wire.",
    choices: [
      {
        id: "jonas-warmth",
        tone: "warmth",
        toneLabel: "WARMTH & TRUST",
        text: "Good eyes, Jonas. Come warm up by the stove once you've stacked that timber.",
        replyLine:
          "Hah, won't say no to hot broth. I'll haul the last logs in before dusk.",
        replyClue:
          "He chuckles softly, glad someone noticed the extra perimeter check.",
        nextPortraitPath: WATERCOLOR_CARDS.jonas,
      },
      {
        id: "jonas-compromise",
        tone: "compromise",
        toneLabel: "COMPROMISE",
        text: "Don't chase them alone. Mark the trail and we'll scout the ridge in daylight.",
        replyLine:
          "Smart call. No sense stumbling into a trap when we hold the high ground here.",
        replyClue:
          "He rests the bat across his shoulder, visibly calmer with a clear plan.",
        nextPortraitPath: WATERCOLOR_CARDS.jonas,
      },
      {
        id: "jonas-firm",
        tone: "firm",
        toneLabel: "FIRM · STRENGTH",
        text: "Stay near the workbench and keep the yard locked down. Nobody crosses our treeline uninvited.",
        replyLine:
          "Count on it. They try the fence, they answer to me first.",
        replyClue:
          "He plants his boots firmly in the gravel, ready to hold the line.",
        nextPortraitPath: WATERCOLOR_CARDS.jonas,
      },
    ],
  },
  maja: {
    id: "maja",
    name: "Maja",
    role: "Nurse",
    homeTile: { gx: 4, gy: 6 },
    facingLeft: false,
    spritePath: WATERCOLOR_SPRITES.npcMaja,
    defaultPortraitPath: WATERCOLOR_CARDS.maja,
    openingLine:
      "Clean bandages are holding out, and I boiled fresh water for the kit. Just wish folks would tell me before a scrape turns nasty.",
    openingClue:
      "She keeps her steel knife tucked neatly by her apron — calm hands, watchful eyes.",
    choices: [
      {
        id: "maja-warmth",
        tone: "warmth",
        toneLabel: "WARMTH & TRUST",
        text: "You're the reason everyone's still on their feet, Maja. Let me know if you need anything from storage.",
        replyLine:
          "That's kind of you. Keep the lantern oiled at night — stitches are a lot neater when I can see.",
        replyClue:
          "A warm glint catches her eyes as she adjusts her medical satchel.",
        nextPortraitPath: WATERCOLOR_CARDS.maja,
      },
      {
        id: "maja-compromise",
        tone: "compromise",
        toneLabel: "COMPROMISE",
        text: "Set up a quick evening check-in by the porch so nobody hides an injury.",
        replyLine:
          "Five minutes after supper, no excuses. I can work with that.",
        replyClue:
          "She gives a crisp, satisfied nod — order makes her feel safe.",
        nextPortraitPath: WATERCOLOR_CARDS.maja,
      },
      {
        id: "maja-firm",
        tone: "firm",
        toneLabel: "FIRM · STRENGTH",
        text: "Ration the antiseptics for real emergencies. If trouble comes to the gate, we'll need every drop.",
        replyLine:
          "Already locked the reserve jar away. I don't waste supplies when storms are rolling in.",
        replyClue:
          "Her expression stays steady and composed; she respects blunt honesty.",
        nextPortraitPath: WATERCOLOR_CARDS.maja,
      },
    ],
  },
  elin: {
    id: "elin",
    name: "Elin",
    role: "Cook & Hearth",
    homeTile: { gx: 6, gy: 5 },
    facingLeft: true,
    spritePath: WATERCOLOR_SPRITES.npcElin,
    defaultPortraitPath: WATERCOLOR_CARDS.elin,
    openingLine:
      "The indoor wood stove is drawing beautifully today. Coffee's hot in the thermos, and I've got root stew ready once we spare a log.",
    openingClue:
      "She hugs her thermos in one hand while the heavy cleaver rests casually in the other.",
    choices: [
      {
        id: "elin-warmth",
        tone: "warmth",
        toneLabel: "WARMTH & TRUST",
        text: "Smells like home already, Elin. Save yourself the first bowl — you've been up since dawn.",
        replyLine:
          "Oh, hush — a warm kitchen keeps spirits high better than any speech. Grab a mug whenever you pass the door.",
        replyClue:
          "Her rosy cheeks brighten; tending the hearth clearly anchors her.",
        nextPortraitPath: WATERCOLOR_CARDS.elin,
      },
      {
        id: "elin-compromise",
        tone: "compromise",
        toneLabel: "COMPROMISE",
        text: "Simmer one big pot per evening so we stretch the firewood and still eat hot.",
        replyLine:
          "One hearty pot and banked embers for the night. Sensible, and the broth only tastes better.",
        replyClue:
          "She taps the thermos lid thoughtfully, already planning the rations.",
        nextPortraitPath: WATERCOLOR_CARDS.elin,
      },
      {
        id: "elin-firm",
        tone: "firm",
        toneLabel: "FIRM · STRENGTH",
        text: "Keep the kitchen shutters barred after dark and the cleaver within reach.",
        replyLine:
          "Nobody messes with my stove or my pantry. They'll learn that fast enough.",
        replyClue:
          "She shifts the cleaver with practiced ease — cozy smile intact, zero hesitation.",
        nextPortraitPath: WATERCOLOR_CARDS.elin,
      },
    ],
  },
};

export const NPC_ORDER: NpcId[] = ["erik", "jonas", "maja", "elin"];
export const STATIC_NPC_IDS: NpcId[] = ["jonas", "maja", "elin"];

export interface StaticNpcWorldPos {
  id: NpcId;
  x: number;
  y: number;
  facingLeft: boolean;
  spritePath: string;
  name: string;
}

/**
 * Resolves static NPC positions (Jonas, Maja, Elin) on unobstructed farm tiles,
 * automatically nudging them to the nearest clear tile if a building is moved onto their spot.
 */
export function resolveStaticNpcPositions(
  objects: PlacedObject[],
  terrain: FarmTerrain
): StaticNpcWorldPos[] {
  const occupied = new Set<string>(objects.map((o) => `${o.gx},${o.gy}`));
  const result: StaticNpcWorldPos[] = [];

  for (const id of STATIC_NPC_IDS) {
    const profile = NPC_PROFILES[id];
    let gx = profile.homeTile.gx;
    let gy = profile.homeTile.gy;

    if (!isTileBuildable(gx, gy, terrain) || occupied.has(`${gx},${gy}`)) {
      let found = false;
      for (let r = 1; r <= 4 && !found; r++) {
        for (let dy = -r; dy <= r && !found; dy++) {
          for (let dx = -r; dx <= r && !found; dx++) {
            const nx = gx + dx;
            const ny = gy + dy;
            if (
              nx >= 0 &&
              nx < FARM_GRID.cols &&
              ny >= 0 &&
              ny < FARM_GRID.rows &&
              isTileBuildable(nx, ny, terrain) &&
              !occupied.has(`${nx},${ny}`)
            ) {
              gx = nx;
              gy = ny;
              found = true;
            }
          }
        }
      }
    }

    occupied.add(`${gx},${gy}`);
    const wp: Vec2 = tileToWorld(gx, gy);
    result.push({
      id,
      x: wp.x,
      y: wp.y,
      facingLeft: profile.facingLeft,
      spritePath: profile.spritePath,
      name: profile.name,
    });
  }

  return result;
}
