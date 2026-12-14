# HOUSE | From refinement to reliable service

**Proposed workplan 1.0 · 14 December 2026 · Christie Ossington Neighbourhood Centre**

> Can a supervisor who has never met Jason take over a shift, spot an incomplete instruction, recover from a mistake and teach the next person?

Use that question to decide what earns development time. A working lunch, including its exceptions, is the first unit of delivery. Every screen in the earlier roadmap is a hypothesis. Keep a simpler existing control when the operator can prove the outcome.

## Start here next session

**Current state — WAITING for Jason’s CODEX save and scaler handoff.** Planning only. No implementation slice has started. This document grants no authority to change apps, access resident data, deploy, merge, publish a menu or send messages. Respect the active request and repository instructions. If starting a fresh conversation, supply this file, the current register and the following prompt.

> Read HOUSE.md, the register and the governing files for the affected repo. Confirm Jason has finished save/scaler and authorised the work. Start at G00 or resume the first unblocked incomplete slice. Report what already shipped, the specific failure you will prove and the boundaries you will keep. Follow the slice review protocol including an independent review of this slice. Record verification, outstanding decisions and the exact next action before stopping.

**Route.** Read the operating rules first. Use the numbered cards as a dependency graph. Each card names its parent from the 18-ticket implementation plan. Use the register to locate a card, then the test index and release drills to execute it. Read the last page to check the intended result.

**First sitting.** G00 only. Return a dated baseline, saved-work compatibility notes, manual drift list and decisions that need Jason. Next, separate privacy triage, isolated rehearsal and cross-app diagnosis. Do not use a calendar deadline as release evidence.

**Important exception.** An existing confidentiality concern belongs with the authorised privacy lead immediately, regardless of the development pause. The previous review found a public DOOR repository and a documented write path. It did not establish exposure. Keep investigation details restricted.

# Operating rules | One slice, one review

1. **Claim.** Record ID, owner, dependencies and start SHA. Check workspace changes and active PRs. Read local AGENTS.md where present, CLAUDE.md, relevant owner plan, HOUSE rulings, INSIGHTS and applicable proven seam. Describe the kitchen failure, smallest change, exclusions and an observable pass. Check an ordinary case alongside the exception.
2. **Prove.** In a clean authorised checkout branch from current main. Reproduce with invented data. Author a focused regression that fails on unchanged main for the intended reason. A broken environment is not a red test. If current behaviour already passes, attach proof and independently review the decision to retain it. For research, manual and operational slices use a documented before/after check.
3. **Build.** One repo, one independently reversible change, one PR per change slice. Split every separate writer, reader, data change or unrelated fix into a suffixed child with its own test, review and register entry. Preserve single-file conventions and existing sources of truth. No speculative framework or duplicate store. Never ship training data.
4. **Verify.** Run the focused check, adjacent and cross-app tests and the repo’s current full local suite before the PR. Record commands, browser, counts, skips and failures. Check the manual and printed output. A change to a label, route or consequence includes its guide correction and both applicable formats. Split large document work if needed and link it as a release dependency.
5. **Review every slice.** Send its exact diff or evidence to a fresh independent reviewer. No self-review substitute, inherited approval or batch sign-off. Include discovery, no-change, documentation, drill and follow-up slices. For safety, privacy and service decisions also require the appropriate human owner. An agent cannot approve service.
6. **Close.** Resolve findings under the next page’s rules. Record PR, exact reviewed head, CI and authorised merge. Verify the actual deployed version separately with read-only checks. Update the owning plan and register. Only release a dependent step against the version it consumes.

# Review | Make the decision auditable

## Copy for each independent reviewer

> Review [ID] against [base → head or dated artifact] in isolation. Read its card, parent contract, governing decisions and adjacent tests. Trace what the operator sees and what actually persists, reaches another device and prints. Try one ordinary service and the most harmful plausible exception. Look for wrong scope, hidden uncertainty, inaccessible controls, data loss and downstream regressions. Check the red test could catch the fault. Return evidence with paths or steps, impact, severity, minimal correction, missing tests, residual risk and a verdict. Do not edit. Use sanitised inputs only.

**Verdicts.** FIX FIRST stops progression. SHIP WITH FIXES requires folding the findings before closure. SHIP requires the stated evidence. Treat unsafe instructions, disclosure, silent lost edits or wrong service as blockers. Significant ambiguity or broken recovery must be corrected before relying on that path. Track minor improvements with an owner and reason if deferred. Resolve disputed conclusions by reproduction and an explicit owner decision.

**Review fold.** For each finding record original concern, disposition, changed file or reason, test and result. Re-run affected checks and full suite on the candidate. Have the independent reviewer verify fixes against the resulting head. Re-review after material change, rebase conflict, changed input contract or new behaviour. If no reviewer is available, mark Review pending. Work may continue on independent slices.

## Status and handoff

Use one row per slice or child. Mark inapplicable fields with a reason. Use the enclosed register as the proposed working queue. Once adopted, keep one writable copy at the agreed location. HOUSE_STATUS_LEDGER owns cross-app status. App plans own implementation facts. Link to them. The older workbook is historical planning context. Never mark a pass merely from this book.

**Session close record** — ID and state • repo, branch, base and head • changed paths and uncommitted work • fixtures and commands • red/green/full counts • independent reviewer, verdict and fold reference • human decision • release verification • rollback point • unresolved risk • next ID and first command. No personal information or credentials. Pause before a limit with this record even for unfinished work.

# Baseline | Establish what is true

**Remote main snapshot at drafting.** Under kennedyjasondavid-eng, conc-kitchen-house 42e8d5b, conc-kitchen-door bf2918f, conc-kitchen-door-data 297e58b, conc-recipe-hub aea8e5a, conc-kitchen-expo 2a33af8, conc-kitchen-hub 8801496, conc-kitchen-proof 5ef5031. INSIGHTS additions were at HOUSE work 29788c3. Read them if absent on main. These are comparison points only.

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

Apply all eight INSIGHTS principles to each review. Preserve advanced capability for the lead without taxing an ordinary shift.

1. **Simple by default.** Count decisions in a routine lunch, including prompts dismissed without reading. Remove repeated data entry. Test a relief worker’s first choice in F20.
2. **Detail on demand.** Show the outcome and a visible way to inspect evidence, including Show all details. Keep open issues visible when collapsed. D20 and E20.
3. **Consequences before commitment.** State service, destination, recurrence, affected plates or jobs and when the change takes effect. D10, D30 and E20.
4. **Exceptions earn attention.** Routine success is quiet. A missing job brings an action, a responsible role and a route back. H10 and B30.
5. **Uncertainty stays visible.** Unknown, stale, estimated, suppressed and zero have different meanings. Never use confidence in transport as confidence in food safety. B20, C10 and P10.
6. **Recovery is part of the task.** Preserve drafts and conflicting versions. Distinguish immediate undo, dated reversal and a new corrective publication. D31 and R20.
7. **Knowledge survives turnover.** Use the existing manuals at the point of decision. Test a backup lead teaching another person. R21 and F30.
8. **Speak kitchen.** Ask what a cook thinks the label means before explaining. Record their words. Keep identical meanings across apps but preserve local terms that work. B20 and F10.

**Ownership.** CODEX owns recipe facts. DOOR owns menus and resident routing. EXPO owns planned work. HUB shows the published work. PROOF derives evidence. HOUSE links and reconciles. Derive downstream views from these sources. No second editable copy of a fact.

**Test the quiet path too.** Before and after, record steps, time, prompts, wrong turns and recovery. Keep expert shortcuts. Escalate only where judgment changes the result. If a common task requires a long manual explanation, revisit its screen.

# Work cards | Start after the CODEX handoff

Each card gives ID, parent, proposed accountable role, prerequisites, work and exit evidence. The named role owns the outcome. A maintainer implements app changes. Tests in the index are starting points. New gaps require new checks.

## G00 · Start · HOUSE maintainer · needs none

Obtain the completed save/scaler PRs, current main and deployed stamp from Jason. Compare their business rules, tests and guide against the previous baseline. Walk scaled cooking, editing, copy, reset, failed scale and reconnect. Inventory app versions, open fixes and owners. Map the earlier friction log as specified above.

**Exit** — Independently reviewed version matrix and delta list with keep, amend or retire against C10, C11 and F10. Flag mixed deployed versions. Hold overlapping design decisions until the actual behaviour is known.

## A10 · A1 · Privacy lead · needs none

Escalate potential existing exposure immediately. In a restricted review, reconcile DOOR’s public repository status, Pages file list, documented state writes and the separate private README with the November rollback in DOOR_BACK_ON_TRACK_PLAN_2026-11-18.md. Identify authorised owners for historical review. Stop confidential writes to unapproved destinations. Follow CONC incident procedures if indicated. Preserve evidence. Avoid copying resident content into tickets.

**Exit** — Private decision reference, permitted destinations by data class, current containment and signed history-review disposition. If unresolved, B10 remains blocked. No live identifiable trial.

## A30 · A3 · Training lead · needs G00

Prepare resettable training in separate browser profiles on two devices. Use a disposable local origin with app paths sharing storage. Stub reads, receipt delays, conflicts and writes. Block outbound traffic and remove credentials. Use the rehearsal specification. Prove reset, screen and paper watermarking before use.

**Exit** — Independent reviewer reproduces the same initial service twice. Request log shows no external send. Backup finds approved contacts and fallback. Never reset an operational profile.

# Work cards | Control information and handoffs

## A20 · A2 · Planner · needs G00

Reproduce the frozen October 31 EXPO to HUB check with the sibling checkout. Retain the frozen case unchanged. Earlier run passed 14 of 16. E3 saw seven flags against two expected, including repeated Green Beans, Tortillas and Roasted Chicken leg. H4 found a 60-minute card but missed its expected cue. Inspect semantic text and accessibility separately from styling.

**Exit** — Table by date, kitchen and dish with expected work, actual payload, rendered result and owner ruling. Classify each as stale expectation, fixture drift, app defect or unresolved. Reproduce on a separate current invented case in E10. Never bless a new count simply to pass.

## B10 · B1 · Privacy lead · needs A10, A30

Exercise synthetic data with signed-out, frontline, authorised and revoked access. Check receiving files, repository visibility, history policy, caches, saved links, browser handover, downloads, paper and small groups. Verify restore and who can revoke access. If redesign is required, pause and obtain an explicit architecture ruling before separately reviewed migration, restore and cutover children. No revival of retired storage by assumption.

**Exit** — Privacy owner verifies deployed configuration and an authorised controlled synthetic check, including revoked offline access and same-origin apps. Stubs alone cannot pass. Require sign-off on restore and access transitions. Denied users see no confidential payload. Keep operational data in the approved existing process until passed.

## B20 · B2 · HOUSE maintainer · needs A30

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

Walk the actual intake route separately from full DOOR. Start with invented arrival, restriction change, incomplete review, transfer and departure. Include a late change after printing. Verify Generate, second-computer receipt and effect on counts, active sheets and labels. Check an Undo against a newer edit. Treat unresolved Health and Wellness notes as review work.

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

## C10 · C1 · Recipe lead · needs G00, A30

Compare the final scaler contract with the earlier example of planning 26 from 25. Trace the original yield, ingredient quantities, method, unit switching, percentages, rounding, weight without serving size, zero or invalid inputs, reset, cooking checks and printed card. Confirm what the new scaler genuinely changes. Ask the cook which yield applies at each step. Only propose UI work for remaining ambiguity.

**Exit** — No invented timing, serving weight or DOOR count. Ingredient-only changes stay distinguishable from approved cooking instructions. Check Contains, Free of all, unverified ingredients, Cook original batch where applicable and printed Cook’s Card workbook round-trip. Preserve its Dietary stream label.

## C11 · C1 · Documentation lead · needs C10

At the December snapshot #483 and #484 had merged and guide page 8 still warned about differing copy yield. Verify the final screen. If retained, replace that tip with the scaled page’s Save as new dish… route into Edit. Confirm failed scaling stops the copy. For a detailed panel explanation include Scale to N only where offered. At N4 it opened the scale step for a known single-kitchen target. Applying it and saving were separate.

**Exit** — Walk the corrected text and screenshot against shipped main. Preserve Diet in recipe entry. Check affected quick start, matched HTML/PDF, clickable paths and Letter print. Do not change embedded Guides or workbook vocabulary incidentally.

## F10 · F1 · Recipe lead · needs C10, B20

Check kitchen copy beside original, eligibility, inherited target attribution and independent DOOR counts. Try different kitchen, changed diet, added allergen, archived copy, no kitchen, missing counts and vegan conversion. Verify local save, shared history and original recipe integrity after reconnect. Check that drafts and cooking ticks do not mislead the next user.

**Exit** — A second cook finds only the intended shared version. Original remains selectable. No unsafe substitution or borrowed quantity appears as confirmed. Gate any copy workflow included in pilot. Defer extra lifecycle controls until repeated ownership confusion.

# Work cards | One fact across several apps

## C12 · C1 · Recipe and menu leads · needs C10, D20

In the isolated rehearsal, change an ingredient on a shared test recipe. Keep a different recipe with the same display name, an explicit kitchen restriction and one local draft. Delay the new public projection, then deliver it to DOOR. Inspect recipe identity and source on a second device. Compare the original, replacement and independent kitchen marks.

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

**Exit** — Planner predicts immediate effect, affected sites and publication state. Verify both chains and unrelated work. A site filter must never imply narrower publication. Gate if moves are in scope. Additional presentation work follows observed need.

## H10 · H1 · Shift lead · needs E10

Check HUB phone, board, driver paper and monochrome print for the same date and revision. Test an older board, a failed refresh and the unknown dish. Ask a cook to name the escalation and continue confirmed jobs. Correct upstream, republish in training and refresh.

**Exit** — Both sites read back the same corrected work, time, dispatch and receipt. Collect old copies. Run the cross-repo check again. No second task ledger.

# Work cards | Freeze the trial scope

## R00 · R1 · Service owner · needs B21, B30, D31, C11, E11, H10

Declare which changes can happen in the intended service and during reversal. Include D32 for bulk menu edits, F10 for copies and E20 for any job moves. Default to all three. For any exclusion record who approved it, how access or procedure prevents it, how the team will respond if it becomes necessary, and when the exclusion expires. Independently review and test each exclusion before R10.

**Exit** — All included checks have passed. An unexpected need outside the agreed scope stops the affected work. A changed scope reopens R00 and the joined drills. Exclusion cannot excuse an unresolved safety defect.

## Human decision points

Food-safety owner review is required on each B31, B30, D10 through D32, C10, C12, F10, E10, E11, E20 and H10 decision and any relevant child or other slice that changes instructions, ingredient or resident handling. Review the actual food and preparation controls under local policy, including supplier or package changes. Recipe data alone cannot establish suitability.

For A10 and B10 require the privacy owner. Use designated trainers for task demonstrations and the service owner for actual authority. Name delegates before a shift. An absent approver means hold that decision. A single evidence reference can satisfy multiple checks when it records each decision explicitly.

**Register rule.** A dependency clears only on reviewed, verified success for the stated scope, including required human approval. A merged change awaiting deployment is usable for isolated tests against that recorded build only. A blocked, held, conditional or superseded entry never unlocks live work. Reopen dependents if their evidence no longer applies.

# Work cards | Prove the operation

## R10 · R1 · Backup lead · needs R00

Run the full rehearsal twice, normal then interrupted. Apply optional dependencies D32, F10 and E20 wherever those operations are used. Record any exclusion with prevention, owner and expiry. Compare to the independently written expected sheet. Use no operational data.

**Exit** — Backup completes both directions without designer coaching. All plates, quantities, work, transport and paper reconcile. Any unresolved difference returns to its producing slice.

## R20 · R2 · Duty lead · needs R10

Run the recovery drill. Include an old tab and a cold start, unavailable printer, conflicting edits and a newer version received after a timeout. Repeat on the actual device classes. Check support and after-hours escalation.

**Exit** — No lost edit, duplicate or unresolved instruction. Restore proof covers saved work and app version separately. Two sites confirm one authority.

## R21 · R2 · Training lead · needs R10

Test with cook, driver, intake worker and relief supervisor. Use keyboard, screen reader, 200% zoom, narrow phone, real printer and dark mode if offered. Check focus, spoken alerts, non-colour cues, touch targets and no hidden primary action. Verify task-level manual links for Just on, Ingredient planning only and Needs a plan, including PDF and missing connection. Keep lead tasks visibly marked.

**Exit** — Record role, accommodation and first wrong turn. Each role repeats its critical tasks without prompts or unresolved errors. Correct blocking access problems. Have a backup teach the next worker without Jason. Test all changed manuals and their printed fallback.

# Work cards | After dispatch and before expansion

## R23 · R2 · Sending and receiving leads · needs R10

Simulate a late restriction or supplier substitution after a labelled tray leaves. Test an unreachable receiver. Identify the affected service, revision, trays and previous labels. Sender, driver and receiver each read back the correction using the approved safe contact process. Keep identifying details out of general channels. No action requires a driver to use a device while driving.

**Exit** — Account for all affected food and labels. Hold affected service until the responsible lead verifies the actual ingredients and handling, authorises disposition and confirms replacement instructions. If already served or exposure is suspected, follow the approved emergency and incident procedure immediately. A screen correction cannot recall a tray.

## R22 · R3 · Service owner · needs B10, R20, R21, R23

Obtain private pre-shadow clearance for the named site, participants, inputs and devices. Keep shadow profiles, paper, printers, output queues and training data isolated from real service. Keep the approved existing process solely in charge. Compare equivalent cases using approved, de-identified evidence. Do not copy resident records into training.

**Exit** — Signed comparison covers all expected outputs and deviations, with obsolete training paper collected and queues empty. A mismatch requires correction and repeat. Shadow clearance never authorises the live lunch.

## R30 · R3 · Service owner · needs R22

Read the signed comparison and verify scope, versions, people and fallback at the actual service. Issue an explicit GO or HOLD before starting. Only GO transfers authority to the designated pilot instructions for one named lunch.

**Exit** — Signed go or hold for this service only. Document who can stop service, who covers absences and when the decision expires. A hold is never a pass.

## R31 · R3 · Duty lead · needs R30

Following a positive GO only, observe the limited service. Log any reliance on fallback, handoff delays and missed checks. Reconcile pending changes, tray and label disposition, obsolete paper, receiving team confirmation and next shift read-back. Return to the agreed ongoing authority when the pilot expires.

**Exit** — A separate end-of-service acceptance is required for F20 and F30. HOLD, fallback without resolution or a missing recipient confirmation stops expansion. Re-open the relevant checks and require a new decision before retry.

# Work cards | Learn without overbuilding

## F20 · F2 · HOUSE lead · needs R31

Observe a relief worker finding the driver sheet, a cook locating a recipe and a supervisor finding a week gap. Keep direct bookmarks. Try task-first portal wording only if first choices fail. Reconcile the week tracker across a rotation boundary with an intentionally incomplete item. Confirm site selection and device handover.

**Exit** — First correct choice, prompts and wrong-site errors compared with baseline. Retain current navigation if it works. The tracker cannot declare missing work complete. Portal visibility never grants authority.

## F30 · F2 · Operations lead · needs R31

Review the first service immediately, then weekly. Track unassisted completions out of attempts, missed exceptions, stale copies, time to recovery and manual lookups by task. Compare similar shifts. Expand separately to dinner, breakfast, another site and a rotation boundary. Repeat release drills for the new scope.

**Exit** — New scope has named owner and sign-off. One safety or privacy miss triggers immediate review. Repeated confusion across operators opens a new reviewed child. Only consider recipe approvals, summaries or automation after demonstrating that smaller changes failed.

## P10 · P1 · Reporting lead · needs A30

Independently test PROOF monthly operations, workbook-backed measures and the external pack. Vary period, site, audience, absent workbook, partial month, stale source, suppressed small group, sample fallback and genuine zero. Compare exported totals to independent synthetic arithmetic. Inspect the actual file, print, copied view and underlying detail for unintended disclosure.

**Exit** — Recipient can explain period, coverage, exclusions and source. A sample or suppressed value cannot masquerade as a real result. Hold affected output. Preserve unrelated verified measures. Require B10 plus reporting-owner approval for real data and a distinct external-release decision. Kitchen pilot can proceed without reporting.

**Scope boundary.** Revisit deeper changes only against observed needs. Preserve the entry-once model and existing infrastructure. Defer new dashboards, wholesale navigation changes, duplicate reporting entry and speculative universal permissions systems.

# Training specification | One fictional service

**Rehearsal only.** Assign an actual upcoming Week 2 Monday using the app’s rotation and local Toronto date. Record the preceding Friday, next occurrence and a week boundary. Keep the October test date separate. Set service, receiving Rexdale and a confirmed supplying kitchen on both devices. Confirm each site’s actual role before using the example.

## Write the answer sheet first

- A lead who did not build the change defines the expected plan. Create six invented cases T01–T06 covering regular, vegan, halal, soft or plain, a severe restriction and an unresolved review. These are case IDs, not six mutually exclusive production counts. Make T02 also require a second constraint. Assign expected outcomes under approved practice. Mark unknowns HOLD. No fake clinical advice.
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

**Invalidate prior proof** when a relevant build, menu, fixture, access boundary, staffing assumption or data format changes. Repeat affected checks and the joined rehearsal where the handoff changed.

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

## PROOF

Read AGENTS.md, tests/README.md, proof.html and proof-gates.yml. Use Node 22 or later and the documented Playwright setup. Run node tests/all.mjs including loaders, rendering and rollups. Preserve pinned fixtures and their provenance. Verify pack output independently of screen banners.

# Vision | The kitchen can carry this forward

It is Friday afternoon. Monday’s lunch has to change. The person who usually handles it is away.

A relief supervisor opens the meal. They can see which Monday they are changing, which plates follow the main and which still need a decision. They spot a side that needs checking before it becomes a problem at the serving table. The cook knows how much to prepare. The driver knows what has changed. The receiving kitchen knows which sheet to use.

If the connection drops, everyone knows what is still uncertain and who can resolve it. When the supervisor comes back on Tuesday, they can follow what happened without reconstructing it from memory.

That is the kind of simplicity HOUSE can give us. The complicated work still gets done. The system remembers the connections, keeps the evidence close and brings forward the few things that need a person’s judgment.

**For you, the lasting result is a kitchen that can carry your care and standards into a shift you never see.** A new colleague can learn them. An experienced cook can work quickly. A supervisor can explain a decision and put a mistake right. And the person receiving lunch gets the right meal, with the same dignity and attention, whoever is working that day.
