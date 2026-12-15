# HOUSE service readiness · edition 1.3

Start with [the workplan](HOUSE.md) and [the register](Register.csv). The Markdown is the sole plan source. The register on HOUSE main owns progress. Use a branch to propose changes and reconcile by ID before merging. Keep appointments, contacts, staff records and restricted evidence outside Git. Pending G10 means assignment is unresolved. Use a role code once accepted.

**The purpose** — the workplan's Purpose page carries HOUSE's governing question and how each slice answers it. `INSIGHTS.md` owns the full statement.

**The standard** — the workplan's Standard page records, in Jason's words of 2026-12-14, what ready means and how each task is judged. Iteration continues through this plan. There is no deadline and no feature freeze.

**Two lists** — [Decisions](Decisions.md) holds what waits on Jason. [Improvements](Improvements.md) holds every idea the work turns up.

**First decision** — the top of the Decisions list. The save and scaler work has merged. Name the intended operator early. Finish internal preparation and obtain R00 clearance before a staff sitting. The ledger’s DOOR access sequence can move independently with Jason’s authority.

## Practical sequence

1. Confirm baseline G00, coverage G10–G11 and access A10–B10. Jason retains merge and deployment decisions.
2. Start the manual-sheet comparison M09, the pilot meal review M10–M11, station pack O10 and offline design A29 in parallel. Use existing tests for the app checks. Skip builds where evidence passes.
3. Require actual plate reconciliation M12, HUB guide H11, isolated technical rehearsal and approved scope in R00. Then run R10–R23. Shadow permission, live GO and continued use remain separate.
4. Reconcile July Stage 5 before claiming adoption. The cross-site move has its own F31 gate.

## Reading copies and maintenance

[Offline HTML](HOUSE.html) · [Letter PDF](HOUSE.pdf) · [Review history](REVIEW.md) · [Historical design references](Reference/)

The reference documents predate the current plan. They do not govern readiness. Keep P10 with reporting work. Do not use historical risk language as current evidence.

After editing HOUSE.md update matching IDs, dependencies and page references in Register.csv. `python3 register_check.py` checks the register on its own, with plain Python, and names the right page when one is wrong. CI runs it and its tests (`workplan-gate`) on every change here. From this directory run `python3 build.py` with PyMuPDF, Pandoc, Node, Playwright and its Chromium installed. It runs the same check and generates both reading copies. Commit the outputs with the source. Status-only changes and new child rows need no regeneration, unless HOUSE.md changes too. Never edit the generated files separately.

## Child slices

A card's separate fixes, writers, readers and data changes are tracked as children (Operating rules, Build). A child keeps its own evidence, status, review and verification on its own row.

- **Its ID** is the card's plus one lowercase letter, in order: B20a, then B20b. A child withdrawn keeps its row and letter.
- **Its row** goes straight after its card and that card's earlier children. It copies its card's Parent and PDF page. Its Owner role can differ.
- **Requires** names rows above it, or none. When a later card depends on a child's fix in particular, its needs line in HOUSE.md names the child, as it names a card.
- **Status** is one of Proposed, Awaiting go, In progress, Review pending, Done or Withdrawn. A withdrawn row gives its reason in Findings and fold. Withdrawn counts as finished for the rows that depend on it, so the reason has to say why nothing is left that affects them.
- **Done** means that row's own outcome passed its independent review: the row names its evidence, its reviewer and the verdict, SHIP or SHIP WITH FIXES, then a date or note if wanted. With SHIP WITH FIXES the row also records the fold in Findings and fold and the head the reviewer rechecked it on in Recheck head.

**A card and its children.** A card can be Done when its own work is: an investigation, say, that found a defect and opened a child to correct it. The card's requirement is met only when its children are finished too. So a row that requires a card cannot be Done while any child of that card is still open. Work on it can start; it waits only to close. `register_check.py` enforces this.

- **A child that does not affect the dependent work** moves to a card that does not hold it up. Mark it Withdrawn with "moved to" and the new ID in Findings and fold, then add it as a child of that card. For example, M09 closes without waiting for every ruling, and M12 must not wait for a meal outside the pilot. So a correction for such a meal is withdrawn from M09's children and filed under F30, which owns later scope.
- **A finding against work already closed** opens a child as usual. Any row that depends on the card and was Done goes back to In progress, with the reason in Findings and fold, until the child finishes or moves. The check names each one.

## Parallel capacity

Jason, 2026-12-14. Jason may run a second, smaller session alongside the main implementation session. It is extra help, never a dependency. The main session keeps the implementation, every slice's independent review, testing, the register, PRs and continuity, and never waits for it. Every implementation handoff and session close record tells the next session to read this section. Do not rely on automatic loading of repository instructions alone.

**Signals.** Show Jason one, in the main session's report, at each meaningful checkpoint: a slice finished, a significant discovery, a move between milestones, and a session handoff. Routine updates need none. Choose each time on whether an assignment would really help the work.

- 🟢 **Continue normally.** No worthwhile second assignment. The default.
- 🔵 **Parallel opportunity.** A self-contained piece of work could save time or improve quality.
- 🟣 **Independent assessment recommended.** A milestone where fresh scrutiny would help, for example after G00, after discovery, after a group of refinements, before R00, after staff rehearsal or before live service.

**An assignment** (🔵 or 🟣) comes with the assignment in plain words, its value now, its effort (small, medium or large), the milestone or card it is useful before, whether main work depends on it (normally not), its permissions (read-only unless Jason says otherwise) and a complete prompt, ready to copy and paste, for a fresh session with no history. The prompt names the repositories and governing documents, the cards involved, the baseline, the limits of scope, the evidence expected, and asks for a short findings report ready to paste back. Keep it in proportion to the smaller session's capacity.

**Information.** Hand over only repositories and information Jason has authorised for that session. Being publicly reachable does not make something suitable. Never resident information, manual plating sheets, restricted operational records or the private data repository. These limits hold inside an authorised repository too: a prompt names the files and folders to read, and leaves out published resident, routing and registry files and any fixture built from them. Use invented data in an isolated environment for anything interactive: a public app can still fetch operational data. Private application source code can be included when Jason authorises it.

**Rules.**
- Read-only unless Jason says otherwise for that assignment: no branches, commits or PRs, so the two sessions never work in the same place.
- Its findings never count as a slice's independent review, never become a gate and never clear a card's dependency.
- Don't invent assignments to use capacity. Don't propose again one Jason has commissioned or declined.
- Check every returned finding against the code before acting on it. Record its outcome where that fact belongs: the slice's register row, Improvements.md or Decisions.md. Keep no separate list.

**Status of an assignment.** Recommended (proposed to Jason), commissioned (Jason confirms he started it), returned (findings brought back), resolved (each finding checked and its outcome recorded). Declined: Jason said no. Never assume a recommendation was commissioned. Record every assignment not yet resolved (recommended and awaiting Jason, commissioned or returned) and every declined one, with its status, in the existing continuity records: the session close record, the PR description, and the slice's register row where there is one, in its Next action or Findings and fold column. Add no column. Do it at the earliest practical checkpoint, not only at a planned close, so an unexpected interruption loses nothing.
