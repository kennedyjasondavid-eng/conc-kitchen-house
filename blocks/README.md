# HOUSE shared blocks

Plain browser code that each HOUSE app copies **byte for byte** into its single HTML file. Single-file HTML rules out
a shared script, so the copy is the mechanism and a pinned digest stops the copies drifting (proven-seams row 11's
pattern). Plan: [`docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md`](../docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md)
(ruled 2026-11-30). No build step, no library, nothing fetched.

| Block | File | Markers | sha256 (LF, START to END inclusive) | Gate here |
| --- | --- | --- | --- | --- |
| **K0 kept copies** | [`house_kept_copies.js`](house_kept_copies.js) | `/* HOUSE_TESTABLE_CORE_START kept-copies */` … `END kept-copies */` | `a8befc56656726940b4a9239d5a040be95d7a35a0a12bb001929f1588fd54501` | `tests/house_kept_copies_gate.mjs` (Chromium) |
| **A1 storage alarm** | [`house_storage_alarm.js`](house_storage_alarm.js) | `/* HOUSE_TESTABLE_CORE_START storage-alarm */` … `END storage-alarm */` | `55eb9da2b6bfc9a296848445b870fa66eec9417fb804bd66c7746a01110c6d3d` | `tests/house_storage_alarm_gate.mjs` (Chromium) |

`tests/house_blocks_pin_gate.mjs` pins both digests here. CI: `.github/workflows/storage-blocks-gate.yml`.

## K0 — kept copies of published files (§4.2, with the 2026-11-30 second-review changes)

One IndexedDB database, `house-kept-copies`, **version 1 for good** (a new shape is a new database name), with two
object stores: `files` (the shared copy, one per file: `{ file, text, source, kind, fetchedAt, order }`) and
`accepted` (each app's own last-accepted copy of a file, with its text). Every call is async and never throws; a
failure is `null` / `false` and one console line.

| Call | Use |
| --- | --- |
| `houseKeptCopyPut(source, text, { app?, file? })` | after a good live fetch from `source` (the address it came from). With `app`, after the app has checked the text: it also becomes that app's last-accepted copy, in the same transaction. `'stored'`, `'same'` (the same text or publication; only when and where it was seen change), `'older'` (refused), or `false`. |
| `houseKeptCopyPutAll(items, { app?, together?, live? })` | several fetches in one transaction; with `together`, if one is refused none is written (`'held'`). Both put calls take `live: false` for text from a cache the app knows may be stale: it then replaces a kept copy only when its own stamp says it is later. |
| `houseKeptCopyRead(app, file, accept)` | the kept-copy step of the three-step read (live → kept copy → built-in). `accept(text)` is the app's own check. The shared copy if the app accepts it (it then becomes the app's last-accepted copy), else the app's own last-accepted copy if it still accepts that, else `null`. `{ text, fetchedAt, source, from: 'shared' \| 'accepted' }`. |
| `houseKeptCopyGet(file)`, `houseKeptCopyAccepted(app, file)` | the raw entries, for a census or a test. |
| `houseKeptCopyList()` | the census: `[{ file, chars, source, fetchedAt, order }]` (no text) or `null`. |
| `houseKeptCopyAdoptAll(items, { app, accept })`, `houseKeptCopyAdopt(file, storageKey, { app, accept, fetchedAt? })` | once per K slice: move the app's old cupboard copies in (put, read back, compare, then remove, in the order listed). `'moved'`, `'superseded'` (the store already held this publication or a later one), `'none'`, or `false` (every item stays where it is). |

- **Key: repository and path** (`conc-kitchen-door/menu_current.json`), the same whichever way the file was read:
  Pages, raw (also `refs/heads/<x>` / `refs/tags/<x>`), or the Contents API with a key (DOOR).
  `houseKeptCopyFile(address)` derives it, only for HOUSE's account (`HOUSE_KEPT_COPY_OWNER`, which changes when the
  apps move to a CONC organization) and its `conc-*` repositories, the repository name lowercased; any other address
  is not kept. The same file twice in one write is refused. The branch is not part of the key: a caller reading one file from two
  branches passes its own `file`. The entry keeps its `source` with no query, fragment or credentials.
- **Which copy wins** (decided inside one read-write transaction, so two apps writing at once can't put an older file
  back):
  - the same text is the same file;
  - DOOR's F4 stamp (`_meta.flow.publication`): a higher sequence in the same epoch; across epochs, the export times
    when both carry one (a late answer from the old epoch never replaces the new one), else the later fetch;
  - otherwise a full time (`_meta.exported`, `_meta.generated` as in CODEX's Library, or a top-level `_generated`
    as in HUB's board) that is not earlier;
  - otherwise, with no stamp, the later live fetch, except that **a Pages copy never replaces one read from the
    repository itself (raw or the Contents API) less than 15 minutes before**: Pages' cache can hand back the
    older file after a newer raw read. A Pages answer with the same text doesn't turn the repository read into a
    Pages one, so the guard still holds against another Pages edge with the old file. The cost: a genuinely newer
    unstamped file seen only through Pages waits up to 15 minutes after a raw read of the older one.
  - `_meta.version` is never ordered (version contract D7).
- **Each app keeps its own last-accepted copy** (design change 2). Chosen over "keep the previous version in the
  shared store" because the store can't know which versions each app refuses: an app can refuse two publications in
  a row, and two apps can refuse different ones, so one previous version is not enough for every app. A copy per app
  that refuses versions (EXPO, HUB, DOOR, CODEX) is one write in the same transaction as the shared copy, it is
  written only when the text changes, and IndexedDB space is not the scarce thing (the cupboard is). A slow tab never
  puts an older copy back over the app's later one (ordered the same way as the shared copy, in one transaction), and
  the app's copy keeps the time it was really fetched.
- **No key or token is ever stored** (design change 4): the file key and `source` drop queries and credentials, and
  text that carries a GitHub key (`ghp_…`, `github_pat_…`), a bearer header or a raw-download token (`GHSAT…`,
  `?token=` in a private file's `download_url`) is refused.
- **HUB's board and `hub_schedule_version` move together** (design change 5, for K1): `houseKeptCopyPutAll(…,
  { together: true })` writes both or neither; `houseKeptCopyAdoptAll([board, version], { …, together: true })` moves
  both, removing the board from the cupboard first and the version marker last, only after both are read back. When
  the store already holds a later board (CODEX reads it too), the old marker never lands beside it: both old items are
  superseded and leave, and HUB keeps its old board as its own copy.
- **Moving old copies in** needs the app and its check: `accept` refuses a derived or reshaped copy (HUB's
  `door_recipe_prod_records_cache` is not `recipe_production.json`), which is then never moved in under the file's
  name; the app's freeing list clears it. Each moved item also becomes the app's last-accepted copy unless it has one.
- **Opening:** a 3-second limit; a blocked, failed or timed-out open means "no kept copy" at once for the next 60
  seconds, then the next call tries again (a tablet left open for days recovers without a reload); the connection
  closes itself when another page changes or deletes the database.
- **Persistent storage** is asked once per page after the first good open, only in Chromium browsers (Edge, Chrome),
  which don't prompt the cook (Q-D). Never in Firefox.
- **The block keeps text only.** Parsing and every check stay in the app. When IndexedDB can't open, the app goes from
  live to built-in and writes **nothing** to the cupboard instead, except HUB's board (Q-K).

## A1 — one storage reading and alarm (§8)

`houseStorageCheck({ app })` → `{ ok, level, percent, line, onScreen, reading }`, in **characters** (key plus value;
the cupboard on this address takes exactly 5,242,880, as the gate proves in Chromium).

- `level` is `'none'` under 70%, `'quiet'` from 70%, `'screen'` from 85% (whole percentages, rounded down).
- `line` (empty under 70%), the same words in every app: *"Browser storage on this computer is 78% full (CODEX 23%,
  DOOR 21%, EXPO 17%, HUB 15%). Nothing is lost yet; tell Jason."* Each app's share is of the whole cupboard. From 85%
  it adds the three largest items: *"Largest: concRecipeLibrary (CODEX, 1,415,577 characters), …"*.
- Show `line` where the app already shows status to supervisors (EXPO Settings / Save card, DOOR Settings, HUB
  Settings, CODEX Administration → Storage used). When `onScreen` is true, also show it on the screen in use: the
  block has already marked today (`house_storage_alarm_shown`, shared by the four apps), so it comes at most once a
  day per computer.
- Owners come from one table, `houseStorageOwner(key)`: HUB's `door_routing_cache`, `door_routing_cache_at`,
  `door_registry_cache`, `door_recipe_prod_cache`, `door_recipe_prod_records_cache` and `door_menu_<site>_current_cache`
  are HUB's (the 2026-11-19 correction).
- `houseStorageReadingWithKeptCopies()` adds the K0 store's count and size for a census (when the app carries K0).
- The on-screen showing is never used up by a tab nobody is looking at (`document.visibilityState === 'hidden'`):
  DOOR and EXPO reload an out-of-date tab in the background.

## Copying a block into an app

1. Copy from the START marker line to the END marker line, exactly, into a classic `<script>` in the app's HTML (not
   a module; the names are page globals, all prefixed `houseKeptCopy` / `houseStorage` / `HOUSE_`). Put it **above
   any code that calls it**, ideally in its own `<script>` before the app's. (A call from above still works: the
   functions read built-in values when the block's settings haven't run yet, and the gates prove it.)
2. Add a pin gate to the app's tests (the app's own runner; this is DOOR's `node:test` shape):

```js
// Prevents: the app's copy of HOUSE's shared <block> drifting from the reference (conc-kitchen-house blocks/).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';

const PINNED = 'a8befc56656726940b4a9239d5a040be95d7a35a0a12bb001929f1588fd54501'; // kept-copies; storage-alarm: 55eb9da2b6bfc9a296848445b870fa66eec9417fb804bd66c7746a01110c6d3d
const NAME = 'kept-copies';
test(`the ${NAME} block is HOUSE's, byte for byte`, () => {
  const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8').replace(/\r\n?/g, '\n');
  const start = `/* HOUSE_TESTABLE_CORE_START ${NAME} */`, end = `/* HOUSE_TESTABLE_CORE_END ${NAME} */`;
  const a = html.indexOf(start), e = html.indexOf(end);
  assert.ok(a >= 0 && e > a && html.indexOf(start, a + 1) === -1, 'one block, with both markers');
  const digest = createHash('sha256').update(html.slice(a, e + end.length), 'utf8').digest('hex');
  assert.equal(digest, PINNED, 'change the block in conc-kitchen-house blocks/ and every app together');
});
```

3. The app's own behaviour gates (K1–K4, the A1 app slices) run in its existing Playwright step, where IndexedDB is
   real.

## Where each app carries them

Filled in as each slice lands (the plan's §0 owns the status; checked 2026-12-01):

| App | K0 kept copies | A1 storage alarm |
| --- | --- | --- |
| HUB (`CONC_Production_Hub.html`) | **carries it**: K1, conc-kitchen-hub #88 (`b2a8232`) | **carries it**: conc-kitchen-hub #89 (`3d8d3a1`) |
| EXPO (`index.html`) | **carries it**: K2, conc-kitchen-expo #710 and #717 (`2ceac5b`, v9.49.195) | **carries it**: conc-kitchen-expo #708 |
| DOOR (`index.html`) | **carries it**: K3, conc-kitchen-door #328 (`d8a154b`, v31-standard.176) | **carries it**: conc-kitchen-door #324 (`388bf1b`, v31-standard.174) |
| CODEX (`index.html`) | **carries it**: K4, conc-recipe-hub #449 (`a26ba82`) | **carries it**: conc-recipe-hub #447 (`3720370`) |
