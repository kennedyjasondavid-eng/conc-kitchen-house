#!/usr/bin/env node
// tests/house_blocks_pin_gate.mjs — pins the digests of HOUSE's two shared storage blocks (plain Node, no browser).
// Plan: docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md §4.2 (K0) and §8 (A1); proven-seams row 11's pattern.
//
// Kitchen failure it prevents: the reference block changes while the copies in DOOR, EXPO, HUB and CODEX don't, so
// one app keeps an older menu over a newer one, or the four apps tell a supervisor different storage numbers. Each
// app's gate pins the same digest (blocks/README.md); change a block → change this digest, every app's copy and every
// app's pinned digest in one change set.
//
// The digest is sha256 of the block from its START marker to its END marker inclusive, line endings normalized to LF.
import { blockRegion, blockDigest } from './_house_blocks_browser.mjs';
import { tally } from './_house_blocks_browser.mjs';
import fs from 'node:fs';

export const PINNED = {
  'kept-copies': 'a8befc56656726940b4a9239d5a040be95d7a35a0a12bb001929f1588fd54501',
  'storage-alarm': '55eb9da2b6bfc9a296848445b870fa66eec9417fb804bd66c7746a01110c6d3d',
};

const { ok, finish } = tally();
const readme = fs.readFileSync(new URL('../blocks/README.md', import.meta.url), 'utf8');
for (const [name, pin] of Object.entries(PINNED)) {
  let region = null;
  try { region = blockRegion(name); } catch (e) { ok(`${name}: one START and one END marker`, false, String(e.message)); continue; }
  ok(`${name}: the block's digest is the pinned one`, blockDigest(name) === pin, blockDigest(name));
  ok(`${name}: blocks/README.md names the same digest for the apps`, readme.includes(pin));
  let parses = true; try { new Function(region); } catch (e) { parses = String(e); }
  ok(`${name}: the block is plain script that parses`, parses === true, parses);
  ok(`${name}: no import, export or module syntax (it goes in a classic <script>)`, !/^\s*(import|export)\s/m.test(region));
  ok(`${name}: no fetch and no network (it only keeps and reads)`, !/\bfetch\s*\(|XMLHttpRequest/.test(region));
}
finish('house_blocks_pin_gate');
