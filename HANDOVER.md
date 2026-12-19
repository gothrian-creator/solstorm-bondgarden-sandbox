# Solstorm — Komplett Handover till nästa AI-bot (Måndag 21 dec 2026)

> **Skapad:** Lördag 19 december 2026, kl. 23:47 CET (Europe/Stockholm)  
> **Syfte:** Självförsörjande, komplett överlämning efter AI-reset så att nästa bot på måndag kan köra **full rulle** direkt utan att en enda blueprint, låst regel, bildstil, sökväg eller det senaste beslutet från sista timmen går förlorat.  
> **GitHub-backup med alla blueprints, dokument, källkod & zoner:**  
> https://github.com/gothrian-creator/solstorm-bondgarden-sandbox/tree/project-handover  
> **Live testlänk (alla 9 baser — `v8.15.1-farm-patch-fixes`):**  
> https://gothrian-creator.github.io/solstorm-bondgarden-sandbox/  
> **Delbar Canvas-handover (mobilvänlig):**  
> https://cursor.com/canvas/store-a8a3e894-a66e-4bb9-8810-57693eebc0f1/154c156e-b0e2-47fd-9a2d-e50125be4f84

---

## 1. VEM DU PRATAR MED & HUR DU SKA PRATA (KRITISKT!)

- **Användaren är Göran Tysklind.** Kontot/profilen heter "Ronja" (hans sambo), och i äldre minnen kan företagsnamnet "MyHappyWears" dyka upp.
  - **Kalla honom ALDRIG "Ronja" eller "MyHappyWears".**
  - **Upprepa inte hans namn** som en artighets- eller rapportteknik. Prata helt naturligt.
- **Språk & ton:**
  - Prata **vanlig, varm, rak och lättläst svenska** — **NOLL teknisk jargong** (inga "DOM", "JSON-schema", "pipeline", "TypeScript-kompilering", "re-render", "refactor" osv. i chatten).
  - Användaren använder nästan alltid **mobiltelefon** (och ibland röstsamtal). Skriv korta, skanningsvänliga stycken och tydliga punktlistor.
  - **Inne i själva spelet** (UI, dialoger, knappar, skyltar) är språket **engelska**. Svenska gäller i chatten med Göran.
  - **Filer & bilder:** Göran har tidigare sagt att nedladdning av bilagor i chatten kan strula på mobilen — ge hellre klickbara webblänkar (live-sandlåda, Canvas-sidor, GitHub) eller skicka filer via mejl när han ber om nedladdning.
- **Respektera hans magkänsla:** Göran märker direkt när bildstil, skala eller spelkänsla glider iväg (som när gårdarna först blev överdetaljerade sagoboksdioramor). Lyssna direkt, erkänn rakt och fixa utan ursäkter.

---

## 2. SPELETS GRUNDPREMISS & ALLA LÅSTA REGLER

**Solstorm** är ett jordnära, kort- och händelsedrivet svenskt överlevnadsspel (base builder + uppdrag + separat taktisk stridsbana) efter en kraftig solstorm som slår ut elnätet.

### A. Låst bildstil, kamera & skala (FÅR EJ BRYTAS!)
- **Enhetlig svensk akvarell- och tuschstil (2.5D):** Lugn, dämpad nordisk akvarell- och tuschpalett (inspirerad av svensk bilderbokstradition — varm, hemtrevlig, jordnära, aldrig plastig 3D, aldrig övermättad eller "sagoboksdiorama").
- **Direkta stilreferenser för allt nytt:**
  - Hus 1 — Villan (T2): `/workspace/solstorm-house-25d-1/t2.png`
  - Hus 3 — Torpet (T2): `/workspace/solstorm-house-25d-3/t2.png`
- **Full-tile 2.5D (1280×720, kant-i-kant):** Hela basen (både inomhus och utomhus) syns i en och samma bild utan mörk ram och utan separat skärm för att gå in.
- **Öppen genomskärning (cutaway):** Alla bostadshus och lägenheter har bortlyft tak så spelaren ser rakt in i rummen, med **0 px väggdrift** mellan `Bas` och uppgraderingsstegen (`T1–T3`).
- **Bas-bröte ("clutter"):** I startläget (`Bas`) ser rummen och gården naturligt ostädade/vardagliga ut innan man bygger och uppgraderar.
- **100 % raka dörröppningar & fria gångvägar:** Alla figurer måste kunna gå helt fritt genom alla dörrar och rum utan att klippa i väggar eller möbler.
- **Enhetlig 1:1 spelarskala:** Spelarfiguren är låst till ca **84–104 px** höjd i alla 9 baser.
- **NOLL synliga elkablar någonstans:** Elverksplats / generator / solpaneler får aldrig ha utdragna kablar över marken eller golvet.
- **Rätt miljö runt varje bas:**
  - **Lägenheter:** Svensk stadsmiljö (gata, trottoar, innergård, grannhus — ALDRIG skog).
  - **Hus:** Svensk villatomt/trädgård.
  - **Gårdar:** Öppen svensk landsbygd med fria grusvägar och kanter.

### B. Låsta regler per bastyp (3 + 3 + 3 = 9 baser)
1. **Lägenheter (3 st — `Bas / T1 / T2 / Mix`):**
   - `Rak rad` (`apt-1`) är **PERMANENT BORTTAGEN** och ersatt av **Hörnlägenhet**.
   - **Hybridrumsregeln:** Inga sängar i Badrum, Kök eller Förråd. Vardagsrum/sovrum/radio/verkstad/sjukvrå följer godkända rumsfunktioner.
2. **Hus (3 st — `Bas / T1 / T2 / Mix` — Reviderade husregler):**
   - **Utekök** sitter direkt utanför köksdörren.
   - **Frysbox** står i förrådet.
   - **Ingen öppen spis/kamin i radiorummet.**
   - **Falurött hönshus / hönsgård**, odling och elverksplats utan kablar.
3. **Gårdar (3 st — `Bas / T1 / T2 / T3 / Mix` — Enhetlig v2-stil):**
   - Öppen genomskärning på boningshuset i exakt samma stil och skala som Villan och Torpet.
   - **Bastuhuset** (T1–T3) täcker bad/tvätt (ingen separat utedusch behövs).
   - **Vattentorn vid stenbrunnen** (T1–T3).
   - **Hästhage har 1 uppgraderingssteg** (ej T1–T3).
   - **Lugna djur:** Kohage (T1–T3), Hönsgård (T1–T3), gårdskatt och gårdshund.
   - **Sena spelets milstolpe:** Inomhus vedspis i köket på högre nivå.
   - **NOLL kablar** vid elverksplatsen.

### C. Låst stridston & arkitekturbeslut (LÅST 19 DEC KL. 23:42!)
- **Ton i strid:** Mysig svensk akvarellstil i skarp kontrast mot **riktiga vapen**, riktat akvarellblod (**"lagom gore"**) och **förhandling mitt i striden**.
- **KRITISKT ARKITEKTURBESLUT — SEPARAT STRIDSBANA VID ANFALL:**
  - Alla **9 baser är LÅSTA** som spelets **base-builder-vyer** (ska bara finputsas visuellt).
  - **Man strider INTE direkt på base-builder-genomskärningen.**
  - När basen blir anfallen växlar spelet över till en **separat stridsbana** (i stil med vår combat-demo och stridsmockup, som är mycket lättare att göra snygga animationer och spelbar taktik på).
  - **Stridsbanan formas dynamiskt efter vilken bas (lägenhet/hus/gård) och vilken uppgraderingstier spelaren har byggt.**

### D. Övriga låsta kärntillgångar
- **Spelarkaraktär (låst):** `/workspace/solstorm-npc-redesign/player-sprites.jpg` och `/workspace/solstorm-sandbox/public/assets/watercolor/sprites/player-idle.png`
- **68 låsta nordiska/germanska karaktärsnamn** (funkar naturligt på engelska): `/workspace/solstorm-v3/sprites-style-E/npc-roster/roster-index.json` (även kopierad till `roster/roster-index.json` på GitHub-branchen `project-handover`).
- **Låst dialogruta UI:** `v8.5.8` (`/workspace/solstorm-sandbox/src/DialogueCard.tsx`).

---

## 3. SISTA TIMMENS KONTEXT (19 DEC 2026, KL. 22:40 – 23:45 CET) — MISSA INGET!

1. **22:40–22:55 — Lägenheter & Hus låses och går live:**
   - `Rak rad` togs bort permanent och ersattes med **Hörnlägenhet** så uppställningen blev 3 lägenheter + 3 hus + 3 gårdar.
   - Alla 3 lägenheter (L-form, Central hall, Hörnlägenhet) och alla 3 hus (Villan, Bungalowen, Torpet) gick ut live i sandlådan i release **`v8.14.0-apartments-and-houses`**.
2. **22:55–23:10 — Gårdarnas första vända underkändes (viktig lärdom!):**
   - Första målningen av gårdarna (`solstorm-farm-25d-1/2/3`) drev iväg till en överdetaljerad sagoboks-/3D-dioramastil med stängda tak och för liten skala.
   - Göran påpekade direkt att artstylen tappats och att man inte kan bygga vidare på det. De gamla mapparna **SKA IGNORERAS HELT**.
3. **23:10–23:26 — Alla 3 gårdarna gjordes om från grunden (`-v2`) och gick live:**
   - Samtliga tre gårdar målades om i exakt samma lugna akvarellstil, skala och öppna genomskärning med **Villan** och **Torpet** som direkt stilreferens (`solstorm-farm-25d-1-v2`, `-2-v2`, `-3-v2`).
   - Alla 9 baser (plus gamla Bondgården som referens) kopplades in och publicerades live i release **`v8.15.0-all-9-bases`** (commit `c90fb3b`).
4. **23:35–23:40 — Göran provklickade på mobilen under röstsamtal & hittade öppna finputspunkter:**
   - **Ärlig byggnadsgenomgång (23:36):** Nästan allt vi kom överens om finns med på alla tre nya gårdar, MEN två saker saknas fortfarande om man vill vara 100 % trogen ursprungslistan:
     1. **Eget utekök / utomhuseld** utanför köket saknas på alla tre nya gårdarna (nu har de inomhuskök direkt).
     2. **Sjukvrå** saknas som eget rum på **Gård 3 (Gård vid bäck)** (Gård 1 och 2 har Radio & Sjukvrå, men Gård 3 har 3 sammanslagna rum).
   - **4 visuella patch-glitchar rapporterade (23:37–23:39) — ALLA 4 LAGADE & LIVE (`v8.15.1-farm-patch-fixes`, commit `164e383`):**
     1. **Gård 1 (Kringbyggd gård):** När **Odling** står på `T2` dras hönshuset med fast **Hönsgård** står på `Bas` (överlappande patch), plus en figur står lite nära sängen vid dörren i Radio & Sjukvrå, och `Närbild`-vyn kan klippa kartan åt vänster.
     2. **Gård 2 (Sluttande småbruk) — Bastuhuset (uppe till höger):** Morfar/hoppar lite mellan nivåer.
     3. **Gård 2 (Sluttande småbruk) — Kohagen:** Morfar/hoppar lite mellan nivåer.
     4. **Gård 2 (Sluttande småbruk) — Mittenrummet:** Dubbelväggar och glitchig merge mellan `Bas` och uppgraderingar på två av spritesen/patcharna.
     - **KLART & LIVE (23:46):** Alla 4 glitchar är nu lagade, visuellt verifierade och publicerade live på GitHub Pages i **`v8.15.1-farm-patch-fixes`** (commit `164e383`).
5. **23:42 — Stora låsningsbeslutet (röstsamtal):**
   - Göran låste alla 9 baser som spelets base-builder-vyer ("de ska bara finputsas") och låste att **anfall mot basen växlar till en separat stridsbana** som formas efter basens typ och tier.
6. **23:43–23:45 — Komplett handover + GitHub-backup:**
   - Göran bad om en komplett handover inför måndagens AI-reset, inklusive att **alla blueprints, dokument, 68-namnslistan, zoner och sandlådans källkod** pushas till GitHub (`project-handover`-branchen) så måndagens bot kan hämta allt direkt därifrån.

---

## 4. VERIFIERADE SÖKVÄGAR & INVENTARIUM (KOLLADE 19 DEC KL. 23:44)

### A. Alla 9 LÅSTA 2.5D-baspaket (1280×720, `.webp`-patchar + `zones.json`)

| # | Kategori | Basnamn | Verifierad mapp på boxen | Filer / Patchar | Senast ändrad |
|---|---|---|---|---|---|
| 1 | Lägenhet | **L-form** | `/workspace/solstorm-apt-25d-2-v2/` | 20 filer / 14 patchar | 2026-12-19 22:32 |
| 2 | Lägenhet | **Central hall** | `/workspace/solstorm-apt-25d-3-v2/` | 20 filer / 14 patchar | 2026-12-19 22:34 |
| 3 | Lägenhet | **Hörnlägenhet** | `/workspace/solstorm-apt-25d-corner/` | 20 filer / 14 patchar | 2026-12-19 22:53 |
| 4 | Hus | **Hus 1 — Villan** *(stilref)* | `/workspace/solstorm-house-25d-1/` | 24 filer / 18 patchar | 2026-12-19 22:55 |
| 5 | Hus | **Hus 2 — Bungalowen** | `/workspace/solstorm-house-25d-2/` | 26 filer / 18 patchar | 2026-12-19 23:01 |
| 6 | Hus | **Hus 3 — Torpet** *(stilref)* | `/workspace/solstorm-house-25d-3/` | 25 filer / 18 patchar | 2026-12-19 22:54 |
| 7 | Gård | **Gård 1 — Kringbyggd gård (v2)** | `/workspace/solstorm-farm-25d-1-v2/` | 38 filer / 31 patchar | 2026-12-19 23:20 |
| 8 | Gård | **Gård 2 — Sluttande småbruk (v2)** | `/workspace/solstorm-farm-25d-2-v2/` | 41 filer / 34 patchar | 2026-12-19 23:22 |
| 9 | Gård | **Gård 3 — Gård vid bäck (v2)** | `/workspace/solstorm-farm-25d-3-v2/` | 40 filer / 28 patchar | 2026-12-19 23:20 |

> **VARNING — IGNORERA DESSA GAMLA MAPPAR (finns kvar på disk men är skrotade):**
> - `/workspace/solstorm-apt-25d-1/` (Rak rad — permanent borttagen)
> - `/workspace/solstorm-farm-25d-1/`, `/workspace/solstorm-farm-25d-2/`, `/workspace/solstorm-farm-25d-3/` (fel sagoboks-/dioramastil, ersatta av `-v2`)

### B. Alla 16 referens-blueprints (`/workspace/solstorm-v3/style-E/bases/`)
*(Alla 16 filer är också pushade till `blueprints/` på GitHub-branchen `project-handover`!)*
- Lägenheter: `apartment-E.jpg`, `apartment-layout-verify.jpg`, `apartment-plan-2-lshape.jpg`, `apartment-plan-3-hallway.jpg` *(samt gamla `apartment-plan-1-linear.jpg` & `apartment-plan-1-realistic.jpg` endast för historik)*
- Hus: `house-E.jpg`, `house-plan-1-villa.jpg` (uppdaterad 19 dec 21:19), `house-plan-1-villa-v1-backup.jpg`, `house-plan-2-bungalow.jpg`, `house-plan-3-cottage.jpg`
- Gårdar: `farm-water-E.jpg`, `farm-plan-1-courtyard-farm.jpg`, `farm-plan-2-hillside-homestead.jpg`, `farm-plan-3-stream-farm.jpg`
- Nattuppdrag: `mission-night-E.jpg`

### C. Repor, deploy & GitHub
- **Sandlådans källkod (Vite + React + TS):** `/workspace/solstorm-sandbox/` (ej ett eget git-repo; bygger till `dist/`; komplett `src/` + config pushad till `sandbox-src/` på `project-handover`).
- **GitHub Pages deploy-repo:** `/workspace/solstorm-gh-pages-v8/`
  - Remote `origin`: `https://github.com/gothrian-creator/solstorm-bondgarden-sandbox.git`
  - Branch `main` → live på `https://gothrian-creator.github.io/solstorm-bondgarden-sandbox/`
  - Senaste verifierade commit/tagg kl. 23:47: **`164e383`** (**`v8.15.1-farm-patch-fixes`** — alla 9 baser + alla 4 gårdsglitchar lagade & live).
  - **Sparad Auto-review Allow-regel:** `"Push commits and tags to gothrian-creator/solstorm-bondgarden-sandbox on GitHub"`
- **GitHub Handover-branch (komplett backup):**
  - `https://github.com/gothrian-creator/solstorm-bondgarden-sandbox/tree/project-handover`
  - Innehåller: `HANDOVER.md`, `blueprints/` (alla 16), `docs/` (alla design- & checkpoint-dokument), `roster/roster-index.json` (68 namn), `sandbox-src/` (hela `src/` + config), `base-zones/` (alla 9 `zones.json`).

### D. Låsta kärntillgångar, trailers & befintliga dokument/sidor
- **Spelarsprite:** `/workspace/solstorm-npc-redesign/player-sprites.jpg` & `/workspace/solstorm-sandbox/public/assets/watercolor/sprites/player-idle.png`
- **68 NPC-namn:** `/workspace/solstorm-v3/sprites-style-E/npc-roster/roster-index.json`
- **Omritade byggnader (väntar på godkännande att kopplas in i gamla Bondgården):**
  - Arbetsbänk v2: `/workspace/solstorm-workbench-redo/workbench-use-human-strip.webp`
  - Batch 1 byggnader v2: `/workspace/solstorm-batch1-buildings/batch1-buildings-sheet-v2.png`
- **Trailers:**
  - Svensk v3: `/workspace/pettson-fight-demo-v2/solar-flare-reklam-v3.mp4` (18,2 MB)
  - Engelsk v4: `/workspace/pettson-fight-demo-en/solar-flare-reklam-en-v4.mp4` (21,0 MB)
- **Design- och minnesdokument i `/workspace/project-notes/`:**
  - `framtida-projekt-solstorm-survival.md` (ursprunglig komplett speldesign, 37,6 KB)
  - `solstorm-dialog-psykologi.md` (dialog- & psykologisystem)
  - `pettson-findus-artstyle-research.md` & `pettson-character-artstyle.md` (bildstilsforskning)
  - `solstorm-checkpoint-2026-12-19.md` (checkpoint-dokument)
  - `solstorm-innehallskatalog/katalog.md` (komplett innehållskatalog, 71,3 KB)
  - `rotkonversation-ai-minne-2026-12-18.md` (rotminne)
- **Befintliga Canvas-sidor (lättlästa i mobilen):**
  - Checkpoint-sida: https://cursor.com/canvas/store-a8a3e894-a66e-4bb9-8810-57693eebc0f1/1942abc1-a99f-41b7-82cb-816330e4d312
  - Innehållskatalog: https://cursor.com/canvas/store-a8a3e894-a66e-4bb9-8810-57693eebc0f1/1fdbe29a-e596-4286-aaaa-dacac68b6dc3
  - Basmockuper: https://cursor.com/canvas/store-a8a3e894-a66e-4bb9-8810-57693eebc0f1/940c9d91-782e-4a20-a4ef-4055f3a004b4
  - Basbyggnadsguide: https://cursor.com/canvas/store-a8a3e894-a66e-4bb9-8810-57693eebc0f1/18173e76-0fb5-478f-8aab-08cad527244d

---

## 5. ÖPPNA PUNKTER & MÅNDAGENS STARTPLAN ("NU KÖR VI FULL RULLE")

### Steg 1 — Orientera dig på 2 minuter (innan du svarar Göran)
1. Läs denna handover (på boxen eller från `project-handover`-branchen på GitHub).
2. Kör `git -C /workspace/solstorm-gh-pages-v8 log -n 5 --oneline --decorate` för att bekräfta senaste live-versionen (**`v8.15.1-farm-patch-fixes`**, `164e383`).
3. Bekräfta kort för Göran på vanlig, varm svenska att du har alla 9 låsta baser, alla blueprints, bildstilen och beslutet om separat stridsbana med dig.

### Steg 2 — Stäng sista småputsen (bara det Göran vill ta först)
- **Alla 4 rapporterade gårdsglitchar är redan lagade i `v8.15.1-farm-patch-fixes` (`164e383`)** — fråga bara Göran om allt ser helt rent ut på mobilen efter hans test.
- **Valfria byggnadstillägg på gårdarna** (fråga Göran om han vill lägga till dem direkt eller vänta):
  - Eget **utekök / utomhuseld** utanför köket på de 3 nya gårdarna.
  - Separat **Sjukvrå** på Gård 3 (Gård vid bäck).
- **Godkännande för gamla Bondgården:** Arbetsbänk v2 och Batch 1 v2 ligger färdiga och väntar på klartecken om de ska kopplas in.

### Steg 3 — Börja bygga riktiga spelet på full rulle!
1. **Riktiga spelloopen:** Dag-/nattcykel, resurser (mat, vatten, värme, bränsle, moral, vila), kort/händelser, uppgradering av basens stationer (T1–T3) och invånarnas vardag.
2. **Separata stridsbanor vid anfall:** Bygg den dedikerade stridsbanan (i stil med stridsdemon/mockupen) som automatiskt anpassar försvar, täckning och utseende efter **vilken av de 9 baserna** och **vilken uppgraderingsnivå** spelaren har — med riktiga vapen, "lagom gore"-akvarellblod och förhandling mitt i striden.
