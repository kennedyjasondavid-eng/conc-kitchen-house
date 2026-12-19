# O25 evidence: which HACCP instruction has authority (CODEX)

Kept at Jason's request (2026-12-19: "Preserve the O25 reproductions"). Synthetic and offline only: invented recipes, every outside request aborted. No app copy and no live data is included.

- `O25-return.zip`: the investigators' bundle as handed back. It holds expectations, scripts, the injected invented library, HACCP-card and Cook's Card text and PDFs for cases C0–C8, and the checklist probe. It was tested on CODEX `436cbeb8`.
- `o25-main-reproduction.zip`: Main's independent reproduction on CODEX `436cbeb` (2026-12-19), `run.mjs` plus its outputs. It has four cases: Q0, a good method; Q5, "Use within 14 days. Reheat to 150 F"; Q5x, "Use within 30 days. Reheat to 110 F"; and Q7, an incomplete "Simmer.". Each case has Check & save, HACCP-card and Cook's Card text.
  - To run it, serve a CODEX checkout as the first argument: `node run.mjs <codex dir> <out dir>`. Playwright with Chromium is required.

The findings, the reframing (Check & save never reads numbers) and the open decisions are in `docs/HOUSE_MAIN_CHECKPOINT_2026-12-19.md` §O25 and Decisions 77. The CODEX implementation is held.
