import React from "react";
import {
  NPC_ORDER,
  NPC_PROFILES,
  type DialogueChoice,
  type NpcId,
} from "./npcDialogue";

export interface DialogueCardProps {
  npcId: NpcId;
  selectedChoice: DialogueChoice | null;
  onSelectNpc: (id: NpcId) => void;
  onChoose: (choice: DialogueChoice) => void;
  onResetChoices: () => void;
  onClose: () => void;
}

const PAPER_TEXTURE_URL = new URL("./assets/watercolor/ui/worn-journal-paper-bg.jpg", window.location.href).href;
const WOOD_FRAME_URL = new URL("./assets/watercolor/ui/worn-falu-wood-frame.jpg", window.location.href).href;

function CornerAccent({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  return <span className={`dialogue-corner dialogue-corner-${position}`} aria-hidden="true" />;
}

/** Visible scuffs, edge nicks, rubbed pale patches & broken hand-inked border per choice strip */
function ChoiceWearOverlay({ variant }: { variant: number }) {
  return (
    <svg
      className="dialogue-choice-wear-svg"
      viewBox="0 0 360 72"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {/* Broken, rubbed-away hand-inked perimeter */}
      <path
        d="M5 2.5 L88 2.1 M112 2.4 L236 1.9 M268 2.5 L354 2.8 M357.5 8 L357.1 38 M357.6 52 L356.8 68 M348 70.1 L225 69.5 M188 70.2 L72 69.7 M42 69.9 L6 69.4"
        stroke="#4f3d2c"
        strokeWidth="1.35"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        opacity="0.58"
      />
      {/* Diagonal wear scratches & rubbed paper scuff marks */}
      {variant === 0 && (
        <>
          <path d="M254 5 L286 24 M262 3 L280 14 M314 48 L346 66" stroke="#f7f2e6" strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
          <path d="M255 6 L287 25 M294 56 L332 69" stroke="#5b4632" strokeWidth="0.95" opacity="0.34" strokeLinecap="round" />
          <path d="M168 1 L174 5 L179 1" fill="#dcd3c1" opacity="0.78" />
          <path d="M359 26 L354 30 L359 34" fill="#dcd3c1" opacity="0.82" />
        </>
      )}
      {variant === 1 && (
        <>
          <path d="M196 50 L238 69 M308 8 L344 26 M48 56 L78 70" stroke="#f7f2e6" strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
          <path d="M198 51 L239 70 M312 10 L345 27" stroke="#5b4632" strokeWidth="0.95" opacity="0.34" strokeLinecap="round" />
          <path d="M276 72 L282 67 L287 72" fill="#dcd3c1" opacity="0.80" />
          <path d="M359 44 L353 48 L359 53" fill="#dcd3c1" opacity="0.82" />
        </>
      )}
      {variant === 2 && (
        <>
          <path d="M286 6 L330 28 M296 4 L322 17 M132 58 L164 71" stroke="#f7f2e6" strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
          <path d="M288 8 L331 29 M242 54 L274 68" stroke="#5b4632" strokeWidth="0.95" opacity="0.34" strokeLinecap="round" />
          <path d="M104 1 L110 6 L116 1" fill="#dcd3c1" opacity="0.78" />
          <path d="M359 16 L354 20 L359 25" fill="#dcd3c1" opacity="0.82" />
        </>
      )}
    </svg>
  );
}

export default function DialogueCard({
  npcId,
  selectedChoice,
  onSelectNpc,
  onChoose,
  onResetChoices,
  onClose,
}: DialogueCardProps) {
  const profile = NPC_PROFILES[npcId];
  const portraitSrc = selectedChoice
    ? `./${selectedChoice.nextPortraitPath}`
    : `./${profile.defaultPortraitPath}`;
  const spokenLine = selectedChoice ? selectedChoice.replyLine : profile.openingLine;
  const innerClue = selectedChoice ? selectedChoice.replyClue : profile.openingClue;

  return (
    <section
      className="dialogue-overlay"
      role="dialog"
      aria-label={`Conversation with ${profile.name}`}
      data-testid="dialogue-card"
      data-npc={npcId}
      data-expression={selectedChoice?.expressionTag ?? "default"}
    >
      <div
        className="dialogue-storybook-shell"
        style={
          {
            "--storybook-paper-url": `url('${PAPER_TEXTURE_URL}')`,
            "--worn-wood-url": `url('${WOOD_FRAME_URL}')`,
          } as React.CSSProperties
        }
      >
        {/* Hand-cut stitched bookmark tabs sticking out the top edge */}
        <div className="dialogue-bookmarks-row">
          <div className="dialogue-npc-tabs" role="tablist" aria-label="Switch villager">
            {NPC_ORDER.map((id, idx) => {
              const p = NPC_PROFILES[id];
              const active = id === npcId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`dialogue-npc-tab dialogue-tab-tilt-${idx} ${
                    active ? "dialogue-npc-tab-active" : ""
                  }`}
                  onClick={() => onSelectNpc(id)}
                  data-testid={`dialogue-tab-${id}`}
                >
                  <span className="dialogue-tab-label">{p.name}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="dialogue-close-btn"
            onClick={onClose}
            aria-label="Close dialogue"
            data-testid="dialogue-close"
          >
            <svg viewBox="0 0 18 18" className="dialogue-close-svg" aria-hidden="true">
              <path
                d="M4.3 4.6 C7.1 7.3, 10.6 10.8, 13.7 13.4 M13.6 4.4 C10.8 7.5, 7.2 10.9, 4.4 13.7"
                stroke="currentColor"
                strokeWidth="2.0"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>

        {/* Sun-faded, paint-worn, chipped Falu-red barnwood outer frame */}
        <div className="dialogue-wood-frame">
          {/* Unmistakable wood-edge chips, diagonal scratches & flaking paint accents */}
          <svg
            className="dialogue-frame-distress"
            viewBox="0 0 600 420"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            {/* Wood cracks & diagonal gouge scratches across frame rails */}
            <path d="M58 2 L74 14 M64 1 L76 10 M410 3 L432 13 M496 1 L512 12" stroke="#3c2218" strokeWidth="1.6" opacity="0.62" strokeLinecap="round" />
            <path d="M60 3 L76 15 M412 4 L434 14" stroke="#e4d6c2" strokeWidth="1.2" opacity="0.68" strokeLinecap="round" />
            <path d="M2 122 L13 136 M3 268 L12 284 M588 94 L598 112 M589 292 L599 306" stroke="#3c2218" strokeWidth="1.7" opacity="0.65" strokeLinecap="round" />
            <path d="M3 124 L14 138 M589 96 L599 114" stroke="#e4d6c2" strokeWidth="1.2" opacity="0.66" strokeLinecap="round" />
            <path d="M126 408 L148 418 M348 409 L374 419 M508 407 L526 418" stroke="#3c2218" strokeWidth="1.7" opacity="0.65" strokeLinecap="round" />
            <path d="M128 409 L150 419 M350 410 L376 420" stroke="#e4d6c2" strokeWidth="1.2" opacity="0.68" strokeLinecap="round" />
            {/* Bare wood chipped-paint patches along the rails */}
            <polygon points="188,0 218,0 212,9 194,11" fill="#d9cbb6" opacity="0.72" />
            <polygon points="446,420 484,420 478,410 452,409" fill="#d9cbb6" opacity="0.74" />
            <polygon points="0,196 10,202 9,232 0,238" fill="#d9cbb6" opacity="0.70" />
            <polygon points="600,154 590,162 591,196 600,202" fill="#d9cbb6" opacity="0.70" />
            {/* Small physical edge chips/notches out of the outer wood edge */}
            <polygon points="312,0 321,0 317,6" fill="#2b1912" opacity="0.75" />
            <polygon points="599,240 599,251 593,246" fill="#2b1912" opacity="0.75" />
            <polygon points="1,318 1,329 7,323" fill="#2b1912" opacity="0.75" />
            <polygon points="222,420 233,420 227,414" fill="#2b1912" opacity="0.75" />
          </svg>

          {/* Main battered, thumbed Swedish storybook journal card */}
          <div className="dialogue-card">
            {/* Heavily rubbed-away, broken sepia ink border + ragged edge nicks + dog-ear corner */}
            <svg
              className="dialogue-ink-border"
              viewBox="0 0 600 320"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              {/* Broken outer sepia line with big worn-off gaps */}
              <path
                d="M16 5.5 C95 3.6, 175 5.8, 245 4.4 M296 4.8 C385 3.5, 480 5.4, 578 5.2 M595.4 18 C596.2 78, 594.5 135, 595.2 182 M595.5 232 C595.8 265, 594.5 288, 594.8 302 M560 315.1 C455 316.2, 350 314.2, 248 315.8 M185 316.1 C110 315.4, 55 314.8, 16 315.0 M4.6 298 C3.8 242, 5.2 192, 4.4 148 M4.5 96 C4.1 62, 4.8 34, 4.4 18"
                stroke="#5b432d"
                strokeWidth="1.75"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                opacity="0.72"
              />
              {/* Faint broken inner ink line */}
              <path
                d="M28 11 C135 9.8, 215 11.2, 310 10.1 M385 10.4 C465 9.6, 530 10.8, 576 10.4 M589 34 L589.6 125 M589.4 205 L589.8 278 M545 309.5 L395 309.1 M280 310.1 L115 309.4 M10.2 270 L9.8 182 M10.1 108 L9.9 32"
                stroke="#856544"
                strokeWidth="0.95"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                opacity="0.46"
              />
              {/* Visible ragged torn notches along the paper margin */}
              <polygon points="164,0 171,0 168,5" fill="#7d5d46" opacity="0.65" />
              <polygon points="442,0 449,0 445,4.5" fill="#7d5d46" opacity="0.65" />
              <polygon points="600,118 600,126 594,122" fill="#7d5d46" opacity="0.68" />
              <polygon points="0,206 0,214 6,210" fill="#7d5d46" opacity="0.68" />
              <polygon points="296,320 305,320 300,315" fill="#7d5d46" opacity="0.70" />
              {/* Subtle foxing speckles & tiny ink blots */}
              <circle cx="534" cy="24" r="2.2" fill="#6b4e33" opacity="0.34" />
              <circle cx="542" cy="29" r="1.2" fill="#5a3f28" opacity="0.42" />
              <circle cx="48" cy="298" r="1.8" fill="#5a3f28" opacity="0.36" />
              <circle cx="58" cy="304" r="1.1" fill="#6b4e33" opacity="0.32" />
              {/* Visible dog-eared / curled bottom-right paper corner */}
              <polygon points="574,320 600,294 600,320" fill="#9c8266" opacity="0.42" />
              <polygon points="574,320 578,298 600,294" fill="#d9ceb8" stroke="#7d6449" strokeWidth="1" opacity="0.88" />
            </svg>

            <CornerAccent position="tl" />
            <CornerAccent position="tr" />
            <CornerAccent position="bl" />
            <CornerAccent position="br" />

            <div className="dialogue-body">
              {/* Lovingly tucked-in, creased storybook portrait cameo with worn frayed masking tape */}
              <div className="dialogue-portrait-wrap">
                <span className="dialogue-portrait-tape" aria-hidden="true" />
                <div className="dialogue-portrait-frame">
                  <img
                    src={portraitSrc}
                    alt={`${profile.name} portrait`}
                    className="dialogue-portrait-img"
                    data-testid="dialogue-portrait"
                  />
                  <span className="dialogue-portrait-crease" aria-hidden="true" />
                </div>
              </div>

              <div className="dialogue-text-col">
                <div className="dialogue-header-row">
                  <span className="dialogue-name" data-testid="dialogue-name">
                    {profile.name}
                  </span>
                  <span className="dialogue-dot" aria-hidden="true">✦</span>
                  <span className="dialogue-role">{profile.role}</span>
                </div>

                <p className="dialogue-spoken" data-testid="dialogue-spoken">
                  “{spokenLine}”
                </p>

                <p className="dialogue-clue" data-testid="dialogue-clue">
                  {innerClue}
                </p>
              </div>
            </div>

            {/* Delicate hand-drawn sepia ink divider */}
            <svg
              className="dialogue-ink-divider"
              viewBox="0 0 400 10"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 5.4 C72 3.8, 138 6.4, 186 5.0 M214 5.1 C268 3.9, 330 6.2, 394 4.7"
                stroke="#7e5b37"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
                strokeLinecap="round"
                opacity="0.52"
              />
              <circle cx="200" cy="5" r="2.1" fill="#a27541" opacity="0.68" />
            </svg>

            {!selectedChoice ? (
              <div className="dialogue-choices" data-testid="dialogue-choices">
                {profile.choices.map((choice, idx) => (
                  <button
                    key={choice.id}
                    type="button"
                    className={`dialogue-choice-btn dialogue-tone-${choice.tone}`}
                    onClick={() => onChoose(choice)}
                    data-testid={`dialogue-choice-${choice.tone}`}
                  >
                    <ChoiceWearOverlay variant={idx % 3} />
                    <span className={`dialogue-tone-pill tone-pill-${choice.tone}`}>
                      {choice.toneLabel}
                    </span>
                    <span className="dialogue-choice-text">{choice.text}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="dialogue-reply-actions" data-testid="dialogue-reply-actions">
                <button
                  type="button"
                  className="dialogue-action-btn dialogue-action-secondary"
                  onClick={onResetChoices}
                  data-testid="dialogue-talk-again"
                >
                  Ask something else
                </button>
                <button
                  type="button"
                  className="dialogue-action-btn dialogue-action-primary"
                  onClick={onClose}
                  data-testid="dialogue-done"
                >
                  Continue
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
