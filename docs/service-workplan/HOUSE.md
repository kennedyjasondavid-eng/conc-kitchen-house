# HOUSE | Refining toward reliable service

**Proposed workplan 1.3 · 14 December 2026 · Christie Ossington Neighbourhood Centre**

> Can a supervisor who has never met Jason take over a shift, spot an incomplete instruction, recover from a mistake and teach the next person?

That tests the handover. The Purpose page asks what it is for. Use both to decide what gets built. A working lunch, including its exceptions, is the first unit of delivery. Iteration is how HOUSE gets there, and it continues through this plan. The standard on the Standard page says when a task is ready for staff. A redesigned screen is one possible answer. Keep a simpler existing control when it already meets the standard.

## Start here next session

**Current state — G00 under way** (Jason’s go, 15 December; status on its register row). There is no deployment deadline and no feature freeze. Refinement continues alongside this plan. No implementation slice has started. This document grants no authority to change apps, access resident data, deploy, merge, publish a menu or send messages. Respect the active request and repository instructions. If starting a fresh conversation, supply this file, the current register and the following prompt.

> Read HOUSE.md, the register, README.md (its Practical sequence and Parallel capacity sections) and the governing files for the affected repo. Confirm Jason has authorised the work. After G00, refinement precedes rehearsal work. Resume the first unblocked incomplete slice. Report what already shipped, the specific failure you will prove and the boundaries you will keep. Follow the slice review protocol including an independent review of this slice. Record verification, outstanding decisions and the exact next action before stopping.

**Route.** Read the operating rules first. Use the numbered cards as a dependency graph. Each card names its parent from the 18-ticket implementation plan. Use the register to locate a card, then the test index and release drills to execute it. Read the last page to check the intended result.

**First sitting.** After Jason’s go, G00 records current evidence. Name the intended relief supervisor with Jason in G10, without scheduling a trial. App refinement then precedes A29–A31 (Jason, 15 December); access, meal reconciliation and the station pack can run alongside. No app work or service is authorised by merging this proposal.

**Authority.** Current manual plating sheets govern what staff serve until a specific live handover. If they are missing, ambiguous or inconsistent with current instructions, stop the affected decision for the authorised lead. Do not resolve conflicts by trusting whichever copy is newer.

# Operating rules | One slice, one review

1. **Claim.** Record ID, owner, dependencies and start SHA. Check workspace changes and active PRs. Read local AGENTS.md where present, CLAUDE.md, relevant owner plan, HOUSE rulings, INSIGHTS and applicable proven seam. Describe the kitchen failure, smallest change, exclusions and an observable pass. Finish the Purpose page's sentence, or say why the existing screen stays. Check an ordinary case alongside the exception.
2. **Prove.** In a clean authorised checkout branch from current main. Reproduce with invented data. Author a focused regression that fails on unchanged main for the intended reason. A broken environment is not a red test. If current behaviour already passes, attach proof and independently review the decision to retain it. For research, manual and operational slices use a documented before/after check.
3. **Build.** One repo, one independently reversible change, one PR per change slice. Split every separate writer, reader, data change or unrelated fix into a suffixed child with its own test, review and register entry. Preserve single-file conventions and existing sources of truth. No speculative framework or duplicate store. Never ship training data.
4. **Verify.** Run the focused check, adjacent and cross-app tests and the repo’s current full local suite before the PR. Record commands, browser, counts, skips and failures. Check the manual and printed output. A slice that changes a screen or a print records the access checks on the Standard page. A change to a label, route or consequence includes its guide correction and both applicable formats. Split large document work if needed and link it as a release dependency.
5. **Review every slice.** Send its exact diff or evidence to a fresh independent reviewer. No self-review substitute, inherited approval or batch sign-off. Include discovery, no-change, documentation, drill and follow-up slices. For safety, privacy and service decisions also require the appropriate human owner. An agent cannot approve service.
6. **Close.** Resolve findings under the next page’s rules. Record PR, exact reviewed head, CI and authorised merge. Verify the actual deployed version separately with read-only checks. Update the owning plan and register. Note which of the four Standard questions the slice moved. Only release a dependent step against the version it consumes.

# Review | Make the decision auditable

**Scale effort to risk.** Every slice keeps its own independent review. For a low-risk read-only check, wording change or proven no-change outcome, one evidence link, one independent challenge and a dated verdict in its register row suffice. Skip code ceremony where there is no app change. Safety, data, access and release decisions always get full review, even when no code changes.

## Copy for each independent reviewer

> Review [ID] against [base → head or dated artifact] in isolation. Read its card, parent contract, governing decisions and adjacent tests. Trace what the operator sees and what actually persists, reaches another device and prints. Try one ordinary service and the most harmful plausible exception. Look for wrong scope, hidden uncertainty, inaccessible controls, data loss, downstream regressions and work moved onto another role. Name the role whose work gets easier, or say none. Check the red test could catch the fault. Return evidence with paths or steps, impact, severity, minimal correction, missing tests, residual risk and a verdict. Do not edit. Use sanitised inputs only.

**Verdicts.** FIX FIRST stops progression. SHIP WITH FIXES requires folding the findings before closure. SHIP requires the stated evidence. Treat unsafe instructions, disclosure, silent lost edits or wrong service as blockers. Significant ambiguity or broken recovery must be corrected before relying on that path. List minor improvements in Improvements.md. Resolve disputed conclusions by reproduction and an explicit owner decision.

**Review fold.** For each finding record original concern, disposition, changed file or reason, test and result. Re-run affected checks and full suite on the candidate. Have the independent reviewer verify fixes against the resulting head. Re-review after material change, rebase conflict, changed input contract or new behaviour. If no reviewer is available, mark Review pending. Work may continue on independent slices.

## Status and handoff

HOUSE docs/service-workplan/Register.csv on main owns the public queue. One row per child, under the rules in README.md, "Child slices". Use private sign-off references only. Never put contact details or case facts here. The ledger and app plans own their respective facts.

**Session close record** — ID and state • repo, branch, base and head • changed paths and uncommitted work • fixtures and commands • red/green/full counts • independent reviewer, verdict and fold reference • human decision • release verification • rollback point • unresolved risk • parallel assignments and their status (README) • next ID and first command. No personal information or credentials. Pause before a limit with this record even for unfinished work.

# Baseline | Establish what is true

**Main snapshot · 14 December.** HOUSE 7a40753, DOOR bf2918f, CODEX aea8e5a, EXPO 2a33af8, HUB 8801496. Historical starting points only. The eight principles below are in INSIGHTS.md, "The system carries the complexity".

From the workspace parent, repeat for each authorised repo. Never switch a dirty checkout under another session. Confirm remote versions again before release.

    repo=conc-recipe-hub
    git -C "$repo" status --short --branch
    git -C "$repo" remote -v
    git -C "$repo" ls-remote origin refs/heads/main
    git -C "$repo" fetch origin main
    git -C "$repo" log -5 --oneline FETCH_HEAD
    git -C "$repo" diff --stat HEAD FETCH_HEAD -- index.html tests docs/manuals

Keep remote output private. If unavailable label the baseline local and hold claims of parity. Compare staged builds, open PRs and live app stamps independently. A new session may find these checkouts still on documentation branches.

## Read in this order

- HOUSE CLAUDE.md, HOUSE_RULINGS_INDEX.md, INSIGHTS.md, HOUSE_STATUS_LEDGER.md, HOUSE_PROVEN_SEAMS.md. Resolve conflicts with newer explicit rulings and actual code. Ask Jason on disputed policy.
- In HOUSE docs, revisit HOUSE_WALKTHROUGH_FRICTION_LOG_2026-11-28.md and its FIX_PLAN, the plate final-state, multi-site, shared storage and new-week plans. Classify prior issues as closed with proof, covered here, deferred with reason or newly reopened. Do not restart completed work.
- Review HOUSE_STAFF_QUESTIONS_2026-10-20.md with site leads. Use approved current food-safety procedures. HACCP drafts and unresolved staff facts are not operating instructions.
- Check app CLAUDE.md, relevant plans, tests and workflows. PROOF has AGENTS.md. For private data use only authorised governance material. Conflicting documentation is a decision to resolve, never permission to inspect records.

# Design contract | Keep the original intent

Apply these eight design tests to each review as relevant. Preserve advanced capability for the lead without taxing an ordinary shift.

1. **Simple by default.** Count decisions in a routine lunch, including prompts dismissed without reading. Remove repeated data entry. Test a relief worker’s first choice in F20.
2. **Complexity on demand.** Show the outcome and a visible way to inspect evidence, including Show all details. Keep open issues visible when collapsed. D20 and E20.
3. **Consequences before commitment.** State service, destination, recurrence, affected plates or jobs and when the change takes effect. D10, D30 and E20.
4. **Exceptions earn attention.** Routine success is quiet. A missing job brings an action, a responsible role and a route back. H10 and B30.
5. **Uncertainty is visible.** Unknown, stale, estimated, suppressed and zero have different meanings. Never use confidence in transport as confidence in food safety. B20, C10 and P10.
6. **Mistakes are recoverable.** Preserve drafts and conflicting versions. Distinguish immediate undo, dated reversal and a new corrective publication. D31 and R20.
7. **Knowledge belongs to the institution.** Use the existing manuals at the point of decision. Test a backup lead teaching another person. R21 and F30.
8. **Every screen speaks kitchen.** Ask what a cook thinks the label means before explaining. Record their words. Keep identical meanings across apps but preserve local terms that work. B20 and F10.

**Ownership.** CODEX owns recipe facts. DOOR owns menus and resident routing. EXPO owns planned work. HUB shows the published work. PROOF derives evidence. HOUSE links and reconciles. Derive downstream views from these sources. No second editable copy of a fact.

**Test the quiet path too.** Before and after, record steps, time, prompts, wrong turns and recovery. Keep expert shortcuts. Escalate only where judgment changes the result. If a common task requires a long manual explanation, revisit its screen.

# Purpose | Earn a place in the working day

> Can we make the experience of running a kitchen fundamentally better for the people who work in it?

The governing question of HOUSE (Jason, 2026-12-14). INSIGHTS.md, "A better experience of work, and earning adoption", owns the full statement. This page is how the plan uses it.

**Where the plan asks each question.** INSIGHTS has the full list. Refinement: every slice. Internal and operational readiness: R00. Transferability: R10 to R30. Adoption: F21.

**One sentence for every slice.** The person doing it and the person reviewing it finish this in ordinary words: *This makes the working life of ______ better because ______.* Or they say why the existing screen stays. Look hard at a change that eases one role by adding work for another, most of all paperwork for frontline staff.

**Earn adoption.** Staff will ask why they should use HOUSE when their systems already work. In a walk, ask how the task is done today and what that way does well. Where today's way is better, change HOUSE. A slower step can still be right when it prevents a serious mistake.

**Jason's threshold for inviting staff.** *"It doesn't need to be perfect, but it needs to be something that I no longer struggle with using for normal tasks, and feels to me like a proper tool and not an ambition."* He judges this at R00.

**Three ways to walk a task,** inside the existing walks and rehearsals.

- **The interrupted supervisor.** Break off a task that matters, do something else, come back. Can they see where they were, what is saved or sent and what comes next?
- **The knowledgeable dissenter.** Show a result an experienced worker has reason to doubt, on invented data. Can they see why it says that and who to tell?
- **The ordinary excellent day.** Run a whole service with nothing wrong. Watch for needless steps and moments of doubt.

# Standard | What ready means

Jason, 2026-12-14: *"I'm not pursuing perfection and never was, but I am pursuing a polished and streamlined workflow that is ready for daylight and is accessible to everyone."* And: *"This iteration process is a strength and not a weakness at this stage."* There is no deployment deadline. Refinement continues before, during and after this plan.

**Ask four questions of every task in scope.**

- **Polished.** Nothing on the screen or the paper looks unfinished or contradicts itself.
- **Streamlined.** The ordinary task takes few steps and asks nothing it does not need. Count the decisions.
- **Ready for daylight.** Someone outside the project can watch it run, including a failure, with no one explaining.
- **Accessible to everyone.** A cook on a phone, a driver with paper, a relief supervisor new to it, and a person using a keyboard, zoom or a screen reader can each do their part. The words are plain enough for someone new, rushed, uneasy with computers, reading in a second language or covering an unfamiliar job. No instruction makes them stop to work out what the app means.

**Three levels.** Ready for staff trials means the internal walk meets the standard for every task in the pilot scope and Jason accepts it at R00. Ready for live service means staff have shown they can do their part and recover, through R10 to R30. Ready for wider use means sustained real shifts, F21 and F30.

**What always holds a staff trial.** A food-safety or privacy problem. Lost or corrupted information. A wrong meal, quantity or instruction. An essential task that cannot be completed. A foreseeable failure with no way back. Anything else is judged against the four questions and keeps being refined. It never waits on a date.

**Keep proof alive while the apps change.** Record the app version each proof ran on. When a walk passes, turn it into an automated check where a test can check it, so later refinement re-proves it. After a change, repeat only the checks it can affect. Moving a CODEX button does not reopen a DOOR plating check. Changing how CODEX tells DOOR about an allergen does.

**Check access in every screen slice.** Keyboard, screen reader, 200% zoom, a narrow phone, cues that do not rely on colour, and print. R21 is where staff demonstrate it. It is not the first time it is checked.

**Two lists, one copy each.** [Decisions](https://github.com/kennedyjasondavid-eng/conc-kitchen-house/blob/main/docs/service-workplan/Decisions.md) holds what waits on Jason. When he rules, the line moves to HOUSE_RULINGS_INDEX.md, by role code or restricted reference where the answer names a person. [Improvements](https://github.com/kennedyjasondavid-eng/conc-kitchen-house/blob/main/docs/service-workplan/Improvements.md) holds every idea the work turns up. Listing an idea keeps it. It does not postpone it.

# Work cards | Decide who can run the shift

**Before R00** all mentions of staff actions mean an internal walkthrough by Jason or a technical reviewer, using invented records. Human owners can approve decisions and restricted checks separately. No operational shift, relief trial or staff access to resident data is implied. An internal walk does not wait for G10.

## G00 · Start · HOUSE maintainer · needs none

After Jason’s go, compare current main, outstanding PRs and deployed copies. CODEX docs/plans records Scale S1–S5 through #475 and Save N1–N5 through #484 (N5 merged as aea8e5a). Check actual behaviour and reopen only remaining gaps. Review the earlier friction log and Stage 1 of HOUSE_PLAN_OF_ACTION_2026-07-07.md.

**Exit** — Dated version, prior safety blockers and manual drift list. For each task in the pilot scope say where today's screen stands against the standard: meets it, small gap, large gap, needs a ruling, or not software. Start with anything on the always-holds list. Gallery labels follow Decisions line 9 (waived for G00, 15 December). Check each open dependency before touching its surface. Record whether HUB #96 (driver sheet), EXPO #737 (guides) and HOUSE #173 (report a problem) merged, held or were replaced, plus the exact version to test. Do not rely on an open PR.

## G10 · Start · Jason · needs G00

Jason is the starting decision owner. Confirm the current user roster. July Stage 5 call F4 needs a second operator and first surface. Name the first relief supervisor, their first task and device, plus the cook and driver they rely on. Confirm the second surface separately. No staff trial yet. In a restricted duty sheet name actual people, backup, shift and accepted authority for menu and food safety, sending and receiving, service GO, access, support and training. One person may cover several functions where appropriate. No invented staffing.

**Exit** — Jason and service owner confirm decision rights, training time and coverage. Map every role to an accepted person or mark blocked. Use role codes in public records. Record expected responsibilities now. Test independence later at R10 and R21.

## G11 · Start · Jason · needs G10

Walk through Jason’s absence. Inventory control of connection and viewing keys, Pages ownership, leads list, account recovery, runner availability, merges and deployment. Confirm which jobs actually require the home runner. Demonstrate an authorised alternate or document a pause on changes for that absence only, with manual continuity until the owner returns.

**Exit** — Named support cover can locate recovery instructions, escalate and practise a no-runner day without sharing credentials or bypassing Jason’s merge authority.

# Work cards | Follow the ruled access sequence

Use HOUSE_STATUS_LEDGER.md, DOOR resident-data privacy, as owner. Phases 1–2 were recorded complete. Respect the November 1 decision and November 18 rollback. No new store, protocol or migration without Jason’s ruling. Keep evidence restricted. Route actual incidents under CONC policy. No exposure finding is asserted.

## A10 · A1 · Jason · needs none

Independent of training or app redesign. Confirm current phase and authority with Jason. On his approval, follow phase 3 using the existing rehearsal switch, a viewing key and one designated computer. Check entitled read, denied state and access after restart. Then provision the approved viewing stations. Never copy keys into evidence.

**Exit** — Record station coverage and missing access privately. In a restricted note, list what the November 17–18 private data repository still holds, for Jason to keep, archive or delete (moved from G00, 15 December). Jason signs the phase 3 result. Do not proceed to cutover on an untested station.

## A11 · A1 · Jason · needs A10

Phase 4 is Jason’s action. At an authorised window confirm manual continuity, access and expected Pages publication first. After the visibility change, verify entitled read, denied read and continued downstream feeds without exposing records. Stop on failure. Keep manual sheets authoritative. Never reopen access as an automatic rollback.

**Exit** — Jason confirms the deployed boundary and feed checks for the new state before phase 5.

## B10 · B1 · DOOR maintainer · needs A11

Phase 5 is its own reviewed DOOR change. Follow the ledger’s cleanup instructions. Test authorised stations, revoked and offline access, shared-device handover and the permitted Pages outputs. Confirm a retained older tab cannot create false reassurance. Include flow checks in consuming apps.

**Exit** — Verify deployed cleanup, actual access decisions and cross-app continuity with Jason and the authorised owner. An isolated browser stub cannot clear this gate. This lane requires no A30 build.

# Work cards | Design the rehearsal before building it

## A29 · A3 · Test lead · needs G00

No shared training mode was identified. Existing browsers read fixed remote addresses. Prove a small, disposable test harness first. Use two isolated browser contexts with separate storage, each loading approved static app files under paths on one local origin. Reuse existing Playwright test routing. Route absolute requests to an allowlisted fixture map and one in-memory fake destination with delayed replies and conflict controls. Deny unknown requests, service workers, external writes and network escape. No operational browser profile or credentials.

**Exit** — Demonstrate a single fictional update in A, receipt in B and a deliberately unrecognised address that fails closed. Show reset and an outbound-denial check. Document paths, support owner, machine setup and cost. If a shared fake cannot reproduce the contract, stop for a design ruling. Say what replaces A31 if the harness cannot drive two real devices. Two browser contexts establish software behaviour only.

## A30 · A3 · Test lead · needs A29

Extend incrementally from the proven path to the joined lunch. Use independently reviewed children for each additional app adapter. Include retained, stale and absent sources. Reset state, fake clock, browser storage and output queues. Watermark training screens and print. Retain one command to start, one to reset and a versioned fixture manifest in the accepted test location.

**Exit** — A fresh session starts twice from the same known state with zero real publication. A broken adapter holds only the affected integration. Single-app tests still run independently.

## A31 · A3 · Training lead · needs A30, G10

Prove a separate route for physical stations. Use managed browser sessions on two approved devices controlled by the isolated harness or an IT-approved equivalent. Test actual printers, paper recovery and disconnection. No redirects on operational devices. Never send staff to production for a synthetic edit.

**Exit** — A second technical reviewer resets both devices unaided, demonstrates isolation and collects training paper. If unavailable keep desk rehearsals going and hold physical and shadow checks.

# Work cards | Diagnose delivery

## A20 · A2 · Planner · needs G00

Reproduce the frozen October 31 EXPO to HUB check with the sibling checkout. Retain the frozen case unchanged. Earlier run passed 14 of 16. E3 saw seven flags against two expected, including repeated Green Beans, Tortillas and Roasted Chicken leg. H4 found a 60-minute card but missed its expected cue. Inspect semantic text and accessibility separately from styling.

**Exit** — Table by date, kitchen and dish with expected work, actual payload, rendered result and owner ruling. Classify each as stale expectation, fixture drift, app defect or unresolved. Reproduce on a separate current invented case in E10. Never bless a new count simply to pass.

**Keep the two lanes separate.** Reproduce communication failures with existing single-app fixtures before building joined rehearsal infrastructure. Require the joined demonstration at R10.

## B20 · B2 · HOUSE maintainer · needs G00

Record each app’s state transitions using the vocabulary on the next page. Compare visible text to persistence, destination and second-device result. Enumerate stale, absent, timeout, conflict, authentication failure, storage pressure and success. Assign any app fixes to separate reviewed children.

**Exit** — For each message, the operator can say what is safe to close, who can see it and the next action. No generic success substitutes for an unperformed check.

# Interaction contract | What can the person trust?

**Use three separate questions.** Where is the change? How current is this view? Which checks remain? Show the answers beside the decision. Derive them from existing facts. If a fact is unavailable, offer a human check.

- **Editing.** State what closing loses. For an autosaved draft name the device and route to resume. Reload to prove it.
- **Saved here.** Demonstrate persistence on this device and absence on the second. Name the next send action. Device kitchen assignment says nothing about sharing.
- **Sending.** Preserve pending work. Delay acknowledgement, interrupt and retry. Check the destination first. An unknown receipt must never invite a blind duplicate.
- **Received.** Name the confirmed destination, service and time or revision where available. Keep In the kitchen where accurate. Only a separate check can establish that EXPO read it or HUB published it.
- **Older copy.** Show last successful refresh and missing source. Distinguish built-in training data from a retained real copy. Never infer freshness solely from the local clock.
- **Conflict.** Keep local and incoming changes available. Identify affected service. The authorised lead compares before replacing. After correction verify from a second device.
- **Checks open.** A received change can still have an unchecked resident, method, fridge or job. Keep that exception visible and actionable. Warnings remain meaningful on monochrome paper.

## B21 · B2 · HOUSE maintainer · needs B20

Fill a disposable shared origin with synthetic retained files and pending work across apps. Test quota failure, unavailable IndexedDB, two tabs receiving out-of-order publications and an old reader meeting new data. Check existing shared storage blocks and pins before touching individual apps.

**Exit** — Unsent edits in all apps survive or a failed save explicitly keeps recoverable input. No false receipt. Older data cannot silently displace accepted data. Reopen after recovery. Never advise clearing all site data. Record storage and compatibility results without keys.

# Work cards | From intake to a plate

## B31 · B3 · Intake lead · needs B20

Walk the actual intake route separately from full DOOR. Start with invented arrival, restriction change, incomplete review, transfer and departure. Use invented cases only. Include a late change after printing. Verify Generate, second-computer receipt and effect on counts, active sheets and labels. Check an Undo against a newer edit. Treat unresolved Health and Wellness notes as review work.

**Exit** — Read back before and after on both devices. No missing restriction, double count, stale label or claim of clearance from Compliance Review alone. Reconcile every fictional person to one intended service outcome.

## B30 · B3 · Plating lead · needs B31

Test missing, older, confirmed empty and current resident lists independently. Inspect what Print Sheet, labels, downloads, weekly bundle and reprint actually produce. Earlier observation established visible buttons only. Use existing guard logic where effective. If a path produces misleading output, guard all routes consistently and offer refresh or the approved fallback.

**Exit** — An operator can distinguish unavailable from verified zero without colour. Incomplete output cannot be mistaken for a valid empty service. Each distributed sheet identifies site, service, date and revision or controlled issue time. A late change triggers withdrawal of earlier copies.

## D10 · D1 · Menu lead · needs B20

Use Week 2 Monday lunch. Preserve Every week as the same rotation slot. Select Just on and change date with unsaved work. Compare destination before carrying dishes. Cancel, resume, repeat as named event. Keep scope visible at the decision on a narrow screen. Test date rollover and other meal types only where supported.

**Exit** — One-date edit affects exactly one service. Recurring edit affects only its intended rotation. A named event is findable after the recurring grid returns. Cancel loses no draft. Confirm breakfast’s actual supported controls separately.

# Work cards | Menu decisions and reversals

## D20 · D2 · Menu lead · needs B31

Change Chicken Gyro to Vegan Gyro leaving With Naan. Inspect the whole offered plate. Trace Dairy to verified evidence or keep it unresolved. Distinguish inherited, replaced, omitted, manual and additional items. Remove and restore a side. Review halal certification after meat changes, allergens, soft and plain instructions and breakfast notes. Exercise collapsed and expanded views.

**Exit** — Each affected plate and untouched alternative agrees with the independent expectation. No mark migrates between dishes. A name cannot establish suitability. Anaphylaxis alerts remain explicit. Require food-safety owner review.

## D30 · D3 · Menu lead · needs D10, D20

Compare the preview to the exact save for recurring, dated and named changes. Distinguish no change in listed allergens from unavailable resident impact. Check follow-up questions, selected scope, delivery result and any prep already due. Recheck the second device rather than inferring delivery from a closing dialog.

**Exit** — Operator predicts the saved services and which action starts a send. Verify after reopening. An interrupted send leaves one recoverable change and an honest receipt.

## D31 · D3 · Menu lead · needs D30

Reverse a recurring last save, dated Active Swaps entry and named Upcoming Special Meals entry through their respective controls. Test a second editor’s later change. Verify affected EXPO services and retire printed output. A reversal never physically undoes prep or dispatch.

**Exit** — A lead chooses the correct route, preserves unrelated changes and verifies the correction downstream. If history is ambiguous, stop for comparison. No broad restore disguised as one undo.

## D32 · D3 · Menu lead · needs D30

Validate grouped meal exchange, Rex week import and full menu replacement separately. Check both moved meals, restrictions, cancelled preview, rejected rows and held edits. Distinguish Save and send from Apply then Send to kitchen. Confirm source and all affected weeks.

**Exit** — No partial change passes as complete. List exactly what was received. If excluded from the pilot, record how bulk changes are prevented during it and require a separate pass before use.

# Work cards | Recipes after the scaler lands

## C10 · C1 · Recipe lead · needs G00

Compare the final scaler contract with the earlier example of planning 26 from 25. Trace the original yield, ingredient quantities, method, unit switching, percentages, rounding, weight without serving size, zero or invalid inputs, reset, cooking checks and printed card. Confirm what the new scaler genuinely changes. Ask the cook which yield applies at each step. Only propose UI work for remaining ambiguity.

**Exit** — No invented timing, serving weight or DOOR count. Ingredient-only changes stay distinguishable from approved cooking instructions. Check Contains, Free of all, unverified ingredients, Cook original batch where applicable and printed Cook’s Card workbook round-trip. Preserve its Dietary stream label.

## C11 · C1 · Documentation lead · needs C10

At the December snapshot #483 and #484 had merged and guide page 8 still warned about differing copy yield. Verify the final screen. If retained, replace that tip with the scaled page’s Save as new dish… route into Edit. Confirm failed scaling stops the copy. For a detailed panel explanation include Scale to N only where offered. At N4 it opened the scale step for a known single-kitchen target. Applying it and saving were separate.

**Exit** — Walk the corrected text and screenshot against shipped main. Use Dietary stream, as the app does (Jason, 2026-12-14). Check affected quick start, matched HTML/PDF, clickable paths and Letter print. Do not change embedded Guides or workbook vocabulary incidentally.

## F10 · F1 · Recipe lead · needs C10, B20

Check kitchen copy beside original, eligibility, inherited target attribution and independent DOOR counts. Try different kitchen, changed diet, added allergen, archived copy, no kitchen, missing counts and vegan conversion. Verify local save, shared history and original recipe integrity after reconnect. Check that drafts and cooking ticks do not mislead the next user.

**Exit** — A simulated second cook finds only the intended shared version. Original remains selectable. No unsafe substitution or borrowed quantity appears as confirmed. Gate any copy workflow included in pilot. Extra lifecycle controls go on the Improvements list. They are not a condition of this card.

# Work cards | One fact across several apps

## C12 · C1 · Recipe and menu leads · needs C10, D20

With the existing gates listed below, change an ingredient on a shared test recipe. The joined demonstration on the rehearsal stations belongs to R10 (Jason, 2026-12-15). Keep a different recipe with the same display name, an explicit kitchen restriction and one local draft. Delay the new public projection, then deliver it to DOOR. Inspect recipe identity and source on a second device. Compare the original, replacement and independent kitchen marks.

**Exit** — The correct change is visible where expected. The namesake and draft remain untouched. Missing evidence stays unknown. No kitchen restriction silently clears. Recheck the complete plate and regenerated label. Compare HUB identity and paper in H10. Verify which earlier sheets must be withdrawn. Correct each producer or reader under its own child ID.

## Contract checks to include in B20, E10 and H10

- Deliver DOOR menu and routing from different publications. Compare their _meta.flow evidence where supported. Test a missing marker, delayed older response and then a coherent pair. Never infer a match from display names, file arrival order or schema version alone.
- Give HUB a newer schedule marker with older schedule contents and the reverse. Record exactly what the user sees and how to recheck. An unverified view cannot honestly announce a match. For HUB identify the deployed HTML by verified release commit or digest, separately from the schedule revision. Do not assume a visible app stamp.
- Save a simplified trace for each link. Source identity, service and scope, expected change, observed consumer version, actual change, remaining uncertainty and corrective action. Keep resident data out of the trace.

**Where to test.** DOOR shared_library_public_read_gate, shared_library_overlay_gate, recipe_changed_badge_gate, menu_flow_f4_recipe_missing_facts_gate and tests/browser/anaph_recipe_binding.mjs. HUB menu_flow_recipe_identity and menu_flow_recipe_identity_print_supplement. Use the test index naming convention.

# Work cards | From menu to production

## E10 · E1 · Planner · needs A20, B20, C12

Use the current synthetic menu plus one unknown dish. Trace DOOR source, EXPO menu review, accepted plan, planned tasks and published payload. Compare a menu-only match with production completeness. Include an exception arriving after prep began. Correct only established defects in separately reviewed children.

**Exit** — Expected and actual by site, date, dish, task and count reconcile. Unknown work gets one warning without invented time, bag, recipe, van or reheat. Resolve A20 mismatches before relying on the route.

## E11 · E1 · Planner · needs E10

Check a light labour day with fridge marked unchecked and an estimate over capacity. Compare a fully checked day. Ask the planner which resources the grade includes, what is estimated, and who can verify space. Test the effect of moving work. Preserve fast planning.

**Exit** — Neither confirmed overload nor assurance of space is inferred from unverified storage. Before service a named human verifies unresolved capacity or the move stays on hold.

## E20 · F1 · Planner · needs E10

Test a direct drag, Move day, Remove, Swap and staged detail edit. Distinguish This service from The dish everywhere and separately distinguish one date from recurrence. Follow dependencies over a week boundary. Compare the draft footer to a completed immediate move. Verify Undo once, panel close and Review and apply.

**Exit** — Planner predicts immediate effect, affected sites and publication state. Verify both chains and unrelated work. A site filter must never imply narrower publication. Gate if moves are in scope. Further presentation ideas go on the Improvements list. They are not a condition of this card.

## H10 · H1 · Shift lead · needs E10

Check HUB phone, board, driver paper and monochrome print for the same date and revision. Test an older board, a failed refresh and the unknown dish. In the cook role, name the escalation and continue confirmed jobs. Correct upstream, republish in training and refresh.

**Exit** — Both sites read back the same corrected work, time, dispatch and receipt. Collect old copies. Run the cross-repo check again. No second task ledger.

# Work cards | Reconcile with the manual sheets

The manual sheets are the kitchen's authority today. A difference does not show that DOOR is wrong. A more cautious DOOR result is not automatically right either. Where anaphylaxis is involved a qualified person reviews the difference before any service changes.

## M09 · B3 · Plating lead · needs G00

Start once G00 closes, alongside G10. Jason authorises the restricted setting and who may see the sheets. Compare the current manual sheets with DOOR's results for the whole rotation in a restricted setting. The October 19 comparison used the October 17 workbooks. Use current ones. Group the differences by cause. In October several hundred placements came down to five groupings. Those five are ruled and built. Do not reopen them. Start from what remains.

For each group prepare one decision for Jason: what the manual sheets say, what DOOR produces and why, how many placements it affects, the evidence, what is uncertain and a recommendation. Put each on the Decisions list by restricted reference. Name no room or resident in this repository.

**Exit** — The comparison is complete: every difference is found, sits in a group or is listed as an individual exception, and has an owner. This card closes there. It does not wait for every ruling. After each ruling decide where the correction belongs: the recipe, the menu, the resident's instruction, a routing rule or the manual sheet. Check every affected placement. Record the reasoning in DOOR docs/DOOR_ROUTING_RULES_2026-10-18.md so the question stays answered.

**Three finish lines.** Comparison complete, here. Pilot meal reconciled, at M12: every difference that touches the pilot service is resolved and checked. Rotation reconciled, at F30: a meal's remaining differences are resolved before that meal is served from HOUSE. An open question about another meal does not hold the pilot. A safety problem that could apply to any meal holds every meal it could reach.

# Work cards | Prepare one real lunch

## M10 · B3 · Menu lead · needs G10

Use three different meals for three jobs. A stress meal with hard dietary needs, advance prep and transport, to find weaknesses. A representative meal for an ordinary day. Both are rehearsed on invented dates and records. The first live meal is familiar and predictable, yet still uses plating, production, the van and the board. The rotation returns to a meal every 28 days, so name two or three candidate meals. Their dates are on the Decisions list as examples, never as targets.

Choose the exact pilot week, local date, site, service, alternatives and contingency substitutions. Check the active base, overlay and dated changes. Recount typed dishes with DOOR’s own rules. On bf2918f the published menu alone yielded 87 unanswered boxes over 47 meals, three unchecked labels including one also unanswered. These are rotation counts, not a list of unsafe meals.

For each slot set flatten with doorSlotsFlat, enumerate doorIdsFor with DOOR_TYPED_DISH_IDS and evaluate doorTypedDishUnanswered with the actual slot ID. Count labelUnchecked separately. Cross-check meal totals with doorMealsTypedUnanswered. Main, carried and moved ticks need special handling. Repeat after every relevant publication.

**Exit** — Jason or a named lead checks ingredient evidence and completes the pilot-relevant portion of Sort the allergens. A4 in the November 28 walkthrough plan recorded 205 on 52 meals historically. Verify the outstanding count in app. Record other items with owner and due service. No unsupported answer or unchecked label in the released scope.

## M11 · C1 · Recipe lead · needs G10

Reconcile physical stock, recipe yield and downstream batch counts for the chosen meal. Check the ledger’s CODEX portions follow-ups against current cards, production feed and scheduled work. Include BBQ, Jerk and Teriyaki leg counts versus plates, tofu yield, retired recipe matches and Week 4 names wherever applicable. Verify whole units and actual supplier sizes. Keep any correction and feed publication separately reviewed.

**Exit** — Record quantities required and available, verified yield, source and effective date. Hold an affected meal until every discrepancy has a disposition. Recheck the consumer after publication.

# Work cards | Make the operating instructions real

## M12 · B3 · Plating lead · needs M09, M10, M11, B10

Reconcile the pilot meal against the signed current manual sheets in an authorised restricted setting. Apply M09's rulings first. DOOR docs/DOOR_PLATING_RECONCILIATION_ACTION_PLAN_2026-11-16.md establishes the manual authority but is frozen. Follow DOOR_BACK_ON_TRACK_PLAN_2026-11-18.md for current work. Never revive retired implementation.

Review the entries marked Raised and Open for Jason in DOOR docs/archive/DOOR_CLAUDE_MD_FULL_2026-12-14.md privately. Track the unresolved allergen record and breakfast restriction exception separately. The Wednesday halal sausage wording changed December 10. Verify the remaining routing and note question independently. Check every applicable person, alternative, instruction, label and count. Never infer a missing separate plate from a list.

**Exit** — Lead signs the comparison for the pilot service, its exceptions cleared or the affected service held. Differences on other meals stay with their owners from M09. Use an authorised comparison of sources without a live trial send. Record only a restricted reference. Revalidate after late changes and again at shadow.

## O10 · R2 · Service owner · needs G10

Locate approved procedures or obtain approval for missing ones before drills. Issue a dated station pack with manual sheets and controlled reprint route, outage and restore instructions, urgent safety and privacy procedures, driver-safe escalation, backup contacts, call tree and paper retrieval. Identify who issues each document, where offline copies live, who reviews them and when they expire. HACCP drafts cannot serve as approval.

**Exit** — Internal reviewer verifies current pack, contacts and escalation coverage. Relief lead repeats during R20. Confirm the route when no one answers. Use direct urgent escalation. HOUSE #173, even if shipped, is a supplementary reporting channel.

## H11 · H1 · Training lead · needs H10, G10

Create the missing HUB staff guide and one-page quick card in HUB docs/manuals. Cover cook and driver, site, day, freshness, job details, missing work, route, handover, corrected print and escalation. Verify HUB #96 before illustrating controls. Align with EXPO #737. Mark lead-only decisions.

**Exit** — Matched accessible HTML and Letter PDF with synthetic images, tested links and offline copy. Reviewer walks both roles on paper and phone. Staff demonstrate at R21.

# Work cards | Agree the trial scope

## R00 · R1 · Service owner · needs B21, B30, D31, C11, E11, H11, M12, O10, G11, A31

This is the first staff trial gate. Before it, Jason and technical reviewers simulate the tasks. No trial participant handles resident data. Confirm July Stage 1 has zero open safety blockers. Declare which changes can happen in the intended service and during reversal. Include D32 for bulk menu edits, F10 for copies and E20 for any job moves. Default to all three. For any exclusion record who approved it, how access or procedure prevents it, how the team will respond if it becomes necessary, and when the exclusion expires. Independently review and test each exclusion before R10.

**Exit** — All included checks pass. Jason walks the complete script, guides and fallback and judges each task in scope against the four questions on the Standard page before inviting the first supervisor. He can do the ordinary tasks without struggle, and it feels like a proper tool. Nothing on the always-holds list is open. An unexpected need outside the agreed scope stops the affected work. A changed scope reopens R00 and the joined drills. Exclusion cannot excuse an unresolved safety defect.

## Human decision points

Food-safety owner review is required on each B31, B30, D10 through D32, C10, C12, F10, E10, E11, E20 and H10 decision and any relevant child or other slice that changes instructions, ingredient or resident handling. Review the actual food and preparation controls under local policy, including supplier or package changes. Recipe data alone cannot establish suitability.

For A10 and B10 require the privacy owner. Use designated trainers for task demonstrations and the service owner for actual authority. Name delegates before a shift. An absent approver means hold that decision. A single evidence reference can satisfy multiple checks when it records each decision explicitly.

**Register rule.** A dependency clears only on reviewed, verified success for the stated scope, including required human approval. A merged change awaiting deployment is usable for isolated tests against that recorded build only. A blocked, held, conditional or superseded entry never unlocks live work. Reopen dependents if their evidence no longer applies.

# Work cards | Prove the operation

## R10 · R1 · Backup lead · needs R00

First staff sitting, after R00 only. Run the full rehearsal twice, normal then interrupted. On the normal run, watch for needless steps and doubt. Include one result the backup has reason to doubt. Apply optional dependencies D32, F10 and E20 wherever those operations are used. Record any exclusion with prevention, owner and expiry. Compare to the independently written expected sheet. Use no operational data.

**Exit** — Backup completes both directions without designer coaching. All plates, quantities, work, transport and paper reconcile. Any unresolved difference returns to its producing slice.

## R20 · R2 · Duty lead · needs R10

Run the recovery drill. Include an old tab and a cold start, unavailable printer, conflicting edits and a newer version received after a timeout. Repeat on the actual device classes. Check support and after-hours escalation.

**Exit** — No lost edit, duplicate or unresolved instruction. Restore proof covers saved work and app version separately. Two sites confirm one authority.

## R21 · R2 · Training lead · needs R10, H11

Each screen slice has already checked access. Here staff demonstrate it. Test with cook, driver, intake worker and relief supervisor. Use keyboard, screen reader, 200% zoom, narrow phone, real printer and dark mode if offered. Check focus, spoken alerts, non-colour cues, touch targets and no hidden primary action. Verify task-level manual links for Just on, Ingredient planning only and Needs a plan, including PDF and missing connection. Keep lead tasks visibly marked.

**Exit** — Record role, accommodation and first wrong turn. Each role repeats its critical tasks without prompts or unresolved errors. Correct blocking access problems. Have a backup teach the next worker without Jason. Test all changed manuals and their printed fallback.

# Work cards | After dispatch and before expansion

## R23 · R2 · Sending and receiving leads · needs R10

Simulate a late restriction or supplier substitution after a labelled tray leaves. Test an unreachable receiver. Identify the affected service, revision, trays and previous labels. Sender, driver and receiver each read back the correction using the approved safe contact process. Keep identifying details out of general channels. No action requires a driver to use a device while driving.

**Exit** — Account for all affected food and labels. Hold affected service until the responsible lead verifies the actual ingredients and handling, authorises disposition and confirms replacement instructions. If already served or exposure is suspected, follow the approved emergency and incident procedure immediately. A screen correction cannot recall a tray.

## R22 · R3 · Service owner · needs B10, R20, R21, R23

Obtain private pre-shadow clearance for the named site, participants, inputs and devices. Keep shadow profiles, paper, printers, output queues and training data isolated from real service. The current manual plating sheets remain authoritative for plating. Compare equivalent cases using approved, de-identified evidence. Do not copy resident records into training.

**Exit** — Signed comparison covers all expected outputs and deviations, with obsolete training paper collected and queues empty. A mismatch requires correction and repeat. Shadow clearance never authorises the live lunch.

## R30 · R3 · Service owner · needs R22

Read the signed comparison and verify scope, versions, people and fallback at the actual service. Issue an explicit GO or HOLD before starting. Only GO transfers authority to the designated pilot instructions for one named lunch.

**Exit** — Signed go or hold for this service only. Document who can stop service, who covers absences and when the decision expires. A hold is never a pass.

## R31 · R3 · Duty lead · needs R30

Following a positive GO only, observe the limited service. Log any reliance on fallback, handoff delays and missed checks. Reconcile pending changes, tray and label disposition, obsolete paper, receiving team confirmation and next shift read-back. Return to the agreed ongoing authority when the pilot expires.

**Exit** — A separate end-of-service acceptance is required before F20 or F21. HOLD, fallback without resolution or a missing recipient confirmation stops expansion. Re-open the relevant checks and require a new decision before retry.

# Work cards | Learn from real shifts

**Measure, then keep refining.** Keep routine work quick. Give each change an owner and a specific role, and judge it against the Standard. Revisit the change after actual use. Preserve the task names staff already recognise.

## F20 · F2 · HOUSE lead · needs R31

Observe a relief worker finding the driver sheet, a cook locating a recipe and a supervisor finding a week gap. Keep direct bookmarks. Task-first portal wording is on the Improvements list. What staff choose first here shows whether it helps. Reconcile the week tracker across a rotation boundary with an intentionally incomplete item. Confirm site selection and device handover.

**Exit** — First correct choice, prompts and wrong-site errors compared with baseline. Retain current navigation if it works. The tracker cannot declare missing work complete. Portal visibility never grants authority.

# Adoption | Keep July’s second operator stage

## F21 · F2 · Training lead · needs R31

Retain July Stage 5. With separate authority for continued service, train side by side for one shift and observe at least ten real shifts over two weeks. Keep a dated friction log. Review, fix or assign each issue. Repeat on a second surface with a second person before claiming adoption. Ask each operator what they would miss, what they are glad to be rid of, what is still easier the old way, and whether they would be disappointed to go back. The answers go to the friction log and F30. They do not hold F21.

**Exit** — An unassisted week for each of two operators on two surfaces. One accepted lunch grants no ongoing permission.

## F30 · F2 · Operations lead · needs R31, F21

Review the first service immediately, then weekly. Track unassisted completions out of attempts, missed exceptions, stale copies, time to recovery and manual lookups by task. Compare similar shifts. Stage breakfast, dinner and a rotation boundary separately. Before a meal is served from HOUSE, resolve its remaining differences from M09. Additional sites require F31. Repeat release drills for the new scope.

**Exit** — New scope has named owner and sign-off. One safety or privacy miss triggers immediate review. Repeated confusion across operators opens a new reviewed child. Larger ideas such as recipe approvals, summaries or automation go on the Improvements list with what was observed.

## F31 · F2 · HOUSE owner · needs F30

Before wiring another site, obtain M1–M8 decisions under HOUSE_MULTI_SITE_MENUS_PLAN_2026-11-18.md §8. Follow the ledger’s Direction. Plan the CONC account move with IT, inventory every Pages URL, reader, bookmark, local origin, retained draft and sharing route. Decide Entra and SharePoint dependencies explicitly. Do not assume they are available.

**Exit** — Separately approved migration, tested rollback and proof of all feeds and site boundaries before expansion. Repeat service decisions locally.

**Separate reporting stream.** P10 belongs with PROOF planning. Its source checks and external approval remain with the reporting owner. No dependency on the lunch harness and no authority to distribute a report.

# Training specification | One fictional service

**Rehearsal only.** Assign an actual upcoming Week 2 Monday using the app’s rotation and local Toronto date. Record the preceding Friday, next occurrence and a week boundary. Keep the October test date separate. Set service, receiving Rexdale and a confirmed supplying kitchen on both devices. Confirm each site’s actual role before using the example.

## Write the answer sheet first

- An independent reviewer working from approved rules defines the expected plan. Create six invented cases T01–T06 covering regular, vegan, halal, soft or plain, a severe restriction and an unresolved review. These are case IDs, not six mutually exclusive production counts. Make T02 also require a second constraint. Assign expected outcomes under approved practice. Mark unknowns HOLD. No fake clinical advice.
- Keep a separate quantity test of 25 original and 26 planned. Record expected quantities and rounding from the approved scaler examples. Never derive resident headcount from this recipe example.
- Record date, revision, plate items and marks per case, permitted recipient, expected issues, label disposition, meal totals by route, recipe identity, batch and method, prep day, van, receiving work and driver sheet. Mark intentional absences. Confirm actual lead times with site staff. Unknown facts remain open.
- Keep an unedited comparison lunch and the following rotation. Define a known complete plan and a deliberately unknown replacement. Record exactly which jobs should disappear, remain or gain a warning. A lead approves the expected answer independently of the application.

## Run the change

On Friday replace Monday’s main after some prep is complete. Carry one unresolved side, withdraw the list and simulate a late arrival. Expect a pause. Restore verified evidence, check the whole plate and save once. Compare on device B. Replan around completed work, publish locally and reconcile receiving site and paper. Then revert. Check both comparison lunches and account for prepared food separately with the lead.

**Record deviations by step.** Expected, observed, first divergence, owner, correction, retest. A reviewer should be able to reset the fixture and reproduce the same failure without seeing any real service record.

# Recovery and launch | The shift lead’s decision

## Drill before using real instructions

1. Disconnect A during a send. On B edit the same service and a different one. Restore connectivity in reverse order. Delay one old reply. Keep both versions and detect the conflict. Do not send twice to clear a banner.
2. Have a worker bring an earlier print. Fail the printer and make a fresh device start offline. Ask which service is affected, who has the approved copy and which work can safely continue. If the restrictions or latest change cannot be verified, hold affected food under local procedures.
3. Use the secure approved temporary record. Reconnect a designated station. Resolve changes with the other editor. Confirm the correct service from another device, republish only under authority, issue replacements and account for every obsolete copy.
4. Rehearse software rollback on test data. Record last compatible app, reader and data versions. Prove the previous reader preserves new records before any downgrade. If unsafe, stop writes, retain pending input and use a reviewed forward correction. Never restore old records over newer valid work.

## Go or hold record

- Site, service, period, approver, duty and backup contacts, expiry, versions tested and live versions confirmed. Record private evidence by reference only.
- Privacy approval and incident disposition. Approved workflow during outage and where to find it. Staff able to stop the affected task and escalate. Training outputs removed.
- All required slices reviewed and passed, exclusions enforced. No unexplained safety, version, work or access differences. Confirm sending and receiving sites, staff brief, available printer and secure paper handling.
- Choose GO for the named scope or HOLD with owner, correction and repeat drill. During service a mismatch returns authority to the verified fallback. Resume only by recorded duty-lead decision. Review immediately after service and before the next scope.

**Invalidate prior proof** when a relevant build, menu, fixture, access boundary, staffing assumption or data format changes. Repeat affected checks and the joined rehearsal where the handoff changed. A refinement that cannot affect a check does not reopen it.

# Test index | Start with the owning repository

Run from the repo root. Names below omit tests/ and .mjs. Check the current scripts and fixtures first. Use disposable profiles, no credentials and blocked real publication. Some existing tests use pinned operational snapshots. Review permissions and keep them in place. Do not export them into training materials.

    node --version
    node -p "require('playwright/package.json').version"
    node tests/just_on_date_s6a_gate.mjs

At drafting the workspace had Node 24 and Playwright 1.56.1. If available set PLAYWRIGHT_BROWSERS_PATH=/workspace/.test-browser/pw in the test environment. Follow current repo workflows for installation and the complete suite in a clean checkout. Missing browser dependencies or fixtures are environment failures. A selected green check does not replace the full run.

## HOUSE and DOOR

- G00, F20 — HOUSE index.html, week.html, sites.json. Run week_tracker_gate, sites_registry_gate, proven_seams_gate. Use current site registry and local date logic.
- B21 — HOUSE blocks/ and the embedded app copies. Run house_kept_copies_gate, house_storage_alarm_gate, house_blocks_pin_gate. Check storage-blocks-gate.yml before touching pinned shared code.
- B10, B20 — DOOR index.html and .github/workflows/pages.yml. Trace PublishAuth, doorReadKitchenFile and each output destination. Check authentication expiry in isolation. Never log tokens.
- B31, B30 — DOOR resident_changes_reach_gate, resident_churn_gate, needs_review_reaches_a0_gate, anaph_list_reaches_gate, label_unchecked_gate. Add output-level checks for any untested print route.
- D10, D20 — just_on_date_s6a_gate, alt_plates_f8_gate, plate_lists_f1_gate, plate_list_guard_f1a_gate, plain_plate_options_gate. The list guard protects older menu readers. It does not establish resident-list readiness.
- D30–D32 — menu_save_message_gate, save_questions_s5c_gate, swap_revert_reaches_gate, slot_swap_whole_meal_gate, rex_import_safety_gate, import_keeps_restrictions_gate. Full coverage follows door-tests.yml.

# Test index | Exercise the screens

The DOOR Node gate is only half the dated-meal check. Start with these independent browser cases from conc-kitchen-door. Read current door-tests.yml for its full browser roster, setup and non-browser checks.

    node tests/browser/just_on_date_s6a.mjs
    node tests/browser/undo_last_save_b3.mjs
    node tests/browser/save_questions_s5c.mjs
    node tests/browser/anaph_output_readiness.mjs
    node tests/browser/two_lists_t.mjs
    node --test tests/*.mjs

From conc-kitchen-expo, follow schedule-gate.yml including its full current roster. Preserve scheduling evidence. Do not recapture expected outputs solely to make a test pass.

    node tests/ux_diff.mjs
    node tests/tracer.mjs --baseline
    node tests/ledger_gate.mjs

## What to leave the next session

For each failure attach the smallest safe reproduction. Name the starting state, action, expected result and first incorrect result. Record whether the same failure occurred at baseline. Link the exact test file and the reviewer’s decision on why any expected result changed. Keep screenshots synthetic. Preserve the reviewed version even when a later deployment advances.

**Example checkpoint, invented.** D10 is in review. The one-date case passed. Cancellation returned to a different draft when the date moved across weeks. No change has shipped. First next action is to rerun the cancellation case at phone width. Keep D30 blocked. D20 can proceed once B31 passes.

**A useful stopping point** has a named owner, a last known safe version and an unambiguous restart step. An unrecorded conversation is not a handoff.

# Test index | Recipe, board and reporting

## CODEX

Use conc-recipe-hub index.html, docs/manuals and docs/plans/CODEX_EDIT_SAVE_AS_NEW_PLAN_2026-12-12.md plus the final scaler plan. Check save_as_new_n4_gate, save_as_new_n5_gate, cook_mode_gate, contains_filter_gate, scale_by_weight_s2_gate and the new scaler cases. Verify actual package scripts before using npm ci, npx playwright install chromium and npm run test:full in a disposable checkout.

## EXPO and HUB

Keep siblings side by side. Run the local integration check from conc-kitchen-expo. It is outside ordinary single-repo CI. Inspect its network stubs first.

    test -f ../conc-kitchen-hub/CONC_Production_Hub.html
    node tests/hub_needs_plan_cross_repo_gate.mjs
    node tests/hub_dated_meal_cross_repo_gate.mjs

- EXPO index.html and schemas/HUB_SCHEDULE_SCHEMA.md. Check unplanned_cook_marker_gate, capacity_health_truth_gate, a7_dated_hold_gate, cross_week_move_gate, one_gesture_one_undo_gate and chain_needs_publish_gate. See schedule-gate.yml.
- HUB CONC_Production_Hub.html. Check needs_plan_contract, schedule_freshness_contract, shared_plan_freshness_contract, notes_conflict_contract, print_one_page_contract and menu_print_contrast_gate. See contract-gates.yml. Check cold and already-open boards.
- For a changed shared field prove old writer/new reader first, then new writer/new reader and stale-reader behaviour. Deploy tolerant readers before writers when needed. Check failure and recovery in both directions. No simultaneous cutover assumption.

**Review current contracts.** Use synthetic traces of each planned service. Recheck affected consumers when identities, delivery versions or shared paths change.

# Vision | The kitchen can carry this forward

It is Friday afternoon. Monday’s lunch has to change. The person who usually handles it is away.

A relief supervisor opens the meal. They can see which Monday they are changing, which plates follow the main and which still need a decision. They spot a side that needs checking before it becomes a problem at the serving table. The cook knows how much to prepare. The driver knows what has changed. The receiving kitchen knows which sheet to use.

If the connection drops, everyone knows what is still uncertain and who can resolve it. When the supervisor comes back on Tuesday, they can follow what happened without reconstructing it from memory.

That is the kind of simplicity HOUSE can give us. The complicated work still gets done. The system remembers the connections, keeps the evidence close and brings forward the few things that need a person’s judgment.

**For you, the lasting result is a kitchen that can carry your care and standards into a shift you never see.** A new colleague can learn them. An experienced cook can work quickly. A supervisor can explain a decision and put a mistake right. And the person receiving lunch gets the right meal, with the same dignity and attention, whoever is working that day.
