// HOUSE reference block K0: kept copies of published files, one shared IndexedDB store for DOOR, EXPO, HUB and CODEX.
// Plan: docs/HOUSE_SHARED_STORAGE_PLAN_2026-11-30.md §4 (ruled 2026-11-30: Q-B IndexedDB, Q-C one shared store,
// Q-D ask for persistent storage only where the browser doesn't prompt), with the second review's five design changes
// (2026-11-30: key by repository and path; a last-accepted copy per app; a later fetch never puts an older file back;
// no key or token stored; paired writes for HUB's board and its version marker). Proposed proven-seams row 12.
//
// HOW AN APP USES IT. Copy everything from the START marker to the END marker, byte for byte, into the app's single
// HTML file (a classic <script>, not a module), and pin the digest in the app's gate (blocks/README.md has the
// digest and the pin gate to copy). Never edit a copy: change this file, its digest in tests/house_blocks_pin_gate.mjs,
// and every app's copy and pinned digest in one change set (proven-seams row 11's pattern).
//
// What the block does NOT do: parse or judge a file for the app. Each app keeps its own checks (flow validity, HUB's
// freshness check, EXPO's version refusals, CODEX's schema checks) and hands them to houseKeptCopyRead as `accept`.
/* HOUSE_TESTABLE_CORE_START kept-copies */
// HOUSE kept copies v1 (K0). Database 'house-kept-copies' is version 1 for good: a new shape is a new database name.
var HOUSE_KEPT_COPY_DB = 'house-kept-copies';
var HOUSE_KEPT_COPY_FILES = 'files';       // { file, text, source, kind, fetchedAt, order }; key: 'repo/path'
var HOUSE_KEPT_COPY_ACCEPTED = 'accepted'; // { key: app + ' ' + file, app, file, text, source, order, fingerprint, acceptedAt }
var HOUSE_KEPT_COPY_OPEN_MS = 3000;        // a blocked or hung open gives up after this
var HOUSE_KEPT_COPY_RETRY_MS = 60000;      // after a failed open, calls answer "no kept copy" at once until then
var HOUSE_KEPT_COPY_PAGES_LAG_MS = 900000; // Pages may serve a file up to ~15 min behind the repository
var HOUSE_KEPT_COPY_OWNER = 'kennedyjasondavid-eng'; // the GitHub account the HOUSE repositories live under
var _houseKeptCopyOpening = null;
var _houseKeptCopyFailedUntil = 0;
var _houseKeptCopyPersistAsked = null;
// Functions hoist but these assignments don't: a call from code above the block still gets the right values.
function _houseKeptCopyConf(name) {
  var v = { db: HOUSE_KEPT_COPY_DB, files: HOUSE_KEPT_COPY_FILES, accepted: HOUSE_KEPT_COPY_ACCEPTED,
    openMs: HOUSE_KEPT_COPY_OPEN_MS, retryMs: HOUSE_KEPT_COPY_RETRY_MS, lagMs: HOUSE_KEPT_COPY_PAGES_LAG_MS,
    owner: HOUSE_KEPT_COPY_OWNER }[name];
  if (v !== undefined) return v;
  return { db: 'house-kept-copies', files: 'files', accepted: 'accepted', openMs: 3000, retryMs: 60000, lagMs: 900000,
    owner: 'kennedyjasondavid-eng' }[name];
}

function _houseKeptCopyLog(what, e) {
  try { console.warn('[HOUSE kept copies] ' + what + (e ? ': ' + (e && (e.name || e.message) || e) : '')); } catch (_) {}
}

// The file a copy is of: 'repository/path' (e.g. 'conc-kitchen-door/menu_current.json'), the same whichever way it
// was read: Pages (https://<owner>.github.io/<repo>/<path>), raw (raw.githubusercontent.com/<owner>/<repo>/<ref>/<path>,
// the ref also as refs/heads/<x> or refs/tags/<x>) or the Contents API (api.github.com/repos/<owner>/<repo>/contents/
// <path>). Only HOUSE's own account (HOUSE_KEPT_COPY_OWNER) and its conc-* repositories; the repository name is
// lowercased. A bare 'conc-…/path' key passes through; a relative address resolves against the page. Anything else
// is not a kept-copy file (null). The branch is not part of the key; a caller that reads one file from two branches
// passes its own key.
function houseKeptCopyFile(addressOrFile) {
  var s = String(addressOrFile == null ? '' : addressOrFile);
  var owner = String(_houseKeptCopyConf('owner')).toLowerCase();
  var clean = function (repo, parts) {
    repo = String(repo || '').toLowerCase();
    if (!/^conc-[a-z0-9._-]+$/.test(repo)) return null;
    var out = [repo];
    for (var i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      var seg; try { seg = decodeURIComponent(parts[i]); } catch (e) { return null; }
      if (seg === '.' || seg === '..' || /[\/\\?#]/.test(seg)) return null;
      out.push(seg);
    }
    return out.length >= 2 ? out.join('/') : null;
  };
  if (!/^[a-z][a-z0-9+.-]*:/i.test(s)) {
    if (/^conc-[A-Za-z0-9._-]*\/[^?#\s]+$/i.test(s)) { var b = s.split('/'); return clean(b[0], b.slice(1)); }
    try { s = new URL(s, location.href).href; } catch (e) { return null; }
  }
  var u; try { u = new URL(s); } catch (e) { return null; }
  var p = u.pathname.split('/').slice(1), host = u.hostname.toLowerCase();
  if (host === owner + '.github.io') return clean(p[0], p.slice(1));
  if (host === 'raw.githubusercontent.com' && p.length >= 4 && p[0].toLowerCase() === owner) {
    var rest = p.slice(2);
    if (rest[0] === 'refs' && (rest[1] === 'heads' || rest[1] === 'tags')) rest = rest.slice(3); else rest = rest.slice(1);
    return clean(p[1], rest);
  }
  if (host === 'api.github.com' && p[0] === 'repos' && String(p[1]).toLowerCase() === owner && p[3] === 'contents' && p.length >= 5) return clean(p[2], p.slice(4));
  return null;
}

// Where a copy came from, safe to store: no credentials, no query (cache-busters, any ?access_token=), no fragment.
function houseKeptCopySource(address) {
  try {
    var u = new URL(String(address), typeof location !== 'undefined' ? location.href : undefined);
    u.username = ''; u.password = ''; u.search = ''; u.hash = '';
    return u.href;
  } catch (e) { return null; }
}
// 'repo' (raw or the Contents API: the repository itself), 'pages' (a deploy, which can lag), or 'other'.
function houseKeptCopySourceKind(address) {
  var h = ''; try { h = new URL(String(address)).hostname.toLowerCase(); } catch (e) { return 'other'; }
  if (h === 'raw.githubusercontent.com' || h === 'api.github.com') return 'repo';
  if (/\.github\.io$/.test(h)) return 'pages';
  return 'other';
}

// Text that carries a GitHub key, a bearer token or a raw-download token (?token=, GHSAT…, in a Contents API answer's
// download_url for a private file) is never stored (DOOR's repository reads send a key).
function houseKeptCopyHasSecret(text) {
  return /\bgh[pousr]_[A-Za-z0-9]{30,}|\bgithub_pat_[A-Za-z0-9_]{40,}|\bBearer\s+[A-Za-z0-9._~+\/-]{20,}|\bGHSAT[0-9A-Z]{20,}|[?&]token=[A-Za-z0-9_-]{20,}/.test(String(text));
}

// What a file says about its publication. Never _meta.version (the version contract D7: a schema constant, not an
// order) and never a content hash. DOOR's F4 stamp, and a full time: _meta.exported, _meta.generated (CODEX's
// library_public.json) or a top-level _generated (HUB's board). A date without a time is not a stamp.
function houseKeptCopyOrder(text) {
  var o;
  try { o = JSON.parse(text); } catch (e) { return null; }
  if (!o || typeof o !== 'object') return null;
  var m = (o._meta && typeof o._meta === 'object') ? o._meta : null;
  var out = {};
  var p = m && m.flow && typeof m.flow === 'object' ? m.flow.publication : null;
  if (p && typeof p.epoch === 'string' && p.epoch && Number.isSafeInteger(p.sequence) && p.sequence > 0) {
    out.epoch = p.epoch; out.sequence = p.sequence;
  }
  var full = function (t) { return typeof t === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(t) && isFinite(Date.parse(t)) ? t : null; };
  var at = (m && (full(m.exported) || full(m.generated))) || full(o._generated);
  if (at) out.at = at;
  return (out.epoch || out.at) ? out : null;
}

// Does `next` replace `kept`? 1 yes, 0 the same file (nothing to change but when it was seen), -1 no.
// next / kept: { text, order, kind, fetchedAt (ISO) }. `moving` is an old cupboard copy moved in: it replaces a kept
// copy only when its own stamp says it is later. For a live fetch:
//   - same text: the same file;
//   - DOOR's F4 stamp, same epoch: the higher sequence (the same sequence is the same publication); a stamp where the
//     kept copy had none: the later fetch; a different epoch: the export times when both carry one (a late answer
//     from the old epoch never replaces the new one), else the later fetch;
//   - else both carry _meta.exported / _generated: not earlier wins;
//   - else (no stamp to order by): the later fetch, except that a Pages copy never replaces one read from the
//     repository itself less than HOUSE_KEPT_COPY_PAGES_LAG_MS before (Pages' cache can hand back the older file).
function houseKeptCopyCompare(next, kept, moving) {
  if (!kept) return 1;
  if (next.text === kept.text) return 0;
  var a = next.order || {}, b = kept.order || {};
  var aFlow = typeof a.epoch === 'string' && Number.isSafeInteger(a.sequence);
  var bFlow = typeof b.epoch === 'string' && Number.isSafeInteger(b.sequence);
  if (aFlow && bFlow && a.epoch === b.epoch) return a.sequence > b.sequence ? 1 : (a.sequence === b.sequence ? 0 : -1);
  var ta = a.at ? Date.parse(a.at) : NaN, tb = b.at ? Date.parse(b.at) : NaN;
  if (aFlow && !moving && !(bFlow && isFinite(ta) && isFinite(tb))) return 1;
  if (isFinite(ta) && isFinite(tb)) {
    if (moving) return ta > tb ? 1 : (ta === tb ? 0 : -1);
    return ta >= tb ? 1 : -1;
  }
  if (moving) return -1;
  if (kept.kind === 'repo' && next.kind !== 'repo') {
    var since = Date.parse(next.fetchedAt) - Date.parse(kept.fetchedAt);
    if (!(since >= _houseKeptCopyConf('lagMs'))) return -1;
  }
  return 1;
}

// Ask once per page for persistent storage, only in Chromium browsers (Edge, Chrome), which decide without asking
// the cook. Firefox shows a prompt, so it is never asked there; Safari is left alone.
function houseKeptCopyPersistAllowed(nav) {
  try {
    if (!nav || !nav.storage || typeof nav.storage.persist !== 'function') return false;
    var brands = nav.userAgentData && nav.userAgentData.brands;
    if (brands && brands.length) {
      return brands.some(function (b) { return /Chromium|Google Chrome|Microsoft Edge/.test(String(b && b.brand)); });
    }
    var ua = String(nav.userAgent || '');
    return /\b(Chrome|Chromium|Edg)\//.test(ua) && !/Firefox\//.test(ua);
  } catch (e) { return false; }
}
function _houseKeptCopyAskPersist() {
  if (_houseKeptCopyPersistAsked) return _houseKeptCopyPersistAsked;
  var nav = typeof navigator !== 'undefined' ? navigator : null;
  _houseKeptCopyPersistAsked = Promise.resolve().then(function () {
    if (!houseKeptCopyPersistAllowed(nav)) return 'not asked';
    var already = typeof nav.storage.persisted === 'function' ? nav.storage.persisted() : Promise.resolve(false);
    return Promise.resolve(already).then(function (yes) {
      if (yes) return 'already';
      return Promise.resolve(nav.storage.persist()).then(function (ok) { return ok ? 'granted' : 'refused'; });
    });
  }).catch(function (e) { _houseKeptCopyLog('persistent storage not asked', e); return 'not asked'; });
  return _houseKeptCopyPersistAsked;
}

// One open at a time; a blocked, failed or timed-out open is not kept: the page goes without kept copies for
// _houseKeptCopyConf('retryMs'), then the next call tries again (a tablet left open for days recovers without a reload).
// The connection closes itself when another page needs to change or delete the database.
function _houseKeptCopyOpen() {
  if (_houseKeptCopyOpening) return _houseKeptCopyOpening;
  if (Date.now() < _houseKeptCopyFailedUntil) return Promise.resolve(null);
  var p = new Promise(function (resolve) {
    var done = false, req = null, timer = null;
    function finish(db, why, e) {
      if (done) { if (db) { try { db.close(); } catch (_) {} } return; }
      done = true;
      if (timer) clearTimeout(timer);
      if (!db) {
        _houseKeptCopyFailedUntil = Date.now() + _houseKeptCopyConf('retryMs');
        _houseKeptCopyLog('no kept copies for now (' + why + ')', e);
      }
      resolve(db);
    }
    try {
      var idb = typeof indexedDB !== 'undefined' ? indexedDB : null;
      if (!idb) { finish(null, 'IndexedDB unavailable'); return; }
      timer = setTimeout(function () { finish(null, 'open timed out'); }, _houseKeptCopyConf('openMs'));
      req = idb.open(_houseKeptCopyConf('db'), 1);
    } catch (e) { finish(null, 'open threw', e); return; }
    req.onupgradeneeded = function () {
      try {
        var db = req.result;
        if (!db.objectStoreNames.contains(_houseKeptCopyConf('files'))) db.createObjectStore(_houseKeptCopyConf('files'), { keyPath: 'file' });
        if (!db.objectStoreNames.contains(_houseKeptCopyConf('accepted'))) db.createObjectStore(_houseKeptCopyConf('accepted'), { keyPath: 'key' });
      } catch (e) { _houseKeptCopyLog('upgrade failed', e); }
    };
    req.onsuccess = function () {
      var db = req.result;
      if (!db.objectStoreNames.contains(_houseKeptCopyConf('files')) || !db.objectStoreNames.contains(_houseKeptCopyConf('accepted'))) {
        try { db.close(); } catch (_) {}
        finish(null, 'database has the wrong shape');
        return;
      }
      db.onversionchange = function () { try { db.close(); } catch (_) {} if (_houseKeptCopyOpening === p) _houseKeptCopyOpening = null; };
      db.onclose = function () { if (_houseKeptCopyOpening === p) _houseKeptCopyOpening = null; };
      finish(db);
    };
    req.onerror = function (ev) {
      try { if (ev && ev.preventDefault) ev.preventDefault(); } catch (_) {}
      finish(null, 'open failed', req.error);
    };
    req.onblocked = function () { _houseKeptCopyLog('open is waiting on another page'); };
  });
  _houseKeptCopyOpening = p;
  p.then(function (db) {
    if (!db) { if (_houseKeptCopyOpening === p) _houseKeptCopyOpening = null; return; }
    _houseKeptCopyAskPersist();
  });
  return p;
}

// Runs fn(tx, set) in one transaction; resolves what fn set once the transaction commits, else `failed`.
function _houseKeptCopyTx(names, mode, fn, failed) {
  var opening = _houseKeptCopyOpen();
  return opening.then(function (db) {
    if (!db) return failed;
    return new Promise(function (resolve) {
      var tx, out = failed;
      try {
        tx = db.transaction(names, mode);
        fn(tx, function (v) { out = v; });
      } catch (e) {
        _houseKeptCopyLog('transaction failed', e);
        if (e && e.name === 'InvalidStateError' && _houseKeptCopyOpening === opening) _houseKeptCopyOpening = null; // the connection is closing
        if (tx) { try { tx.abort(); } catch (_) {} }
        resolve(failed); return;
      }
      tx.oncomplete = function () { resolve(out); };
      tx.onabort = function () { _houseKeptCopyLog('transaction aborted', tx.error); resolve(failed); };
    });
  }).catch(function (e) { _houseKeptCopyLog('transaction failed', e); return failed; });
}

function houseKeptCopyFingerprint(text) {
  var h = 0x811c9dc5, s = String(text);
  for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return ('0000000' + h.toString(16)).slice(-8) + ':' + s.length;
}

function _houseKeptCopyAcceptedRecord(app, entry) {
  return { key: String(app) + ' ' + entry.file, app: String(app), file: entry.file, text: entry.text, source: entry.source || null,
    order: entry.order || null, fetchedAt: entry.fetchedAt || null, fingerprint: houseKeptCopyFingerprint(entry.text),
    acceptedAt: new Date().toISOString() };
}
// Should `shared` become an app's last-accepted copy in place of `mine`? Only when it is a later publication by its
// stamps, or, with nothing to order by, it was fetched no earlier (two tabs of one app never put an older copy back).
function _houseKeptCopyLaterForApp(shared, mine) {
  if (!mine || typeof mine.text !== 'string') return true;
  if (mine.text === shared.text) return false;
  var a = shared.order || {}, b = mine.order || {};
  var seq = typeof a.epoch === 'string' && a.epoch === b.epoch && Number.isSafeInteger(a.sequence) && Number.isSafeInteger(b.sequence);
  var times = isFinite(Date.parse(a.at)) && isFinite(Date.parse(b.at));
  if (seq || times) return houseKeptCopyCompare(shared, mine, true) > 0;
  var ts = Date.parse(shared.fetchedAt), tm = Date.parse(mine.fetchedAt);
  return !isFinite(tm) || (isFinite(ts) && ts >= tm);
}

// Builds the entries for a write; null when any item can't be kept (no file, not text, carries a secret, or the same
// file twice: which one is later would be decided by list order).
function _houseKeptCopyEntries(items, live) {
  var out = [], seen = {}, now = new Date().toISOString();
  for (var i = 0; i < items.length; i++) {
    var it = items[i] || {};
    var file = houseKeptCopyFile(it.file || it.source);
    if (!file || typeof it.text !== 'string') { _houseKeptCopyLog('not a kept-copy file: ' + String(it.file || houseKeptCopySource(it.source))); return null; }
    if (houseKeptCopyHasSecret(it.text)) { _houseKeptCopyLog('refused ' + file + ': it carries a key or token'); return null; }
    if (seen[file]) { _houseKeptCopyLog('refused: ' + file + ' twice in one write'); return null; }
    seen[file] = true;
    var source = it.source ? houseKeptCopySource(it.source) : null;
    out.push({ file: file, text: it.text, source: source, kind: live ? houseKeptCopySourceKind(source) : 'moved',
      fetchedAt: live ? now : (typeof it.fetchedAt === 'string' && isFinite(Date.parse(it.fetchedAt)) ? it.fetchedAt : null),
      order: houseKeptCopyOrder(it.text), storageKey: it.storageKey });
  }
  return out;
}

// One read-write transaction over several files: read every kept copy, decide each, write. With `together`, if any
// file would be refused, none is written (HUB's board and its version marker move as a pair). With `app`, the same
// transaction also records that app's last-accepted copies: for a live fetch, each file stored or the same (call it
// only after the app has checked the text); for an old cupboard copy moved in, each file the app has no record of yet,
// whether or not the shared copy is later (so the app keeps the copy it had).
// Resolves one answer per item: 'stored', 'same', 'older', 'held' (together, another refused).
function _houseKeptCopyWrite(entries, opts, moving) {
  opts = opts || {};
  var stores = opts.app ? [_houseKeptCopyConf('files'), _houseKeptCopyConf('accepted')] : [_houseKeptCopyConf('files')];
  return _houseKeptCopyTx(stores, 'readwrite', function (tx, set) {
    var st = tx.objectStore(_houseKeptCopyConf('files')), acc = opts.app ? tx.objectStore(_houseKeptCopyConf('accepted')) : null;
    var kept = new Array(entries.length), mine = new Array(entries.length), left = entries.length * (acc ? 2 : 1);
    var decide = function () {
      var answers = entries.map(function (x, j) { var c = houseKeptCopyCompare(x, kept[j], moving); return c > 0 ? 'stored' : (c === 0 ? 'same' : 'older'); });
      if (opts.together && answers.indexOf('older') >= 0) {
        answers = answers.map(function (a) { return a === 'older' ? 'older' : 'held'; });
        if (moving && acc) entries.forEach(function (x, j) { if (!mine[j]) acc.put(_houseKeptCopyAcceptedRecord(opts.app, x)); });
        set(answers); return;
      }
      entries.forEach(function (x, j) {
        var row = { file: x.file, text: x.text, source: x.source, kind: x.kind, fetchedAt: x.fetchedAt, order: x.order };
        if (answers[j] === 'stored') st.put(row);
        else if (answers[j] === 'same' && !moving) {
          // A Pages answer with the same text never turns a repository read into a Pages one: Pages' cache could
          // still hand back the older file, and the 15-minute guard runs from the repository read.
          var k = kept[j];
          if (k.kind !== 'repo' || x.kind === 'repo') { k.fetchedAt = x.fetchedAt; k.kind = x.kind; k.source = x.source; st.put(k); }
        }
        if (acc && (moving ? !mine[j] : answers[j] !== 'older')) acc.put(_houseKeptCopyAcceptedRecord(opts.app, row));
      });
      set(answers);
    };
    entries.forEach(function (e, i) {
      var g = st.get(e.file);
      g.onsuccess = function () { kept[i] = g.result && typeof g.result.text === 'string' ? g.result : null; if (!--left) decide(); };
      if (acc) {
        var m = acc.get(String(opts.app) + ' ' + e.file);
        m.onsuccess = function () { mine[i] = m.result || null; if (!--left) decide(); };
      }
    });
  }, false);
}

// After a good fetch: keep the text unless the kept copy is a later publication. `source` is the address it was
// fetched from (the file key comes from it, or from opts.file). opts.app: also this app's last-accepted copy (call it
// only after the app has checked the text). opts.live: false when the text came from a cache the app knows may be
// stale (a browser or CDN copy, not the live answer); it then replaces a kept copy only when its own stamp says it is
// later, never as "the later fetch". Resolves 'stored', 'same', 'older' (refused) or false.
function houseKeptCopyPut(source, text, opts) {
  opts = opts || {};
  return houseKeptCopyPutAll([{ source: source, file: opts.file, text: text, fetchedAt: opts.fetchedAt }], opts)
    .then(function (r) { return r ? r[0] : false; });
}
// Several fetches in one transaction: items [{ source, text, file?, fetchedAt? }]; opts { app?, together?, live? }.
// Resolves one answer per item, or false.
function houseKeptCopyPutAll(items, opts) {
  opts = opts || {};
  var live = opts.live !== false;
  var entries = _houseKeptCopyEntries(items || [], live);
  if (!entries || !entries.length) return Promise.resolve(false);
  return _houseKeptCopyWrite(entries, opts, !live);
}

// The shared kept copy, or null: { file, text, source, kind, fetchedAt, order }.
function houseKeptCopyGet(fileOrAddress) {
  var file = houseKeptCopyFile(fileOrAddress);
  if (!file) return Promise.resolve(null);
  return _houseKeptCopyTx([_houseKeptCopyConf('files')], 'readonly', function (tx, set) {
    var g = tx.objectStore(_houseKeptCopyConf('files')).get(file);
    g.onsuccess = function () { var r = g.result; set(r && typeof r.text === 'string' ? r : null); };
  }, null);
}

// This app's last-accepted copy, or null: { app, file, text, source, order, fetchedAt, fingerprint, acceptedAt }.
function houseKeptCopyAccepted(app, fileOrAddress) {
  var file = houseKeptCopyFile(fileOrAddress);
  if (!file || !app) return Promise.resolve(null);
  return _houseKeptCopyTx([_houseKeptCopyConf('accepted')], 'readonly', function (tx, set) {
    var g = tx.objectStore(_houseKeptCopyConf('accepted')).get(String(app) + ' ' + file);
    g.onsuccess = function () { var r = g.result; set(r && typeof r.text === 'string' ? r : null); };
  }, null);
}

// The kept-copy step of the three-step read (live → kept copy → built-in), for app `app` with its own check
// `accept(text) → true/false`. The shared copy if the app accepts it (then it also becomes the app's last-accepted
// copy), else the app's own last-accepted copy if it still accepts that, else null. Another app on newer code can
// move the shared copy on to a version this app refuses; this app still has the one it took.
// Resolves { text, fetchedAt, source, from: 'shared' | 'accepted' } or null.
function houseKeptCopyRead(app, fileOrAddress, accept) {
  var ok = function (t) { try { return typeof accept !== 'function' || accept(t) === true; } catch (e) { return false; } };
  return houseKeptCopyGet(fileOrAddress).then(function (shared) {
    if (shared && ok(shared.text)) {
      var done = { text: shared.text, fetchedAt: shared.fetchedAt, source: shared.source, from: 'shared' };
      if (!app) return done;
      return _houseKeptCopyTx([_houseKeptCopyConf('accepted')], 'readwrite', function (tx, set) {
        var acc = tx.objectStore(_houseKeptCopyConf('accepted'));
        var g = acc.get(String(app) + ' ' + shared.file);
        g.onsuccess = function () {
          if (_houseKeptCopyLaterForApp(shared, g.result)) acc.put(_houseKeptCopyAcceptedRecord(app, shared));
          set(true);
        };
      }, false).then(function () { return done; });
    }
    if (!app) return null;
    return houseKeptCopyAccepted(app, fileOrAddress).then(function (mine) {
      return mine && ok(mine.text) ? { text: mine.text, fetchedAt: mine.fetchedAt || null, source: mine.source, from: 'accepted' } : null;
    });
  });
}

// For the storage census: every shared kept copy without its text, [{ file, chars, source, fetchedAt, order }], or null.
function houseKeptCopyList() {
  return _houseKeptCopyTx([_houseKeptCopyConf('files')], 'readonly', function (tx, set) {
    var rows = [];
    var c = tx.objectStore(_houseKeptCopyConf('files')).openCursor();
    c.onsuccess = function () {
      var cur = c.result;
      if (!cur) { set(rows); return; }
      var v = cur.value || {};
      rows.push({ file: v.file, chars: typeof v.text === 'string' ? v.text.length : 0, source: v.source || null, fetchedAt: v.fetchedAt || null, order: v.order || null });
      cur.continue();
    };
  }, null);
}

// Moves an app's old cupboard copies into the store, once: items [{ file, storageKey, fetchedAt? }].
// opts { app (required), accept (required), together?: the app's own check that an item is the published file, verbatim, in a
// version it reads; storage? }. A derived or reshaped copy (HUB's door_recipe_prod_records_cache) is not the file:
// `accept` refuses it, and it is never moved in (the app's freeing list clears it instead).
// All are put in one transaction (each only where the store holds nothing later), and each also becomes the app's
// last-accepted copy unless it already has one, so a later shared copy the app refuses never leaves it with nothing.
// All are read back and compared, and only then are the cupboard items removed, in the order given: list a version
// marker after its file (HUB's board, then 'hub_schedule_version') so the marker leaves last, and pass
// together: true, so a marker never goes into the store beside a board it doesn't belong to (when the store already
// holds a later board, both old items are superseded and leave).
// Resolves an answer per item ('moved', 'superseded': the store already held this publication or a later one,
// 'none': no old item), or false: nothing is removed and every item stays where it is.
function houseKeptCopyAdoptAll(items, opts) {
  opts = opts || {};
  if (!opts.app || typeof opts.accept !== 'function') { _houseKeptCopyLog('moving old copies needs the app and its check'); return Promise.resolve(false); }
  var found = [], answers = [], ls = null;
  try {
    ls = opts.storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    for (var i = 0; i < (items || []).length; i++) {
      var t = ls ? ls.getItem(items[i].storageKey) : null;
      answers.push(t == null ? 'none' : null);
      if (t == null) continue;
      if (opts.accept(t) !== true) { _houseKeptCopyLog(items[i].storageKey + ' is not the file as published; it stays'); return Promise.resolve(false); }
      found.push({ file: items[i].file, storageKey: items[i].storageKey, fetchedAt: items[i].fetchedAt, text: t, at: i });
    }
  } catch (e) { _houseKeptCopyLog('could not read the old copies', e); return Promise.resolve(false); }
  if (!found.length) return Promise.resolve(answers);
  var entries = _houseKeptCopyEntries(found, false);
  if (!entries) return Promise.resolve(false);
  return _houseKeptCopyWrite(entries, { app: opts.app, together: !!opts.together }, true).then(function (r) {
    if (!r) return false;
    return Promise.all(entries.map(function (e) { return houseKeptCopyGet(e.file); })).then(function (back) {
      for (var j = 0; j < entries.length; j++) {
        var b = back[j];
        if (r[j] === 'held') continue; // its partner was already superseded in the store: the pair's old copy goes
        // The store must hold this text, the same publication, or a copy this one is not proven later than.
        if (!b || (b.text !== entries[j].text && houseKeptCopyCompare(entries[j], b, true) > 0)) return false;
      }
      for (var k = 0; k < entries.length; k++) {
        try { ls.removeItem(entries[k].storageKey); } catch (e) { _houseKeptCopyLog('could not remove ' + entries[k].storageKey, e); return false; }
        answers[found[k].at] = back[k] && back[k].text === entries[k].text ? 'moved' : 'superseded';
        _houseKeptCopyLog('moved ' + entries[k].storageKey + ' into the shared store (' + answers[found[k].at] + ')');
      }
      return answers;
    });
  });
}
// One item: houseKeptCopyAdopt(file, storageKey, { app, accept, fetchedAt?, storage? }) → 'moved' | 'superseded' | 'none' | false.
function houseKeptCopyAdopt(fileOrAddress, storageKey, opts) {
  opts = opts || {};
  return houseKeptCopyAdoptAll([{ file: fileOrAddress, storageKey: storageKey, fetchedAt: opts.fetchedAt }], opts)
    .then(function (r) { return r ? r[0] : false; });
}
/* HOUSE_TESTABLE_CORE_END kept-copies */
