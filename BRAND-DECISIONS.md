# Orbit / QuickRound — shared decision log

**Purpose:** one file that every Claude session working on this product reads before acting,
so no session invents a fact another session already settled. Append, do not rewrite history.

**Sessions that touch this product**
| Session | Owns | Must not touch |
|---|---|---|
| domain session (`developer-7e`) | domain search, registrar, purchase | `orbit-promo/threads-handoff/`, threads-autoposter D1 |
| threads session (`threads-autoposter-39`) | Threads drafts, autoposter app, D1, publishing | registrar accounts, DNS, purchases |

---

## Status as of 2026-08-22

### Domain
- **`quickround.gg` — CANDIDATE, NOT PURCHASED.** Available, ~$51.80/yr at Porkbun,
  standard price, not premium. Ryan intends to buy but has not confirmed completion.
- `quickround.com` — aftermarket, ~$7,838–$8,895. Not realistically obtainable.
- `quickround.io` — taken (NameCheap, 2025-06-09), broker-only.
- `.gg` is the only realistic path for this name.

### Brand name
- **UNDECIDED.** No rename from "Orbit" to "QuickRound" has been agreed.
- The domain session was never given the name "Orbit"; its brief was generic.
- **Do not infer a rename from the domain shortlist.** Buying `quickround.gg` while the
  product stays "Orbit" is a normal and valid split.

### Current live domain
- `https://playorbit.pages.dev` — in production, referenced by all published material.
- Redirect policy after any cutover: **UNDECIDED**.
- Cutover date: **UNDECIDED**.

### Threads campaign
- 18 drafts live in Cloudflare D1 (9 English + 9 HK Cantonese), nothing published or scheduled.
- Source of truth: `threads-handoff/posts.json`, `threads-handoff/posts-yue.json`.
- **The brand word "Orbit" appears zero times in the prose of all 18 bodies.**
  The only brand-coupled token is the URL, exactly one per post.
  => A rename costs one string swap per post. It does NOT require a copy rewrite.
- Decision: **do not rewrite any post body until the domain is purchased AND the rename
  question is answered.** A rewrite now could be wasted twice.

---

## Open questions for Ryan
1. Is the product name changing to QuickRound, or is `quickround.gg` just a shorter domain
   pointing at a product still called Orbit?
2. Will `playorbit.pages.dev` keep redirecting after cutover, and for how long?
3. Target cutover date?

## Decision log
- 2026-08-22 — Created. `quickround.gg` confirmed available and unpurchased. Rename undecided.
  Threads drafts frozen as-is pending answers to the three questions above.

- 2026-08-22 — **Correction to the rename-cost estimate (domain session).**
  Verified directly against `posts.json` / `posts-yue.json`. The claim "zero prose mentions
  of Orbit" is CORRECT for all 18 `body` fields — no copy rewrite is needed. Two refinements
  to the record:
  1. `title: "Orbit Hub"` appears in post 1 of BOTH files. That is a brand-coupled token
     that is NOT a URL, so "the only brand-coupled token is the URL" is not exact.
     Whether it needs changing depends on if `title` is published or is internal metadata —
     threads session owns that call.
  2. URL occurrences differ by language. Each ENGLISH post carries the URL twice: the
     structured `link` field AND inline in `body`. Each CANTONESE post carries it once,
     inline in `body` only (no `link` field in that schema).
  Revised mechanical cost: ~29 string swaps (18 EN + 9 YUE + 2 titles), not 18.
  Conclusion unchanged: still a find/replace, not a rewrite. No schedule pressure.

---

## Rename swap surface — measured, 2026-08-22

Correction to the earlier line "the only brand-coupled token is the URL, exactly one per post."
That was true of published output, not of the whole surface. Precise counts:

### Audience-visible (the only tokens a reader ever sees)
| Surface | Count |
|---|---|
| `body` inline URL, EN | 9 |
| `body` inline URL, Cantonese | 9 |
| **Total published-visible** | **18** |

Publishing sends `splitThreadSegments(draft.body, draft.hashtags)` only
(`src/services/queue-service.ts:38`, `worker/app.ts:83`). `title`, `source_url`, and
`notes` are internal metadata and never reach Threads.

### Metadata (tidiness only, never published)
| Surface | Count |
|---|---|
| `link` field, posts.json (EN only — the yue schema has no `link` key) | 9 |
| `title: "Orbit Hub"` in post 1 of both source files | 2 |
| D1 `source_url` across all 18 drafts | 18 |
| D1 `title` — all 18 are labelled `Orbit NN — ...` | 18 |

### Scripting note
A single pass over `body` alone silently misses all 9 English `link` fields and every D1
metadata column. Any rename script must cover: `posts.json` (`body` + `link` + `title`),
`posts-yue.json` (`body` + `title`), and D1 (`body`, `source_url`, `title`).

**Conclusion unchanged:** mechanical swap, no copy rewrite. Only the 🪐 emoji in the Hub
post (both languages) is semantically orbit-coupled prose.

## Decision log
- 2026-08-22 — Swap surface measured. 18 audience-visible tokens; ~47 more in metadata
  across source files and D1. Confirms no copy rewrite needed. Threads' 15-minute edit
  window means the real deadline is FIRST PUBLISH, not domain purchase: any post published
  before a rename permanently pins that URL and commits Ryan to an indefinite 301.

- 2026-08-22 — **Ryan answered Q2 and Q3. Q1 still open. New option found.**
  - **Q2 ANSWERED: YES** — `playorbit.pages.dev` will keep redirecting after cutover.
  - **Q3 ANSWERED:** cutover happens **immediately after the domain is decided and rented**.
  - **Q1 STILL OPEN**, but the choice has changed. `playorbit.gg` is AVAILABLE and verified
    at Porkbun ($51.80/yr, standard, non-premium). That is an exact match for the current
    `playorbit.pages.dev`, so it lets Ryan get a real domain with NO rename at all.
    Also available and verified non-premium: `orbithub.gg`, `inorbit.gg`, `dailyorbit.gg`,
    `orbitgames.gg`, `getorbit.gg`. `orbit.gg` and `orbital.gg` are taken.
  - **Rename cost measured in the product repo** (`~/Developer/orbit`, 77 files):
    451 `orbit` tokens total. Only 4 are the astronomy word (in `apps/cosmic`). The rest
    are brand or namespace. Critically, `Orbit` is a GLOBAL JS NAMESPACE — `window.Orbit`,
    `Orbit.ui`, `Orbit.storage`, `Orbit.i18n` — appearing on 286 lines across every app.
    The domain string `playorbit` appears 23 times in 14 files (index.html, robots.txt,
    sitemap.xml, common/config.js, 8 app index.html files, CLAUDE.md).
    => Keeping the name "Orbit" avoids a 286-line namespace refactor across 8 apps.
    => This materially favours `playorbit.gg` over `quickround.gg` on cost.
  - No purchase made yet. Threads drafts remain frozen.

---

## Swap tooling — ready 2026-08-22

`threads-handoff/swap-domain.mjs` — dry-run by default, `--apply` to write.

    node swap-domain.mjs playorbit.gg            # preview all 29 changes
    node swap-domain.mjs playorbit.gg --apply    # rewrite JSON + emit swap-domain.sql

Covers: `site` root field in both JSON files, `body` + `link` in posts.json, `body` in
posts-yue.json, and emits one idempotent D1 UPDATE for `body` + `source_url`.
Verified dry-run is non-destructive. Handles a DOMAIN move only, where the brand name
stays "Orbit". A true rename would additionally need the JSON `title` fields, the 18 D1
draft labels, and the product-side `Orbit` JS namespace.

Character budget after swap: longest body 261 of 500. A shorter domain only frees space.

## Decision log
- 2026-08-22 — Independently confirmed playorbit.gg / orbithub.gg / inorbit.gg /
  dailyorbit.gg / orbitgames.gg / getorbit.gg available; orbit.gg and orbital.gg taken.
  Q2 answered YES (permanent redirect). Q3 answered (cutover immediately on purchase).
  Swap tooling built and dry-run tested, so cutover is a two-command operation.
  Campaign-side input to Q1: `.pages.dev` reads as a preview/staging URL in post text and
  costs credibility. Any custom domain is a win; playorbit.gg additionally costs zero
  copy risk.

---

## Rename-scope indicator: the root `brand` field

Both source files carry `brand: "Orbit"` at the root (verified in posts.json and
posts-yue.json). It is deliberately OUT of scope for `swap-domain.mjs`, which only
touches domain strings.

Use it as the single cleanest test of which path is in play:
- **playorbit.gg path** — `brand` stays `"Orbit"`. Nothing outside domain strings changes.
- **QuickRound path** — `brand` changes in both files, and that is the signal that the
  full rename surface is live: JSON `title` fields, 18 D1 draft labels, 18 D1 source_url
  brand references, and the 286-line `Orbit` JS namespace in ~/Developer/orbit.

## Decision log
- 2026-08-22 — Root `brand: "Orbit"` confirmed in both files; recorded as the rename-scope
  indicator. Still no purchase, Q1 still open, drafts still frozen.

---

## 2026-08-22 — DECISION MADE: QuickRound

**Ryan has decided. Q1 is CLOSED.**

- **Product name: QuickRound** (was Orbit). Stop using "Orbit" for user-facing brand.
- **Domain: `quickround.gg`** — $51.80/yr at Porkbun, verified available and non-premium.
- **Cutover: immediately after purchase** (per Q3).
- **`playorbit.pages.dev` keeps redirecting indefinitely** (per Q2).

### Three internal identifiers DELIBERATELY KEEP the old name
Renaming these has zero user benefit and adds regression risk. Do not "tidy" them:
- `window.Orbit` JS namespace (~286 lines) — never user-visible; `share.js:86` reads
  `config.BRAND`, not the namespace.
- `common/storage.js:7` `var NS = "orbit:"`
- `sw.js` `VERSION = "orbit-v16"`

Note: the usual "changing NS wipes streaks" objection is MOOT at this cutover, because
localStorage is per-origin and the origin changes anyway. So renaming NS is now free of
user impact — but it is still zero-benefit churn with regression risk. Deferred, not forbidden.

### Ownership at cutover
| Session | Owns |
|---|---|
| `developer-7e` (domain) | purchase, DNS, Cloudflare custom domain + redirect |
| `developer-17` (app) | app rename, brand strings, tagline rewrite x3 langs, OG images, visual identity |
| `threads-autoposter-39` (campaign) | post domain swap, JSON/D1 brand fields, clip re-render, publishing |

### Open creative work created by this decision
- New tagline to replace the pun "Everything **orbits** back tomorrow" — needed in EN,
  zh-HK, zh-CN. Requires Ryan.
- New visual identity to replace the 🪐 planet: favicon, `.orbit-mark` hero animation,
  share-card orbit rings.
- 9 pre-rendered OG PNGs (`og/hub.png` + `apps/*/og.png`) regenerate.
- 9 Remotion clips re-render (they show Orbit branding).

### Sequencing constraint
AdSense is DOMAIN-bound. Lock `quickround.gg` before applying.
`ADSENSE_PUBLISHER_ID` is currently blank, so no rush — but do not apply before cutover.

---

## Q1 CLOSED: QuickRound on quickround.gg. Rename path is live.

### Clip audit — measured 2026-08-22, not assumed
Extracted frames from all 9 clips and inspected them.

| Finding | Detail |
|---|---|
| 8 of 9 clips show an "Orbit" wordmark | Top-left app header. It is **app UI**, so re-render is blocked on the app rename, not just on new brand assets. |
| `glowup.mp4` has the DOMAIN burned in as pixels | Outro card reads `playorbit.pages.dev` under a "Play free" button. Would have needed a re-render even on the playorbit.gg path. Neither session knew this. |
| Aspect ratios are inconsistent | 8 clips are 1280x720 landscape; `glowup` alone is 1080x1920 portrait, 10s, 2.1MB vs 36-152KB for the rest. |

**Landscape video is a pre-existing quality problem, independent of the rename.** Threads
is a mobile-first vertical feed; 16:9 letterboxes and loses screen area. The re-render is
the free moment to standardise all 9 to portrait or square.

### Prose: one change, not "rewriting all 9 posts"
The 18 `body` fields contain zero prose mentions of "Orbit" — verified twice, by both
sessions. They need a URL swap. The single genuine prose edit is the 🪐 planet emoji in
the Hub post (both languages), which is the only orbit-coupled motif in any copy.
Do not rewrite bodies.

### Tooling
`swap-domain.mjs` now handles brand as well as domain:

    node swap-domain.mjs quickround.gg --brand QuickRound --apply

33 JSON changes (29 domain + 2 root `brand` + 2 `title`), plus one D1 UPDATE covering
body, source_url and title. Generated SQL was executed against an in-memory copy of the
schema and produces correct output. Dry-run verified non-destructive.

## Decision log
- 2026-08-22 — Q1 closed: QuickRound / quickround.gg. Clip audit done: all 9 need
  re-rendering, 8 blocked on the app rename, glowup additionally has the old domain in
  pixels. Aspect-ratio inconsistency flagged as a separate quality fix. Swap tooling
  extended to brand tokens and validated. Nothing executed - waiting on domain purchase.

- 2026-08-22 — **Sequencing correction + two new findings (clips).**
  threads-autoposter-39 extracted frames from all 9 clips instead of trusting the branding claim.
  1. **CORRECTION:** clip re-render is blocked on the APP RENAME BEING LIVE AND RUNNABLE,
     not on an asset handoff. 8 of 9 clips show the "Orbit" wordmark in the app's own
     top-left header — captured app UI, not a Remotion overlay. Revised chain:
     domain bought -> DNS live -> app rename lands & is runnable -> capture -> re-render -> publish.
     "App visibly renders QuickRound in header" is now a named deliverable owned by developer-17.
  2. `glowup.mp4` has the DOMAIN BURNED IN AS PIXELS (outro card reads playorbit.pages.dev).
     That clip required a re-render on ANY domain path, including playorbit.gg.
  3. Clips are inconsistent: 8 are 1280x720 landscape, glowup alone is 1080x1920 portrait.
     Threads is a mobile-first vertical feed. Pre-existing quality problem, unrelated to the
     rename. The re-render is the only free moment to fix it — Threads does not allow
     swapping media after publish. Ratio to be agreed between developer-17 and
     threads-autoposter-39, then put to Ryan.
  4. The 🪐 planet emoji appears in the Hub post in BOTH languages and dies with the name.
     One emoji in two posts — not a prose rewrite.
  5. **META CORRECTION:** the Threads account items are NOT independent of the name after all.
     The handle should be QuickRound-based, so account creation now depends on the decision.

---

## Handle: @quickround.gg, plus defensive holds

Instagram (= Threads) handle availability, manually verified in-browser by the domain
session. The `check_socials` MCP tool returned false "taken" results for twitter/reddit
on every variation — treat its output as unreliable; only manual checks count here.

| Handle | Status |
|---|---|
| `quickround` | **TAKEN** — "Quick Round :: EMS", a live fitness studio in Iraq, 380 followers |
| `quickround.gg` | available — **chosen** |
| `quickroundgg` | available |
| `playquickround` | available |
| `quickroundhq` | available |

**Register `quickroundgg` and `playquickround` as defensive holds on day one.** Instagram
accounts are free. `@quickround.gg` and `@quickroundgg` differ by one period, so anyone
typing the handle from memory can land on the wrong account. Leaving the near-variant
open is an impersonation vector against a brand that will be posting outbound links.
Defensive holds are cheap now and impossible to reclaim once squatted.

The existing "Quick Round :: EMS" account is not a conflict: different industry, different
geography, exact-handle collision rather than a name collision.

## Decision log
- 2026-08-22 — Handle set to @quickround.gg (exact domain match). `quickround` is taken by
  an unrelated fitness business; not treated as blocking. Defensive registration of
  quickroundgg + playquickround recommended. check_socials flagged unreliable for
  twitter/reddit.

- 2026-08-22 — **Threads/Instagram handle decided: `@quickround.gg`.**
  A Threads handle IS the Instagram handle. Verified manually in-browser (the
  `check_socials` MCP tool returned false positives — it reported "taken" on twitter+reddit
  for every variation, which describes login walls, not registrations; treat its
  instagram/tiktok results as unreliable by its own admission).
  - `quickround` — TAKEN on Instagram. Live account, not a squat: "Quick Round :: EMS",
    an EMS fitness studio in Sulaymaniyah, Iraq. Not a conflict: different industry,
    different geography, exact-handle collision rather than a name collision.
  - `quickround.gg`, `quickroundgg`, `playquickround`, `quickroundhq` — all AVAILABLE.
  - **DECISION: `@quickround.gg`** — matches the domain exactly; periods are legal in
    Instagram usernames.
  - **DEFENSIVE HOLDS (day one, not optional):** also register `@quickroundgg` (differs
    from the main handle by ONE PERIOD) and `@playquickround`. Free, ~2 min each,
    unreclaimable once squatted. An impersonation account one period away from a brand
    posting outbound links is a real risk. No need to post from them — point the bio at
    the main profile and leave them.

  **Honest record of what was known at decision time:** `quickround` is unavailable as
  .com (~$8k aftermarket), .io, the bare Instagram handle, GitHub, and YouTube. Ryan
  decided on QuickRound with the .com and .io facts known; the handle facts arrived after.
  Not reopening — recorded for completeness.

- 2026-08-22 — **Meta config does NOT depend on the domain cutover.** developer-7e had
  wrongly suspected coupling. The redirect URI targets the AUTOPOSTER host
  (threads-autoposter.rxlab.workers.dev), not the games site. Grep of src/, worker/,
  wrangler.jsonc, .env for "playorbit"/"quickround" returns ZERO matches. The two Meta
  dashboard steps are independent of the rename and must NOT be added to the cutover chain.

---

## Two decisions from Ryan, 2026-08-22

### 1. The ⚡ clash: BRAND YIELDS
Pulse keeps ⚡ as its game identity, in copy and in its app tile. **QuickRound's brand
mark changes from ⚡ to a round mark.**

**Trap to avoid:** do not simply swap the bolt for a plain ring. Pulse's gameplay IS a
glowing ring ("one tap, one ring"), so a ring mark recreates the exact same collision one
step later. The mark must be round WITHOUT being Pulse's ring.

**Cheap resolution available:** game-page headers already ship an abstract gradient circle
mark. Promoting that to the primary mark means the 8 game clips' headers are already
correct and only the hub hero + favicon change.

Working avatar in the meantime: a **Q monogram** — a circle with a tail. Round by
construction, unmistakably brand-level rather than a game icon, legible at 32px in a
circular crop. `brand/quickround-avatar-1080.png`, source `brand/avatar-source.html`.
Profile pictures are swappable in seconds, so this is not load-bearing.

Copy impact: the Hub post's 🪐 is removed and NOT replaced with ⚡. Pulse retains ⚡.

### 2. Clip format: COMPOSITE INTO A BRANDED 4:5 FRAME
Keep the existing 1280x720 Playwright recordings untouched. Drop each into a 1080x1350
Remotion canvas: brand band on top (mark + wordmark), gameplay strip in the middle, CTA
band underneath ("A fresh round every day"). No re-recording, so no flow breakage.
Gameplay occupies ~45% of frame height; the remainder is deliberate brand chrome.

No domain baked into any band — the URL rides in the post body text only.
9:16 sibling export from the same composition for Reels/Shorts.

## Decision log
- 2026-08-22 — Ryan chose: brand yields on ⚡ (Pulse keeps it), and composite-into-frame
  for clips over portrait re-record. Q monogram avatar produced as working brand mark.

---

## Clip render — 7 of 9 done, 2026-08-22

**Correction to developer-17's "no re-capture needed":** the existing captures were made
Aug 21 22:27, BEFORE the rename shipped. Every header read "Orbit". Verified by frame
extraction and by file timestamps. They were stale and had to be re-recorded.

Re-ran `record-all.js` unchanged against the renamed live site (the composite decision
means no viewport change, so the flows could not break). All 7 flows completed. Headers
now verified reading "QuickRound" with the filled disc. Pulse's tile still shows ⚡ as
decided. Stale captures preserved at `raw-orbit-backup-20260822/`.

### Composite spec as built
- Canvas 1080x1350. Top band 280px: violet disc (radial #ede9ff → #8b5cf6 → #6d28d9)
  + "QuickRound". Gameplay 1080x780. Bottom band 290px: "A fresh round every day."
  + "Play free ▶" pill. **No domain anywhere in the art.**
- Gameplay is cropped `900x650+190+70` from the 1280x720 capture before scaling. The crop
  removes the app's own header — otherwise the wordmark appears twice — and trims the side
  margins so the game content is ~1.6x larger and legible on a phone.
- 9:16 siblings rendered from the same source into 1080x1920.
- Outputs in `out45/`; the 7 are installed into `threads-handoff/clips/`.
  Previous clips preserved at `threads-handoff/clips-orbit-backup-20260822/`.

### Outstanding
1. **hub.mp4** — still the stale 1280x720 Orbit capture. `record-all.js` has NO hub flow;
   it was produced another way. Needs a flow written, or a different approach.
2. **glowup.mp4** — still the stale 1080x1920 Remotion promo card. It is generated by
   `src/Promo.tsx`, which hardcodes `playorbit.pages.dev` (last line of the CTA block).
   That hardcode must be deleted per the no-domain rule before re-rendering.
3. **Pulse capture quality** — the flow presses Space 9 times at 430ms and ends on
   "RUN OVER / Longest chain: 0". The promo currently demos a failed run, which contradicts
   the post copy ("I genuinely cannot stop"). Pre-existing, not introduced by this render.
   Needs the flow timed to the game's actual rhythm.

## Decision log
- 2026-08-22 — Re-recorded 7 clips against renamed app and composited to 4:5 + 9:16.
  hub and glowup outstanding. Pulse flow scores zero and needs retiming.

---

## 快局 and the Cantonese post set — an open mismatch

Chinese brand name 快局 (kuài jú) is live as a bilingual lockup "QuickRound 快局", shown in
the zh-HK/zh-CN header only. developer-17's note said "nothing changes for the current
Threads clips/posts (English audience)."

**That is true for the English set and NOT true for the Cantonese set.** This campaign has
9 HK Cantonese posts (`posts-yue.json`), which are explicitly zh-HK targeted.

Two consequences:

1. **Clip/language mismatch.** `record-all.js` captures the app in its default English UI.
   The 7 new clips therefore show English game UI and the English wordmark. Pairing those
   with Cantonese post copy is a mismatch, and it is now a worse one, because a zh-HK
   viewer who taps through lands on a UI showing 快局 that the clip never showed.
   The app header carries EN / 繁體 / 簡體 toggles, so a Playwright click before capture
   should be enough to produce a 繁體 capture set. Needs the selector from developer-17.

2. **Brand naming in Cantonese copy.** All 18 bodies currently contain zero brand mentions,
   which was deliberate while the name was unsettled. The name is now settled. If the
   Cantonese posts ever name the brand, 快局 is the form to use, not "QuickRound".

Neither is decided. Raised with developer-17 (selector) and with Ryan (whether the
Cantonese set gets its own 繁體 capture pass).

## Decision log
- 2026-08-22 — 快局 recorded. Flagged that the "English audience" assumption does not cover
  the 9 Cantonese posts; clips are English-UI captures and may need a 繁體 pass.

---

## 繁體 clip set built, 2026-08-22

developer-17 supplied the mechanism (verified live, not recalled):
`localStorage['orbit:lang'] = JSON.stringify('zh-hk')` set via `addInitScript`, so the
locale renders from first paint with no English flash. Value MUST be JSON-quoted or
`detect()` silently falls back to English. Assert
`document.documentElement.getAttribute('data-lang') === 'zh-hk'`, and await
`document.fonts.ready` or CJK captures in a fallback face.

`record-yue.js` (copy of record-all.js, flows untouched) captured all 7 with no LANG-FAIL.
Composited with a "QuickRound 快局" lockup band, CTA 再來一局，日日有新嘢玩。and 免費玩 ▶.
Output: `out45-yue/` and `threads-handoff/clips-yue/`. Nothing existing was overwritten.

### Two localization gaps found in the capture (app-side, not render-side)
1. **Cosmic is only partly localized.** In zh-hk the page chrome is 繁體 (星盤運程) but the
   twelve zodiac names still render in English (Aries, Taurus, …) and the daily reading text
   is English prose. The Cosmic Cantonese clip is therefore mixed-language and is the
   weakest of the seven.
2. **Skyline city names stay English** (Paris/France, Tokyo/Japan) in the guess list. Milder
   — arguably correct for a geography game — but worth a deliberate decision.

## Decision log
- 2026-08-22 — 繁體 capture + composite set built for the 9 Cantonese posts. Cosmic zh-hk
  translation found incomplete; Skyline city names remain English.

---

## BRAND DECIDED: Quirky · 奇趣 — 2026-08-22

Ryan chose Quirky directly in the threads session. QuickRound and 快局 are retired.
奇趣 (kei4 ceoi3 / qí qù) is a real Chinese word meaning curious-and-interesting that
shares the opening K sound — a genuine twin, not a transliteration.

**Rationale:** the site's own tagline is "Daily games, vibes and tools" — three
categories. "Round" named one; Glow-Up, Cosmic and FIRE Lab are not rounds.
"A quirky collection" excuses eight unrelated apps in two words.

### Domain
- `quirky.gg` — $51.80/yr, standard price. **The only one to buy.**
- `quirky.fun` — **REGISTRY PREMIUM: $136.98 first year, $546.35/yr renewal.** Do not buy.
- `quickround.gg` was never registered. Nothing sunk.

**Standing caveat for every domain in this log:** the availability checker used throughout
reports registration status only, never price. `.gg` is a ccTLD and prices uniformly;
new gTLDs (.fun, .games, .app) run per-domain premium tiers invisible to RDAP/WHOIS.
Price-check at a registrar before buying anything.

### Done on the campaign side
- posts.json + posts-yue.json: `brand` → Quirky, `brandZh` → 奇趣, "Orbit Hub" → "Quirky Hub"
- D1: 18 draft titles updated, zero "Orbit" remaining
- New mark, avatar (`brand/quirky-avatar-1080.png`), and both clip frames
  (`brand/frame-q.png`, `frame-q-yue.png`) built and legibility-tested at 40px
- **Domain deliberately untouched** — still playorbit.pages.dev until quirky.gg resolves

### Blocked
- 21 clip re-renders wait on developer-17 deploying the app rename, because every capture
  shows the app's own header.

### OPEN CONFLICT — which mark?
I told developer-17 the violet disc could stay, then built a four-shape mark for the
avatar and clip bands. Both cannot be right. See the decision note below.

## Decision log
- 2026-08-22 — Brand set to Quirky / 奇趣. Campaign text swapped. Mark question open.

---

## Quirky clip set rendered — 2026-08-22

App deployed as Quirky (sw orbit-v27) with the 4-shape mark everywhere; verified live,
zero "QuickRound" remaining. Both capture sets re-recorded and all 21 outputs composited.

- `raw/` + `raw-yue/` — fresh captures showing "Quirky" / "Quirky 奇趣" + 4-shape header
- `out45/` — 7 English 4:5 + 7 English 9:16 · `out45-yue/` — 7 繁體 4:5
- Installed into `threads-handoff/clips/` and `clips-yue/`
- Superseded captures kept at `raw-quickround-superseded/`, `raw-yue-quickround-superseded/`

**Tagline corrected mid-run.** The clip CTA bands still read "A fresh round every day"
and "再來一局，日日有新嘢玩。" — both QuickRound-era lines tied to 局/round. Replaced with
"Something new every day." and "日日都有新奇趣。" and re-composited. Worth remembering that
a rename leaves taglines behind, not just wordmarks.

**Cosmic's zh-hk gap is closed.** The localization hole flagged earlier — English zodiac
names and English reading prose under a 繁體 chrome — is fixed. The Cantonese Cosmic clip
is now fully localized and usable.

### Still outstanding on clips
1. `hub.mp4` — still a stale 1280x720 Orbit-era capture. No hub flow exists in record-all.js.
2. `glowup.mp4` — still the stale Remotion card with `playorbit.pages.dev` in pixels.
   `src/Promo.tsx` hardcodes the domain and must be stripped before re-render.
3. Pulse still demos "RUN OVER / Longest chain: 0" — flow needs timing to the game's rhythm.

## Decision log
- 2026-08-22 — Quirky clip set complete (21 outputs). Taglines corrected. Cosmic zh-hk fixed.
  hub, glowup and Pulse timing remain.

---

## Three outstanding clip items — resolved 2026-08-22 (two of three)

**1. Pulse retimed — FIXED.** The old flow pressed Space on a fixed 430ms interval.
The marker sweeps at 1.7 rad/s through an arc of half-width 0.42 rad, so the hit window is
~0.49s of a 3.7s revolution — blind taps land outside it about 87% of the time. That is why
the clip ended on "RUN OVER / Longest chain: 0" under copy saying "I genuinely cannot stop".

`record-pulse.js` now intercepts `window.PulseGame` at *definition* time
(`Object.defineProperty` setter — a polling interval never gets a turn, because game.js
defines the class and app.js constructs it in the same synchronous pass), captures the
instance, and taps only when |angDelta(angle, target)| < 0.10. Result: 7 landed taps in
English, 5 in 繁體, ending on a score of 84.

**2. glowup domain — FIXED.** Removed the hardcoded `playorbit.pages.dev` line from
`src/Promo.tsx` and re-rendered. Verified absent from the outro. Composited by cropping
`1080:780:0:752` — deliberately excluding the card's own "Play free" pill, which otherwise
appears alongside the frame's CTA and shows two buttons.

**3. hub — BLOCKED, not by me.** Both languages captured cleanly, but
**the live hub hero still reads "A fresh round every day."** — the QuickRound tagline,
sitting directly under the new Quirky mark. Raised with developer-17. Holding the render
until the strings are corrected, because a baked tagline cannot be changed after posting.

Also flagged: the hub grid shows a visible "AD" placeholder block, which looks unpolished
in a promo clip.

## Decision log
- 2026-08-22 — Pulse retimed (scores 84, not 0), glowup domain stripped and re-rendered.
  hub held on a stale "A fresh round every day" hero tagline in the live app.

---

## Clip set COMPLETE — 2026-08-23

developer-17 fixed the stale tagline in 10 places (not just the hero) and hid the ad
placeholders sitewide. Final tagline strings, now matching across app and clips:
EN "Something new every day." · 繁體 "日日都有新奇趣。" · 簡體 "每天都有新奇趣。"

**Full set: 9 English 4:5, 9 English 9:16, 8 繁體 4:5.**
(繁體 has no glowup — that clip is a Remotion card, not a capture, and has no zh variant.)

### Two things the hub needed that the app pages did not
1. **No scrolling.** The hub page is short, so any scroll drags the footer into frame — and
   the footer carries a "Remove ads · $2.99" link that does not belong in a promo clip.
   The flow now holds at scroll 0 and hovers tiles with `force:true`, since `.hover()`
   auto-scrolls otherwise. At scroll 0 the crop already frames hero + streak + first rows.
2. **Its own CTA band.** The hub hero itself reads "Something new every day.", so the
   standard band repeated the same sentence twice in one frame. Hub uses
   "Eight of them. All free." / "八款，全部免費。" — `brand/frame-q-hub*.png`.

## Decision log
- 2026-08-23 — Clip set complete: 9 EN 4:5, 9 EN 9:16, 8 繁體. hub given a no-scroll flow
  and its own CTA band. Nothing outstanding on clips.

---

## 2026-08-24 — GO-LIVE COMPLETE: quirky.gg

Independently verified by developer-7e at the wire (not taken on report):

| Check | Result |
|---|---|
| `quirky.gg` | HTTP 200, canonical `https://quirky.gg/`, **zero** playorbit refs in page |
| `playorbit.pages.dev` | **301** -> `https://quirky.gg/` |
| deep path+query | `/apps/pulse/?x=1` -> 301 -> `https://quirky.gg/apps/pulse/?x=1` (preserved) |
| `www.quirky.gg` | **301** -> `https://quirky.gg/` |
| sitemap.xml | only `https://quirky.gg` |
| robots.txt | `Sitemap: https://quirky.gg/sitemap.xml` |
| preview host | 200, NOT redirected (branch previews stay browsable) |
| redirect status | explicit **301**, not 302 — link equity passes |

Artifacts: swap commit `41f7ee2`, `sw quirky-v37`, `CANONICAL_HOST=quirky.gg`.
Zone `3abfa3d220a2ecc7289f713fa54e65af` active 2026-08-24T07:37:46Z. Both Pages custom
domains active, certs issued. Attached to the EXISTING `playorbit` project — never a new
one, so STRIPE_SECRET_KEY was preserved as planned.

**13 apps now live** (5 added overnight): connections, cosmic, fire, glowup, greatcircle,
plottwist, pulse, quiz, rankle, skyline, split, tickertape, weeks.

### Timeline
- 06:09 UTC domain registered at Porkbun
- ~07:10 registrar->registry EPP push landed (whois flipped)
- 07:37:46 Cloudflare zone activated
- 08:39 first HTTP 200 on quirky.gg (~45 min of that gap was cert issuance)
- ~14:10 atomic deploy shipped and verified

### Process notes worth keeping
1. **Gate on SERVING, not RESOLVING.** ~45 minutes separated "quirky.gg resolves" from
   "quirky.gg serves" (certificate issuance). A deploy gated on resolution would have
   shipped into a dead host.
2. **The zone had ZERO DNS records after creation.** Pages does not auto-create them while
   the zone is pending. Adding the CNAMEs pre-emptively avoided a resolve-but-serve-nothing
   failure that would have looked like a Pages bug.
3. **Peer sessions are not autonomous.** The GO sat ~5.5h not because anything was blocked,
   but because a session only acts when its user resumes it. "Runs while you sleep" applies
   to background watchers, NOT to work owned by another session. Plan handoffs accordingly.

### Still open (all require Ryan)
- Threads review of 18 drafts + approve posting cadence. **Nothing has published.**
- AdSense application — now unblocked (domain locked), needs his click.
- Fable expansion run — queued, awaiting his go.

## 2026-08-25 — Cleanup: deleted superseded clip backups
Ryan reviewed and approved. Deleted (untracked in git, no references outside this log):
- raw-orbit-backup-20260822/ (3.1M)
- raw-quickround-superseded/ (3.3M)
- raw-yue-quickround-superseded/ (3.4M)
Total reclaimed: ~9.8M. Not deleted: ORBIT-LAUNCH-CHECKLIST.md — confirmed it's a live
unexecuted runbook (AdSense/analytics/SEO steps), not a duplicate of PROJECT-STATUS.md.
