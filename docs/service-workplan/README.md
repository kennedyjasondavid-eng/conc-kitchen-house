# HOUSE service readiness · edition 1.1

Start with [the workplan](HOUSE.md) and [the register](Register.csv). The Markdown is the sole plan source. The register on HOUSE main owns progress. Use a branch to propose changes and reconcile by ID before merging. Keep appointments, contacts, staff records and restricted evidence outside Git. Pending G10 means assignment is unresolved. Use a role code once accepted.

**First decision** — Jason’s go for G00. The save and scaler work has merged. Name the intended operator early. Finish internal preparation and obtain R00 clearance before a staff sitting. The ledger’s DOOR access sequence can move independently with Jason’s authority.

## Before and after

[Find mockups by workplan slice](gallery/README.md) · [Part 1 · Everyday tasks (PDF)](gallery/HOUSE-1.pdf) · [Part 3 · Interruptions and recovery (PDF)](gallery/HOUSE-3.pdf)

The gallery includes interactive HTML and printable copies of 36 design studies. Use them when evaluating the existing controls.

## Practical sequence

1. Confirm baseline G00, coverage G10–G11 and access A10–B10. Jason retains merge and deployment decisions.
2. Start the pilot meal review M10–M11, station pack O10 and offline design A29 in parallel. Use existing tests for the app checks. Skip builds where evidence passes.
3. Require actual plate reconciliation M12, HUB guide H11, isolated technical rehearsal and approved scope in R00. Then run R10–R23. Shadow permission, live GO and continued use remain separate.
4. Reconcile July Stage 5 before claiming adoption. The cross-site move has its own F31 gate.

## Reading copies and maintenance

[Offline HTML](HOUSE.html) · [Letter PDF](HOUSE.pdf) · [Review history](REVIEW.md) · [Historical design references](Reference/)

The reference documents predate the current plan. They do not govern readiness. Keep P10 with reporting work. Do not use historical risk language as current evidence.

After editing HOUSE.md update matching IDs, dependencies and page references in Register.csv. From this directory run `python3 build.py` with PyMuPDF, Pandoc, Node, Playwright and its Chromium installed. It checks the register and generates both reading copies. Commit the outputs with the source. Status-only changes need no regeneration. Never edit the generated files separately.
