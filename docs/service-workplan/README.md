# HOUSE service readiness · edition 1.3

Start with [the workplan](HOUSE.md) and [the register](Register.csv). The Markdown is the sole plan source. The register on HOUSE main owns progress. Use a branch to propose changes and reconcile by ID before merging. Keep appointments, contacts, staff records and restricted evidence outside Git. Pending G10 means assignment is unresolved. Use a role code once accepted.

**The purpose** — the workplan's Purpose page carries HOUSE's governing question and how each slice answers it. `INSIGHTS.md` owns the full statement.

**The standard** — the workplan's Standard page records, in Jason's words of 2026-12-14, what ready means and how each task is judged. Iteration continues through this plan. There is no deadline and no feature freeze.

**Two lists** — [Decisions](Decisions.md) holds what waits on Jason. [Improvements](Improvements.md) holds every idea the work turns up.

**Decisions** — Jason ruled every question then open on 2026-12-16 (rulings index); the questions raised since are on the list. The save and scaler work has merged. Name the intended operator early. Finish internal preparation and obtain R00 clearance before a staff sitting. The ledger’s DOOR access sequence can move independently with Jason’s authority.

## Practical sequence

**Refinement first** (Jason, 2026-12-15). After G00, a comprehensive refinement pass over each app and the workflows between them comes before the rehearsal work, including building the rehearsal environment (A29–A31). Each task is judged against the Standard's four questions and the governing question: ordinary usability, clear screens, needless decisions and steps, accessibility, visual consistency, discoverability, expert workflows, error prevention, recovery, and the experience across apps. Internal walkthroughs, isolated testing and technical verification continue throughout. Safety requirements, the review cadence and every card's acceptance criteria are unchanged. Every handoff carries this order.

**What the refinement pass is** (Jason, 2026-12-15). The registered defects are a starting point; fixing them does not finish the pass. Each app and its principal workflows get a deliberate assessment as a finished product, including workflows that already pass their checks. Would we design this interaction the same way today? Is the next action obvious? Does the screen follow how people think about their jobs? Are we asking people to decide or remember what the system could handle? Is the important fact in the right place at the right time? Does it look coherent and finished? Can the ordinary case be simpler while experts keep their power? Would an experienced employee prefer it to what they use now? Use independent judgment: recommend substantial refinements where they are justified; keep excellent design; no change for its own sake and no target count. Every handoff carries this definition.

**Everyday usability pass** (Jason, 2026-12-16). A broader everyday usability pass across DOOR, EXPO, HUB and CODEX is an intended part of the remaining pre-rehearsal refinement work. Not begun yet; it does not interrupt the assignments now running, and begins when Jason says so. It examines:
- duplicate and overlapping controls;
- inconsistent terminology for equivalent actions;
- unnecessary clicks, confirmations and navigation;
- visual hierarchy and information density;
- discoverability of frequently used functions;
- clarity about what an action accomplishes, what has changed and what remains outstanding;
- cross-application consistency and continuity;
- opportunities to simplify or remove controls while preserving expert capabilities.

Ordinary successful workflows are evaluated as thoroughly as exceptions and failure states. Meaningful changes come with before-and-after visual proposals, and Jason reviews significant design directions before implementation. Reuse the finished-product assessments and existing findings; do not repeat completed investigations or create unnecessary governance overhead. The governing question remains: can we make the experience of running a kitchen fundamentally better for the people who work in it? Jason: "We're deliberately protecting the distinction between an application that works correctly and one that people genuinely enjoy using. Both are necessary for HOUSE." Its first finding is on [Improvements](Improvements.md) (EXPO's two names for one DOOR check). Every handoff carries this pass.

**Warning fatigue and professional competence** (Jason, 2026-12-16, standing; [rulings index](../../HOUSE_RULINGS_INDEX.md)). The usability pass and the design assessment (Decisions 74) count every warning, confirmation, interruption and request for verification across an ordinary working day and across applications, and ask of each: necessary, actionable, timely, directed to the right person, resolvable? Do not ask people again for what is already known or confirmed. Meaningful food-safety protections stay; low-value warnings are removed, consolidated or quieted, judged by a competent, experienced kitchen worker. No separate slice.

**Cross-application consistency audit** (Jason, 2026-12-16). A dedicated audit, alongside the everyday usability pass, is part of the remaining pre-rehearsal refinement work. Its governing question: *can the applications each function exactly as designed and still disagree about something that matters to the kitchen?* Across CODEX, DOOR, EXPO and HUB, wherever applicable, it investigates:
- allergens, dietary accommodations and incomplete declarations;
- recipe identity, linking and deliberate local overrides;
- production quantities, portions, pieces, rounding, yields and container counts;
- menu and service identity, substitutions and dated exceptions;
- data currency and the meaning of saved, published, current and confirmed;
- preparation, transport, storage, reheating and service instructions;
- consistency between screens and printed outputs;
- failure, interruption and recovery behaviour.

Trace representative kitchen scenarios through every relevant application and output, ordinary successful workflows as well as exceptions. For each consequential fact, name its authoritative source, how it travels, where it is independently interpreted and where disagreement can arise; tell legitimate role-specific presentation apart from contradictory information. Look especially for cases where every automated test could pass while the kitchen instructions stay inconsistent. The Beef Stew correction (C10f) is the first documented case study; H10m is the first investigation within the audit, and its findings are reused, not repeated. The deliverable is an evidence-based assessment with prioritized findings, proposed remedies and regression-test recommendations. Reuse existing investigations, integration tests and assessments; preserve working mechanisms; add no unnecessary governance. H10m was commissioned and returned (2026-12-16); the rest of the audit and the everyday usability pass begin on Jason's explicit go. **HUB presents, it does not decide** (Jason, 2026-12-16; rulings index): HUB organizes, filters and formats authoritative information established elsewhere in HOUSE and does not independently calculate or infer operational facts, dietary determinations, production requirements or scheduling decisions; where that information is unavailable, stale or contradictory it says so and directs staff to the right source or person. The audit lists every place HUB derives an operational answer itself and assesses whether that responsibility belongs upstream, keeping existing protections through any transition, without duplicating business logic or a wholesale rewrite. Every handoff carries this audit.

**Subtract before adding** (Jason, 2026-12-16, wave two closeout), for both pre-rehearsal passes, with no new tracker, scorecard, approval gate or refactoring programme. HOUSE grew through successive working solutions; look first for what can be removed, consolidated or replaced. Where several layers compensate for one another, ask what actual kitchen difficulty they solve today, and look up the original reason in the history where it matters. Keep hard-won exceptions, accessibility, safety protections, efficient shortcuts, and any working mechanism that is still the best fit.
- Walk ordinary successful tasks, interruptions included: duplicate controls, confusing terminology, redundant steps, misplaced information, choices HOUSE could safely resolve. Keep useful entry points that serve different working contexts (for example EXPO can offer one clearly named DOOR check in two places, and make plain that checking DOOR, applying a change and publishing to HUB are distinct).
- Follow consequential facts across the four apps and paper: could each app work as designed while the kitchen gets contradictory instructions? Check ownership, freshness, units, recipe identity and uncertainty; prefer one reliable interpretation wherever it reduces risk and maintenance.
- For a significant proposal, show Jason a brief before-and-after walkthrough or mockup: whose work improves, what disappears, what still needs judgement, and whether another role inherits work. Recommend leaving things alone when the benefit is weak; bring meaningful design changes before implementation; avoid speculative rewrites and extra warnings that only compensate for a confusing workflow.

**Patterns of failure** (Jason, 2026-12-16). When a meaningful defect or usability problem is found, look for the assumption, architectural decision or historical compromise that allowed it, and for its other manifestations, before settling on a solution. Prefer correcting the underlying cause where that makes HOUSE simpler, more coherent and more reliable, consolidating, replacing or removing machinery. Keep it proportionate: a local defect may deserve a local fix, a recurring pattern a broader examination, and no finding becomes a refactoring project by default. Explain a broader pattern to Jason in kitchen terms, with its practical consequences and the smallest coherent solution. Preserve knowledge once it has been established: do not ask another part of HOUSE to rediscover it. Every operational commitment stays accounted for as it travels through HOUSE; where HOUSE cannot account for required work, the operator can see that clearly. The aims are to reduce, step by step, the number of ways HOUSE can misunderstand the kitchen and the number of things a kitchen worker needs to understand about HOUSE.

**Read the output as the person who acts on it** (Jason, 2026-12-16, from D30c slice 2c's review). Automated checks and independent technical review establish important properties of a change, but the final output must also be examined from the perspective of the person expected to act on it. In the R302 example every piece of the sheet was accurate (the newly assigned plate, its allergens, the resident's restriction) and together they described a meal the resident could not eat as presented. For a consequential staff-facing change, the existing review and before-and-after work include a practical reading of the resulting screen, sheet or workbook:
- Can the person receiving this information actually carry out the instruction?
- Does the complete output make sense when read together?
- Does it resolve the problem or merely describe it?
- Has satisfying one requirement compromised another?
- When something remains unresolved, is that apparent to the person responsible for resolving it?

Use realistic, populated examples on invented data, with overlapping requirements where relevant. This is part of the existing review and before-and-after practice, not another review stage, register or approval.

**Physical checks use the equipment the kitchens have** (Jason, 2026-12-16). Require no check, and add no prerequisite, for equipment or operating conditions the kitchens do not have (today, no tablets). Printer alignment, label-stock compatibility and device-specific workplace tests belong to the pre-staff-trial readiness phase (R00), on the equipment actually in the kitchens; they do not hold a refinement merge whose software has passed its automated and visual verification. Tablets stay in the longer-term vision (Jason, 2026-12-16): keep responsive design, touch-friendly interactions and compatibility with future tablet use throughout refinement, but tablet availability, tablet-specific optimization and workplace tablet testing are never a dependency for any current development, refinement, rehearsal or deployment milestone; dedicated tablet workflows are revisited once real-world adoption shows where they would help most.

Four themes run through every slice:
1. **Preserve working context.** Interruptions are ordinary in a kitchen. People return to their work without rebuilding it.
2. **Coherent operational answers.** Where the app holds related facts, it does the reconciling, so the person has as little as possible to do in their head.
3. **Uncertainty is unmistakable.** Unverified, unavailable and confirmed read differently, and a consequential warning gets the prominence it needs.
4. **Accessibility findings improve usability for everyone.** Trouble with a keyboard, zoom or a small screen often points to a problem with hierarchy, discoverability or interaction.

Protect what the investigations found working well, and look for where its design principle would help another workflow. Each finding is classed as a demonstrated defect, a design shortcoming, an incomplete test condition, or a matter for an operational ruling, and its cause is found before a fix is chosen.

**The finished-product assessment** (Jason, 2026-12-15) is a substantial and distinct part of the refinement pass, not a closing check. It has latitude to recommend meaningful design and workflow improvements beyond the identified defects, while preserving what already serves people well. When it is reached, Jason may commission a parallel independent finished-product assessment before the primary assessment's conclusions are shared with it, so the two stay independent.

1. Confirm baseline G00. Jason retains merge and deployment decisions.
2. **Refine the apps and their joined workflows.** These cards hold the work: B20, B21, B31, B30, D10–D32, C10–C12, F10, A20, E10, E11, E20 and H10, plus the defects and opportunities G00 found, each tracked as a reviewed child. Verify with each repo's existing gates and isolated local walks on invented data. Necessary operational preparation can run alongside: G10–G11, access A10–B10, the manual-sheet comparison M09, the pilot meal review M10–M11 and station pack O10. Skip builds where evidence passes.
3. **Then the rehearsal work:** A29–A31, then M12, H11 (a draft may start earlier; H10 verifies it), the isolated technical rehearsal and approved scope in R00. Then R10–R23. Shadow permission, live GO and continued use remain separate.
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

**Reviewer workspace** (2026-12-15, after a reviewer emptied the shared scratch folder). Every independent reviewer, and any helper session, works in a folder of its own made for it (for example `mktemp -d` under the scratch folder), and at the end deletes only that folder. It never deletes or empties anything else: other work, long test runs among it, writes there. Each review brief says so.

**A card and its children.** A card can be Done when its own work is: an investigation, say, that found a defect and opened a child to correct it. The card's requirement is met only when its children are finished too. So a row that requires a card cannot be Done while any child of that card is still open. Work on it can start; it waits only to close. `register_check.py` enforces this.

- **A child that does not affect the dependent work** moves to a card that does not hold it up. Mark it Withdrawn with "moved to" and the new ID in Findings and fold, then add it as a child of that card. For example, M09 closes without waiting for every ruling, and M12 must not wait for a meal outside the pilot. So a correction for such a meal is withdrawn from M09's children and filed under F30, which owns later scope.
- **A finding against work already closed** opens a child as usual. Any row that depends on the card and was Done goes back to In progress, with the reason in Findings and fold, until the child finishes or moves. The check names each one.

## Parallel capacity

Jason, 2026-12-14. Jason may run a second, smaller session alongside the main implementation session. It is extra help, never a dependency. The main session keeps the implementation, every slice's independent review, testing, the register, PRs and continuity, and never waits for it. Every implementation handoff and session close record tells the next session to read this section. Do not rely on automatic loading of repository instructions alone.

**Coordination efficiency, for the main session** (Jason, 2026-12-16): "Supplementary sessions own their detailed investigations. Request concise findings, evidence references, unresolved questions and recommendations. Verify findings against relevant source material before acting, without routinely importing entire supplementary-session histories. At significant checkpoints, include a brief context-health assessment when useful. Recommend a transfer proactively when it would improve continuity or working effectiveness."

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

## Refinement archive

Jason, 2026-12-15. At each natural stopping point (a batch of refinements finished, or a session handing over), the main session adds a dated retrospective to the [refinement archive](../refinement-archive/README.md) and a row to its index. A retrospective tells, in kitchen words with before-and-after screenshots on invented data, how HOUSE changed for the supervisor, cook, driver and planner in that period. The archive's README says how to write one. Each edition stays as it was written: a later change gets a later edition. This adds no tracking, no approval step and no report for every slice; progress stays on the register.
