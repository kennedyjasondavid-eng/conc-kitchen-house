# HOUSE shared browser storage: out of the full cupboard — plan, 2026-11-30

On 2026-11-30 CODEX on Jason's work computer (Edge) said "storage is full" again. DOOR, EXPO, HUB and CODEX are
served from one address (`kennedyjasondavid-eng.github.io`), so they share one browser storage cupboard of about
5,242,880 characters. It held **5,234,219 in 133 saved items**: full. This plan is the lasting fix. It is slice 2 of
the 2026-11-19 storage plan (`docs/HOUSE_STORAGE_PLAN_2026-11-19.md`, whose slice 1 taught each app to clear its own
kept copies when a save fails), and it owns that line's status from here (§0).

**The short version.** About a third of the cupboard is copies of files the apps can fetch again (the shared Library,
the menu, the routing, the staff board, the recipe feed), several kept two or three times, plus one 539K item no app has
read since September. Those move to the browser's much larger second store (IndexedDB, where EXPO already keeps its
board history since 2026-10-07), one copy per file. The cupboard then holds mostly what people made: recipes, menu
edits, residents, schedule saves, change lists. Each app says so quietly when the cupboard passes 70%, and on the screen
at 85%, long before a save fails.

No app code is in this PR. Every slice below is its own PR with a gate that fails on `main` first and names the kitchen
failure it prevents.

**Ruled 2026-11-30: every call on its lean** (Jason: "Yes, all on leans"): Q-A, Q-B, Q-C, Q-D, Q-F, Q-G, Q-H, Q-I,
Q-J (C2 dropped), Q-K and Q-L (§12). Index line: `HOUSE_RULINGS_INDEX.md`, "Shared storage".

**Second review folded 2026-11-30** (after #151 merged). What changed, by finding:
1. K0 keys each entry by **repository and path** (`conc-kitchen-door/menu_current.json`), the address it came from
   stored inside; keyed by address, DOOR (Contents API), CODEX (sometimes raw) and EXPO and HUB (Pages) would each keep
   their own copy of one file.
2. A shared entry can't take away an app's last good copy: every app that refuses versions or schemas keeps a
   last-accepted copy of its own (§4.2).
3. An unstamped file replaces the kept one only when its text differs and it came from the live source; an older
   Pages-cached copy arriving after a newer raw copy is refused (gated).
4. K1 moves HUB's board and its version marker together, the marker last; the half-moved case is gated.
5. C1 is held (new call Q-M, lean: hold until Q-F's trigger): its digest would be checked against rebuild code that
   changed twice today.
6. §0 and §3 brought to date (H0 merged; Q1, Q2, Q4, K0, A1 in progress; plate F1 done; EXPO #705 open).
7. Q4 trims on every write of the change log, the sync merge included.
8. Every K slice gates that no key or token is stored.
The quick wins (Q1, Q2, Q4, A1) don't depend on 1–5.

**Independent review folded 2026-11-30** (verdict FIX; Jason: "Yes, fold them in"). What changed, by finding:
1. CODEX history (old C2) is read by working logic, not only the History view; C2 became a question (Q-J), ruled
   2026-11-30: dropped.
2. The CODEX base mark (C1) now carries a digest, is expanded on load, holds a Save on a mismatch, keeps full bases for
   confirmed allergen removals, lives where an older CODEX sees "no base", and its gate has a rollback case.
3. Q3 and E1 had the wrong cause and are merged into one slice (L1): EXPO's archive runs but finds nothing to move
   because its receipts and recipe records point at almost every change.
4. Retired-key lists are not used for kept copies (DOOR's deletes at every boot); old items leave only by put, read
   back, compare, remove.
5. "Newer wins" orders only by real publication stamps, in one transaction; an app that refuses a copy keeps its own
   last-accepted marker.
6. HUB has no built-in board: `hub_schedule.json` may fall back to the cupboard when IndexedDB can't open (Q-K).
7. Each K slice lists its readers that run before the first screen; those load the store into memory first or stay put.
8. Numbers corrected: Q4 frees about 80K; the quick wins alone leave about 84%, so K0 and K1 move into the first wave
   (Q-L).
9. The IndexedDB open is hardened (fixed version, close on version change, a time limit, retry next boot; gated).
10. Q-F's "not now" has a trigger.
11. Smaller points: Q1's gate, both HUB routing writers, `pp_shared_state_cache`'s label, one unit for A1, `persist()`
    in Firefox, every gate names its kitchen failure, DOOR #321 and EXPO #704 merged.

## 0. Status

**Closed 2026-12-01.** Every slice Jason ruled is merged except C1 (held, Q-M); L1b is skipped (Jason, 2026-12-01: "Yes, skip it"; revisit with Q-F).
The cupboard on Jason's Edge went from **5,234,219** characters (full, 2026-11-30) to **3,227,078** (about **62%**,
2026-12-01), below the alarm's 70% line.

| Slice | What | Repo | Frees (on Jason's Edge) | State |
| --- | --- | --- | --- | --- |
| H0 | This plan; the 2026-11-19 plan points here for slice 2 | HOUSE | — | **Merged**, #151 (`f8dd06d`); amended by #153 (second review), #154 (Q-M ruled), #156 (status, proven-seams row 12) |
| Q1 | EXPO moves the unread `pp_autosave` into IndexedDB once (a held copy, nothing deleted) | EXPO | 539K | **Merged**, EXPO #707 |
| Q2 | HUB keeps only the part of the routing file it reads (both writers) | HUB | about 205K | **Merged**, HUB #87 (`bff8f9c`) |
| Q4 | DOOR's change log keeps the newest 90 days on the computer; the repository keeps all | DOOR | about 80K | **Merged**, DOOR #323 (`4b4af17`, v31-standard.173): the repository log went from 351,514 to 271,147 characters |
| A1 | One storage reading and alarm in all four apps (70% quiet line, 85% on screen) | HOUSE + all four | — | **Merged**: block HOUSE #155 (`1197a3a`); HUB #89 (`3d8d3a1`); DOOR #324 (`388bf1b`, v31-standard.174); EXPO #708; CODEX #447 (`3720370`) |
| K0 | The kept-copy block: one IndexedDB store of published files, keyed by repository and path | HOUSE | — | **Merged**, HOUSE #155 (`1197a3a`; `blocks/`) |
| K1 | HUB reads its published files through the block | HUB | about 800K | **Merged**, HUB #88 (`b2a8232`); proven-seams row 12's first user (#156) |
| K2 | EXPO the same | EXPO | part of 930K | **Merged**, EXPO #710; K2b #717 (`2ceac5b`, v9.49.195) moved `pp_shared_state_cache` (the shared plan's copy) to EXPO's own store, with all 42 shared-plan gates green. `pp_routing_cache` (227,479) was still in the cupboard in the 2026-12-01 census: HUB had already kept the same routing publication minified, the block answered `same`, and EXPO compared texts, so it never removed its old copy. **Fixed** in EXPO #718 (`38dc9dd`, v9.49.196, 2026-12-01): the same parsed content counts as the same file; gate `house_kept_copies_k2_gate` check R (24/24, run 2026-12-07). The old copy leaves on each computer at EXPO's next live routing fetch; **gone from Jason's Edge, checked 2026-12-07** |
| K3 | DOOR the same | DOOR | part of 930K | **Merged**, DOOR #328 (`d8a154b`, v31-standard.176) |
| K4 | CODEX the same | CODEX | small | **Merged**, CODEX #449 (`a26ba82`) |
| L1 | EXPO's 60-day archive moves old changes **with** their recipe records and receipts (was Q3 + E1) | EXPO | about 82K today | L1a **merged**, EXPO #711 (the read-only count, below). **L1b: Skipped (Jason, 2026-12-01: 'Yes, skip it'); revisit with Q-F** |
| C1 | CODEX keeps a checked "same as this recipe" mark instead of a second full copy in `_sharedSync.base` | CODEX | most of 242K | **Held until Q-F's trigger (Q-M, ruled)** |
| C2 | ~~CODEX older recipe history to IndexedDB~~ | CODEX | — | **Dropped** (Q-J, ruled 2026-11-30) |

**The close-out census** (Jason's Edge, 2026-12-01, after reloading every app so each moved its old copies):
**3,227,078 of about 5,242,880 characters, about 62%, in 123 items** (133 on 2026-11-30). The largest:

| Saved item | App | Characters | Kind |
| --- | --- | ---: | --- |
| `concRecipeLibrary` | CODEX | 1,221,280 | working data (recipes) |
| `pp_canonical_save` | EXPO | 288,543 | working data |
| `concMenuChangeLog` | DOOR | 279,264 | log, newest 90 days since Q4 |
| `pp_ledger` | EXPO | 258,535 | working data |
| `concMenuBase` | DOOR | 247,155 | working data |
| `pp_routing_cache` | EXPO | 227,479 | kept copy that K2 should have moved; fixed by EXPO #718, gone from Jason's Edge 2026-12-07 |
| `concUploadedMenu` | DOOR | 165,726 | working data |
| `pp_shared_acceptance_receipts` | EXPO | 137,413 | record-keeping |

**L1's count** (`ledgerArchiveCensus()`, Jason's Edge, 2026-12-01): 407 changes, 61 replaced, 1 old enough to
archive, **0 archivable today**, held back by `pp_shared_acceptance_receipts` (1). L1b (moving receipts with their
changes) would free about 82K. Skipped (Jason, 2026-12-01: 'Yes, skip it'); revisit with Q-F: a small gain for a change to the shared-plan proof.

**Q-F's trigger** (move CODEX's whole Library): the Library is at **1.22M** of the 1.5M line; the cupboard is at 62%
of the 70% line. Neither is met.

The earlier estimates (made before the quick fix): quick wins alone about 84%, with K0 and K1 about 69%, the whole plan
about 51%. The close-out reads 62% with C1 held, L1b skipped and `pp_routing_cache` still in the cupboard (fixed after the close-out by EXPO #718; gone from Jason's Edge, checked 2026-12-07, about 227K freed).

## 1. What was measured

**The 2026-11-30 census** (Edge, Default profile, before the quick fix). Characters are key plus value, as CODEX's
Administration → Storage used counts them (`_cxStorageCensus`).

| Saved item | App | Characters | 2026-11-19 | Kind |
| --- | --- | ---: | ---: | --- |
| `concRecipeLibrary` | CODEX | 1,189,516 | 1,085K | working data (recipes), about 40% of it record-keeping (§6) |
| `pp_autosave` | EXPO (old) | 539,047 | 526K | **read by nothing** (§7.1) |
| `hub_schedule_cache` | HUB | 412,666 | 305K | kept copy of `hub_schedule.json` (same size as the live file) |
| `pp_library_public_cache` | EXPO | 308,169 | new | kept copy of CODEX `library_public.json` |
| `door_shared_library_cache` | DOOR | 308,169 | 285K | kept copy of the same file |
| `pp_canonical_save` | EXPO | 289,696 | 263K | working data (last Save; its board copy is already in IndexedDB) |
| `concMenuChangeLog` | DOOR | 283,226 | 216K | log, no cap (§7.2) |
| `pp_ledger` | EXPO | 257,904 | 244K | working data (the change list; §7.3) |
| `door_routing_cache` | **HUB** (despite the name) | 227,454 | 213K | kept copy of DOOR `routing_by_meal.json` |
| `concMenuBase` | DOOR | 227,353 | 189K | working data (menu edits) |
| `door_menu_rexdale_current_cache` | **HUB** | 163,644 | — | kept copy of DOOR `menu_current.json` |
| `pp_recipe_prod_cache` | EXPO | 157,899 | — | kept copy of CODEX `recipe_production.json` |
| `pp_door_menu_cache` | EXPO | 155,566 | — | kept copy of DOOR `menu_current.json` |
| `concUploadedMenu` | DOOR | 154,706 | — | working data (the computer's base menu) |
| `pp_shared_acceptance_receipts` | EXPO | 137,413 | — | record-keeping, no cap (§7.3) |
| `concRegistryState` | DOOR | 99,376 | — | working data (residents) — never touched |
| `pp_decision_recipe_sigs` | EXPO | 85,581 | — | record-keeping, no cap (§7.3) |

The seven kept copies in that table alone hold **1,733,567** characters (33% of the cupboard).

**Why it filled again eleven days after the last fix.** It grew about 1.37M since 2026-11-09, almost all of it files
getting bigger:
- The shared Library went from 33 recipes to **104** (live file 318,609 characters minified), and two apps each keep a
  whole copy (DOOR's went from 43K to 308K). The plate work (`docs/HOUSE_PLATE_FINAL_STATE_PLAN_2026-11-30.md`) adds
  more shared records.
- DOOR's routing file gained F4's exact-date routing: the live file's top-level `flow` part is **204,504** characters
  (`flow.recipes` 179,984). HUB keeps the whole file and reads only `_meta` and `routing` (22,032).
- CODEX's own Library doubled (602K → 1,190K) in three weeks as shared records arrived, each carrying its merge base.
- DOOR's change log nearly tripled (100K → 283K). The repository's `change_log.json` is 351,514 characters in 214
  entries; 172K of it is `afterSig`, which DOOR's Undo uses.
- The staff board grew with the plate work (305K → 413K); the plate plan's F7 and F8 add items under dishes.

So slice 1's rule (each app clears its own copies on a failed save) works but cannot keep up: the copies refill on the
next fetch, and the files keep growing. The ledger's "3.55M used on 2026-10-31" is stale (§11).

**Two counting units.** CODEX counts characters; EXPO's `_measureStorage` counts bytes (characters × 2), so EXPO's
4 MiB `STORAGE_QUOTA_BUDGET` is about 2.1M characters. This plan uses characters throughout, and A1 uses one unit (§8).

## 2. Where each kind of item goes

| Kind | Examples | Today | After this plan |
| --- | --- | --- | --- |
| **Kept copy** of a published file | the Library, menu, routing, board, recipe feed, sites, registry counts | in the cupboard, one per app | IndexedDB, **one per file address**, shared by the four apps (§4, §5) |
| **Working data** | recipes, menu edits, the base menu, residents, Saves, the change list, outboxes, settings, connection key, the shared plan | the cupboard | **stays**; never dropped on a guess |
| **Record-keeping** inside working data | CODEX bases and history; EXPO receipts and recipe records; DOOR's change log | the cupboard, no caps | only where every reader is proven to give the same answer: moved with a count left behind, or kept as a checked mark |
| **Orphan** | `pp_autosave` | the cupboard | moved once to IndexedDB as a held copy; deleted only on Jason's say (Q-A) |

**The rules** (adding to the 2026-11-19 plan §2, which stays in force):
1. **The cupboard is for what people made.** A copy of a file the apps can fetch again does not live there, with one
   exception: HUB's board when IndexedDB can't open (§4.3, Q-K).
2. **One kept copy per published file,** keyed by its repository and path (not the address it was fetched from), so the
   same file read from Pages, raw or the Contents API is one entry, and a second site's menu (the multi-site plan) is a
   second path, not an overwrite.
3. **The three-step read stays:** live file → kept copy → built-in copy, in that order, in every app that has a built-in
   copy. A missing kept copy is never an error; it is the next step down. Opening an app from `file://` keeps working
   (§4.3).
4. **Working data is never moved or dropped on a guess.** Anything moved out of the cupboard leaves a count and a
   fingerprint behind; if the moved part is later missing, the app says so on screen (the alarm levels ruled
   2026-11-07), never quietly. Before record-keeping moves, every code path that reads it is listed and gated.
5. **An old item leaves the cupboard only by put, read back, compare, remove.** Never through a list that deletes at
   boot.
6. **Each app still frees only its own items.** The shared kept-copy store is the one exception: any app may replace a
   file's copy with a newer publication of the same address, because it is a copy of a file no app owns locally.

## 3. Work this plan fits around (checked 2026-11-30, evening)

| Work | State | How this plan fits |
| --- | --- | --- |
| EXPO #704 (F2b, plan the plate from DOOR's boxes, v9.49.181) | merged 2026-11-30 14:47Z | EXPO slices are cut from `main` after it. |
| Plate plan F1 (lists in "Also on the plate") | **done**: DOOR #318, HUB #86, EXPO #703, CODEX #444 | K1–K4 change only **where** the menu text is kept, not how it is read; the readers they reroute are F1's. |
| Plate plan F8 (alternative plates as plate cards) | DOOR's half done; EXPO and HUB to come | The board file grows; K1 takes HUB's copy out of the cupboard first. |
| **EXPO #705** (F3: a new CODEX record plans from its production facts) | **open** | Touches EXPO `index.html`. **K2 and L1 are cut from `main` after #705 merges.** Q1 is small and independent; it rebases if #705 lands first. |
| DOOR #321 (link Wk1 THU legs and Green Beans) | merged 2026-11-30 13:50Z | Data only; a larger menu and change log. |
| Multi-site menus plan D1 | not started | Per-site **kept copies** follow rule 2; per-site **working data** follows Q-I. |
| HOUSE: session storage-k0-a1 (K0 and A1) | in progress | Builds K0 and A1 from this plan; this fold changes K0's key (§4.2, finding 1). |

## 4. Part 1 — kept copies move to IndexedDB (K0–K4)

### 4.1 The precedent

EXPO did this for its own biggest items on 2026-10-07 (save-trust PR-D, `_idbOpen` / `_idb.get` / `_idb.set` in EXPO
`index.html`): schedule history and the board copy of the last Save went to an IndexedDB store `expo-store`, with about
40 lines of plain browser code (no library, the single-file rule intact), and every caller falls back when IndexedDB
can't open. Its 60-day ledger archive (`pp_ledger_archive`) uses the same store and leaves a count in the cupboard
(`pp_ledger_archive_receipt`). K0 copies that shape and fixes three gaps the review found in it (§4.2).

IndexedDB is not counted in the 5M cupboard: the browser gives it a share of free disk space (gigabytes on a kitchen
computer). The Cache API was considered (Q-B): it also lives outside the cupboard, but it is built for responses, is
not available from `file://`, and nothing in HOUSE uses it yet.

### 4.2 The block (K0, HOUSE)

One small block of code, **copied byte for byte into each app** and pinned by a digest in each app's gate, the way
DOOR's flow-validity block is (proven-seams row 11). Single-file HTML rules out a shared script, so the copy is the
mechanism and the digest stops the copies drifting.

- **Store:** IndexedDB database `house-kept-copies`, object store `files`, **version 1 for good.** If the shape ever has
  to change, it becomes a new database name, so no app on an older copy can block an upgrade.
- **Opening it** (EXPO's precedent caches a failed open forever, never closes on a version change and has no time
  limit): the open has a time limit (lean: 3 seconds); a blocked, failed or timed-out open means "no kept copies this
  session" and is tried again at the next boot, not cached; the connection closes itself on `versionchange`.
- **Entry:** keyed by **repository and path** (`conc-kitchen-door/menu_current.json`), never by address: DOOR reads its
  files through the Contents API with a key, CODEX sometimes reads raw, EXPO and HUB read Pages, and an address key
  would keep one copy per route. The entry is `{ key, source, live, text, fetchedAt, order }`: `source` is the address
  it came from **with any query string removed**, `live` says whether it came from the live source (Pages, raw or the
  Contents API answered) rather than a browser or CDN cache the app knows was stale, `text` is the file exactly as
  fetched, `order` is what the file says about its publication (below).
- **Calls:** `houseKeptCopyPut(key, source, text, opts)` after a good live fetch; `houseKeptCopyGet(key)` → the entry or `null`;
  `houseKeptCopyList()` for the census (§8). All three are async and never throw: a failure is `null` / `false` plus one
  console line.
- **Which copy wins** (the version contract D7 forbids ordering `_meta.version`, and the board's `_version` is a content
  hash, not a count):
  - a DOOR file with `_meta.flow` replaces the kept one only if it is the same epoch with a higher sequence, or a
    different epoch (a new epoch is a reset, so the later fetch wins);
  - otherwise, a file with `_meta.exported` or `_generated` replaces the kept one only if that time is not earlier;
  - otherwise (no stamp), the new copy replaces the kept one only when its text **differs** and it came from the
    **live** source; an older Pages-cached copy arriving after a newer raw copy is refused.
  The get, compare and put happen in **one** read-write transaction, so two apps fetching at once can't put an older
  file back over a newer one.
- **Each app keeps its own reading and its own refusals.** The block stores and returns text. Parsing and checks (the
  flow-validity block, HUB's freshness check, EXPO's version refusals, CODEX's schema checks) stay in each app. A shared
  copy an app refuses counts as **no kept copy for that app**; it then falls to its built-in copy, exactly as it does
  today when its own kept copy is refused.
- **No app loses its last good copy.** A newer app in another tab can write a version an older app refuses (a new
  schema, a newer `_meta.version`). So **every app that refuses versions or schemas (EXPO, HUB, DOOR and CODEX)** also
  keeps a last-accepted copy of its own, in the same store under an app-owned key (`accepted/<app>/<repository>/<path>`),
  written only after its own reader accepted the file. Its read is then: live → shared entry if it accepts it → its own
  last-accepted copy → built-in. The shared entry ends the duplicates in the normal case; the app's own copy exists only
  while the shared one is a version it refuses, and is removed once it accepts the shared one again.

### 4.3 The three-step read, `file://`, and HUB's board

Each app's fetch of a published file becomes: live (cache-busted, `no-store`, row 2) → `houseKeptCopyGet` →
built-in copy. What changes for a cook: nothing, except that the offline copy is no longer lost when the cupboard
fills. When IndexedDB can't open (a private window, some `file://` cases, a blocked store), the kept-copy step is
skipped: the app goes from live to built-in, as it does today when its kept copy has been cleared. It does **not** fall
back to the cupboard, which would refill it.

**The one exception is HUB's board.** HUB has no built-in board: with no live file and no kept copy it shows "Schedule
data unavailable — couldn't reach EXPO". It also opens on its kept board first when the version sidecar matches
(`cache-current`). So when IndexedDB can't open, HUB keeps writing `hub_schedule_cache` to the cupboard as today (through
`hubSetItemSafe`, freed last), and only then. Q-K asks Jason to confirm.

`navigator.storage.persist()` is asked for once (Q-D). Kept copies don't need it (they can be fetched again); anything
moved out of working data (L1's archive) carries its own count in the cupboard in case the browser clears the store.

### 4.4 Each app's adoption (K1–K4)

One PR per app after K0, **HUB first, in the first wave** (Q-L), then EXPO, DOOR, CODEX. Each one:
1. routes its published-file readers through the block (list below);
2. at boot, **moves** its old cupboard items into the block once: put, read back, compare, then remove the old item,
   naming each on the console; an item that can't be moved (IndexedDB unavailable, a mismatch) **stays where it is**;
3. leaves the old keys in that app's existing freeing list (`EXPO_EXPENDABLE_CACHES`, `HUB_EXPENDABLE_CACHES`,
   `DOOR_EXPENDABLE_KEYS`, `CX_STORAGE_EXPENDABLE_KEYS`; every one is already listed), so a copy that reappears is
   freed first on a failed save. **Never** a retired-key list: DOOR's `DOOR_RETIRED_KEYS` deletes at every boot,
   whether or not IndexedDB opened, and would take DOOR's last offline Library with it.

**Readers that run before the first screen.** IndexedDB is async; a reader that runs synchronously at script load or
before the first render can't wait for it. Each K slice either loads its entries from the block into memory before the
first render (one `houseKeptCopyGet` per file, awaited where the app already awaits its boot fetches) or **leaves that
key in the cupboard**. Known ones:

| App | Readers and old items | Synchronous at boot |
| --- | --- | --- |
| K1 HUB | `hub_schedule_cache` + `hub_schedule_version` (the board, §4.3; they move **together**, the version marker last, only after the board is read back and checked, since HUB opens on its kept board when the marker matches); `door_routing_cache` (+ `_at`); `door_menu_rexdale_current_cache`; `door_recipe_prod_records_cache` (+ `door_recipe_prod_cache`); `door_registry_cache`; `hub_orders_cache`; `hub_house_sites_cache`; `hub_library_public_ids_cache` (already ids only, the right habit) | the K1 census lists them; the board read already sits behind the async boot |
| K2 EXPO | `pp_library_public_cache` (`_writeCacheSafe`, R3), `pp_recipe_prod_cache`, `pp_door_menu_cache`, `pp_routing_cache`, `pp_door_dated_cache`, `pp_registry_cache`, `pp_house_sites_cache` | **`pp_site_profile_cache` is read at script parse: it stays in the cupboard** (small). `_houseSitesNow()` reads `pp_house_sites_cache` synchronously: loaded into memory before first render, or left. |
| K3 DOOR | `door_shared_library_cache` (`loadSharedLibrary`), `door_recipe_data_cache`, `door_house_sites_cache` | the K3 census lists them. DOOR's working copies (`concUploadedMenu`, `concMenuBase`, the registry) are not kept copies and stay. |
| K4 CODEX | `concHouseSites`, `concRecipeAliases`, `concDoorMenuNames`, `concDoorNumbers:<file>`; the feed readers' last good copies (`_cxFeedKept`) | **`_cxHubCycle()` (`concHubCycleStart`) and `_cxFeedKept` read synchronously**: loaded before first render or left. These keys are small; K4 is mostly for one rule everywhere and a true census. |

`pp_shared_state_cache` is EXPO's copy of the **shared plan** (not a file on Pages), read when the shared store can't be
reached: working data, and it stays. EXPO's `STORAGE_KEY_DESCRIPTIONS` marks it `expendable: true` ("refetches from the
shared store") while both storage plans call it working data; K2 corrects one or the other with EXPO's owner (noted, not
ruled here).

**Gate for each K slice (fails on `main` first). Kitchen failure it prevents: a full cupboard leaves a kitchen computer
offline with no menu, routing or board, or refuses a cook's Save.** A populated boot with the old items holds none of
the moved ones in the cupboard afterwards and the block holds the same text; with the live fetch blocked, the app opens
on the kept copy from the block (the same screen as `main` gives from the cupboard); with IndexedDB unavailable or its
open blocked, the app opens on the built-in copy (HUB: on the cupboard board), writes nothing new to the cupboard
(HUB's board excepted), and keeps the old items; an older publication fetched after a newer one does not replace it, and an older Pages-cached unstamped copy arriving
after a newer raw copy is refused; an app that refuses the shared entry opens on its own last-accepted copy;
the K0 digest matches; **no connection key or token appears in any stored entry's key, `source` or text** (DOOR's
Contents API reads carry one); for K1, a half-moved board (board moved, marker not, or the reverse) opens HUB on a
fresh pull, never on a board that doesn't match its marker. Runs in each app's existing browser (Playwright) step, where IndexedDB is real.

**Proposed proven-seams row 12** (added to `HOUSE_PROVEN_SEAMS.md` with its machine anchors in K1, when the first app
carries it, so the verifier never checks an anchor that doesn't exist yet):

> | 12 | **Kept copy of a published file** — a copy kept in the shared 5M cupboard refills it on every fetch, is kept again
> by each app, and is the first thing lost when the cupboard is full | `houseKeptCopyPut` / `houseKeptCopyGet` /
> `houseKeptCopyList`: one IndexedDB database `house-kept-copies` (version 1 for good; open with a time limit, retried
> next boot, closed on `versionchange`), one entry per repository and path, replaced only by a later publication (flow
> sequence within an epoch, else `exported` / `_generated`, else differing text from the live source) inside one
> transaction; each app that refuses versions keeps its own last-accepted copy beside it; read live → kept copy →
> built-in, the kept-copy step skipped when IndexedDB can't open (HUB's board excepted). Copied byte for byte, its
> digest pinned in each app's gate (row 11's pattern) | HOUSE (the reference block and its digest); HUB, EXPO, DOOR,
> CODEX | (filled in as K1–K4 land) |

## 5. Part 2 — stopping the duplicates

With one entry per repository and path (rule 2), the duplicates end as each K slice lands, with no further work:

| Published file | Kept today by (on Jason's Edge) | After K1–K4 |
| --- | --- | --- |
| CODEX `library_public.json` (318,609, 104 recipes) | EXPO `pp_library_public_cache` 308K, DOOR `door_shared_library_cache` 308K, HUB ids only | one entry |
| DOOR `menu_current.json` (163,644 minified) | EXPO `pp_door_menu_cache` 156K, HUB `door_menu_rexdale_current_cache` 164K, CODEX `concDoorMenuNames` (names only) | one entry |
| DOOR `routing_by_meal.json` (227K minified) | HUB `door_routing_cache` 227K, EXPO `pp_routing_cache`, CODEX `concDoorNumbers:` | one entry |
| CODEX `recipe_production.json` (237,794) | EXPO `pp_recipe_prod_cache` 158K, HUB `door_recipe_prod_records_cache` | one entry |
| HUB `hub_schedule.json` (412,666) | HUB `hub_schedule_cache` 413K | one entry (the cupboard only if IndexedDB can't open) |
| HOUSE `sites.json` | CODEX, EXPO, DOOR, HUB each | one entry; EXPO's site profile copy stays (read at parse) |

**"The menu about five times"** is two kept copies (EXPO, HUB) plus DOOR's two **working** copies (`concUploadedMenu`,
the base this computer imported; `concMenuBase`, the edits on top) plus CODEX's names. Only the two kept copies are
duplicates. DOOR's two are what DOOR edits and publishes from: they stay (Q-I asks about their future).

**Keeping only what is read (Q2, first wave).** HUB keeps the whole routing file but reads `_meta` and `routing` only;
F4's `flow` part (204,504) is never read from HUB's copy. Q2 keeps `{_meta, routing}` in **both** HUB writers (the
early routing read and the main boot read). **Gate (red on `main`). Kitchen failure: HUB's offline routing copy pushes
the cupboard over and a Save elsewhere fails.** A routing file with a large `flow` part leaves a HUB copy without it from
either writer, and HUB's portion links and F4 ageing are the same as `main`'s on the fixed example. After K1 the copy is
the whole file again, in IndexedDB, where size no longer matters.

## 6. Part 3 — CODEX's Library (C1 held; C2 dropped)

`concRecipeLibrary` is CODEX's working data: the recipes on this computer. It is **never** cleared or moved whole by
this plan (Q-F asks about later). About 40% of it is record-keeping:

| Part | Size (Jason's Edge) | What it is | Plan |
| --- | ---: | --- | --- |
| `_sharedSync.base` | 242K | for each shared recipe, the shared version this copy last took, kept for the three-way merge on Save (2026-11-11) | **C1, held (Q-M)** |
| `history` | 107K | each recipe's list of saves, installs and choices | **stays** (C2 dropped, Q-J) |
| `authoringEvidence`, `recipeIdentity`, `promotedBy`, `destinationReceipts`, `releaseDecisions` | about 125K together | how a recipe was read in, its identity, who promoted it, where it was sent, the Library update choices | **stay** |

**C1 — held (Q-M, second review 2026-11-30).** The design below stays as the record of what C1 would take. Its digest
is checked against the rebuild code of the day, and that code changes often (the plate work changed it twice on
2026-11-30: the `door` block and the list boxes), so held Saves would be common. Two ways out: version the rebuild and
keep each old rebuild while marks made with it remain, or fetch the base from the `shared-library` branch at the commit
the recipe took. Both are more work than C1 saves, and moving the whole Library (Q-F, its trigger 1.5M against 1.19M
today) makes C1 moot. So C1 waits for Q-F's trigger.

**C1 as designed — a checked mark instead of a second copy.** The base is built from the recipe itself (`_cxSharedBaseFromLocal`
at install, at a matching update, and at a Save), so while the recipe still matches what it took, the stored base is a
second copy of the recipe. The review found three ways a bare mark could go wrong, and C1 closes each:
- **Readers see raw bases.** Several places read `_sharedSync.base` straight from the saved Library (the Save job and
  the update check). A mark they don't understand would read as an empty base, and `_cxSharedMergeSaveAllergens` would
  then build its base stamps from nothing: a confirmed allergen removal would read as new and an allergen family the
  shared file put back could be dropped. So the mark is **expanded inside `loadRecipeLibrary`**, the one reader every
  path goes through: in memory, every base is full again before anything reads it; only the stored form is short.
- **The rebuild depends on code.** `_cxSharedLibraryRecordFromEntry` and `_cxSharedBaseSnapshot` decide what a rebuilt
  base holds, so a later code change would silently change it. The mark carries a **digest of the full base** it stands
  for; the expansion rebuilds and compares the digest. On a mismatch the recipe's Save to the shared Library is **held,
  loudly** (the Library notice and the recipe say "this recipe's shared starting point couldn't be checked; take the
  Library's copy again before saving"), never merged from a guessed base.
- **An older CODEX after a rollback.** The mark lives in a new field (`_sharedSync.baseMark: { digest, savedAt }`) and
  `base` is removed, so an older CODEX sees **no base**, the documented path for a copy synced before 2026-11-11 (its
  Save takes only production keys it doesn't carry), not an empty base.
- **Allergens are never shortened.** A recipe with `allergenRemovalsConfirmed`, or whose allergens or production block
  differ from its base, always keeps its full base.

A recipe edited since (`local_ahead`, or any field the base covers changed) keeps its full base: then the base is the
only record of the shared version. **Gate (red on `main`). Kitchen failure: a full cupboard refuses a cook's recipe
Save, or a Save over a newer shared copy drops an allergen.** For fixed shared records, the saved Library holds the mark
where the base matches and the full base where it doesn't (always for confirmed removals); after `loadRecipeLibrary`,
every base is byte-identical to `main`'s; `_cxSharedThreeWayPlan` and `_cxSharedMergeSaveAllergens` give the same
result as `main` on every case in the 2026-11-11 merge gates; a changed rebuild (a stubbed snapshot function) holds the
Save with the words above; **rollback case:** a Library written with marks, read by `main`'s CODEX, takes the no-base
path and never drops or re-adds an allergen on the fixed cases.

**C2 — older history (dropped, Q-J ruled 2026-11-30).** The first draft moved all but 10 history entries per recipe to IndexedDB. History is
read by working logic, not only the History view:
- `_cxSharedLocallyEdited`: any local-action row means "edited here"; drop it and the next shared update overwrites a
  cook's edit;
- the authorship and seed-rename checks;
- `_cxHasLegacyApprovalSignal`;
- the last-local-edit time;
- the retained-allergen notice, built from each row's `retainedAllergens` (food safety).

Doing it safely means a summary kept in the Library (has a local action, last local edit, approved, renamed, retained
allergen families), every reader above moved onto it, and a gate per reader (the same answer with 10 rows as with all,
and with the IndexedDB store empty), for about 100K. Jason ruled it not worth that (Q-J, 2026-11-30): history stays
in the Library as it is; revisit only with Q-F's whole-Library move.

## 7. Part 4 — logs and the orphan

### 7.1 `pp_autosave` (Q1)

No code on `main` of EXPO, DOOR, HUB or CODEX reads or writes `pp_autosave` (checked 2026-11-30 in each app's served
file; EXPO's own gate `storage_headroom_gate` lists it only as "never free"). EXPO v9.13 (#21, the DOOR-first boot)
retired session restore; this is that era's last save, unchanged since at least 2026-11-19 (526 KB then, the same
539,047 characters now). Q1 moves it once into EXPO's `expo-store` as `pp_autosave_held`: put, read back, compare, then
remove from the cupboard, named on the console and in EXPO's storage panel as "an old board from before v9.13, kept in
the larger store". It is **not** deleted (Q-A) and is **not** added to any list that deletes at boot.
**Gate (red on `main`). Kitchen failure: an item no one uses fills the cupboard and a Save is refused.** A boot with
`pp_autosave` leaves no such item in the cupboard and the held copy is byte-identical; with IndexedDB unavailable, the
item stays where it is; `_ledgerArchiveCandidates` gives the same answer with and without it (it scans every EXPO key
for change ids, so the gate proves the move changes nothing there).

### 7.2 DOOR's change log (Q4)

`concMenuChangeLog` has no cap and is written with a bare `localStorage.setItem` in three places (`saveChangeLog` and two
merge paths), so a full cupboard makes those writes throw. The full log already has a home: `change_log.json` in DOOR's
repository (351,514 characters, 214 entries), which every computer merges with.

**The hazard Q4 must avoid:** `saveChangeLog(arr)` pushes the array it saves. A naive cap would push a short log and
shorten `change_log.json` for every computer. So Q4 caps only the cupboard copy (lean: the newest 90 days, Q-G), and
the push always sends the repository log merged with the local one, never less than the repository holds. The writes go
through `doorSetItemSafe`. **The trim runs on every write of `concMenuChangeLog`**, not only in `saveChangeLog`: DOOR's
sync merges `change_log.json` into the local log, which re-adds every old entry on each pull, so the two merge paths
trim too (one shared trim function). Entries older than 90 days are 80,253 characters today, so Q4 frees **about 80K**. Most of
the log is `afterSig` (172K), which DOOR's Undo uses, so it is not trimmed; recent entries keep it in full.
**Gate (red on `main`). Kitchen failure: a menu edit's log write throws on a full cupboard, or a cap shortens the shared
change history for every computer.** After 1,000 old entries the cupboard holds only the newest 90 days, also right
after a sync pull of the full `change_log.json`; the pushed
`change_log.json` still holds every entry it held before plus the new one; Undo on a recent entry works as on `main`;
DOOR's Change log screen offers the older entries from the repository.

### 7.3 EXPO's old changes, receipts and recipe records (L1, was Q3 and E1)

The first draft had the cause wrong. EXPO's archive does run: `_measureStorage` counts bytes (characters × 2), so EXPO's
own share sits around its 4 MiB budget, and boot calls `_archiveOldLedger` once EXPO passes 75% of it. It moves
nothing because `_ledgerArchiveCandidates` skips any change whose id appears in **any other EXPO key**, and two keys
name almost every change:
- `pp_decision_recipe_sigs` (86K): the recipe each change was made against, keyed by change id;
- `pp_shared_acceptance_receipts` (137K, "do not clear"): keyed by `bySegmentId`, each receipt naming its
  `localDecisionId`.

So E1 (move their entries after the archive) was circular: nothing was ever archived for them to follow. L1 is one
slice: the reference scan leaves those two keys out, and the archive moves a change, its recipe record and every receipt
naming it **in one step** (one IndexedDB write, read back, then the cupboard writes); "Bring them back" restores all
three. A receipt naming a change that is not archived stays. **Gate (red on `main`). Kitchen failure: the change list
and its receipts fill the cupboard, or an archived change loses the proof that the shared plan accepted it.** A 61-day-old
replaced change with a recipe record and a receipt is archived with both; the cupboard's three keys lose exactly those
entries; bringing it back restores all three byte for byte; the shared-plan acceptance check and the "made against an
older recipe" flags read the same as `main`. **What L1 frees is unknown until counted on real data**; L1's first step
is a read-only count on Jason's computer, recorded in §0.

## 8. Part 5 — one storage reading and an alarm before it is full (A1)

"Silent when it works, loud when it breaks" (Jason, 2026-11-07). A full cupboard is an **operations** break (a save
that may not land, an offline copy that may be gone), and it should be caught before it happens.

- **One reading for all four apps,** a second small block copied byte for byte (A1 does not need IndexedDB): it sums
  every item's key and value **in characters** (EXPO's bytes are characters × 2; A1's line uses characters and a
  percentage, so the four apps show the same numbers), and names the owner by one table that fixes today's mislabel
  (CODEX's `_cxStorageOwner` counts HUB's `door_routing_cache`, `door_menu_rexdale_current_cache` and
  `door_recipe_prod_records_cache` as DOOR's, the 2026-11-19 correction). After K0 it also lists the shared store.
- **Levels** (lean, Q-H):
  - under **70%**: nothing shown;
  - **70–85%**: a quiet line where each app already shows its status to supervisors (EXPO Settings/Save card, DOOR
    Settings, HUB Settings, CODEX Administration → Storage used): "Browser storage on this computer is 78% full
    (DOOR 31%, EXPO 29%, CODEX 23%, HUB 4%). Nothing is lost yet; tell Jason." plus one console line;
  - **over 85%**: the same line on the screen in use, once a day per computer, naming the three largest items and their
    apps;
  - **a refused save** stays as each app says it today (EXPO's toast and cleanup panel, CODEX's toast).
- **"A note to Jason"**: no HOUSE channel sends one yet. Until one exists the line says "tell Jason".

**Gate (red on `main`). Kitchen failure: the cupboard fills with no warning and a cook's Save is the first sign.** A
cupboard seeded to 60%, 78% and 90% shows nothing, the quiet line, and the on-screen line, in each app, with the same
numbers in all four; the owner table puts each `door_*` item HUB writes under HUB.

## 9. Slices in order

One PR per slice, each with the gate named above failing on `main` first. Paired changes (K0's block, A1's block) ship
byte for byte; K0's database never changes version, so no K slice needs the other apps in its change set.

1. **H0** (HOUSE): this plan. Done when merged.
2. **First wave:** Q2 (HUB), Q4 (DOOR), Q1 (EXPO), A1 (all four), **K0 (HOUSE) and K1 (HUB)**. The quick wins alone
   leave the cupboard about 84%, at the alarm line, growing about 65K a day; K1 takes HUB's about 800K out too (Q-L).
3. **K2 EXPO (after #705) → K3 DOOR → K4 CODEX**, one at a time. Proven-seams row 12 lands with K1.
4. **L1** (EXPO, after #705), independent of the K slices; it starts with its read-only count. **C1** is held (Q-M).
5. **Close:** re-run the census on Jason's Edge, record it here and in the ledger, retire this line.

## 10. What this plan does not do

- Clear or move anyone's working data on a guess; delete `pp_autosave` (held, Q-A).
- Change any feed, file shape or what an app reads from a file (Q2 changes only what HUB **keeps**).
- Move CODEX's whole Library, DOOR's menu or residents, or EXPO's Save to IndexedDB (Q-F, Q-I).
- Trim CODEX's history (C2 dropped, Q-J).
- Touch PROOF (it shares the address but holds little; its bare writes are proven-seams row 1's open gap).
- Give HUB a built-in board. Every other app already opens on its built-in copy when the kept-copy step is skipped;
  HUB, which has none, keeps its board in the cupboard when IndexedDB can't open (§4.3, Q-K).

## 11. The ledger line

**Added to the ledger 2026-12-01** (the close-out PR), under **Open cross-app lines**, updated to say the line is built
and with the close-out census; and the Operating rules figure "(3.55M of about 5M characters used on Jason's Edge,
2026-10-31)" now reads "(about 62%, 3.23M of 5.24M, on Jason's Edge 2026-12-01, after the shared storage line)".

## 12. Calls for Jason — all ruled on the leans, 2026-11-30 (Q-M later the same day)

Jason, 2026-11-30: "Yes, all on leans". Each call below is ruled as its lean reads; Q-E was folded into Q-J before the
ruling.

| # | Question | Lean | Ruling |
| --- | --- | --- | --- |
| Q-A | `pp_autosave` (539K, an EXPO board from before v9.13 that nothing reads): hold it in IndexedDB, or delete it? | **Hold it** in IndexedDB (Q1), out of the cupboard; delete it after 30 days unless someone asks for it, as its own one-line PR. | **Ruled 2026-11-30, on the lean** |
| Q-B | Where kept copies go: IndexedDB or the Cache API? | **IndexedDB**: EXPO has used it since 2026-10-07, it works the same in every app, and the Cache API isn't there from `file://`. | **Ruled 2026-11-30, on the lean** |
| Q-C | One shared store for all four apps (one copy per file), or each app its own store? | **One shared store.** It ends the duplicates and gives the alarm one place to look. Its version never changes, so no app's upgrade waits on another. | **Ruled 2026-11-30, on the lean** |
| Q-D | Ask the browser to keep the larger store ("persistent storage")? | **Yes, ask once.** Edge and Chrome decide without asking the cook; Firefox shows a prompt, and the kitchens' browsers haven't been checked, so K0 asks only where it doesn't prompt. Each moved part leaves a count, so a loss is said out loud either way. | **Ruled 2026-11-30, on the lean** |
| Q-E | (Folded into Q-J.) | — | — |
| Q-F | Should CODEX's whole Library (and EXPO's Save) move to IndexedDB later? | **Not now, with a trigger:** start that plan when `concRecipeLibrary` passes 1.5M characters, or the cupboard passes 70% after the K slices, whichever comes first. The Library doubled in three weeks; it may come soon. | **Ruled 2026-11-30, on the lean** |
| Q-G | DOOR's change log on the computer: keep how much? | **The newest 90 days**; the repository keeps everything and DOOR's Change log screen offers the rest. | **Ruled 2026-11-30, on the lean** |
| Q-H | The alarm: 70% quiet line, 85% on screen, "tell Jason" in the words; should it also send you a receipt with a publish? | **Yes to the levels and words; no receipt yet.** Add one when HOUSE has a note channel. | **Ruled 2026-11-30, on the lean** |
| Q-I | When DOOR keeps each site's menu separately (multi-site plan D1), do DOOR's working menu items move to IndexedDB then? | **Yes, decide it in D1**: each new site would otherwise add DOOR's 380K of menu working data to the cupboard. | **Ruled 2026-11-30, on the lean** |
| Q-J | CODEX history (C2): build the summary, move every reader onto it and gate each, to free about 100K? | **Drop C2.** The readers include "edited here" (a cook's edit kept over a shared update) and the retained-allergen notice; about 100K is not worth that risk. Revisit with Q-F. | **Ruled 2026-11-30, on the lean** |
| Q-K | HUB has no built-in board. When IndexedDB can't open, may HUB keep its board in the old storage as today? | **Yes**, for `hub_schedule.json` only and only then; otherwise a HUB tablet without IndexedDB shows "Schedule data unavailable" whenever it is offline. | **Ruled 2026-11-30, on the lean** |
| Q-L | Move K0 and K1 (HUB, about 800K) into the first wave with the quick wins? | **Yes.** The quick wins alone leave the cupboard about 84%, at the 85% line, growing about 65K a day; K1 brings it to about 69%. | **Ruled 2026-11-30, on the lean** |
| Q-M | (Second review, 2026-11-30, after the ruling above.) C1 checks each mark against rebuild code that changes often. Build it now with a versioned rebuild or a fetch from the `shared-library` branch, or hold it? | **Hold C1 until Q-F's trigger** (the Library at 1.5M, or the cupboard at 70% after the K slices): moving the whole Library makes C1 moot, and the Library is at 1.19M. | **Ruled 2026-11-30, on the lean** (Jason: "follow leans") |

Order: quick wins with K0, K1 and A1 first; the other K slices one app at a time; never in the same PR as the plate
plan's F1.
