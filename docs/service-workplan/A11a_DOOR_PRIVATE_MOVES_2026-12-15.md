# A11a · What moves when DOOR's repository goes private · 2026-12-15

Jason, 2026-12-15 (rulings index, was Decisions 33): "We can keep publishing as we have been for DOOR. Repo move to Private can happen any time, though we need to consider what other moves are needed as part of that, including a move for DOOR CIs to my local VM."

The plan already stands in the ledger ("DOOR resident-data privacy", phases 1 to 5; phases 1 and 2 done). This page lists what that plan needs around the switch, read from code and workflows on DOOR `065e72a`, EXPO `4386df0`, HUB `3b53c96` and CODEX `8b716e7`. Nothing here changes access; the switch stays Jason's (phase 4).

## What already holds

- **Other apps need no change.** Their own code reads DOOR only through DOOR's Pages:
  - EXPO: `menu_current`, `routing_by_meal`, `registry_summary`, `meal_swaps`, `special_meals`.
  - HUB: `menu_current`, `routing_by_meal`, `registry_summary`.
  - CODEX: `menu_current`, `routing_by_meal`.
  - The apps' `raw.githubusercontent.com` and API addresses for DOOR appear only in tests and docs.
- **Pages serves only the app and seven files** (`pages.yml`): `menu_current`, `routing_by_meal`, `registry_summary`, `meal_swaps`, `meal_swaps_reverted`, `special_meals`, `special_meals_removed`. The resident files (`door_state`, `recent_log`, `learned_nr`) are never served. Pages stays public after the switch, as CODEX's, HUB's and EXPO's do today.
- **DOOR's own tests read the checkout, not the network** (`tests/helpers/live_data.mjs`), so they keep working on a private repository.

## Moves, in order

1. **Viewing keys first (phase 3), and the fallback off at the switch.**
   - Today a computer without a key reads the resident list from the public repository (`DOOR_PUBLIC_RAW_FALLBACK = true`).
   - Once the repository is private, that address answers 404, and DOOR's reader turns a 404 into "absent", not "no key" (`doorReadKitchenFile`).
   - So while the fallback is still on, a keyless computer does not show the red "can't read the list" notice. It says, in grey, "No saved list in the kitchen yet" (or "Nothing to get yet" on Refresh list). Every other kitchen file it reads looks missing too, for example "the kitchen has no change history yet". It then prints from its own older copy (B30b) with no warning.
   - So every computer that shows plating sheets needs its viewing key, and a rehearsal on one of them, before the switch.
   - Phase 5's removal of the fallback moves to the switch itself. Then a keyless computer says it needs a key. Until that release ships, turn on the rehearsal switch on any computer still without a key.
2. **DOOR's CI to Jason's VM.**
   - `door-tests.yml` runs on GitHub's `ubuntu-24.04`, with a 40-minute cap because of the browser gates. On a private repository every run is billed, and DOOR's publishes push to `main` many times a day.
   - Its `paths-ignore` skips only logs and docs. But `scripts/ci_door_scope.mjs` already skips the browser gates on an ordinary data publish, so most of those runs are short Node-only runs. The long ones come with app changes.
   - Port the variable CODEX and EXPO already use: `runs-on: ${{ fromJSON(vars.GATE_RUNS_ON || '"ubuntu-24.04"') }}`.
   - Register a runner for `conc-kitchen-door` on the `conc-ci` VM. The steps are in EXPO's `docs/CI_SELF_HOSTED_RUNNER.md`; a personal account needs one runner per repository.
   - Install the gates' tools there: Node 22, Playwright 1.56.1 with Chromium, and a local copy of xlsx-js-style 1.2.0 where DOOR's browser gates look for it (for example the pinned JSZip and XLSX copies `DOOR_PLATING_LIB_DIR` points `anaph_output_readiness.mjs` at; without them that gate skips its saved-workbook check).
   - Change the browser install step. `npx --no-install playwright install --with-deps chromium` runs apt as root. Do as EXPO does (`--with-deps` only on GitHub's runner) or as CODEX does (install Chromium, then `install-deps` only if it will not launch).
   - Set `GATE_RUNS_ON`. The CI Switch applet then covers DOOR too. Deleting the variable falls back to GitHub's runner.
   - `pages.yml` is short and can stay on GitHub's runner, or take the same variable.
   - This can land before the switch: it changes nothing while the variable is unset.
3. **Keys and Pages at the switch.**
   - Check that the sending key and each viewing key still reach `conc-kitchen-door`. A fine-grained key limited to selected repositories keeps working; a key made only for public repositories does not.
   - Check that Settings → Pages still deploys after the switch. The account already serves Pages from private repositories.
   - Publish once, and confirm that EXPO's Review DOOR menu and HUB's freshness check read the new files.
4. **The words and the fallback (phase 5).**
   - Remove `DOOR_PUBLIC_RAW_FALLBACK` and the rehearsal switch.
   - The screens' viewing-key words become true at the switch.
5. **What making it private does not do.** History pushed while the repository was public stays in any clone or cache made before. Whether that matters is the privacy owner's question. It is not a code change.

## Not checked

- PROOF: this session cannot read it, so whether it reads DOOR other than through Pages is open.
- The account's plan and its Actions minutes.
- The VM's room for a third runner.
- Whether `special_meals` and `meal_swaps` carry a room field. `registry_summary` carries counts and tags only (`buildRegistrySummaryJSON`).
