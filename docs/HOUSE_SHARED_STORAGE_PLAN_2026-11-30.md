# HOUSE shared browser storage: out of the full cupboard — plan, 2026-11-30

On 2026-11-30 CODEX on Jason's work computer (Edge) said "storage is full" again. DOOR, EXPO, HUB and CODEX are
served from one address (`kennedyjasondavid-eng.github.io`), so they share one browser storage cupboard of about
5,242,880 characters. It held **5,234,219 in 133 saved items**: full. This plan is the lasting fix. It is slice 2 of
the 2026-11-19 storage plan (`docs/HOUSE_STORAGE_PLAN_2026-11-19.md`, whose slice 1 taught each app to clear its own
kept copies when a save fails), and it owns that line's status from here (§0).

**The short version.** About half of the cupboard is copies of files the apps can fetch again (the shared Library, the
menu, the routing, the staff board, the recipe feed), several of them kept two or three times, plus one 539K item no app
has read since September. Those move to the browser's much larger second store (IndexedDB, where EXPO already keeps its
board history since 2026-10-07), one copy per file. The cupboard then holds only what people made: recipes, menu edits,
residents, schedule saves, change lists. Each app says so quietly when the cupboard passes 70%, and on the screen at 85%,
long before a save fails.

No app code is in this PR. Every slice below is its own PR with a gate that fails on `main` first. Jason rules on §12.

## 0. Status

| Slice | What | Repo | Frees (on Jason's Edge) | State |
| --- | --- | --- | --- | --- |
| H0 | This plan; the 2026-11-19 plan points here for slice 2 | HOUSE | — | This PR |
| Q1 | EXPO moves the unread `pp_autosave` into IndexedDB once (a held copy, nothing deleted) | EXPO | 539K | Not started (after EXPO #704; Q-A) |
| Q2 | HUB keeps only the part of the routing file it reads | HUB | about 205K | Not started |
| Q3 | EXPO's 60-day ledger archive runs when the cupboard is full, not only when EXPO's own share is | EXPO | part of 258K | Not started (after EXPO #704) |
| Q4 | DOOR's change log keeps recent entries on the computer; the repository keeps all | DOOR | about 200K | Not started (Q-G) |
| A1 | One storage reading and alarm in all four apps (70% quiet line, 85% on screen) | HOUSE + all four | — | Not started (Q-H) |
| K0 | The kept-copy block: one IndexedDB store of published files, keyed by address | HOUSE | — | Not started (Q-B, Q-C, Q-D) |
| K1–K4 | HUB, EXPO, DOOR, CODEX read their published files through the block; old items moved once | each app | about 1.73M together | Not started (after K0) |
| C1 | CODEX keeps a "same as this recipe" mark instead of a second full copy in `_sharedSync.base` | CODEX | most of 242K | Not started |
| C2 | CODEX moves older recipe history into IndexedDB, with a count kept in the cupboard | CODEX | most of 107K | Not started (Q-E) |
| E1 | EXPO's acceptance receipts and recipe signatures follow their changes into the archive | EXPO | part of 223K | Not started (after Q3) |

Together: about 2.6M of the 5.23M, so the cupboard would sit near 50% with today's data, and the files that are
growing fastest (the Library, the menu, the board) no longer count against it at all.

## 1. What was measured

**The 2026-11-30 census** (Edge, Default profile, before the four-item quick fix Jason was given). Characters are key
plus value, as CODEX's Administration → Storage used counts them (`_cxStorageCensus`).

| Saved item | App | Characters | 2026-11-19 | Kind |
| --- | --- | ---: | ---: | --- |
| `concRecipeLibrary` | CODEX | 1,189,516 | 1,085K | working data (recipes), 40% of it record-keeping (§6) |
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
| `pp_shared_acceptance_receipts` | EXPO | 137,413 | — | record-keeping, no cap (§7.4) |
| `concRegistryState` | DOOR | 99,376 | — | working data (residents) — never touched |
| `pp_decision_recipe_sigs` | EXPO | 85,581 | — | record-keeping, no cap (§7.4) |

The seven kept copies in that table alone hold **1,733,567** characters (33% of the cupboard).

**Why it filled again eleven days after the last fix.** It grew about 1.37M since 2026-11-09, and almost all of it is
files getting bigger, not new habits:
- The shared Library went from 33 recipes to **104** (live file 318,609 characters minified), and two apps each keep a
  whole copy (DOOR's went from 43K to 308K). The plate work (`docs/HOUSE_PLATE_FINAL_STATE_PLAN_2026-11-30.md`) adds
  more shared records.
- DOOR's routing file gained F4's exact-date routing: the live file's top-level `flow` part is **204,504** of its
  characters (`flow.recipes` 179,984). HUB keeps the whole file; HUB reads only `_meta` and `routing` (22,032).
- CODEX's own Library doubled (602K → 1,190K) as shared records arrived, each carrying its three-way-merge base.
- DOOR's change log nearly tripled (100K → 283K); DOOR #321 (open) adds 618 more lines to `change_log.json`.
- The staff board grew with the plate work (305K → 413K); F7 and F8 of the plate plan add items under dishes.

So slice 1's rule (each app clears its own copies on a failed save) works but cannot keep up: the copies refill on the
next fetch, and the files keep growing. The ledger's "3.55M used on 2026-10-31" is stale (§11).

## 2. Where each kind of item goes

| Kind | Examples | Today | After this plan |
| --- | --- | --- | --- |
| **Kept copy** of a published file | the Library, menu, routing, board, recipe feed, sites, registry counts | in the cupboard, one per app | IndexedDB, **one per file address**, shared by the four apps (§4, §5) |
| **Working data** | recipes, menu edits, the base menu, residents, Saves, the change list, outboxes, settings, connection key | the cupboard | **stays**; never dropped on a guess |
| **Record-keeping** inside working data | CODEX bases and history; EXPO receipts and signatures; DOOR's change log | the cupboard, no caps | recent part stays; older part moves to IndexedDB with a count left in the cupboard, so a loss is said out loud |
| **Orphan** | `pp_autosave` | the cupboard | moved once to IndexedDB as a held copy; deleted only on Jason's say (Q-A) |

**The rules** (adding to the 2026-11-19 plan §2, which stays in force):
1. **The cupboard is for what people made.** A copy of a file the apps can fetch again does not live there.
2. **One kept copy per published file,** keyed by its full address, so a second site's menu (the multi-site plan) is a
   second address, not an overwrite.
3. **The three-step read stays:** live file → kept copy → built-in copy, in that order, in every app. A missing kept copy
   is never an error; it is the next step down. Opening an app from `file://` keeps working (§4.3).
4. **Working data is never moved or dropped on a guess.** Anything moved out of the cupboard leaves a count and a
   fingerprint behind; if the moved part is later missing, the app says so on screen (food safety and operations
   alarms as ruled 2026-11-07), never quietly.
5. **Each app still frees only its own items.** The shared kept-copy store is the one exception: any app may replace a
   file's copy with a newer fetch of the same address, because it is a copy of a file no app owns locally.

## 3. Work in flight this plan fits around (checked 2026-11-30)

| Open work | What it touches | How this plan fits |
| --- | --- | --- |
| EXPO #704 (F2b, plan the plate from DOOR's boxes, v9.49.181; a cloud session) | `index.html` +281, 35 gates, `tests/ux_baseline.json` | No storage code, but it reads the menu through `loadMenuFromDOOR`, the reader K2 reroutes. **Q1, Q3, E1 and K2 are cut after #704 merges**, on top of it. |
| DOOR #321 (link Wk1 THU legs and Green Beans, publication 75) | data only: `menu_current.json` +138, `change_log.json` +618 | No conflict. It makes the menu and change log larger (more pressure, not a clash). |
| Plate plan F1 (lists in "Also on the plate", DOOR, HUB, CODEX and EXPO together) | every app's menu reader | K1–K4 change only **where** the menu text is kept, not how it is read. A K slice that lands while F1 is open rebases onto it; K and F1 never share a PR. If they collide, F1 goes first (it is a food-safety change; storage is not). |
| Plate plan F7, F8 (items on the board, alternative plates) | EXPO's board payload, HUB | The board file grows; K1 takes HUB's copy out of the cupboard first, so the growth costs nothing there. |
| Multi-site menus plan D1 (DOOR keeps each site's data under its own keys) | DOOR's working menu keys | Per-site **kept copies** are handled by rule 2. Per-site **working data** would multiply DOOR's share of the cupboard; Q-I asks whether DOOR's working menu keys follow to IndexedDB when D1 is built. |

No other PRs are open in DOOR, EXPO, HUB, CODEX, PROOF or HOUSE.

## 4. Part 1 — kept copies move to IndexedDB (K0–K4)

### 4.1 The precedent

EXPO did this for its own biggest items on 2026-10-07 (save-trust PR-D, `_idbOpen` / `_idb.get` / `_idb.set` in EXPO
`index.html`): schedule history and the board copy of the last Save went to an IndexedDB store `expo-store`, with about
40 lines of plain browser code (no library, the single-file rule intact), and every caller falls back when IndexedDB
can't open. Its 60-day ledger archive (`pp_ledger_archive`) uses the same store and leaves a count in the cupboard
(`pp_ledger_archive_receipt`). That shape is what K0 copies.

IndexedDB is not counted in the 5M cupboard: the browser gives it a share of free disk space (gigabytes on a kitchen
computer). The Cache API was considered (Q-B): it also lives outside the cupboard, but it is built for responses, is
not available from `file://`, and nothing in HOUSE uses it yet.

### 4.2 The block (K0, HOUSE)

One small block of code, **copied byte for byte into each app** and pinned by a digest in each app's gate, the way
DOOR's flow-validity block is (proven-seams row 11). Single-file HTML rules out a shared script, so the copy is the
mechanism and the digest stops the copies drifting.

- **Store:** IndexedDB database `house-kept-copies`, one object store `files`, version 1. A change to the database
  version ships in all four apps in **one change set** (an app on an older version would block the upgrade).
- **Entry:** keyed by the file's address without the cache-buster (`https://…/conc-kitchen-door/menu_current.json`):
  `{ url, text, fetchedAt, stamp }`, where `text` is the file exactly as fetched and `stamp` is what the file says
  about itself (`_meta.exported` / `_meta.flow` / `_version`, whatever the file carries; empty if none).
- **Calls:** `houseKeptCopyPut(url, text)` after a good live fetch; `houseKeptCopyGet(url)` → the entry or `null`;
  `houseKeptCopyList()` for the census (§8). All three are async and never throw: a failure is `null` / `false` plus one
  console line.
- **Newer wins, never older:** a put compares stamps where the file has one and refuses to replace a copy with an older
  publication (DOOR's flow stamp, the board's `_version`), so a computer with a stale page can't push an old file over
  a newer one. Where a file has no stamp, the later fetch wins.
- **Each app keeps its own reading.** The block stores and returns the text. Parsing, checks (the flow-validity block,
  HUB's freshness check, EXPO's version refusals) stay in each app's reader, unchanged.

### 4.3 The three-step read and `file://`

Each app's fetch of a published file becomes: live (cache-busted, `no-store`, row 2) → `houseKeptCopyGet` →
built-in copy. What changes for a cook: nothing, except that the offline copy is no longer lost when the cupboard
fills. When IndexedDB can't open (a private window, some `file://` cases, a blocked store), the kept-copy step is simply
skipped: the app goes from live to built-in, as it already does today when its kept copy has been cleared. **It does not
fall back to the cupboard** (that would refill it).

`navigator.storage.persist()` is asked for once (Q-D). Kept copies don't need it (they can be fetched again); the moved
record-keeping in §6–§7 does, and carries its own count in the cupboard in case the browser clears the store anyway.

### 4.4 Each app's adoption (K1–K4)

One PR per app, any order after K0, HUB first (smallest file, biggest copy). Each one:
1. routes its published-file readers through the block (list below);
2. at boot, **moves** its old cupboard items into the block once (put, read back, compare, then remove the old item) and
   names each on the console; an item that can't be moved stays where it is;
3. adds its keys to `DOOR_RETIRED_KEYS` / `EXPO_EXPENDABLE_CACHES` / `HUB_EXPENDABLE_CACHES` /
   `CX_STORAGE_EXPENDABLE_KEYS` (whichever is that app's list) so an old copy that reappears is freed first.

| App | Readers and old items |
| --- | --- |
| K1 HUB | `hub_schedule_cache` + `hub_schedule_version`; `door_routing_cache` (+ `_at`); `door_menu_rexdale_current_cache`; `door_recipe_prod_records_cache` (+ `door_recipe_prod_cache`); `door_registry_cache`; `hub_orders_cache`; `hub_house_sites_cache`. `hub_library_public_ids_cache` already keeps only recipe IDs (the right habit) and moves too. |
| K2 EXPO | `pp_library_public_cache` (`_writeCacheSafe`, R3), `pp_recipe_prod_cache`, `pp_door_menu_cache`, `pp_routing_cache`, `pp_door_dated_cache`, `pp_registry_cache`, `pp_house_sites_cache`, `pp_site_profile_cache`, and `pp_recipe_data` if still written. `STORAGE_KEY_DESCRIPTIONS` rows for them say "kept in the shared offline store". `pp_shared_state_cache` is the shared plan, **not** a published file on Pages: it stays. |
| K3 DOOR | `door_shared_library_cache` (`loadSharedLibrary`), `door_recipe_data_cache`, `door_house_sites_cache`. DOOR's own working copies (`concUploadedMenu`, `concMenuBase`, the registry) are not kept copies and stay. |
| K4 CODEX | `concHouseSites`, `concRecipeAliases`, `concDoorMenuNames`, `concDoorNumbers:<file>`, `concHubCycleStart` (small today; done for one rule everywhere and so the census reads true). |

**Gate for each K slice (fails on `main` first):** a populated boot with the old items holds **none** of them in the
cupboard afterwards and the block holds the same text; with the live fetch blocked, the app opens on the kept copy from
the block (the same screen as `main` gives from the cupboard); with IndexedDB unavailable, it opens on the built-in
copy and writes **nothing** to the cupboard; the K0 digest matches. Runs in each app's existing browser (Playwright)
step, where IndexedDB is real.

**Proposed proven-seams row 12** (added to `HOUSE_PROVEN_SEAMS.md` with its machine anchors in K1, when the first app
carries it, so the verifier never checks an anchor that doesn't exist yet):

> | 12 | **Kept copy of a published file** — a copy kept in the shared 5M cupboard refills it on every fetch, is kept again
> by each app, and is the first thing lost when the cupboard is full | `houseKeptCopyPut` / `houseKeptCopyGet` /
> `houseKeptCopyList`: one IndexedDB store `house-kept-copies`, one entry per file address, newer stamp wins; read
> live → kept copy → built-in, the kept-copy step skipped (never moved back into the cupboard) when IndexedDB can't
> open. Copied byte for byte, the block's digest pinned in each app's gate (row 11's pattern) | HOUSE (the reference
> block and its digest); HUB, EXPO, DOOR, CODEX | (filled in as K1–K4 land) |

## 5. Part 2 — stopping the duplicates

With one entry per file address (rule 2), the duplicates end as each K slice lands, with no further work:

| Published file | Kept today by (on Jason's Edge) | After K1–K4 |
| --- | --- | --- |
| CODEX `library_public.json` (318,609, 104 recipes) | EXPO `pp_library_public_cache` 308K, DOOR `door_shared_library_cache` 308K, HUB ids only | one entry |
| DOOR `menu_current.json` (163,644 minified) | EXPO `pp_door_menu_cache` 156K, HUB `door_menu_rexdale_current_cache` 164K, CODEX `concDoorMenuNames` (names only) | one entry |
| DOOR `routing_by_meal.json` (227K minified) | HUB `door_routing_cache` 227K, EXPO `pp_routing_cache`, CODEX `concDoorNumbers:` | one entry |
| CODEX `recipe_production.json` (237,794) | EXPO `pp_recipe_prod_cache` 158K, HUB `door_recipe_prod_records_cache` | one entry |
| HUB `hub_schedule.json` (412,666) | HUB `hub_schedule_cache` 413K | one entry |
| HOUSE `sites.json` | CODEX, EXPO, DOOR, HUB each | one entry |

**"The menu about five times"** is two kept copies (EXPO, HUB) plus DOOR's two **working** copies (`concUploadedMenu`,
the base this computer imported; `concMenuBase`, the edits on top) plus CODEX's names. Only the two kept copies are
duplicates. DOOR's two are what DOOR edits and publishes from: they stay (Q-I asks about their future).

**Keeping only what is read (Q2, now, before K1).** HUB keeps the whole routing file but reads `_meta` and `routing`
only; F4's `flow` part (204,504) is never read from HUB's copy. Q2 keeps `{_meta, routing}`. Gate: a routing file with a
large `flow` part leaves a HUB copy without it, and HUB's portion links and F4 ageing are the same as `main`'s on the
fixed example (red on `main`: the whole file is kept). After K1 the copy is the whole file again, in IndexedDB, where
size no longer matters.

## 6. Part 3 — CODEX's Library (C1, C2)

`concRecipeLibrary` is CODEX's working data: the recipes on this computer. It is **never** cleared or moved whole by
this plan (Q-F asks about later). About 40% of it is record-keeping:

| Part | Size (Jason's Edge) | What it is | Plan |
| --- | ---: | --- | --- |
| `_sharedSync.base` | 242K | for each shared recipe, the shared version this copy last took, kept for the three-way merge on Save (2026-11-11) | **C1** |
| `history` | 107K | each recipe's list of saves, installs and choices | **C2** |
| `authoringEvidence`, `recipeIdentity`, `promotedBy`, `destinationReceipts`, `releaseDecisions` | about 125K together | how a recipe was read in, its identity, who promoted it, where it was sent, the Library update choices | **stay** (load-bearing for identity, feeds and choices that travel; small per recipe) |

**C1 — a mark instead of a second copy.** The base is built from the recipe itself (`_cxSharedBaseFromLocal(local, …)`
at install, at a matching update, and at a Save). While the recipe still matches what it took, rebuilding the base from
the recipe gives exactly the stored base, so storing it again is a second copy of the same recipe. C1 stores
`base: { sameAsRecipe: true, savedAt }` when, **at write time**, the rebuilt base equals the stored one key for key
(the exact test, not a guess), and rebuilds it when a Save needs it. A recipe edited since (`local_ahead`, or any field
the base covers that the fingerprint doesn't, like allergens or the production block) keeps its full base, because then
the base is the only record of the shared version. **Gate (red on `main`):** for fixed shared records, the saved Library
holds the mark where the base matches and the full base where it doesn't; the merge plan `_cxSharedThreeWayPlan` gives
the same result as `main` on every case in the 2026-11-11 merge gates; a Library written by `main` reads back unchanged.

**C2 — older history to IndexedDB.** Each recipe keeps its newest entries in the cupboard (lean: 10, Q-E); older ones
move to a CODEX IndexedDB store with, in the cupboard, a per-recipe count and fingerprint of what moved. The History
view reads both. If the moved part is missing (cleared site data), History says "older history for N recipes is not on
this computer" instead of showing a shorter list as if complete. **Gate (red on `main`):** a recipe with 40 entries keeps
10 in the Library and 30 in the store, History lists 40; with the store emptied, it lists 10 and says what is missing.

What C1 and C2 never do: drop a field on a guess, change a recipe's content or fingerprint, or touch the feeds.

## 7. Part 4 — logs and the orphan

### 7.1 `pp_autosave` (Q1)

No code on `main` of EXPO, DOOR, HUB or CODEX reads or writes `pp_autosave` (checked 2026-11-30 in each app's served
file; EXPO's own gate `storage_headroom_gate` lists it only as "never free"). EXPO v9.13 (#21, the DOOR-first boot)
retired session restore; this is that era's last save, unchanged since at least 2026-11-19 (526 KB then, the same
539,047 characters now). Q1 moves it once into EXPO's `expo-store` as `pp_autosave_held` (put, read back, compare,
then remove from the cupboard; named on the console and in EXPO's storage panel as "an old board from before v9.13,
kept in the larger store"), the way DOOR's `DOOR_RETIRED_KEYS` retires `door_menu_reno_cache` but **without deleting
it** (Q-A). **Gate (red on `main`):** a boot with `pp_autosave` leaves no such item in the cupboard and the held copy is
byte-identical; with IndexedDB unavailable, the item stays where it is.

### 7.2 DOOR's change log (Q4)

`concMenuChangeLog` has no cap and is written with a bare `localStorage.setItem` in three places (`saveChangeLog` and two
merge paths), so a full cupboard makes those writes throw. The full log already has a home: `change_log.json` in DOOR's
repository, which every computer merges with on load.

**The hazard Q4 must avoid:** `saveChangeLog(arr)` pushes the array it saves. A cap applied naively would push a short
log and shorten `change_log.json` for every computer. So Q4 caps only the cupboard copy (lean: the newest 90 days, Q-G),
and the push always sends the repository log merged with the local one, never less than the repository holds. The
writes go through `doorSetItemSafe`. **Gate (red on `main`):** after 1,000 old entries, the cupboard holds only the newest
90 days; the pushed `change_log.json` still holds every entry it held before plus the new one; DOOR's Change log screen
offers the older entries from the repository.

### 7.3 EXPO's change list (Q3)

`pp_ledger` (258K) is working data, but EXPO already has the cure: replaced, inactive changes older than 60 days move to
`pp_ledger_archive` in IndexedDB (`_archiveOldLedger`). It never runs on Jason's computer, because
`ensureStorageHeadroom` calls it only when **EXPO's own** items pass `STORAGE_QUOTA_BUDGET` (4 MB), and EXPO's share is
about 2M; the cupboard fills from the other apps first. Q3 runs the archive at boot once a day regardless of size (it
only moves what it already would) and also when the **whole** cupboard passes 70%. **Gate (red on `main`):** EXPO's
items at 2M, the cupboard at 90%, 61-day-old replaced changes → archived, the receipt written, the board unchanged.

### 7.4 EXPO's receipts and signatures (E1)

`pp_shared_acceptance_receipts` (137K, "do not clear") and `pp_decision_recipe_sigs` (86K) have no cap and are keyed by
the changes they belong to. E1 moves the entries for archived changes with them (same store, same receipt), and brings
them back with "Bring them back". Nothing is dropped. **Gate (red on `main`):** archiving a change moves its receipt and
signature; bringing it back restores both byte for byte; the shared-plan acceptance check reads the same as `main`.

## 8. Part 5 — one storage reading and an alarm before it is full (A1)

"Silent when it works, loud when it breaks" (Jason, 2026-11-07). A full cupboard is an **operations** break (a save
that may not land, an offline copy that may be gone), and it should be caught before it happens.

- **One reading for all four apps,** a second small block copied byte for byte (with K0's or on its own; A1 does not
  need IndexedDB): it sums every item's key and value, as CODEX's `_cxStorageCensus` does, and names the owner by one
  table that fixes today's mislabel (CODEX's `_cxStorageOwner` counts HUB's `door_routing_cache`,
  `door_menu_rexdale_current_cache` and `door_recipe_prod_records_cache` as DOOR's, the 2026-11-19 correction). After K0,
  it also lists the shared store's entries.
- **Levels** (lean, Q-H):
  - under **70%**: nothing shown;
  - **70–85%**: a quiet line where each app already shows its status to supervisors (EXPO Settings/Save card, DOOR
    Settings, HUB Settings, CODEX Administration → Storage used): "Browser storage on this computer is 78% full
    (DOOR 31%, EXPO 29%, CODEX 23%, HUB 4%). Nothing is lost yet; tell Jason." plus one console line;
  - **over 85%**: the same line on the screen in use, once a day per computer, naming the three largest items and their
    apps;
  - **a refused save** stays as each app says it today (EXPO's toast and cleanup panel, CODEX's toast).
- **"A note to Jason"**: no HOUSE channel sends one yet. Until one exists the line says "tell Jason"; Q-H asks whether
  it should also ride a publish the computer already makes (EXPO's Publish, DOOR's outbox) as a one-line receipt.

**Gate (red on `main`):** a cupboard seeded to 60%, 78% and 90% shows nothing, the quiet line, and the on-screen line,
in each app, with the same numbers in all four; the owner table puts each `door_*` item HUB writes under HUB.

## 9. Slices in order

One PR per slice, each with the gate named above failing on `main` first. Paired changes (K0's database version, A1's
block) ship in the same change set across repos.

1. **H0** (HOUSE): this plan. Done when merged.
2. **Quick wins, any order, each small:** Q2 (HUB), Q4 (DOOR), then Q1 and Q3 (EXPO, after #704). Together about
   1M freed with no new machinery. **A1** alongside, so the next fill is seen at 70%.
3. **K0** (HOUSE): the block, its digest and a HOUSE gate that the reference text matches the digest.
4. **K1 HUB → K2 EXPO → K3 DOOR → K4 CODEX**, one at a time (each copies K0 and pins the digest). Proven-seams row 12
   lands with K1.
5. **C1, C2** (CODEX), after K4 or alongside; independent of the K slices.
6. **E1** (EXPO), after Q3.
7. **Close:** re-run the census on Jason's Edge, record it here and in the ledger, retire this line.

## 10. What this plan does not do

- Clear or move anyone's working data on a guess; delete `pp_autosave` (held, Q-A).
- Change any feed, file shape or what an app reads from a file (Q2 changes only what HUB **keeps**).
- Move CODEX's whole Library, DOOR's menu or residents, or EXPO's Save to IndexedDB (Q-F, Q-I).
- Touch PROOF (it shares the address but holds little; its bare writes are proven-seams row 1's open gap).
- Fix the private-window / `file://` cases beyond "the kept copy step is skipped": those already open on the built-in
  copy.

## 11. The ledger line to add

Under **Open cross-app lines**:

> - **Shared browser storage (2026-11-30).** Owner: `docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md` §0 (slice 2 of the
>   2026-11-19 storage plan, whose slice 1 is merged in all four apps). On 2026-11-30 Jason's Edge held 5,234,219 of
>   about 5,242,880 characters in 133 items and CODEX said storage is full; about 1.7M were copies of published files,
>   kept two or three times, and 539K an old EXPO item read by nothing. Kept copies move to one shared IndexedDB store,
>   one per file address (K0–K4, proposed proven-seams row 12); CODEX's merge bases and old history, DOOR's change log
>   and EXPO's old changes leave the cupboard with a count kept behind; every app shows the cupboard's use at 70% and on
>   screen at 85% (A1). Questions Q-A to Q-I for Jason.

And in **Operating rules**, the localStorage bullet's "(3.55M of about 5M characters used on Jason's Edge, 2026-10-31)"
becomes "(full on Jason's Edge on 2026-11-30, 5.23M of about 5.24M; see the shared storage line)". Neither edit is
made in this PR: a clone on Jason's computer holds an uncommitted ledger edit, so these go in with the next ledger pass.

## 12. Questions for Jason (each with a lean)

| # | Question | Lean |
| --- | --- | --- |
| Q-A | `pp_autosave` (539K, an EXPO board from before v9.13 that nothing reads): hold it in IndexedDB, or delete it? | **Hold it** in IndexedDB (Q1), out of the cupboard; delete it after 30 days unless someone asks for it, as its own one-line PR. |
| Q-B | Where kept copies go: IndexedDB or the Cache API? | **IndexedDB**: EXPO has used it since 2026-10-07, it works the same in every app, and the Cache API isn't there from `file://`. |
| Q-C | One shared store for all four apps (one copy per file), or each app its own store? | **One shared store.** It ends the duplicates and gives the alarm one place to look. The cost is that its database version moves in all four apps at once (§4.2). |
| Q-D | Ask the browser to keep the larger store ("persistent storage")? | **Yes, ask once**; kept copies don't need it, the moved history does, and each moved part leaves a count so a loss is said out loud either way. |
| Q-E | CODEX history: how many entries per recipe stay in the cupboard? | **The newest 10**; the rest move to IndexedDB and still show in History. |
| Q-F | Should CODEX's whole Library (and EXPO's Save) move to IndexedDB later? | **Not now.** After this plan it fits with room; a move of working data is a bigger change, better made with the SharePoint step (build-path phase 6), when the Library's home moves anyway. |
| Q-G | DOOR's change log on the computer: keep how much? | **The newest 90 days**; the repository keeps everything and DOOR's Change log screen offers the rest. |
| Q-H | The alarm: 70% quiet line, 85% on screen, "tell Jason" in the words; should it also send you a receipt with a publish? | **Yes to the levels and words; no receipt yet.** Add one when HOUSE has a note channel. |
| Q-I | When DOOR keeps each site's menu separately (multi-site plan D1), do DOOR's working menu items move to IndexedDB then? | **Yes, decide it in D1**: each new site would otherwise add DOOR's 380K of menu working data to the cupboard. |

Order question folded into §9: quick wins first, the K slices one app at a time after EXPO #704, never in the same PR as
the plate plan's F1.
