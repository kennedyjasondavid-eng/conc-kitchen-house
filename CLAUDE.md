# HOUSE — umbrella repo

> **Cross-app status may be stale here — the single source of truth for cross-app facts (versions, phases, schema seams, and the operating rules every app keeps) is the HOUSE status ledger, `conc-kitchen-house/HOUSE_STATUS_LEDGER.md` (moved there from `~/.claude/CLAUDE.md` on 2026-10-29 so cloud sessions can read it).**

## What this is
`conc-kitchen-house` is the **HOUSE umbrella repo**: the landing page (`index.html`) that links the apps, and — as of 2026-06-21 — the **home of the HOUSE-level governance + knowledge docs** that apply to every app (they were previously accreted in the HUB repo and relocated here, where a cross-HOUSE fact's owner should live).

HOUSE (Hospitality Operations Unified System Engine) is CONC's unified kitchen-ops system. The apps:
- **DOOR** (`conc-kitchen-door`) — resident registry, routing, plating sheets, compliance (upstream of everything)
- **EXPO** (`conc-kitchen-expo`) — the production scheduler
- **HUB** (`conc-kitchen-hub`) — the staff-facing daily board
- **MISE / Recipe Hub / CODEX** (`conc-recipe-hub`) — recipe library + the recipe/allergen/cost feed
- **PROOF** (`conc-kitchen-proof`) — board/funder reporting

Pipeline: **MISE/CODEX → DOOR / EXPO → HUB**, with PROOF reading the published feeds. DOOR is upstream of everything (residents and the menu); EXPO turns DOOR's menu into the schedule; HUB renders EXPO's schedule and never computes it.

## HOUSE-level docs this repo owns (single owner per fact)
| Doc | Role |
|---|---|
| `HOUSE_STATUS_LEDGER.md` | **The cross-HOUSE STATUS owner** — versions, phases, schema seams, the version contract, open cross-app lines, operating rules. Every app's `CLAUDE.md` points here for cross-app status. Moved here from `~/.claude/CLAUDE.md` on 2026-10-29 so cloud sessions can read it. |
| [Service workplan](docs/service-workplan/HOUSE.md) | Proposed service readiness and second-operator execution detail. [Register](docs/service-workplan/Register.csv) owns slice progress. [Decisions](docs/service-workplan/Decisions.md) is the one list of questions waiting on Jason; [Improvements](docs/service-workplan/Improvements.md) the one list of ideas. July plan remains active. |
| [Parallel capacity](docs/service-workplan/README.md#parallel-capacity) | **Read before implementation work on the service workplan.** How the main session may recommend read-only work for a second, smaller session, and how its status is kept in the existing continuity records. |
| [Refinement archive](docs/refinement-archive/README.md) | **How HOUSE changed for the people who use it** (Jason, 2026-12-15): a dated retrospective per natural stopping point, in kitchen words with before-and-after screenshots on invented data, Markdown as the source with a PDF made from it, and a cumulative index. Each edition stays as written. Adds no tracking or approval; the service workplan README says when to add one. |
| `INSIGHTS.md` | **The cross-HOUSE KNOWLEDGE owner** — design wisdom + lessons + telos for *every* app. Read it before any HOUSE design pass. App-specific grammar (e.g. EXPO's `EXPO_DESIGN_PRINCIPLES.md`, PROOF's `INSIGHTS.md`) **points back to it** — don't restate it. |
| `HOUSE_PROVEN_SEAMS.md` | **The proven-seams registry** (one level below INSIGHTS): problem class → the hardened implementation → where it lives → who still lacks it. Any session touching one of those classes **ports the seam instead of reinventing or omitting it** — and cites the row. Single owner of the seam table. |
| `HOUSE_RULINGS_INDEX.md` | **Standing-rulings index** (call 18, 2026-11-08): one line and a link per standing ruling (F1, F2, Jun 10, J5, RF7a, the in-app plan's 18, …). It points; each ruling's owner stays its plan. Add a line in the same change set as a new ruling. |
| `HOUSE_Doc_Governance_Plan.md` | The doc-governance model + rollout (single owner per fact; the `LEDGER:`/`WRAP:` convention) |
| `HOUSE_ACTION_PLAN_2026-06-14.md`, `HOUSE_SESSION_HANDOFF_2026-06-14.md` | Dated, **frozen** HOUSE-wide planning snapshots |
| `HOUSE_SHAREPOINT_IT_BRIEF_2026-07-07.md`, `SHAREPOINT_IT_BRIEF.html` | **The SharePoint / M365 integration brief for CONC IT** — per-app external touchpoints, the big-picture data plane, the staged plan (Stages 1–5, hosting last), and the concrete Stage-1/2 ask (governed library + one Entra SPA app registration). The `.html` is the printable handout, Pages-served once merged. |
| `HOUSE_ASSESSMENT_2026-07-07.md` | **Current HOUSE-wide planning snapshot** (re-baselines the overtaken 2026-06-14 action plan): full six-repo sweep, per-app state, ranked risks (bus factor · adoption gap · food-safety debt · landmines · staleness), the ideal-usage picture, and a 3-horizon roadmap with operating rules. |
| `HOUSE_PLAN_OF_ACTION_2026-07-07.md` | **ACTIVE — the execution sheet for the assessment:** 7 stages (send-the-ask · food-safety zero · truth restoration · SharePoint ignition · EXPO soak-1 queue · second operator · HACCP capture · org ownership), session-sized slices with gate contracts, forks F0–F5 for Jason with leans, do-not-touch registry, first-30-days sequence, and a receipts table that appends as slices land. |
| `HOUSE_OPEN_ITEMS_PICKUP_2026-08-17.md` | **Dated open-items router for a fresh session** — triages the cross-HOUSE open work (buildable now · needs-a-Jason-ruling · Jason's operational hands · ruled) and **points to each item's owning doc or GitHub issue**, never restating them. A frozen snapshot; the pointed-to docs + issues are the live truth. |
| `HOUSE_STAFF_QUESTIONS_2026-10-20.md` | **The questions for the sites** — the open facts HOUSE needs from the kitchens, program / Health & Wellness staff, drivers and whoever orders food, grouped by who to ask. Each item gives the question, why it matters, its source and where its answer goes. Compiled 2026-10-20 for Jason to take to staff when they are brought into HOUSE. A frozen snapshot: an answer is written under its question with a date, then applied where its **Goes to** line says. Its §4, the questions for Health & Wellness staff, names no resident: those questions name residents' rooms and health needs, so Jason holds them outside this public repo. |
| `docs/HOUSE_NEW_WEEK_PATH_PLAN_2026-11-13.md` | **The new-menu-week path plan** (Week 4 friction item 28): the steps from Rex's sheet to the staff board and which app owns each, what each app shows next ("What's left for Week N"), the slices (first: a read-only Week tracker on the HOUSE page), and open questions for Jason. Owns the line's status. |
| `docs/HOUSE_STORAGE_PLAN_2026-11-19.md` | **The storage plan** (Jason, 2026-11-19: "do the storage fix when you are able"): DOOR, EXPO, HUB and CODEX share one browser origin's ~5 MB; the measurement, the rule (re-fetchable caches are expendable in every app's quota-safe writer, working data never) and the slices per app. Owns the line's status. |
| `docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md` | **The shared storage plan** (slice 2 of the storage plan; CODEX said "storage is full" again on 2026-11-30, the shared ~5M cupboard at 5.23M): kept copies of published files move to one shared IndexedDB store, one per file address (proposed proven-seams row 12); CODEX merge bases and old history, DOOR's change log and EXPO's old changes leave the cupboard with a count kept behind; a 70% / 85% storage alarm in every app; slices and calls Q-A to Q-L for Jason. Owns the line's status. |
| `blocks/` (`house_kept_copies.js`, `house_storage_alarm.js`, `README.md`) | **The shared storage blocks** (K0 and A1 of the shared storage plan, 2026-11-30): plain browser code each app copies byte for byte into its single HTML file, its sha256 pinned in this repo's `tests/house_blocks_pin_gate.mjs` and in every app's gate (proven-seams row 11's pattern; proposed row 12). K0 keeps copies of published files in one shared IndexedDB store; A1 is the one storage reading and 70% / 85% alarm. Change a block here and in every app in one change set. Gates run in Chromium (`storage-blocks-gate.yml`). |
| `docs/HOUSE_MULTI_SITE_MENUS_PLAN_2026-11-18.md` | **The multi-site menus plan** (Jason, 2026-11-18: "multi site menus are a medium term goal"): what exists today (one menu end to end; DOOR's site picker changes paths, not data, so a publish with another site picked overwrites Rexdale's), the 26 single-menu assumptions by app, the target picture, the contracts that change, the DOOR guard to ship first, phases and slices, and calls M1–M8 for Jason. Owns the line's status. |

**What lives elsewhere (this repo points, never restates):** cross-app STATUS (versions/phases/schema seams) → `HOUSE_STATUS_LEDGER.md` (this repo's one status doc; it is not restated elsewhere). The product/ecosystem "why" → the V42 vision HTML under `~CONC Project Management Tool~`.

## Every app's `CLAUDE.md` has one shape (aligned 2026-12-15)
This file owns the shape; each app's `CLAUDE.md` follows it, and a session that changes one app's shared lines changes them in every active repo (DOOR, EXPO, HUB, CODEX, PROOF, HOUSE) in the same sitting.
1. **Title:** `# APP — full name`.
2. **Banner:** the one blockquote above, word for word, as the first paragraph.
3. **`## HOUSE context`:** one sentence on the app's role, then these bullets, in this order: **Pipeline** (the ledger's words), **Apps** (all six repos), **Status** (the ledger for cross-app facts; the app's own status owner), **Rulings** (`HOUSE_RULINGS_INDEX.md`), **Design lessons** (`INSIGHTS.md`), **Proven seams** (`HOUSE_PROVEN_SEAMS.md`, with the rows this app owns, carries and still lacks), **Vision** (the V42 file in Jason's OneDrive). (This umbrella file's "What this is" and doc table take that place here.) Then **HOUSE-wide rules**: the same four bullets in every app (cross-repo data contracts, clones, Jason-gated merges, shared storage), pointing to the ledger's "Operating rules that hold across every app" for the rest.
4. **App sections**, named the same way where they exist: `## What this is`, `## Architecture`, data contracts, `## Rules`, `## Footguns`.
5. **Recent, pointers only:** one line each (date, what changed for staff, version, owner plan and §); the detail lives in the owner plan, a receipt or a dated archive copy under `docs/archive/`. When the list grows past the app's limit (EXPO five, the others about fifteen), move the older lines to a dated archive file. An app whose status lives in a roadmap (CODEX) keeps no Recent.

A fact in the shared bullets has one owner (the ledger, this repo's docs, or the plan named): fix it there and copy the bullet, never let one app's copy say something the others don't. A gate that reads a `CLAUDE.md` (EXPO's `vac_hold_10_gate` reads its archive link; CODEX's `rf7a_dormant_lines_gate` forbids naming the old push applet) keeps passing.

## Rules
- Single-file HTML landing page; no build tools. Graceful degradation from `file://`.
- `git fetch` + compare to `origin/main` before writing any owner doc here (clones drift).
- Deploys / merges are Jason-gated.
- On Jason's own computer this repo lives in OneDrive only, never a second clone; in a cloud or work-account session the clone is the working copy.
