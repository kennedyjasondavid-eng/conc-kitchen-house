# HOUSE — Design Insights & Telos

*Seeded from the HUB top-to-bottom redesign (2026-06-07). This is the carry-forward design north-star for the rest of HOUSE — read it before a design pass on any app. **Next up: CODEX.***

> **Relocated 2026-06-21 from `conc-kitchen-hub/INSIGHTS.md` to this HOUSE umbrella repo** — the cross-HOUSE KNOWLEDGE owner belongs in the HOUSE-level repo, not in a leaf app (the HUB location was organic accretion). A forwarding tombstone remains at the old path so existing pointers still resolve; git history before 2026-06-21 lives in the `conc-kitchen-hub` log.

> **Companion registry: `HOUSE_PROVEN_SEAMS.md`** (added 2026-08-16, the code sweep's structural recommendation) — the solved-once implementation table: problem class → hardened seam → where it lives → who still lacks it (`setItemSafe`, the fetch bust pattern, the token sanitizer, `PublishAuth`, `pushFilesToGitHubAtomic`, the noon-anchor idiom, the escape families, `HUB_HOME_SITES`, PROOF's enum guard, MISE's glob test-runner). This doc carries the *why*; that one carries the *port-me* pointers — **touching one of those problem classes, port the seam instead of reinventing or omitting it.**

---

## Telos — what we're actually building

HOUSE exists so CONC can feed ~185–200 shelter residents (three dietary streams, multi-site, a 4-week rotation) **reliably and with dignity**, built in-house at **zero external cost** on infrastructure the non-profit already owns. The point was never "software" — it's that the money goes to *food and people, not vendors*, and that the operation **cannot quietly fail**.

Three principles guide HOUSE.

1. **Polish is function here, not vanity.** These tools are used by real staff *every shift* — fast, under load, in a domain where mistakes have weight (anaphylactic allergens, halal/vegan compliance, people who don't eat if the board is wrong). A calm, legible, trustworthy interface lowers cognitive load and error rate. Craft also signals care — for the staff using it, and through them, the residents. A board that looks respected gets trusted and used.
2. **Coherence *is* the product.** "Enter the data once; generate everything downstream" means files can't disagree — there is one source of truth. In a high-stakes operation, that coherence is trust. The UI's whole job is to make that single source legible at a glance.
3. **HOUSE absorbs complexity.** The complexity of feeding hundreds of people with different needs, across multiple kitchens, under real operational constraints is unavoidable. How much of that complexity each person must carry is a design decision. HOUSE should do the remembering, calculating, reconciling and coordinating wherever it can, leaving people to exercise the judgment their work actually requires. The ordinary task should feel simple. The exceptional task should be supported. The consequential uncertainty should be unmistakable.

> **HOUSE should absorb complexity wherever it can, explain complexity wherever it must, and never conceal a consequential uncertainty.**

> **The telos:** operational excellence in service of dignity — cheap enough to be sustainable for a non-profit, and crafted well enough that the people doing hard work feel *equipped, not burdened.*

---

## Insights — why the redesign worked

- **Subtraction beats addition.** The biggest wins were *removals*: the muddled "View" row, the inconsistent glyph soup, three stacked toolbars → one bar. Clarity came from taking away and then committing to what's left.
- **One confident accent system carries meaning.** Forest green = *"where you are"* (banner, active week). Mint = *"act now"* (Today, the pinned primary, pins, the wordmark dot). Exactly **one saturated accent at rest** — the eye always knows where to go.
- **Identity flips a tool from "interface" to "product."** The smallest change with the biggest perceptual payoff was the **"HUB." wordmark** (heavy, open tracking, mint period). It says *this is a made thing, cared for* — which matters because it represents CONC's care.
- **Personalize where it pays; default to calm.** Pinnable downloads let each user shape their own quick-paths (the docs *they* print) without bloating the default for everyone.
- **Discoverable ≠ always-visible.** Collapsed-by-default + a *prominent* marker + a *faded* "more docs" cue is cleaner **and** still one tap. "Maximally functional" never meant "everything on screen."

---

## The HOUSE design language (port this to CODEX / DOOR / EXPO)

The shared palette already exists (`--hd` forest, `--ac` mint, `--sf`/`--bl`/`--bd`/`--tx`/`--tm`, dark via `[data-theme]`). The vocabulary the HUB now demonstrates:

- **Chrome** — one **sticky control bar** over stacked toolbars; a **single merged status line**; round **icon buttons** for low-frequency utilities (dark mode, settings, reload); a slim forest banner carrying a **bold, tracked wordmark + mint period**.
- **Controls** — **segmented pill groups** (active = forest fill, inactive = mint outline); **ghost pills** for secondary actions; exactly one **mint-filled primary** CTA; small site/filter pills.
- **Disclosure** — **collapsible trays** (`<details>`, zero/low JS, works `file://`) with a prominent marker + faded hint; **user-pinnable favourites** persisted to `localStorage`, surfaced in the collapsed state.
- **Type** — DM Sans (UI), DM Mono (numbers); the wordmark *is* the identity.
- **Non-negotiables** — one accent at rest; responsive rules scoped `@media screen` so **print never breaks**; no-FOUC gating; **everything themes via vars** (no hard-coded colors); ≥40px touch targets.

---

## Process wisdom (how to work in this ecosystem)

- **Iterate in the user's real view.** Jason watches the *served file* live in the Launch preview panel — so edit the real file directly; separate mock-up files don't show there. Mock-ups only help when you can screenshot them — and the HUB page can't be captured in automation (it never reaches `document_idle`); verify via DOM/`eval`. (See the `project-hub-status` memory.)
- **Confer with subagents on genuine forks.** The layout choices and the downloads tray got better after an adversarial agent review — but have them check the *real* file's constraints (vars, print, gating); they sometimes mis-detect the repo.
- **The user is the visual judge.** Tight loop: propose → apply live → react → refine. Offer real choices at real forks; recommend, don't enumerate.
- **Decide where the work actually happens, and make the docs say that.** On 2026-09-10 every local clone touched was behind GitHub, on a stale branch, or carrying OneDrive conflict duplicates (the canonical EXPO clone was 149 commits behind and sat on a merged branch; the home-dir clone 548 behind; the HOUSE clone on an old branch). Nothing broke — because the real workflow had become *GitHub + a disposable worktree + a PR*, while the house rules still name the OneDrive copy the owner of record. Two stories about where truth lives is a second home (see "No Second Home"). Either pull the canonical clone at the start of every session and mean it, or make GitHub the owner and the OneDrive folder read-only. And never let OneDrive sync a working tree git also writes: the `-DESKTOP-*` conflict copies are the symptom.
- **A principle nobody is assigned to apply is a sentence.** The single most valuable hour of the D-line review was re-running receipts as claims; every number held and two release-blocking defects still surfaced. Make the independent re-run of a *line* (not a slice) a named step with an owner before the line is called complete (EXPO principle #58).
- **Single-file HTML is a strength.** No build step → the served artifact *is* the source → fast iteration, zero drift.

---

## Next: the CODEX pass

**CODEX** (a.k.a. MISE, repo `conc-recipe-hub`) — the recipe-library explorer — is the next app to receive this language. It already shares the palette. Bring over the calm sticky control bar, segmented controls, round icon utilities, one-accent discipline, and the collapsible/pinnable patterns *where they fit recipe browsing and filtering* (don't force them). **Mind CODEX's own palette:** it deliberately runs forest green (`#337a52`) + mustard (`#a3841a`), **not** the HUB's mint — port the *structure and discipline*, but map the "act-now" accent onto CODEX's mustard, and do **not** reintroduce mint or bright greens (a documented past regression). Re-read this doc + the HOUSE VISION first, and hold the telos: make the recipe knowledge **legible and trustworthy at a glance for staff who are cooking, not browsing.**

---

## Four-cause reflection — sharpening the telos (2026-06-08)

*Written mid-CODEX-cook-surface, after applying Aristotle's four causes to the work and conferring with an adversarial agent. A reflection earns its keep only by surfacing where the maker was wrong — these are the load-bearing corrections, the ones that cost something. (The harmonious observations didn't survive the review.)*

**1. The telos is invisibility, not excellence.** VISION.md states it truer than the telos at the top of this doc: *"the system becomes invisible to the operation… nobody mentions EXPO at standup. That's complete."* "Operational excellence, crafted well" is pitched at the **artifact** — the tool being good. The real telos is pitched at the **operation** — the tool *disappearing into the work it serves*. A tool whose telos is to be admired has mistaken itself for an end. So polish, identity, and craft are **instrumental**: good insofar as they make a tool trustworthy enough to recede, suspect the moment they recruit attention to the artifact. Craft should be **felt, not seen** — a good knife disappears into the hand; a bad one announces itself. By this test the **"HUB." wordmark is on probation** — it is *seen*; justified only up to the trust threshold, vicious past it. When in doubt, recede.

**2. Separate the irreversible from the reversible, and govern them differently.** The recurring design move across HOUSE: **route the on-the-line / irreversible case under caution; let the off-line / reversible case run free.** The deployed tool must not quietly fail — a branch may fail loudly. The anaphylaxis signal gets caution; mock data runs free. The single source gets verification; a throwaway draft doesn't. One principle unifies the branch decision, the agent-gates, the graded allergen caution, and the cook-first default. **Match the ceremony to the stakes** — gate the telos-laden and irreversible; never burden the trivial and reversible.

**3. Coherence is the load, not the virtue.** "Enter once, generate everywhere" means one source of truth — and therefore **one source of *catastrophe*.** An error in the single source propagates to every app at once, with no disagreeing file left to act as a smoke alarm. Coherence doesn't lighten the correctness burden; it **transfers all of it upstream** to the source and the maker who authors it. So *the more coherent the system, the more verification must move to the source.* The allergen caution and the adversarial gates aren't niceties bolted on — they're the **compensating controls a coherent system structurally requires.**

**Three sharpenings of the practice (from the four causes):**
- **The form is a small fixed grammar; coherence is only its consequence.** The test for every addition is VISION's: *did this add vocabulary, or only data?* (Scale-to-N re-renders a quantity the recipe already holds → clean. A new stored field bought for one feature would be formal corruption.)
- **An agent is a second, fallible efficient cause — to be governed, not an instrument.** It contributes *form* (it caught a double-rounding bug; it can also import a wrong one). Brief it fully, ask a specific question, expect it to find what you missed — and **own the decision.** And name the privation honestly: the lone maker is the current efficient cause *and the bottleneck the vision is dissolving* (architect → dimension-keeper; "editable by anyone who knows the operation"), not a romance to preserve.
- **Work with the grain — including the grain you can't see.** *Technē* is making in accordance with the matter's real nature *under its appearance* ("read before cutting" is the epistemic precondition, not mere caution). In a cascade your matter is a downstream app's source, so reverence must extend to wiring invisible from where you stand — a CODEX element id may be DOOR's source.

## Working with agents on a multi-step build (2026-06-09 — the CODEX cook surface)

Two durable lessons from shipping a 9-step UI stage and conferring the roadmap with adversarial agents:

- **Before building a cross-app feature, find the seam that already exists.** The plan was to build CODEX "Service Mode" by having CODEX fetch DOOR's menu + counts. A confer against the *real code* found the integration already exists — CODEX parses `?recipe=`, and HUB already loads the counts, matches dish→recipe, and deep-links into CODEX. The feature collapsed to ~5 lines (`&portions=N`), not a new engine — and the "fetch DOOR" design would have closed a dependency cycle and duplicated HUB for zero gain. **In a one-way cascade the integration point is usually already there; reimplementing it both adds coherence load and breaks the cascade. Verify what exists across the apps before adding a dependency edge.**
- **The "verify-the-finding" half of an adversarial gate is the load-bearing half.** Gating each step with a reviewer — then having a *second* agent try to **refute** each finding — did what single-pass review can't: it killed false positives (two "coherence problems" were correctly judged intentional design and dropped) *and* confirmed real defects with rigor (a light-mode AA failure, a malformed tooltip from literal quotes in help strings, a printed card that went silent on allergens). **Find-then-refute earns trust in the GO and prevents both over- and under-reaction.** Scale the gate to the change: a single skeptic for a small step, a multi-lens find→verify workflow for a complex or safety-critical one.


## The provenance anti-pattern, caught in the wild (2026-06-09 — CODEX salt bug)

A live bug sharpened the rule the rest of this doc keeps circling. CODEX was injecting an *estimated* quantity — assumed salt (1% of total batch weight, water included) added so "salt to taste" recipes wouldn't report 0% sodium — as a **real stored ingredient**, and **mutating the recipe to do it** on every export, save, and import. A cook's printed card for Arroz con Pollo (no salt in its ingredient list; salt lives in the *method*) showed a phantom **Salt 1.6 lb** line. A cook following that card oversalts ~185 meals.

- **An estimate is not a datum. Compute it read-only; never write it back into the source.** Sodium needs a salt assumption — but the assumption belongs in the *nutrition calculation* (read-only, re-derived each time), not appended to the ingredient list. Same principle as display-only scale-to-N and VISION's "portions-tonight must never write the recipe": **derived / deployment values must not corrupt the portable source.** The test for any feature touching the source stays — *did this add data, or mutate the source to fake data?*
- **Coherence makes a quiet write catastrophic.** Because CODEX is the *single* upstream source, a mutation on an innocuous-looking path (an export button, an autosave) silently propagates to every downstream consumer with no disagreeing file to raise the alarm — exactly "coherence transfers all correctness upstream." The compensating control is to **forbid writes on read paths by rule**, not to trust that a given export "probably won't persist." The library-save path *did* persist it.
- **The lone maker is also the QA — so the real artifact is the test.** This wasn't found by reading code; it was found by the architect **opening the generated XLSX** and seeing salt the screen never showed. *Read (and run) the real downstream artifact before trusting the path that makes it.* The screen and the export disagreeing IS the smoke alarm a coherent system otherwise lacks.
- **The gate's refute-half earns its keep again.** The adversarial review confirmed nutrition was preserved (sodium still estimated read-only) AND surfaced the *same* anti-pattern hiding in a sibling path (the recipe importer), which was then fixed for consistency. Finding the fix is half; proving it complete (no second injector) is the other.


## Securing a coherent app — the XSS class, two review shapes, and the deployed-build oracle (2026-06-13 — CODEX)

Closing an app-wide stored-XSS class in CODEX (a cook-log review finding that turned out to be ~57 unescaped `innerHTML`/`document.write` sinks) produced four lessons that generalize to every HOUSE app:

- **In a sharing/import ecosystem, "trusted local data" expires — re-ask *who can author this string?***. CODEX had a documented "accepted norm": recipe names are typed by the local author, so leave them unescaped. That premise quietly died when **XLSX import** and **site-collection / nomination sharing** made recipes arrive *off-machine*. The same shift that makes the cascade powerful (data flows between apps) widens every app's threat surface. **When a value can cross a machine boundary — import, share, multi-user entry, a downstream fetch — it is untrusted at the render sink regardless of who "owns" the feature.** Retire any "it's our own data" exemption the moment a sharing or import path is added.
- **Escape at the sink, with the right escaper for the *context*.** Wrap the interpolated expression at the point of HTML assembly — never reassign the underlying variable (that would corrupt the stored/exported datum; same read-only discipline as the salt bug and scale-to-N). And the escaper must match the context: a text/`"`-attribute escaper (`& < > "`) is *not* enough inside an inline handler `onclick="fn('VALUE')"` — that single-quoted JS-string-in-a-double-quoted-attribute needs the `'` escaped too (a dedicated `_escJsAttr`). One escaper is not a security policy; context is.
- **Run two review *shapes* — by-region and by-dimension — because each is blind to what the other catches.** A 60-agent sweep that *tiled the file by line range* found most sinks but **under-covered template-literal-heavy helper functions** (`buildOrderListHTML`, `buildMacroPanelHTML`) — they fell between an agent's window and its attention. A second, independent **by-dimension completeness review** (one lens whose only job was "what untrusted text still reaches HTML?") found 7 more. Coverage-by-territory and coverage-by-property miss different things; for anything safety-critical, do both.
- **The deployed build is the oracle, and an empirical payload-scan beats a grep.** Static greps for `.name`/`.note` tokens missed a *derived* variable (`catBadge`) that still carried tainted text; **rendering a malicious payload and scanning the DOM for live `[onerror]` elements caught it.** This is the salt-bug lesson again — *run the real artifact* — applied to security: end an escaping pass by injecting a probe and querying `document.querySelectorAll('[onerror]')`, not by trusting the diff. (Verify via DOM/`eval`: this app's served file never reaches `document_idle`, so screenshots/playwright hang — eval and fetch-the-served-bytes do not.)


## EXPO Phase 3A — routing as data (2026-06-14)

*From EXPO's Phase-3A refactor (the override priority-chain → a profile-driven capability matcher) and the Phase-5 MISE-bridge fix. The sections above are mostly about interface; these are about the engine — but the same grammar drives both: push complexity out of code and into data the architect owns.*

> **EXPO's full routing/engine grammar** — 18 principles incl. provenance, the **recipe↔deployment cleave**, and **wizard-as-conversation** (the friction-free knowledge-extraction model for supervisor edits) — lives in `conc-kitchen-expo/EXPO_DESIGN_PRINCIPLES.md`, with the routing contract in `schemas/ROUTING_MODEL.md` and operational ground-truth in `CONC_OPERATIONS.md`. The four principles below are the cross-HOUSE-relevant distillation; read the EXPO docs before an EXPO engine/edit-surface pass.

- **Routing belongs in a capability profile, not in code.** When logic branches on the *identity* of a thing — site-name literals, an override table keyed by name — ask whether it should branch on a *capability the thing declares.* EXPO's `routeItem()` reading `site_profiles/conc_reno.json` replaced hundreds of `Bloor`/`Rex` literals and branching guards, so "where does this cook?" became a question answered by data the architect edits. The payoff isn't fewer lines — it's that a mode transition (reno→standard, add a site, change a capability) becomes a **profile edit, not a refactor.** Safe ordering for a swap this load-bearing: **shadow** (run the new path silently, prove 0/0/0 parity against the old) → **cutover** (matcher authoritative) → **delete** (remove the legacy layers once nothing reads them).

- **A variation field on the entity beats a parallel override table.** To say "X behaves differently in mode M," put a `renoVariant:{equipment,ovenMin,…}` block *on the base record* — not in a shadow table keyed by name. Three wins: it's co-located with what it varies (one place to read); it survives the upstream sync (the MISE bridge overwrites *sync fields* from CODEX, and a variant block isn't one); and when the mode ends the base record is already correct, so no teardown corrupts it. The shadow table is the cheapest *rollback* during a transition — but the durable home for the knowledge is the entity. (Data-as-product in miniature: encode the constraint as a field, not as logic smeared across a lookup layer.)

- **Before deleting a shadow/reference table, audit what knowledge it encodes.** `RENO_ITEM_OVERRIDES` looked like scaffolding but carried facts derivable nowhere else: *which* `cookSite:Rex` items flip in reno (CODEX library imports must NOT flip — `cookSite:Rex` alone is insufficient, so a blanket flip broke ~182 items), `chainType` lifecycle suppressions, and `rexInputs`/fillings that lived only there. A table that documents "which X belong to category Y" is deletable only after (1) the membership relocates onto the entities (here a `renoFlip:true` marker on the affected base recipes), (2) you enumerate every field its consumers read and confirm each survives in the base store or moves to the entity, and (3) a **stratum-invariant gate** fails loudly if any consumer still reads a now-missing field. Reference tables hold domain knowledge, not just redundancy — audit before you delete.

- **Stack determinism gates — schedule-shape, per-item, and live-soak each see what the others miss.** For a routing/data change, one gate isn't enough: a **schedule-shape** diff (items added/removed/changed) catches regressions that net to zero *items*; a **per-item census** (new-path vs old-path, every item) catches mis-routes that net to zero *shape* change; and a **live-tab soak against the real deployed state** catches what both offline gates are structurally blind to — the MISE bridge overwriting baked values from live CODEX. (That blind spot was not hypothetical: a live soak found CODEX silently zeroing on-menu cook times — Meatloaf/Vegan-Philly oven minutes → 0 — that the offline gate, running embedded data, could never see.) A change that passes only one layer is under-verified. The determinism-domain sibling of the find-then-refute and run-the-real-artifact gates above: measure the shape, the items, *and* the live state.
- **The "variation field beats an override table" scar also hides in hand-written generators — and its tell is a no-op edit.** (2026-07-01, EXPO S5.) A generator that hard-codes a routing field (`addStandardBloorColdPrep` writing `site: SITES.BLOOR`) usurps the entity's declared field exactly as an override table does, one layer downstream. The tell: flip the entity field (`cookSite`) and the output doesn't move — a *schedule-neutral* edit is ambiguous between a **dead scar** (nobody reads the field → delete it) and a **usurped field** (a producer overwrites it → re-enfranchise it by branching the producer on the field). Same green signal, opposite fixes; disambiguate by who-reads / who-overwrites in the *source* before deleting (the artifact oracle can't tell them apart — both values are ignored). And landing that fix reds the gates that encoded the old hard-coded behavior: re-pin them to the new truth, don't loosen them. Full grammar: `conc-kitchen-expo/EXPO_DESIGN_PRINCIPLES.md` #54 (gate rule #53, merge-verify corollary #51). *Point, don't restate.*


## HUB Step 5 — a feature can be silently dead while its code is intact (2026-06-14)

*From HUB governance Step 5: verifying the boot-time `hub_schedule_version.json` check. The version-decision logic was already correct — the discovery was elsewhere, and it generalizes to every single-file HOUSE app.*

- **JS readers can outlive the DOM element they target — and grep says everything's fine.** HUB's stale/error/provenance banner wrote into `#builtTs` from four code sites, but that element had been dropped in a header redesign while the readers were left behind. `getElementById('builtTs')` returned `null`, `_setBanner` hit its `if(!tsEl)return` no-op, and the **whole visible-degradation feature was dead** — no crash, no log. A grep for `builtTs` *looks healthy* (the token is all over the code); only a **runtime DOM check** (`!!document.getElementById('builtTs')`) reveals the broken binding. Where markup and handlers drift independently, verify the *binding at runtime*, not the *reference in source* — the "run the real artifact" rule applied to DOM wiring. Fix the root cause (restore the element), don't paper over the readers.
- **A null-guard that prevents a crash also hides the failure — degrade *visibly*, not just safely.** `if(!tsEl)return` correctly avoided a `TypeError` (never hard-fail ✓) but turned a missing-element bug *silent* — the worst outcome for a board whose job is to warn staff that data is stale. Match the response to the stakes: a missing decorative sink can stay quiet; a missing **safety-signal** sink should leave a trace. "Safe" must not become "invisible."
- **A scoped adversarial review earns its keep on the thing you didn't ask it to check.** The task was "tighten the version-check warns"; five lenses confirmed the decision logic was already correct, but the by-degradation lens surfaced the dead banner as a **blocker bigger than the assigned task.** Pointed at a narrow task and briefed on the *contract* (not just the diff), find-then-verify widens the frame and catches the adjacent, higher-severity bug.


## Hardening a single source + operating multiple sessions (2026-06-18 — DOOR)

*From hardening DOOR's publish path end-to-end (PRs #48-#52), an independent recall-mode review, and untangling a parallel-session clobber. Three carry-forward lessons.*

- **At the single source, *refusing* to publish a malformed output beats publishing it with a warning.** DOOR is upstream of everything; a structurally-broken `menu_current`/`routing_by_meal` doesn't just look wrong, it propagates to EXPO + HUB with no disagreeing file to raise the alarm. So when the preflight finds a *deterministic* structural defect (a missing required day, a fractional count), DOOR now **blocks the publish** instead of shipping it red — and downstream degrades to its **last-good-valid cache** (stale but correct) rather than ingest corruption. This is "coherence transfers correctness upstream" grown teeth. Two guardrails keep it from being reckless: block only on *no-false-positive* structural violations (keep judgment-laden / clinical flags advisory), and **prove the validator passes the real checked-in artifacts before it gates the feed** — a blocking validator becomes load-bearing, so demonstrate its correctness on live data and leave an operator override as the escape hatch.

- **A test can prove the producer while missing what staff see — drive the result through the wrapper.** A "publish goes red on bad data" fix was correct *inside the function under test*, but a wrapper (`publishAndSync`) overwrote it green on the default auto path — and the unit test only called the inner function directly, so it stayed green while the visible bar lied. Find-then-refute caught it; the test couldn't. When a fix's effect is rendered by a *caller* the test never exercises, the test verifies the mechanism, not the user-visible outcome — add a test that drives the value through the wrapper. (A recall-mode review on the same change also surfaced an auth footgun the suite missed — an unsaved token left in the Settings field silently blocked *background* publishing — reinforcing that the harness can be blind to the path that actually fires.)

- **The working tree is a shared mutable resource — one writer at a time, or you clobber.** Two AI sessions editing the same OneDrive repo folder concurrently silently swept one's edits into the other's commit. Recovery: classify hunks by a unique symbol they each touch, split losslessly (`main` + both halves must reconstruct the original byte-for-byte), test each branch alone. Different repos are safe; the hazard is two writers in one working tree — give each concurrent session its own **git worktree** (outside the OneDrive-synced folder) on its own branch. And **verify a parallel session's *report* against the actual tree, not its word**: a handoff that claimed "patch applied, 55/55 passing" had in fact been clobbered into a different commit. The report is a point-in-time claim; the working tree is ground truth — the deployed-build-is-the-oracle rule applied to cross-session handoffs.


## The germ recurs — and is a design test (2026-06-20 — EXPO)

*From EXPO's editing-experience work: Jason recognized that deriving a Decision's "breadth" from the shape of what it targets was "an echo of the EXPO germ mantra." It is — and naming why generalizes across HOUSE. He called it bedrock. (EXPO's full framing: `conc-kitchen-expo/EXPO_KERNEL_VISION.md` "The mantra recurs" + `EXPO_DESIGN_PRINCIPLES.md` #41.)*

- **Each app's founding sentence is fractal — it should hold at every scale, and the rhyme is how you know a small decision is right.** EXPO's germ is *"the menu items tell you what jobs they need."* It recurs: macro (menu → jobs), middle (a supervisor's reasoned fact → the schedule, via the Decision Ledger), micro (a Decision's target → its breadth — already implied by the target's shape, so *derived, not stored*). When the clean answer to a sub-problem turns out to be a re-instance of the germ, you're cutting *with* the grain; when it forces a new stored field or a special case, suspect you're cutting against it. This is the same shape as HOUSE's own germ — *"enter the data once; generate everything downstream."* The recurrence is *convergence of form across scales* — the sibling of the existing "convergence is the evidence an abstraction is right."

- **The mantra, turned to face the schema instead of the schedule, is a working test: *can this be read off what's already declared?*** If yes, **derive** it (a thin reader, never a stored field). If no — if it's genuinely irreducible — **store** it, and only then. This is the rule the scattered HOUSE precedents above are all instances of: *an estimate is not a datum* (the CODEX salt bug — compute read-only, never write back), *routing belongs in a capability profile, not code*, *a variation field on the entity beats a parallel override table*, *portions-tonight must never write the recipe*. All of them are "don't store what the source already implies." (Worked example: a Ledger edit's *breadth* and *temporal* and *site* axes sort under the test — temporal and site are irreducible → stored; breadth is implied by the target → derived. Two stored axes, one reading.)

- **A stored copy of a derivable fact is a second truth that can disagree with the first — the exact drift a single source exists to prevent.** So the test isn't tidiness; it's the structural guard. The cost of getting it wrong is the footgun one level up: two records that fall out of sync, with no disagreeing file to raise the alarm — the direct corollary of "coherence transfers all correctness upstream." Derive-don't-duplicate is how a coherent system keeps the single source single.


## Gating a feature that handles user-authored state — the baseline blind spot (2026-06-20 — EXPO "My Changes")

*From building EXPO's read-only "My Changes" trust surface (a view over the user's edit-ledger) and its three multi-agent reviews. Every real defect — two stored-XSS holes, a stale-fridge phantom, a sleeping rule shown as broken, a silent wrong-shape decode — hid in the same place: **the gap between the inert baseline the gates trust and the populated, adversarial state the feature actually runs in.** One sentence to carry: the green baseline can be green precisely because the feature does nothing yet.*

- **Gate the state the feature exists to operate on — including its hostile form — not the clean baseline.** A feature whose job is to handle user-authored data is *inert* on an empty store, so a schedule-neutrality gate (here `ux_diff` 0/0/0) passes **because it isn't exercising the feature at all** — "green-but-hollow." Real coverage means seeding the store with authored Decisions *and* their adversarial versions (a hostile id, a hostile field-name, a row that moved, a rule that's asleep), then asserting on *that*. Both XSS holes, the fridge bug, and the dormant-shown-as-red were all populated-state-only; none could appear on the baseline the gates ran. The blind spot is structural: when a gate is green *because* the change is inert at rest, it is testing nothing about the change.

- **A read-only / view / preview / export surface needs a *purity* gate, distinct from any output-diff gate.** An output diff (schedule diff, render diff) is structurally blind to a *silent write* that produces no output change — the exact failure mode of a "read-only" view that quietly memoizes into the store or stamps a derived field. The catch is cheap and reusable: snapshot the source (the store + localStorage + a row/record count) before and after the read op, assert **byte-identical**, plus a **rebuild/recompute call-counter of 0**. "Read-only" is a claim; this is the assertion that makes it falsifiable.

- **When you fix a class of bug in a function, sweep its siblings — and re-audit every render sink the moment a store gains an import/share door.** The coherence-review XSS was a *pre-existing* unescaped board-marker two lines above a *new, correctly-escaped* one: escaping the new sink is the cue that its neighbors need the same. And it was reachable only because the edit-ledger had gained an **import path** — which silently turned "our own ids / our own key names" into off-machine, untrusted text at the sink. This is the CODEX stored-XSS lesson (escape at the sink, right escaper for the context; "trusted local data" expires when a sharing/import path is added) confirmed in a second app: **adding an import door to any store re-opens the threat surface of every sink that store feeds — re-audit them.**


## The interface shows known-state in the user's language — most UI bugs are a known≠shown divergence (2026-06-21 — cross-HOUSE)

*From EXPO's v9.37 UX sweep. It arrived as two unrelated-seeming complaints — "the trust surface lies" and "the edit panel is cluttered" — that turned out to be one duty failing in two directions. The engineering-grammar form lives in `conc-kitchen-expo/EXPO_DESIGN_PRINCIPLES.md` #46–#48; the lodestar form in that repo's `EXPO_KERNEL_VISION.md` ("the interface is the other half of the kernel — known-state, shown faithfully"). This is the cross-HOUSE distillation — point at the EXPO docs before an EXPO edit-surface pass; don't restate them.*

- **Every HOUSE app is an engine that *knows* and a surface that *shows* — and the surface has nothing of its own to say.** DOOR knows a resident's routing and allergens; EXPO knows a dish cooks eight days ahead; HUB knows what's due; MISE knows an allergen. The surface's only job is to reflect what the engine already knows back to the human — faithfully, and in the human's language. When it's doing that job it's a clear window onto the truth — which is exactly what "the system recedes into the work" means (the telos at the top of this doc). This is the kernel seen from the other side: the schedule/output is the *fixpoint of every asserted truth, reconciled*; the interface is that fixpoint *shown*. Engine half and interface half are the same idea from two sides.

- **So in a coherent, single-source system most interface defects are NOT missing features — they are a gap between known-state and shown-state.** The engine knew the truth and the surface presented something else. Two failure modes: **unfaithful** — the shown thing is *false* relative to known-state (EXPO's audit that *knew* an edit applied but *showed* "nothing matched"); and **illegible** — the shown thing is *true but in the engine's jargon* (a panel that *knew* the cold-chain consequence but *showed* an oven-minute spinner). Same duty, same cause: the surface was *plumbing the engine's internal representation to the screen* instead of *deriving a human view from known-state*.

- **The cure is the founding principle, one layer up: derive what is shown from what is known, fabricate nothing, and say it in the domain's nouns.** A zero-fill or a false status is the patched-output lie in the display layer — a value that was never asserted, presented as if it were (the salt-bug / derive-don't-duplicate rule pointed at the screen). And "faithfully" carries a second clause — *in the user's language*: domain nouns ("cooked ahead · cold round-trip"), not field names ("oven-min"). A surface that adds a truth of its own (a fabricated zero, a false "nothing matched", a raw id) has stopped being a window.

- **The transferable diagnostic — carry this into every app:** when a screen feels wrong, do **not** ask "what feature is missing?" Ask **"what does the system already know that this view is hiding, distorting, or showing in its own jargon instead of the user's?"** That question finds the bug *and* predicts the next one — it's wherever a surface shows internals instead of a translation of the truth. **DOOR is the highest-stakes place to ask it:** a routing / compliance / allergen indicator that diverges from a resident's actual record is the *unfaithful* failure with food-safety consequences — the display-layer sibling of the upstream "refuse to publish a malformed output" rule (2026-06-18, DOOR).

- **Validated across HOUSE the day it was written (2026-06-21).** A by-app diagnostic sweep asking exactly that question surfaced the *same shape* — a display/export surface reaching past the engine to a raw, frozen, or zero-filled value instead of re-deriving the truth the engine already owns — independently in three apps built at different times: **DOOR** (the red anaphylactic banner re-scrapes raw resident tags instead of reusing the conflict enforcer's predicate, and can even render an empty `()` when the sole trigger is `GF`), **HUB** (schedule freshness is version-*equality*, so a stale-but-served board reads "current"), and **MISE** (the allergen feed writes `entry.allergens || []`, flattening *never-verified* into *analyzed-clean*). Three independent instances of one shape is the convergence-of-scars evidence that the lens is real, not a frame imposed after the fact (the test EXPO names in `EXPO_DESIGN_PRINCIPLES.md` #25). The per-app punch-lists live in each repo's `KNOWN_VS_SHOWN_FINDINGS.md`; they convert into owner-lessons as each fix ships.


## "Inert now" is not "safe" — review a diff against the roadmap, not just its current readers (2026-07-10 — EXPO "My Changes" Stage 1)

*From the Changes-acceptance UX build (EXPO PR #165). The engineering-grammar form of the gate-discipline half lives in `conc-kitchen-expo/EXPO_DESIGN_PRINCIPLES.md` #55–#56; this is the cross-HOUSE distillation — point at those before an EXPO gate pass, don't restate them.*

- **A change to a shared structure can be perfectly correct against every *current* reader and still be a landmine for a *planned* one — and "schedule-neutral / all-gates-green" cannot see it.** The whole-PR architect review caught a stale/circular value in a decision field (`supersededBy`) with **zero current readers**: every gate was green, behavior was correct, snapshot round-trips were fine — *because nothing read the corrupted part yet*. But the next planned slice derives archive membership from exactly that field. The fix was one line, folded now; the point is that a diff-scoped or gates-only review would have waved it through. **When a change mutates a structure future work will consume, review it against the roadmap, not only against today's call sites** — the integrity of the data matters before anyone reads it. (This is the *temporal* sibling of the baseline blind spot above: there the gate was green because the feature was inert *at rest*; here the bug was invisible because its consequence stays inert *until a later slice ships*.)

- **The enforcement blind spot — a corollary of "a feature can be silently dead while its code is intact" (HUB Step 5), one layer down.** A *gate* that exists, passes locally, and is not in the CI runner's list enforces nothing while reading as coverage in the tree — false confidence that review found only by asking "does every gate this slice leans on actually *run* in the required job?" (EXPO's `baseline_accept_gate` had been green-locally-only, unenforced, for weeks.) Same shape as a dead feature with live-looking code: check reachability of the *enforcement*, not just presence of the test file.

- **Two process notes that earned their keep this build.** (1) *Mutation testing beats "the test passes" for proving a gate is adequate* — an independent reviewer who breaks the code and confirms the gate reddens catches a gate that's testing nothing (e.g. a human-readable source-scan matching a *comment*) in a way a passing run never will; reach for it on anything safety-adjacent. (2) *Scale review intensity to stakes* — a single skeptic for chrome/display, two lenses for anything touching data semantics, and a roadmap-aware architect pass for the whole PR each caught a *different* bug class at a different depth (a focus regression, a CI-enforcement gap, a latent future-landmine). One review shape would have missed two of the three.


## The only boot that matters is the returning-user boot — test from populated state (2026-07-30 — EXPO boot TDZ)

*From the v9.49.28 boot crash: opening EXPO showed a blank board because a module-parse-time custom-recipe merge read `scheduleMode` (a `let` declared ~25,000 lines below it) in its temporal dead zone and threw, aborting the whole script. It only triggered when `pp_custom_recipes` held a recipe carrying `productionFacts`. This is a fresh instance of the 2026-06-20 "baseline blind spot" above, now on the **boot** path; the full record + staged fix is `conc-kitchen-expo/EXPO_BOOT_TDZ_FIX_AND_HARDENING_PLAN_2026-07-29.md`. Point at it before an EXPO boot-path change; don't restate.*

- **A long-lived single-operator app never does the one boot its whole test suite covers — the clean-install boot.** Every EXPO gate clears localStorage and boots empty, so the suite validated a boot that only a brand-new browser ever performs. The architect's real boot carries years of authored state (46 decisions, custom recipes, overrides), and the crash lived exactly there: the deployed app booted fine for everyone with an empty store — and for weeks in CI — while the returning user hit a blank board. "Green because the feature is inert at rest" (2026-06-20), applied to boot: **green because the store is empty at boot.** The durable guard is a **populated-state boot-smoke** — boot against a synthetic populated fixture and assert the primary artifact (the schedule) actually materializes. It catches a state-dependent boot failure regardless of *mechanism*, where a source-position gate only pins one declaration.

- **A boot-smoke's fixture must carry the state in the form that actually triggers the path — an inert-shaped seed proves nothing.** The crash only fires for a custom recipe whose facts *pass* the compiler and reach the site-resolution read; a recipe with no/invalid `productionFacts` early-returns before that line, so a fixture seeded with the inert form boots clean on the *broken* code and the gate is falsely green. Authored-to-fail is not "seed some state" — it is "seed the state that reproduces the failure, and prove red against the pre-fix build." (Here: proven locally — pre-fix 4-fail catching `Cannot access 'scheduleMode' before initialization`, post-fix 6-pass.) This is the hostile-state clause of the baseline blind spot, pointed at boot.

- **In a large single-file app, source declaration order is a load-bearing contract that nothing enforces.** Parse-time code (data-merge IIFEs, boot-time migrations) runs top-to-bottom during script evaluation; any such block that reads a `let`/`const` declared physically later is a latent TDZ crash that aborts the *entire* script — no error boundary, blank page. Two traps worth carrying: a `typeof x === 'function'` guard checks the *function* exists, not that the binding it reads is initialized (a false safeguard — it was the exact crash frame here); and `typeof` on a `let`/`const` in its TDZ **throws too**, so it can't guard the binding either. The fix is initialization order (declare shared runtime state above its earliest parse-time reader) — the derive/declare-order sibling of "single source, kept single."

## Shrink the ceremony, never the boundary — locate the real enforcement first (2026-08-11 — CODEX recipe-flow simplification)

*From the S0–S6 line that gave dish-rename, two shelves, one-tap Library adds, edit-never-demotes, seed-merge honesty, and the Release Queue — ending in a Jason-ruled removal of a publish blocker. Full record: `conc-recipe-hub/docs/CODEX_RECIPE_FLOW_SIMPLIFICATION_CLOSEOUT_2026-08-11.md`. Sharpens "match the ceremony to the stakes" (#2) with where the boundary actually lives.*

- **Ceremony accretes next to a safety boundary and gets mistaken for it — before you defend OR remove a friction, name where the enforcement actually lives.** CODEX's felt "safety" (four browse tabs, a submit step, curator gates, a promote ceremony, a feed-size publish blocker) was *not* what keeps a bad recipe off a plating sheet — **publish authority** (a non-seed record is `publishAuthorized:false` by construction), the per-record publish-dry-run blockers, the GitHub token, and the re-bless ritual are. Once the real net is *named*, the surrounding ceremony is free to cut: the whole line shrank the friction to one tap while the boundary never moved, each slice proving it (feed-byte-neutral + a gate that the authorization checks still fire). The failure of skipping this audit is bilateral — you either defend friction that protects nothing, or you delete a guard that *is* the net. **Proximity to the boundary is not membership in it.**

- **The kitchen unable to work is a bigger, likelier harm than a smoothable data imperfection — a guard earns its *block* only when being-wrong is catastrophic, not when it's tidy.** Jason's ruling, worth keeping verbatim: *"minimize friction… I can't see a scenario where a feed size change will be catastrophic… the biggest problem is the kitchen not being able to do what it needs to do — a schedule blocked by some arbitrary check we offhandedly decided was important due to perfectionism."* The operating discriminator on top of #2 — three tests to *pull* a guard: (a) it fires on normal, approved operations (cry-wolf), (b) a stronger, non-redundant net already covers the real risk, (c) the cost of it being wrong is something the kitchen absorbs, not a safety event. All three held for the record-count blocker; none held for the per-record authority checks — so one went and the others stayed. "Trust the kitchen to smooth jagged edges" is a design input, not a concession.

- **A check whose "expected" value is a hand-frozen snapshot rots into a false-alarm generator — and a guard that cries wolf spends the credibility of the guards that matter.** `CODEX_FEED_BASELINE` froze the feed sizes (224/131) on a capture date; the feeds legitimately grew to 240/240 and the check hard-blocked publishing for weeks with nothing wrong, because a frozen constant cannot tell *approved growth* from *an accident* — it fires on both and must be hand-reset forever. Same shape as HUB's freshness incident (two version numbers sitting in memory that nobody compared — see the HUB CLAUDE.md, 2026-07-27) and its deliberately-*generous* 14-day stale threshold (tight thresholds cry wolf weekly and get tuned out). **If a check's expected value is a snapshot someone must remember to update, it will drift — derive it from a live source of truth, demote it from blocker to warning, or delete it.**

- **Before treating the presence of a field as a provenance signal, verify which code paths actually write it — the obvious signal is often stamped by machinery you forgot about.** The seed-merge honesty fix needed "is this production record a pristine seed copy, or locally edited?" The obvious answer — *does it have `history`?* — was a booby-trap: the boot migration stamps a `created` history entry (and an empty `cookLog`) onto **every** record, so "has history" means nothing. The correct discriminator keys only on artifacts that *exclusively* the intended action writes (`contentFingerprint`, a `revision_approved` history action, a destination receipt, `publishAuthority`), confirmed empirically by grepping the writers. The adversarial-review **P1** this surfaced was food-safety: an *approved revision* — a real, common state the first draft's signal missed — would have been silently clobbered back to stale seed content on an unrelated release. **A provenance discriminator must enumerate every real state the field can hold and rest only on writes you have verified.** (Same line, intake corollary — "trusted local data expires" (§XSS) grown a build rule: at an import boundary *rebuild* the record from an explicit content whitelist rather than spreading the incoming object; untrusted input must never become a trusted record by inheritance. And pin a currently-inert defensive strip with a **source-scan**, not a runtime assertion that would pass vacuously whether the strip is present or not.)

## A watchdog must not inherit the decay it polices — and the deployed surface is its own fact (2026-08-16 — the proven-seams verifier)

*From building `HOUSE_PROVEN_SEAMS.md` + `tests/proven_seams_gate.mjs` + `seams-gate.yml` (house PRs #11/#12): the registry's CI verifier could not check out four siblings and went green only on the third run — each red a measurement, not a setback. The registry owns the seam table itself; these are the build's transferable lessons.*

- **An anti-decay mechanism must not itself carry a decaying dependency — audit the watchdog for the very classes it polices.** The verifier's CI couldn't read the private sibling repos; the reflex fix (a cross-repo PAT stored as a secret) would have planted a silently-expiring credential — registry row 4's exact class — inside the thing built to catch decay, converting next year's "registry drift" reds into "the watchdog's token died" reds. The credential-free path already existed: the public Pages plane the apps themselves trust to read each other. When a monitor needs an input, prefer the acquisition path that *cannot* expire — and let the monitor's first ports be into itself (its loud-flag step and `?t=` fetch bust here were row-10/row-2 ports, cited).

- **"Served on Pages" is a claim about the deploy artifact, not the repo tree — a curated deploy silently breaks filename equivalence.** Three facts nobody had recorded, all surfaced by the verifier's first real fetches: EXPO/HUB/MISE are **private** repos with public Pages, PROOF is private with **no Pages site at all**, and HUB's FORK-5 `deploy.yml` ships the app **as `index.html`** — the repo filename `CONC_Production_Hub.html` has 404'd on Pages since 2026-07-27 (any full-filename bookmark died that day, and HUB's own CLAUDE.md still described the old branch-deploy layout — doc drift found by a gate, corrected same day). Before asserting anything about a served file, check *which kind of deploy* built it: branch-deploy serves the tree; a curated `_site/` serves only what the workflow copied, under the names it chose.

- **When your environment can't reproduce CI's, run the first execution supervised instead of faking a pre-verification.** The cloud container's egress proxy blocks `github.io` outright, so the Pages-mode fetch path was untestable locally. The honest sequence: prove everything provable locally (git mode green, authored-to-fail receipts for every failure class, the no-vacuous-green floor), then ship with a watcher armed and read each CI red as a probe result (run 1: repo visibility; run 2: HUB's curated layout + PROOF's absence; run 3: green). This is the known "CI is the first real execution" hazard used *deliberately, with the author in the loop* — acceptable exactly when the local gap is environmental, every local receipt already ran, and someone is watching the run rather than walking away.


## A receipt built for one surface leaks verbatim into another — known≠shown across two surfaces (2026-08-19 — CODEX recipe-print)

*From the recipe-print refinement (CODEX PR #88, P1–P7 + P5): printed/exported recipe titles mutated with edit state (`Chakalaka — Working recipe · 170 portions · based on Chakalaka v1` on every XLSX sheet; a "date printed" was all Jason asked for). This converts CODEX's print entries in `conc-recipe-hub/docs/archive/KNOWN_VS_SHOWN_FINDINGS.md` into owner-lessons — the conversion the 2026-06-21 section promised. Full record: `conc-recipe-hub/docs/archive/CODEX_RECIPE_PRINT_REFINEMENT_ACTION_PLAN_2026-08-19.md`; point, don't restate.*

- **Known≠shown has a second axis — not only engine-vs-surface, but surface-A's rendered string reused on surface-B whose *reader* differs.** The mutating title wasn't fabricated data and wasn't the engine lying: it was the **authoring screen's** receipt (`outputReceipt` — which base, which version, what save-state, exactly what the author at the workbench needs) concatenated **verbatim into the print/export title**, where the reader is a cook mid-service. The fact was true and faithfully shown — *for the wrong reader.* "Shown faithfully in the user's language" is meaningless until you ask **which user, at which moment**: a string that is a precise instrument for reader A is jargon and noise for reader B. One surface piping another surface's *rendered presentation* through — instead of re-deriving from known-state — is the same class as an engine-jargon leak, one layer over.

- **The cure is the founding principle again: re-derive a fresh view for THIS reader from known-state; never forward another surface's presentation.** The fix added no data — same known-state (base name, version, working-vs-base portions, operational-review counts) re-derived into the cook's view: the clean dish name as the H1, everything else demoted to one small sub-line **in kitchen nouns, only when it says something** (a scale note, a needs-check note), plus a labelled print date. Stored identity untouched (derive-don't-store, #41): a derived record still *keys* as `Beef Stew - Service copy` but *prints* `Beef Stew` with a disambiguator sub-line so two records can't print indistinguishable sheets. The screen keeps its full receipt; the paper gets the cook's translation. **A print/export boundary is its own surface with its own reader — owe it a derived view, not a copy of the authoring receipt.**

- **The print boundary is where you decide what a cook *acts on* — so it inherits the food-safety clauses, not just the tidiness one.** "Say it in the domain's nouns" sharpened, on paper, into two safety rules. (1) Flag only what the reader must act on: a *scaled* sheet carrying a silently-unscaled quantity (a row whose amount wouldn't parse, so it printed its base value amid scaled ones) earns a paper "N items not rescaled — check quantities"; an unscaled finished recipe stays clean — no cry-wolf. (2) **Never print more certainty than the engine has**: a legacy placeholder `allergens:['None']` must read *"Not verified — check before service"*, never a green "clean" and never a red "Contains: None" — the display-layer sibling of *an estimate is not a datum* (the salt bug), pointed at allergens. A real allergen is never quieted; the fix only ever moves a placeholder toward *more* caution.

- **A latent presentation leak activates the moment the surface becomes reachable — the reachability sibling of "silently dead while the code is intact" (HUB Step 5).** The authoring receipt had bled into print harmlessly for weeks *because the cook's read-view carried no print buttons*; July's N7 and August's D3 put Print / HACCP / XLSX on the surface cooks actually use, and the same unchanged string was suddenly on every cook's paper. Nothing about the leak changed — its **audience** did. When you add an entry point to an existing render path, re-ask the known≠shown question for the reader who just arrived: a view faithful enough for yesterday's audience can be wrong for today's.

## A migrate-everything program eats its own gate-controls — and the outliers are findings, not forced reshapes (2026-08-25 — EXPO production-archetype line B3)

*From the production-archetype line's cold-advance family — the biggest heuristic-decomposer family, migrated to a declared shape vocabulary provenance-only across three slices (EXPO B3.1 faithfulness fix → B3.2 canary #279 → B3.3 10-dish batch #280). The mechanism (the per-shape faithfulness restore, the two-halves gate proof, ux_diff's nested-key masking) lives in `conc-kitchen-expo/EXPO_PRODUCTION_ARCHETYPE_ACTION_PLAN_2026-08-23.md` — point, don't restate. This is the cross-HOUSE distillation; it sharpens "A watchdog must not inherit the decay it polices" (2026-08-16) and the mutation-testing note (2026-07-10).*

- **A gate proves it discriminates by asserting a *control* stays unaffected ("dish X is NOT migrated / stays legacy") — but a migration whose whole telos is to convert every X is a scheduled fuse under that control.** Every family cutover in this line silently broke an earlier gate whose "stays legacy" control was the dish the new slice now declares (A3.3's shared fixture; B3.2's `Butter Chicken`; then B3.3 fusing *four* of B3.1's fixtures at once). Two failure modes, and the quiet one is worse: the control **reddens** (caught — re-point it), or the gate's before/after collapses to migrated-vs-migrated and goes **green proving nothing** (vacated). Three rules that held: (1) prefer a control that is *permanently out of scope* (here a vendor dish ruled EXCLUDE) over a "not-yet-migrated" one — the latter is a fuse with a due date; (2) re-pointing to green is **not enough — mutation-test that the gate still reddens on a real defect**, because a vacated gate is more dangerous than a red one (this is the 2026-07-10 mutation-testing note given a precise trigger: *after re-pointing any fused control*); (3) name the *last surviving in-scope* fixture in the gate file itself, so the next session doesn't declare it and silently vacate the coverage. This is the sibling of "A watchdog must not inherit the decay it polices" (2026-08-16): there a monitor's *dependency* decays; here a gate's *control* is consumed by the very program the gate guards.

- **Migrate the clean subset behind a per-item measurement; the dishes that drift are surfaced findings, not outliers forced through to hit a round number.** No family was declared blind. Each cutover first *measured* every candidate's real before/after delta — a probe plus a **full-nesting deep-diff**, because the cheap neutrality gate's own serializer masks nested fields (a top-level-key replacer hid a whole nested blob earlier in this same line; know what your diff cannot see) — and declared only the provably-neutral ones. The dishes that genuinely reshape were **HELD as named board-vs-reality findings**, each carrying its reason and the ruling it waits on (a shared-base pull-off; a category flip the compiler forces downstream), never smuggled into the byte-neutral batch to make "12 of 12." The migration tool's real product is *exactly where the old heuristic guessed wrong*, so an outlier is a question for the architect, not a silent reshape: **"10 of 12 clean, 2 held loud" beats "12 forced"** — the two held are knowledge; the two forced would be debt hidden inside a green batch. Corollary for the clean-vs-drift discriminator: gate it on a *verified* property of the item (here the seed archetype), never a guess — the same "enumerate every real state, rest only on writes you have verified" rule the provenance work learned (2026-08-11).

## No Second Home — a fact has one home, owned by what it's about; every copy that can disagree, intra-app or per-device, is a second home (2026-08-31 — EXPO production-logistics SSOT)

*From a design pass with Jason on EXPO's equipment fact — scattered across writers (a CODEX feed sync, a RECIPE_DB scalar, a device SET Decision, and for migrated dishes the declared facts) with no reader-of-record — which he rightly called counter to the whole project. Named so it can be a lens for code audits in any app. Full design + the DOOR/CODEX/EXPO ownership model + the smallest-first moves: `conc-kitchen-expo/EXPO_LOGISTICS_SSOT_DESIGN_2026-08-31.md` — point, don't restate. **This EXTENDS "The germ recurs" (2026-06-20) — that section owns the intra-app base (`can this be read off what's already declared?`; `a stored copy of a derivable fact is a second truth that can disagree`), and #41/#47 own it at the EXPO/logic level; read them first, they are not restated here.** What is new, and the only reason this earns a name rather than folding in: it (1) names the **owner** — by what the fact is *about* — and applies the test **across apps** (DOOR/CODEX/EXPO), (2) extends it **across devices/operators** (a private per-device copy is a second home too — invisible at one operator, the bug at two), and (3) states a portable **audit question**. **⚠ The name is a proposal; Jason's to confirm or rename.***

- **A fact has exactly ONE home, and its home is owned by whoever the fact is really *about* — every other appearance is a pure derivation or a read, never a second store.** The two failure modes are the same word twice — *a second home*, one at each scale: the **intra-app duplicate** (the case "The germ recurs" already owns — for EXPO's equipment fact, the genuine independent writers are a CODEX feed sync, the RECIPE_DB scalar, an optional device SET Decision, and — only for a migrated dish — the declared `productionFacts` from which the scalar derives one-way; not the six the first cut miscounted, since `_DEFAULTS` and the board string are derivations, not homes) and the **per-device private copy** (the new scale: a supervisor's correction lives in *that laptop's* `pp_ledger`, invisible to another supervisor's EXPO — fine at one operator, the bug the day a second starts). One fiction at two scales — which is why the fix is one principle, not two features. Ownership follows **aboutness**: run the owner-question backward — *what is the fact about?* — and it sorts (in this ecosystem: DOOR owns demand + allergen *application*; CODEX owns the recipe guide + allergen *data*; EXPO owns production *logistics* — consult the current ownership ruling in `conc-kitchen-expo/EXPO_LOGISTICS_SSOT_DESIGN_2026-08-31.md` §2 for hold facts, alongside cook day, transport, chain, site, equipment-**as-scheduling-resource**, concurrency). Two traps the split exposes: (a) the equipment case resolves the moment you split it — *"this dish bakes ~60 min"* is a **guide** fact (CODEX's); *"the oven is a resource this cook competes for"* is a **scheduling** fact (EXPO's, derived) — one home each; (b) distinguish the *authored ceiling* from the *derived actual hold*, and preserve the safety rail rather than raising it automatically to make a schedule fit. The original CODEX-ceiling allocation in this insight was superseded by Jason's August 31 ruling in the linked owner; this lesson points there instead of maintaining a competing ownership rule. Aboutness is the discriminator, and food-safety is where mis-assigning it bites.

- **The audit-lens form (portable to any app): for a fact, ask *where does it live · who owns it (by what it's about) · who keeps a copy — intra-app or per-device — that can silently disagree.*** Every copy that is not a pure derivation of the one home is a second truth waiting to drift. Point it at a field and it indicts the same defect wherever it hides: a scalar written by three code paths *and* overwritten by a feed sync; a device-local store that isolates one operator's truth; a "logistics" value duplicated across the projection defaults and a compiled resource. The cure is always the same shape — name the one home (its owner), delete or convert every other appearance to a read-through, and route a correction *to the home*, not into a private override. Jason's user-facing corollary, worth keeping verbatim: **"Changes are changes"** — a supervisor's correction is one uniform act at the fact's home, seen by every EXPO immediately; permanence and reach are *derived blast radius* (the Kernel), never a tier the user picks. A tool where "it lives on this laptop" is possible is a tool that will disagree with itself the moment a second person uses it.

- **One home maximizes coherence, so it maximizes the load on that home — the principle is only safe WITH the compensating controls a single source structurally requires ("Coherence is the load, not the virtue," 2026-06-08).** Consolidating to one home is not free: it transfers all the correctness burden onto the home and the write that reaches it. So the governance travels with the consolidation — an **upstream/generated home is never hand-written** (a correction that is really about a *different* owner's fact — the dish, the recipe method, the allergen — is a *reviewed handoff* into that owner's authoring flow, never a silent cross-repo write; the `menu_reno.json`/`routing_by_meal.json` footgun, generalized); **an estimate is never quietly written as a datum** (the salt bug — a quiet write to a coherent source is catastrophic precisely because no disagreeing copy is left to alarm); and **irreversible-shared gets caution while reversible-local runs free** ("Separate the irreversible from the reversible"). The move that consolidates and the controls that govern the consolidated home are one design act — do them together, or the audit lens turns a scattered-but-survivable mess into a single point of undefended catastrophe.

## Reviewing a distributed feature — the stub is the blind spot, and coverage is not correctness (2026-09-10 — EXPO shared state)

*From the independent architect review that closed EXPO's shared-state line (D0–D3: supervisors on different devices exchanging reviewed production decisions through GitHub). Every slice had two review lenses and an authored-to-fail gate; every receipt's numbers held on re-run; and the feature was still not safe to turn on. Both serious defects lived in the seam between the app and the world outside it. Cross-HOUSE because every app publishes through the same seam: GitHub Pages reads, Git API writes.*

- **A stub of the outside world must model how the real one differs from the happy shape.** EXPO read its shared base from the Pages CDN and committed against the Git ref. The fake transport in the gates served reads that were always consistent with the ref, so a "retry merges the concurrent change" case was green while the real failure — Pages lags a commit by minutes, so a stale read is followed by a *successful* write with no conflict signal — was unexpressible. When a gate stubs a store, a CDN, another app's feed, or a clock, list what the real thing does that the stub does not (lag, eventual consistency, a second writer, partial failure) and pose one case per difference. DOOR/HUB/CODEX all read their siblings through Pages and write through the API; the same lag applies to every cross-app freshness claim. *(EXPO principle #57.)*

- **Per-slice review verifies the code that was written; a whole-line pass from the user's seat finds the scenario nobody wrote.** Neither lens on any slice asked "a device that booted yesterday, with no local edits, presses Publish today — what reaches the staff floor?" The gate that looked like the end-to-end proof only exercised the case with a local edit present. Correctness was verified everywhere and coverage nowhere. At the end of a line, walk the ruled outcomes as operator scenarios and ask which gate poses *that*; a missing scenario weighs the same as a wrong line. *(EXPO #58; sharpens the 2026-06-20 "baseline blind spot".)*

- **A lean that decides what the system protects needs its kitchen consequence written before it is ruled.** "Release-relevant = the authorable set" read as engineering detail and was approved; it meant only edits the operator had marked *baseline* were checked by the hard publish gate, so an ordinary board drag bypassed it. One sentence — "in the kitchen this means <who> doing <what> will now <be stopped / not be stopped>" — turns a hidden policy into a visible decision. *(EXPO #59.)*

- **Activation of a multi-device feature is an operational fact, not a code fact.** New client code cannot constrain a device still running the old copy, and a per-device on-switch that lives in browser storage silently reverts when someone clears site data. The protection is a *written* publisher inventory with dates, a deployed default rather than a per-device flag, and a rehearsal against a non-production store with two real devices — none of which a gate can substitute for.

## Two computers, one plan — the newer change wins, and a save file is not the computer (2026-10-06 — EXPO sweep 4, DOOR overlay)

*From the October clean-up that brought Jason's two EXPO computers to the same board (they differed by 41 jobs) and the DOOR menu fix where one meal flipped Parsnip ⇄ Seasonal Vegetables five times. This builds on "No Second Home" (2026-08-31), which says a per-device copy is a second home. This section adds what to do while one still exists. Records: `conc-kitchen-expo/EXPO_SWEEP4_2026-10-06.md`, `EXPO_CLEAN_SLATE_2026-10-02.md`; DOOR `CLAUDE.md` 2026-09-24/25.*

- **"This computer's copy always wins" turns into the two computers disagreeing as soon as someone else changes the same thing.** We hit it three times in a month. DOOR's menu overlay let the local copy of a day win, so two devices took turns overwriting each other. EXPO kept a computer's July copy of a change after a colleague updated it and published. EXPO also let a computer's old local unpin outrank a pin shared since. Each fix had the same shape: a local copy wins only when it is the newer edit. When the shared plan holds a different latest value for the same thing, the older local copy steps aside, with a notice and one Undo. A change that was never shared still asks, never quietly loses. If a rule settles a local-vs-shared conflict without asking which edit came later, it is the bug waiting for a second user.

- **Prove two computers agree by comparing their boards job for job, built from each computer's real save.** Comparing which changes each computer holds does not show it. The boards differed by 41 jobs. The test that settled it boots both saves against the same menu and shared plan, publishes from one and reloads the other, then compares the two boards. A count of matching changes would have hidden a stale pin, an alias kept on one computer only, or an older copy outranking the shared plan.

- **A save file does not capture everything the computer remembers.** Some answers live only in the browser, outside the snapshot. Examples are the dishes where Jason chose "keep this computer's day" and the receipts that say a tidy already ran. Replayed from the save alone, Jason's board showed Publish held for three dishes, and a tidy re-ran with different results. Neither would happen on his real computer. When checking a computer from its save, list those remembered answers and either put them back into the test or say plainly what the result depends on. Never report "Publish will be held" or "all clear" from a replay without that caveat. (Built the same day: an EXPO save now carries those keys in `state.deviceState`, as a record only — seed them from it to replay a save as its computer. `conc-kitchen-expo/CLAUDE.md`, 2026-10-06.)

- **Clean up a person's saved changes with a one-time, named, receipted tidy, never a general rule that guesses.** Each tidy named every change by id and its last-saved version, and skipped anything edited since. It never published, wrote a receipt, and offered one Undo for the whole run. It also waited for the shared plan before touching anything that depended on it. Four tidies ran across two computers without putting away a change the person still wanted. Jason could trust them because they were narrow and could be undone, not because they were clever.

## A rule kept in each reader gets missed in one, and a confirmation that never changes stops being read (2026-10-16 to 10-18 — EXPO's old Lansdowne values, the guard, the Publish dialog)

*From three EXPO changes in a row: the old Lansdowne values that gave the kitchen computers a different board from a wiped computer (PR #499), the guard that came out of it (#500), and the Publish dialog Jason called plumbing (#501). This builds on "Two computers, one plan" (2026-10-06) and "known≠shown" (2026-06-21) and doesn't restate them. Records: `conc-kitchen-expo/EXPO_V8_ONE_COMPUTER_FACTS_AUDIT_2026-10-07.md` § "Missed: the migrated LAN patches" and § "The guard"; `conc-kitchen-expo/CLAUDE.md` Recent, 2026-10-16 to 10-18.*

- **Two computers that agree can both be wrong. The computer with nothing on it is the reference.** Both kitchen computers carried old Lansdowne recipe values from the June migration (14 on one, 13 on the other). The values were never shared, but they reached both boards, so the two kitchen computers mostly agreed with each other and both differed from a computer built from the shared plan alone. It only showed when Jason's home computer lost its site data. Comparing the two real computers, the 2026-10-06 test, can't catch a private value they both hold. Add the third case every time: a fresh computer with only the shared plan, booted next to each real save and compared card for card. Whatever differs is something only that computer has. EXPO's `lan_patch_inert_gate` does this for the work computer, the home computer and a wiped one.

- **A rule that something never reaches the board needs one definition that every reader uses, and a check that compares the two sides.** The Lansdowne values were meant to be inert. The step that builds the recipe table and the share filter both skipped them; the step that applies saved values to the cards didn't. Each place had its own copy of the rule, and one copy was missing. The fix was one test (`_localDecisionInert`) that every reader and the share filter call, plus a guard (`_boardChangesNotShared`) that lists any change that reaches the board but isn't shared, as a row in What the board needs. The guard is empty today; it is there for the next reader someone adds or the next time the share filter narrows. For any rule of the form "X never reaches Y", in any HOUSE app, ask two questions: is it written once, and is there a check that compares what reaches Y with what is allowed to?

- **A confirmation that says the same thing every time teaches people to stop reading it.** The old Publish dialog said "Check the shared plan and add any of your changes that haven't already been shared. · The board goes to the staff floor (HUB)" on every Publish. Jason: "it feels like plumbing and doesn't clearly relate to the specific circumstances of every publish." It described how publishing works instead of what this Publish would do, though EXPO could work that out: a known≠shown failure in a confirmation. The new dialog is built from the real difference: it names the HUB cards that change ("Wk2 WED · Refried Beans (Rex): 🔥30 → 🔥60"), then the changes it shares. Checked against Jason's own publishes, the Oct 16 → Oct 17 board read as exactly the four cards the recipe-value fix changed. Three rules made it work:
  - compare with the destination as it is now, from its source of truth (HUB's file at `main` through the Git API, not the Pages copy and not this computer's memory of its last publish);
  - when nothing will change, say so and make the quiet choice the easy one (Close / Publish anyway);
  - the check never holds the action: the dialog opens at once and fills in when the read lands, and an unreadable destination says "Couldn't check" while Publish still works.

  DOOR's publish confirmations are the next place to apply it.

## The bug lives where two real feeds meet — test with both, early (2026-11-08 — EXPO #565, recipe identity)

EXPO #565 bound scheduled work to exact recipe IDs. Its seven new gates, its baseline migration and two independent reviews all passed, on synthetic fixtures. The first run of the one gate that boots real kitchen saves with DOOR's live menu **and** CODEX's feed together found two real bugs straight away:

- **A deliberate refusal read as an absence.** EXPO keeps the menu's own recipe when DOOR links an unreviewed CODEX copy (#503). That refusal returns "no key", the same as a missing ID, and #565 branched on "no key". So nearly every vegan alternate became "doesn't resolve to a known dish": the work computer's "What the board needs" went from 1 row to 47, and shared moves came loose. Neither feed alone shows it; it takes DOOR's links meeting CODEX's records.
- **A complete-looking empty value overwrote a real one.** A full set of zero cook times from CODEX replaced EXPO's values, and three marinades lost their hands-on minutes. A fixture with tidy numbers never triggers it.

**The lessons:**

- For any change to identity, merging or matching between apps, run the real-data cross-feed check (EXPO's `saved_changes_attached`) on the first build, not at the end.
- Branch on *why* something came back empty, never just on whether it is empty.
- An empty value from a feed never replaces a filled one.
- "All my gates pass" is a statement about the fixtures. The question to ask is which real inputs those fixtures stand in for, and whether any gate feeds them in together.

## A surface rises to meet the need, and always shows the way up (2026-12-06 — DOOR meal editor)

Jason's guidance, given often lately and written down here on 2026-12-06: *"I want all the control and granularity in the older version, but with a simplified interface that is only present when needed"*, and *"UI must make it clear to user how to access advanced editing; apps rise to meet the need."* It is guidance for a design pass, not a rule a gate enforces. It came out of DOOR's calmer meal panel (slices a–g). The panel held every control the old editor had and cut what showed on open by about half, but it still drew every empty box, a 25-tick grid and a date row before anyone needed them.

- **Show what the work needs now.** What is settled reads as one line (a linked dish, the date choice, the meal's marks). What is empty is absent until someone adds it. What is wrong opens by itself (a red warning, a box that holds two dishes, a dish nobody has answered).
- **Never hide control without a sign.** Every closed thing says what it holds and how many things in it need a look. Its way in is a button that names what it does: Open, Change, + Side, Change when. No icon-only controls, nothing reachable only on hover.
- **Keep one switch that gives back everything.** A visible "Show every box" (or the app's equivalent) opens the full editor at once, for the person who wants all of it.
- **Simplifying is never removing.** Before and after each pass, open every fold and check that every control the old screen had can still be reached. DOOR's check counted controls and inline handlers on four real meals with every card open. Nothing was lost, and the new screen had 14 more (its open and close buttons).
- **Measure on the hardest real case.** A panel can look calm on a meal whose dishes are all answered and still be a wall on one that isn't. DOOR's Wk3 Sunday lunch (a meal typed as one line, never split into dishes) looked almost the same after seven slices. Test the fold on the meal that needs the most help.

### A warning rises to meet the need (2026-12-16 — across HOUSE)

**Attention is a finite operational resource. HOUSE should spend it in proportion to consequence.**

A supervisor planning next month’s menu can see at a glance that nobody has checked the couscous for allergens and keep planning. When that couscous is about to go on a gluten-free plate, the person at the pass needs a direct instruction to hold the couscous until the supervisor verifies it is gluten-free or identifies a safe alternative. Where an anaphylactic risk requires a stop, keep the stop unmistakable and in force until the risk is resolved.

The missing fact is the same. What changes is who can act on it, how soon they must act and what happens if they miss it.

**Knowing when to announce itself is part of the design work.** Walk an ordinary shift across all the apps and paper. How often did we interrupt an experienced worker? What could they do differently each time? Let settled work stay quiet. Keep unresolved risks visible through handoffs. Acknowledging a warning alone resolves nothing.

## Remember an answer against the facts it answered (2026-12-03 to 12-07 — EXPO's What the board needs, CODEX's quiet Library)

The same fix turned up in two apps in one week. EXPO's What the board needs put a row away by its words, or only for the session, so a rebuild or another computer asked again, and a row whose dish had changed stayed away. CODEX asked "Still in it?" about an allergen on every Save, and kept a cook's answer about a CODEX update as one choice per update, not per field. Records: `conc-kitchen-expo/EXPO_BOARD_NEEDS_ACTION_PLAN_2026-12-03.md` §9 (S2a, S2b, S6); `conc-recipe-hub/docs/plans/CODEX_QUIET_LIBRARY_PLAN_2026-12-06.md` §0 (Q4, Q5).

- **Key an answer on the facts it was about, never on the words or a session.** EXPO's rows now carry `refs.fact` (the dish, its meal and line, the change and its last edit, the hold and its limit, what the board does for the dish now), and Fine as it is stores a key built from those facts (`_needsFactJoin`). CODEX's "Still in it" is a dated `allergenRetained` stamp `{family, at, by, sig}` whose `sig` is the recipe's rows. Both stay quiet until one of those facts changes, on every computer, and then ask again by themselves.
- **The key decides both directions.** Too loose (words, a recipe name) and a changed dish stays hidden, which is the unsafe side for food. Too tight (a session, a whole update) and the same question comes back until people stop reading it. Write down what the key leaves out: EXPO's S2b records the two cases its key can't tell apart.
- **Keep a receipt of what came back and why.** EXPO's S6 records each row put away here that returned, with the facts that changed, so a noisy check can be tuned from evidence instead of from complaints.
- **A food-safety answer keeps its reason.** Putting away a held-too-long or off-menu row needs a reason, shared and listed (EXPO C9). Quiet is for settled facts, not for safety.

## A notice that keeps coming back means the record has no owner (2026-12-06 — CODEX's quiet Library)

Jason, 2026-12-06: *"Why am I always getting over a dozen 'the library has new recipe changes' I [need] to clear when I don't feel like I'm making that many changes. I'm the only person using it right now."* CODEX shipped 33 updates in November, and each one asked every device about recipes that both the update and the CONC Library held. Record: `conc-recipe-hub/docs/plans/CODEX_QUIET_LIBRARY_PLAN_2026-12-06.md` (§1 the investigation, §3 the slices).

- **The repeat was not a wording problem; nobody owned the recipe.** Two writers (the CODEX update and the CONC Library) both claimed the same records, so every device was made the referee. Giving every recipe one owner (Q2), and having an update settle its overlap with the CONC Library before it ships (Q3, a reseal that refuses an unsettled overlap), left nothing to ask. The rare real question moved onto its recipe, once per field (Q4). This is "No Second Home" (2026-08-31) seen from the user's side: the second home shows up as a recurring prompt.
- **Settle a conflict where it is made, not on every device that receives it.** The person shipping the update can see both versions and decide once; a cook on a tablet can't.
- **A success message belongs where the change shows.** CODEX replaced its success toasts with a status line on the page (Q5, Q6; 39 success toasts to 31, each remaining one on a reasoned allow-list). Toasts are for a failure someone has to act on.
- **A notice must read the list it points to.** The same week EXPO's start-up toast said "2 things need a look" and opened a list that said nothing needed you: its count was taken at boot, before the shared plan rebuilt the board (EXPO #720). Count at the moment you show it, and show nothing at zero.

## A check on live data checks relationships, never numbers (2026-12-04 to 12-07 — DOOR's tests)

DOOR's publisher rewrites `door_state.json`, `registry_summary.json`, `routing_by_meal.json` and the menu every time staff send the day's changes. Checks that pinned a count, a room, a section or a meal's day went red on ordinary publishes (Dec 2–4), and 23 of DOOR's 76 browser gates were red from data changes alone, with no code change. Records: `conc-kitchen-door/docs/DOOR_LIVE_DATA_TESTS_PLAN_2026-12-04.md`, `docs/DOOR_LIVE_MENU_TESTS_PLAN_2026-12-04.md`, and the Rules in `conc-kitchen-door/CLAUDE.md`.

- **On live files, assert only relations and safety rules.** "Every anaphylactic resident is on a plate that leaves out their allergen" survives any publish; "the halal plate has 56" does not. A receipt's numbers go in a dated comment naming its publication, never back into a check.
- **Protect a dish, not a day.** A menu check finds the dish wherever it is served and checks the warning where it acts (the meal ticks, or the vegan or halal plate's CONTAINS). A dish no longer served is reported and passes; a served dish that lost a confirmed warning fails.
- **A scenario test starts from a frozen copy.** DOOR's browser gates read one publication frozen byte for byte (resident files reduced for the public repo), so a staff publish can't turn the next app PR red. Rules over every live meal read the live files on a page of their own.
- **Rehearse a normal day to catch the next pin.** DOOR's churn gates move every meal a day, discharge residents and add a swap on a copy, then run every reader; a newly pinned number fails there first. Today's date is live data too: EXPO's `flow_translation_gate` read the clock and went red on Dec 4 when a cook day passed, and now runs on a fixed day.

---

## The system carries the complexity, the person carries the judgment (2026-12-13 — cross-HOUSE staff manual walkthrough)

*Writing the staff manuals for CODEX, EXPO and DOOR exposed a recurring pattern. Each application contained considerable operational intelligence that a person could use without fully understanding how it worked. The walkthrough also exposed places where a person still had to understand the underlying system to interpret the consequences of an ordinary action.*

**The complexity is real.** A cook preparing a meal should not have to understand the scheduling engine, the relationship between resident counts and production quantities, the mechanics of recipe publication, or the rules that resolve competing dietary restrictions. Wherever the answer can be derived reliably, HOUSE should carry that responsibility.

**The person retains the judgment.** Is a substitution appropriate? Has someone verified the ingredient? Can the kitchen manage an exceptional production arrangement? Have we understood a resident’s instructions correctly? The system should equip the person to make those decisions, show their consequences and preserve their answers.

**Simplicity has a boundary.** A simple interface can be profoundly misleading when it conceals uncertainty. The walkthrough supplied four examples.

- CODEX can calculate new ingredient quantities while the written method remains tied to the original batch.
- EXPO can successfully publish a board containing a dish for which no production work has been scheduled.
- DOOR can present printable plating sheets while the current resident list is unavailable.
- A recipe can be saved successfully on one device without reaching another kitchen.

In each case the action can succeed on its own terms while the operational need remains unmet. The interface owes the person enough information to recognize the difference.

### Eight principles for a HOUSE design pass

1. **Simple by default.** The ordinary task is immediately apparent.
2. **Complexity on demand.** Additional detail is available when needed, with a clear way to reach it.
3. **Consequences before commitment.** The person can understand what will change, whom it affects and how long it applies.
4. **Exceptions earn attention.** Routine success is quiet. Something requiring judgment makes itself known.
5. **Uncertainty is visible.** Missing, stale, estimated and unverified information must remain distinguishable from confirmed information.
6. **Mistakes are recoverable.** A person can understand what happened and how to put it right.
7. **Knowledge belongs to the institution.** Operational expertise should survive the absence of the person who introduced it.
8. **Every screen speaks kitchen.** The vocabulary belongs to the people performing the work.

### The transferable design test

For every proposed feature or redesign, ask these questions.

- What work is the person actually trying to accomplish?
- What does HOUSE already know that it could handle for them?
- What still requires their judgment?
- What must they understand before proceeding?
- What happens when something goes wrong?
- Could another competent staff member perform this task without the person who designed the system standing beside them?

**The manual is itself a design diagnostic.** When explaining an ordinary task requires a lengthy account of internal mechanics, investigate whether the application is transferring work to the person that belongs in the system. When explaining a consequential decision requires detail, make that detail accessible at the point of decision.

**The institutional test.** Could a competent kitchen supervisor who has never met Jason operate HOUSE confidently, recognize its uncertainties, recover from mistakes and train another employee?

That is a measure of how successfully HOUSE has captured and transferred operational knowledge.

> **The ultimate measure of HOUSE’s sophistication may be how little sophistication its users need to possess to do their jobs exceptionally well.**

*Companion insights include The germ recurs (June 20), Known ≠ shown (June 21), Shrink the ceremony, never the boundary (August 11) and A surface rises to meet the need (December 6).*

---

## A better experience of work, and earning adoption (2026-12-14 — the governing question)

*From Jason's statements of 2026-12-14 on what this stage is for. It names the purpose the sections above serve. The service workplan (`docs/service-workplan/HOUSE.md`) applies it and does not restate it.*

> **Can we make the experience of running a kitchen fundamentally better for the people who work in it?**

This is the governing question of HOUSE (Jason, 2026-12-14). Three short statements go with it:

- **Design:** simplicity that hides the complexity, never the uncertainty ("HOUSE absorbs complexity", above).
- **Interaction:** the apps rise to meet the need ("A surface rises to meet the need", 2026-12-06).
- **Measure:** would the people using HOUSE be disappointed to have to go back?

### What HOUSE is doing

A menu already implies its ingredients, recipes, jobs, equipment, labour, storage, transport, dietary accommodations and, in the end, each meal. Those links exist whether or not any software does. Most of the knowledge needed to manage them usually sits in the memory of particular people and is used under pressure.

HOUSE writes that knowledge down where everyone who needs it can find it, at the moment they need it, in a form they can act on. It should remember what people ought not to have to remember, show what a decision will change, keep what experience has taught, and bring forward the few things that need a person's judgment. It should make an unfamiliar job feel manageable and a familiar one feel effortless. It should respect an experienced worker, support a new one and stay open to what both can teach it.

A supervisor should be able to leave at the end of a shift knowing the work is accounted for. A cook should start the morning knowing what needs doing and how. A driver should know what belongs in the van. A new colleague should find that the kitchen took the trouble to keep the knowledge they need. And the person receiving a meal should get the care of the whole organization, whoever is working that day. HOUSE is measured in the experience of those people.

Judge a change across the whole service, not one app. Easing one role by loading another is not an improvement.

### One sentence for every change

Whoever proposes a change, and whoever reviews it, should be able to finish this in ordinary words:

> **This makes the working life of ______ better because ______.**

The sentence works in both directions. It finds refinements worth making, and it turns down complexity whose benefit is a guess. "Keep what is there" is a good answer when the existing screen is already clear, fast and dependable.

Questions that help the judgment. They extend the eight principles above. They are a way of looking, not a form to fill in:

| Ask | Look for |
|---|---|
| Does this make the work easier? | Less effort, less uncertainty, less needless activity. |
| What must the person remember? | Memory, private notes, or carrying a fact from one screen to the next. |
| What happens when they are interrupted? | They get their place back at once. |
| Can they understand why? | The reason behind a result that matters is within reach. |
| Can they disagree with it? | A practical way to question, correct or pass on a result that looks wrong. |
| Can an experienced person work quickly? | Fluency, direct routes and advanced control are kept. |
| Does this add another job? | Upkeep the software itself demands. |
| Who benefits from the complexity? | A named person doing the work. |
| Would they miss it if it went? | Real usefulness. |

Three things deserve particular attention in a kitchen:

- **Interruption.** Kitchens interrupt people constantly. Someone should be able to lose their train of thought without losing their place: what they were doing, on which meal, date, site, recipe or job, what is saved or sent, what is unresolved, and what comes next. The same holds across a change of device, shift or operator.
- **The right to question.** A result can be consistent and plausible and still wrong for the kitchen: a wrong quantity, a job scheduled on a wrong assumption, one wrong fact repeated across several outputs. The people acting on a result should be able to see why it says what it says, what is estimated or unresolved, and who to raise it with. Their professional judgment is part of the safety system.
- **The ordinary day.** Most days nothing goes wrong. Small friction in a frequent task adds up across people, meals and days. An uneventful service should feel calm and take very little administration.

Over time, people other than Jason should be able to add what they learn: a cook's better method, a driver's better route, a receiving kitchen's packaging problem. The path is simple to state: someone notices, can say so easily, the right person reviews it, the correction lands in the one place that owns the fact, later operators benefit, and the person who raised it can see it was dealt with. This is a direction. Its ideas are on the workplan's Improvements list. HOUSE should be able to become more knowledgeable than its first author.

### Earn adoption

Staff will reasonably ask: *"Why should we use your tools when we already have systems that work?"* The answer has to be: *"Because it works better, and makes your job easier."* (Jason, 2026-12-14.) Management's support opens the door. Everyday usefulness has to earn the place.

- **Respect what exists.** The kitchen already feeds people well. Staff are skilled in their current ways of working, including the workarounds. HOUSE asks them to give up some of that skill for a while, so it owes them a clear return. For each significant task ask how it is done today, what that way does well, what people have learned to put up with, what work HOUSE removes and what work it adds. Where the existing way is better, find out why, keep its strengths and be ready to change HOUSE. A task that takes longer can still be right when it prevents a serious mistake or removes work downstream.
- **Each role gets its own benefit.**

  | Role | What HOUSE should show them |
  |---|---|
  | Plating sheet operator | Enter a change once, see what it affects, and get the documents. |
  | Cook | What to make, how much, when, and how, without chasing anyone. |
  | Supervisor | The coming workload and its problems, without rebuilding the operation in their head. |
  | Driver | Everything that travels is accounted for. |
  | Receiving kitchen | What is arriving, what is left to do, and what changed. |
  | Relief supervisor | The knowledge of the people who usually run the kitchen. |
  | Management | Dependable information with no extra reporting from frontline staff. |

  A gain for management or supervisors that adds paperwork for frontline workers needs particular scrutiny.
- **The author is the first user.** Jason also works in the kitchen, so his own use is real feedback, though it cannot show what a newcomer will find hard to discover. His threshold for inviting staff (2026-12-14): *"It doesn't need to be perfect, but it needs to be something that I no longer struggle with using for normal tasks, and feels to me like a proper tool and not an ambition."* If the person who designed it still meets real friction in ordinary tasks, it needs more refinement. Staff are invited to improve a working tool.
- **Design the first encounter.** Each role's introduction should show its value inside that person's own work. The reaction to aim for is something like: wait, does that mean I don't have to do that anymore? Nobody should need to understand the architecture or the future plans to see the point.

### The questions in order

| Stage | Question |
|---|---|
| Purpose | Can we make the experience of running a kitchen fundamentally better for the people who work in it? |
| Refinement | Whose working life does this improve, and how? |
| Internal readiness | Has HOUSE become a proper working tool that Jason uses fluently for ordinary tasks? |
| Operational readiness | Does it meet the workplan's standard for staff readiness? |
| Transferability | Can a supervisor who has never met Jason take over a shift? |
| Introduction | Why should someone use HOUSE when their existing systems already work? |
| Adoption | Would they be disappointed to have to go back? |

Reducing the load of running production is not the end in itself. It gives supervisors more time beside cooks, more teaching, more recipe work and more attention for residents. Well-kept knowledge also makes more varied meals manageable, including culturally responsive food and careful dietary accommodation. The person who gains most from a better place to work is the person receiving the meal.

*Companion insights: The germ recurs (June 20), Known ≠ shown (June 21), No Second Home (August 31), A surface rises to meet the need (December 6), The system carries the complexity (December 13).*

## HOUSE as decompression — what the kitchen knows (2026-12-16)

*Parsnip and potato mash.* Four words on a menu. For Christmas dinner they meant two batches at Bloor, one with butter and milk, the other with olive oil and oat milk. Both had to travel to Rexdale on Thursday for Friday’s dinner. An experienced supervisor could read that menu and picture the work. How much of what they knew could the next supervisor recover from those four words alone?

**The menu is both the conclusion of one process of reasoning and the premise of another.** Before anyone writes those four words, the kitchen has already thought about the people coming to dinner. What would feel familiar? What would mark the occasion? What will meet someone’s medical needs or honour a cultural practice? The menu compresses much of that judgement alongside the work it sets in motion.

Suppose the vegan mash is missing when the van arrives. Leaving the buttered mash off the vegan plate respects one requirement. What will that person get to enjoy with everyone else at Christmas dinner? The reason for making a second batch matters most at the moment someone has to change the plan.

**HOUSE decompresses a menu into the work of a kitchen using the accumulated knowledge of that kitchen.** CODEX describes how to make a dish. DOOR establishes what goes on each plate. EXPO works out the jobs, places and times. HUB gives each person the instructions they need. PROOF draws on the record of what actually happened.

Jason’s ambition for EXPO applies across HOUSE.

> Increased complexity of function but decreased machinery. Cascading function that grows from the seed of first principles.

[The June 20 insight](#the-germ-recurs--and-is-a-design-test-2026-06-20--expo) asks what we can derive from facts already declared. The Christmas walkthrough gives us the question to ask in the other direction. **Could two different kitchen decisions leave exactly the same record?**

- Keep an independent copy of a decision and the two versions can disagree. Christmas dinner replaced Adobo, yet the old halal alternative could survive and send a cook to make it.
- Lose a distinction the kitchen needs and the system has to guess or leave work out. If two batches become one on the board, the cook can follow every instruction and still leave the vegan plate without its mash.

Keep the smallest set of authoritative facts sufficient to recover the work. When the facts run out, bring the question to the person who can answer it. A useful suggestion can save them time. Only their choice makes it part of the plan.

Trace a meal both ways. From the menu, can the next shift work out what to do? From the finished plate, can we tell whether the person got what the kitchen intended for them? Where judgement is needed, give the person making the call enough context to preserve that purpose.

Before adding machinery, ask what the kitchen has already told us. Before taking it away, ask what the next shift would have to remember.

### Distinguish meaning from machinery (2026-12-17 — DOOR’s dated meals)

**Two things can mean different things to the people doing the work and still share the same machinery.**

At CONC, a Special Meal marks a holiday or cultural event. Christmas dinner replaces Friday’s Adobo. A supervisor might also replace Adobo for one Friday because a delivery fell through. Both decisions change what the kitchen serves on a particular date. Only one gives staff an occasion to recognise and plan for.

Keep the kitchen’s term *Special Meal* and make the occasion easy to see. Then ask whether the two cases need separate ways to store, edit, publish and read a dated meal. A useful test is what should happen when someone adds the name “Christmas Dinner” to a meal they have already planned. Which instructions, if any, should change?

Before consolidating, ask three questions.

- What distinction matters to the people doing the work?
- What operational consequences genuinely follow from that distinction?
- How much machinery do we need to express those consequences?

Preserve the richness of the kitchen’s language and practices as we simplify the system beneath them.

### The work determines the system (2026-12-17)

Jason kept coming back to one thought in the early days of EXPO.

> the menu items tell you what jobs they need

[Decompression](#house-as-decompression--what-the-kitchen-knows-2026-12-16) asks how much of the kitchen’s work the next shift can recover from the menu and what the kitchen already knows. Its companion question is **what work did HOUSE add that the kitchen never called for?**

Two cooks plan the same Christmas dinner. One types Roast Turkey over Chicken Adobo, then chooses *Serve a different meal*. The other chooses *Serve a different meal* first, then types Roast Turkey. Neither has checked the turkey’s allergens.

In a walkthrough with an invented menu, the first cook’s sheet declared soy from the Adobo and held back a plate for a resident at risk of anaphylaxis from soy. The second cook’s sheet assigned that resident the regular plate. The order of two clicks had decided who could eat the turkey. Neither cook knew whether it contained soy.

HOUSE should help the kitchen discover what it has overlooked. In both cases the same question needs answering before service. **Can this resident eat the turkey?** That question comes from the resident’s needs and what the kitchen has yet to establish.

Put the two sheets side by side. For every difference in what the next shift is asked to do, can we point to a difference in what the kitchen decided, what it knows or what remains uncertain?

**The mechanics of representing the work should never become a cause of the work itself.**

### Why are we fixing this? (2026-12-17)

**Understand the necessity of the repair before designing the repair.**

On the December 6 menu snapshot, DOOR found at least one dish with unverified allergens in 42 of 56 lunches and dinners. That count tells us how often DOOR lacked an answer. It tells us very little about how often the kitchen lacked one.

Take one dish all the way to the pass. What does the cook know about what went into it? How did they establish that? What does the plating sheet tell the person serving it? Where did the two accounts first part company?

Perhaps nobody has checked the label. Perhaps the cook checked it and had nowhere to record the answer. Perhaps the answer is already in HOUSE and the sheet lost it when the dish changed names. Each possibility calls for a different response.

**A warning can be justified every time it appears and still reveal a failure of design.** Keep the protection in place while the risk remains. Then ask what would have to change for the next shift to have a reliable answer without having to ask again.
