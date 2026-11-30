// HOUSE reference block A1: one storage reading and alarm for DOOR, EXPO, HUB and CODEX.
// Plan: docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md §8 (ruled 2026-11-30, Q-H: a quiet line at 70%, on the screen in
// use at 85%, "tell Jason" in the words, no receipt yet). "Silent when it works, loud when it breaks" (2026-11-07).
//
// HOW AN APP USES IT. Copy everything from the START marker to the END marker, byte for byte, into the app's single
// HTML file (a classic <script>), and pin the digest in the app's gate (blocks/README.md). Never edit a copy.
// At boot (and after a refused save, if the app likes), call houseStorageCheck({ app: 'HUB' }):
//   - result.line: when not empty, show it where the app already shows status to supervisors (EXPO Settings / Save
//     card, DOOR Settings, HUB Settings, CODEX Administration → Storage used);
//   - result.onScreen: when true, also show result.line on the screen in use (the app's own banner or toast). The
//     block has already counted it as today's showing, so it comes back at most once a day per computer.
// The block draws nothing itself; the words and numbers come from here, so all four apps say the same thing.
/* HOUSE_TESTABLE_CORE_START storage-alarm */
// HOUSE storage alarm v1 (A1). One unit: characters (key plus value), as CODEX counts; EXPO's bytes are characters × 2.
var HOUSE_STORAGE_LIMIT_CHARS = 5242880;  // the shared cupboard on this address (5 MiB of characters; 10 MiB in bytes)
var HOUSE_STORAGE_QUIET_PCT = 70;
var HOUSE_STORAGE_SCREEN_PCT = 85;
var HOUSE_STORAGE_SHOWN_KEY = 'house_storage_alarm_shown'; // the day (YYYY-MM-DD, this computer) the on-screen line last showed
// Functions hoist but these assignments don't: a call from code above the block still gets the right values.
function _houseStorageConf(name) {
  var v = { limit: HOUSE_STORAGE_LIMIT_CHARS, quiet: HOUSE_STORAGE_QUIET_PCT, screen: HOUSE_STORAGE_SCREEN_PCT, shown: HOUSE_STORAGE_SHOWN_KEY }[name];
  if (v !== undefined) return v;
  return { limit: 5242880, quiet: 70, screen: 85, shown: 'house_storage_alarm_shown' }[name];
}

// Which app keeps a saved item. Order matters: the specific names first. HUB writes the door_* copies named here
// (the 2026-11-19 correction: they are HUB's, not DOOR's) and four conc* items CODEX never writes.
function houseStorageOwner(key) {
  var k = String(key == null ? '' : key);
  if (/^house_/.test(k)) return 'HOUSE';
  if (/^hub_/i.test(k) || /^door_(routing_cache|routing_cache_at|registry_cache|recipe_prod_cache|recipe_prod_records_cache)$/.test(k) ||
      /^door_menu_.+_current_cache$/.test(k) ||
      /^(conc-theme|conc-hub-note-author|conc-hub-notes|concRecipeScheduleLinks|concSiteProfile)$/.test(k)) return 'HUB';
  if (/^door_/i.test(k) || /^conc-door/.test(k) || k === 'conc_selected_site' || k === 'kdo-dark' ||
      /^conc(Registry|Menu|UploadedMenu|AltMenu|CustomTagRules|DeviceReadOnly|DismissedDiffs|DoorFlow|DoorRules|FirstRunDone|IntakeQueue|KitchenList|LastGenerated|LastImport|LastPublish|LearnedNR|MealSwaps|NRApplied|NRResolutions|OperatorName|PendingImport|PrivateRehearsal|Publish|RecentLog|RemovedSpecial|RevertedSwap|RexWeek|SpecialMeals|UnresolvedNR)/.test(k)) return 'DOOR';
  if (/^pp[_-]/.test(k) || /^expo/i.test(k) || /^d?sec_/.test(k) || k === 'conc-schedule-mode' || k === 'concGroupList') return 'EXPO';
  if (/^proof_/i.test(k)) return 'PROOF';
  if (k === 'conc_gh_token') return 'shared';
  if (/^conc/i.test(k) || /^codex/i.test(k)) return 'CODEX';
  return 'other';
}

// Every saved item on this address with its size in characters, largest first, and the totals by app.
// { ok, total, limit, percent, byApp: { DOOR: n, … }, rows: [{ key, chars, owner }] } or { ok: false, error }.
function houseStorageReading(storage) {
  var rows = [], total = 0, byApp = {};
  try {
    var ls = storage || localStorage;
    for (var i = 0; i < ls.length; i++) {
      var k = ls.key(i);
      if (k == null) continue;
      var v = ls.getItem(k);
      var chars = String(k).length + (v == null ? 0 : String(v).length);
      var owner = houseStorageOwner(k);
      total += chars;
      byApp[owner] = (byApp[owner] || 0) + chars;
      rows.push({ key: k, chars: chars, owner: owner });
    }
  } catch (e) { return { ok: false, error: String(e && (e.message || e.name) || e) }; }
  rows.sort(function (a, b) { return b.chars - a.chars || (a.key < b.key ? -1 : 1); });
  return { ok: true, total: total, limit: _houseStorageConf('limit'), percent: total / _houseStorageConf('limit') * 100,
    byApp: byApp, rows: rows };
}

// 'none' under 70%, 'quiet' from 70%, 'screen' from 85%. Percentages are whole numbers, rounded down, so the line
// never says 85% while the level is still 'quiet'.
function houseStorageLevel(percent) {
  var p = Math.floor(Number(percent) || 0);
  if (p >= _houseStorageConf('screen')) return 'screen';
  if (p >= _houseStorageConf('quiet')) return 'quiet';
  return 'none';
}

function _houseStorageNum(n) {
  var s = String(Math.round(n)), out = '';
  while (s.length > 3) { out = ',' + s.slice(-3) + out; s = s.slice(0, -3); }
  return s + out;
}

// The words, the same in every app. Each app's share is of the whole cupboard, so the shares add up to the total
// (less rounding). From 85% the line also names the three largest items and their apps.
function houseStorageLine(reading) {
  if (!reading || !reading.ok) return '';
  var level = houseStorageLevel(reading.percent);
  if (level === 'none') return '';
  var pct = function (n) { return Math.floor(n / reading.limit * 100); };
  var apps = Object.keys(reading.byApp).filter(function (a) { return pct(reading.byApp[a]) >= 1; })
    .sort(function (a, b) { return reading.byApp[b] - reading.byApp[a] || (a < b ? -1 : 1); })
    .map(function (a) { return a + ' ' + pct(reading.byApp[a]) + '%'; });
  var line = 'Browser storage on this computer is ' + Math.floor(reading.percent) + '% full' +
    (apps.length ? ' (' + apps.join(', ') + ')' : '') + '. Nothing is lost yet; tell Jason.';
  if (level === 'screen') {
    line += ' Largest: ' + reading.rows.slice(0, 3).map(function (r) {
      return r.key + ' (' + r.owner + ', ' + _houseStorageNum(r.chars) + ' characters)';
    }).join(', ') + '.';
  }
  return line;
}

function _houseStorageToday(now) {
  var d = now instanceof Date ? now : new Date();
  var m = d.getMonth() + 1, day = d.getDate();
  return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
}

// The check each app runs. opts: { app: 'DOOR' | 'EXPO' | 'HUB' | 'CODEX', storage?, now? (a Date) }.
// { ok, level, percent, line, onScreen, reading }. One console line from 70%. onScreen is true at most once a day
// per computer (all four apps share the day mark), and never in a tab nobody is looking at (a tab that reloaded
// itself in the background would use up the day); the app that gets it must show the line on screen.
function houseStorageCheck(opts) {
  opts = opts || {};
  var ls = null;
  try { ls = opts.storage || (typeof localStorage !== 'undefined' ? localStorage : null); } catch (e) { ls = null; } // site data blocked
  var reading = ls ? houseStorageReading(ls) : { ok: false, error: 'no storage' };
  if (!reading.ok) return { ok: false, level: 'none', percent: null, line: '', onScreen: false, reading: reading };
  var level = houseStorageLevel(reading.percent);
  var line = houseStorageLine(reading);
  var onScreen = false;
  if (level !== 'none') {
    try { console.warn('[HOUSE storage] ' + (opts.app ? opts.app + ': ' : '') + line); } catch (_) {}
  }
  var hidden = false;
  try { hidden = typeof document !== 'undefined' && document.visibilityState === 'hidden'; } catch (_) {}
  if (level === 'screen' && !hidden) {
    var today = _houseStorageToday(opts.now);
    var shown = null;
    try { shown = ls.getItem(_houseStorageConf('shown')); } catch (_) {}
    if (shown !== today) {
      onScreen = true;
      try { ls.setItem(_houseStorageConf('shown'), today); } catch (_) {} // a full cupboard may refuse even this: show anyway
    }
  }
  return { ok: true, level: level, percent: reading.percent, line: line, onScreen: onScreen, reading: reading };
}

// The reading plus the shared kept-copy store (K0), when the app carries that block: { …reading, keptCopies:
// { count, chars } | null }. The kept copies don't count against the cupboard; they are listed for the census.
function houseStorageReadingWithKeptCopies(storage) {
  var reading = houseStorageReading(storage);
  var list = typeof houseKeptCopyList === 'function' ? houseKeptCopyList() : Promise.resolve(null);
  return Promise.resolve(list).then(function (rows) {
    reading.keptCopies = Array.isArray(rows)
      ? { count: rows.length, chars: rows.reduce(function (s, r) { return s + (r.chars || 0); }, 0) } : null;
    return reading;
  }, function () { reading.keptCopies = null; return reading; });
}
/* HOUSE_TESTABLE_CORE_END storage-alarm */
