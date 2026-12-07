# Report a problem: one button in every HOUSE app (plan, 2026-12-07)

Jason, 2026-12-07: "Could we implement a bug submission feature to house apps that send them to Github repo issues?
We're going to be rolling things out shortly and this seems like it would be useful." This plan owns the line's status
(§0). Rulings in §1; the design in §2 to §5; after keys are retired in §5a; slices in §6; open calls in §7; the
independent review of this plan in §8.
**Plan only** (Jason, 2026-12-07: "Don't build anything yet, just plan"): nothing is built until the calls are ruled.

## 0. Status

**Parked** (Jason, 2026-12-07: "Let's park this for now"). Where it stood: the lean was two stages. First, an email
button that fills in the app, version, screen, site, time and recent errors (no keys, no GitHub, nothing kept). Later,
filing the issue through the same path every HOUSE write will need once Microsoft 365 sign-in retires keys (C6). Pick
up from here; nothing is built.

| Slice | What | Status |
|---|---|---|
| B0 | The shared block `blocks/house_bug_report.js`, its gate and pin | planned (plan reviewed, §8; waits on C1 to C7) |
| B1 | DOOR carries it | planned |
| B2 | HUB carries it | planned |
| B3 | EXPO carries it | planned |
| B4 | CODEX carries it | planned |

## 1. Rulings (Jason, 2026-12-07)

| # | Question | Ruling |
|---|---|---|
| R1 | Where do reports land? | Each app's own repository, as an issue. Jason takes every app repository private first ("I'm going to take all apps private and then let's have each go to their own repos"). |
| R2 | How does an app send one? | A computer with the app's connection key files the issue itself. A computer with no key keeps the report and offers Copy and Email. |
| R3 | What does a report carry? | What the person types, the app's details, and a picture of the screen. |
| R4 | In what order does HOUSE change hands? | Every repository moves to a GitHub account CONC owns, then all go private; after that, sign-in through CONC's Microsoft 365 (Entra) becomes how people get in, and connection keys (PATs) are retired (Jason, 2026-12-07). |

## 2. What staff see

- One **Report a problem** button in each app, always in the same place for that app (§7 C3), and on phones.
- A small dialog, in plain words:
  - **What went wrong?** (required, a few lines).
  - **What did you expect?** (optional).
  - **A picture of the screen** (optional, on by default where it works):
    - **Take a picture of this screen**: the browser's own screen-share prompt, set to prefer this tab
      (`getDisplayMedia({ preferCurrentTab: true })`). The dialog hides itself first, one frame is taken, then the
      share stops. Only a browser tab is kept (`track.getSettings().displaySurface === 'browser'`): a window or the
      whole screen, which could show email or other programs, is refused and said so. Offered only where the browser
      has `getDisplayMedia` (detected, not guessed from the device): Chrome and Edge on computers; not iPads or phones,
      where Firefox and Safari also ignore "prefer this tab".
    - **Choose a picture**: a picture already on the device (a screenshot taken with the device's buttons, a photo).
    - The picture is shown small before sending, with **Remove**, and one line under it: "The picture may show
      residents' names. It goes only to Jason." Where the picture starts on or off is call C5.
  - **What is sent with it**, listed in the dialog so nothing is sent unseen: the app and its version, the screen, the
    site, the time, the computer's typed name, the web browser, and the last 20 errors the page logged.
  - One line: "This goes to Jason. Room numbers are fine; please don't type residents' names."
  - **Send** (primary), **Cancel**.
- After Send: "Sent to Jason (#123)", or why it was kept on this computer and what to do (§4).
- Each app hands the block its own reader for the computer's typed name (DOOR `getOperatorName`, EXPO its staff name,
  HUB its staff name with no "Staff" fallback, CODEX `getReviewerName`); blank is allowed.

## 3. Sending, on a computer with a key

The block knows nothing about keys. Each app hands it a function that returns its key (or none) and its **own
repository, written into the call** (the CONC account's `…/conc-kitchen-door` and so on, R4), never read from a
setting: DOOR's and CODEX's repository fields can be edited, and a typo would send a report, picture included,
elsewhere.

Every report has an id made when it is written (time and random), kept with it, and each step that lands is recorded on
the report (`picturePath`, `issueNumber`), so a retry repeats only what has not landed.

1. **Check the repository is private and is the one written in the call** (`GET /repos/{repo}`, `private === true`
   and `full_name` equal to `repo`, any case). GitHub answers a moved repository under its new name, so an app still
   naming the old owner after the move (R4) sends nothing until its address is changed. Any other answer, a failure or
   an unexpected shape keeps the report (it fails closed). If it is public, nothing is sent to GitHub: the report is kept and offered as Copy and Email (§4), saying "Reports go to GitHub once this app's
   repository is private." So the feature can ship before R1's switch and never puts a picture or words in public.
2. **The picture**, if any: scaled to at most 1600 px wide, JPEG at 0.8 (about 150 to 400 KB), written with the
   Contents API to `reports/<yyyy-mm-dd>/<id>.jpg` on a branch named `bug-reports` (made the first time with
   `POST /git/refs` from the default branch's head). A 422 because the file is already there counts as uploaded
   (a retry after a lost answer). No workflow in DOOR, EXPO, HUB or CODEX runs on that branch (checked 2026-12-07: every `push` trigger
   names `main`, and CODEX also `shared-library`), so a report starts no build and no deploy, and `main` and Pages
   never hold a picture.
3. **The issue.** First look for it: the recent issues labelled `staff-report` that this key filed
   (`GET /repos/{repo}/issues?labels=staff-report&creator=<the key's user>&state=all`) holding the marker
   `<!-- report:<id> -->`; found, it is recorded and nothing is filed again (a POST that landed but whose answer was
   lost). Else `POST /repos/{repo}/issues`: title `Report: <first 60 characters of what went wrong>`, label
   `staff-report` (made if missing; the issue is still filed if the label cannot be made), body: the marker, the typed
   words in a fenced block with every `@` written as `＠` (so no one is notified and no outside image is fetched), a
   details table, the picture shown from the branch and also as a plain link (whether a private repository's picture
   shows in emails and the mobile app is checked once on a real private repository before B1).
4. On success the dialog says the issue number; on failure (offline, a refused key, a GitHub error) the report is kept
   (§4) and the reason is said in plain words.

**Keys:** each app's connection key needs **Issues: read and write** on its repository, besides the Contents: write it
has (the branch and the picture) and Metadata: read (every key has it; the step 1 check). Jason adds Issues when keys
are next issued. A key without Issues is refused at step 3 and the report is kept. A key with Issues but no Contents
write (a DOOR viewing key given Issues) files the issue without the picture and says so; the picture is kept to send by
hand.

## 4. Kept on the computer

- When there is no key, the repository is public, or sending failed, the report is kept in its own IndexedDB database
  (`house-bug-reports`, not the 5 MB browser storage the apps share). Every record carries its `app` and `repo`. The
  apps share one origin and EXPO and HUB share one key, so a tab sends only its own app's reports, to the repository
  written in that report, and only while holding a lock on it (the Web Locks API, else a claim with a time limit in
  one IndexedDB transaction), so two open tabs never send one report twice.
- **Size:** at most 20 MB and 30 reports per app. Sent reports are deleted at once (a sent report is never kept on a
  shared kitchen computer). An unsent report is never dropped without saying so: when full, the dialog says "This
  computer is holding N reports it couldn't send; send or copy one first" and offers Copy for the new one.
- **No IndexedDB** (private browsing, a refused database): nothing can be kept, and the dialog says so and shows Copy
  and Email at once.
- The dialog then offers:
  - **Copy**: the report as text, ready to paste into a message.
  - **Email**: opens a new email with the report as text, to the address set on this computer (§7 C1). A picture
    can't go in an email link, so **Save picture** downloads it to attach by hand.
- A kept report is sent by itself the next time the app opens on a computer that can send it, or when it comes back
  online, and the computer says "1 report sent". Reports stay on the computer they were made on.
- **Backoff:** a report refused for a reason that won't fix itself (a 403, a missing label permission) waits longer
  each time (1 hour, then 6, then a day) and the app shows "1 report not sent (tried 3 times): Copy" rather than
  trying on every open.
- **Email length:** an email link is cut to about 1,800 characters (most mail programs stop near 2,000); the typed
  words go first, then the details, then as many errors as fit.

## 5. The shared block

- `blocks/house_bug_report.js`, copied byte for byte into each app between its markers, its sha256 pinned here and in
  every app's gate (the storage blocks' pattern, proven-seams row 11).
- One call: `houseBugReportOpen({ app, version, repo, screen, site, getKey, getName })`. Everything it draws is
  escaped and set as text; it reads no app data and touches none of the app's storage.
- Every call is async and never throws; a failure is said on screen and logged once.
- The last 20 page errors: the block listens for `error` and `unhandledrejection` from the moment it loads, and keeps
  only the message (at most 200 characters, any address cut at its `?`), file name and line (no stack values, no data).

## 5a. After connection keys are retired (R4)

Once people sign in through Microsoft 365 and keys are gone, no computer holds a GitHub credential, so §3 can't run
on a staff computer. The block is built so this is a swap, not a rewrite: the app hands it a `send(report)` function.
Until R4's last step that function is §3 with the app's key; after it, it is one of the ways in call C6. §2 (the
dialog), §4 (kept on the computer, Copy and Email) and §5 do not change.

## 6. Slices

- **B0 (this repo):** the block, `tests/house_bug_report_gate.mjs` in Chromium (a stand-in GitHub: a public
  repository keeps the report; a private one gets the picture on `bug-reports` and an issue naming it; a key without
  Issues keeps it; offline keeps it and it sends on the next open; the text is escaped; nothing written outside its
  database), and the pin.
- **B1 to B4:** each app copies the block, adds the button, hands over its key and repository, and pins the digest.
  One PR per app, each with its own gate (the block is the pinned copy; the button opens it; no key reaches the
  block's storage).
- **When:** B0 any time. B1 to B4 after the move to CONC's account (R4), so each app names its repository once; they
  send nothing until that repository is private (§3 step 1), and Copy and Email work from the first day.

## 7. Calls for Jason (each with a lean)

- **C1, who gets the email.** The page is public on GitHub Pages even when its repository is private, so an address
  written into the page is public. Lean: no address in the page; Settings on each computer has "Email reports to", set
  once; blank means Copy only.
- **C2, going private costs more than Pages.** GitHub serves Pages from a private repository only on a paid plan
  (Team, for an organization), and the site itself stays public. Reads that use a raw GitHub address without a key
  also stop (DOOR reads CODEX's shared Library that way; DOOR's own files already move to keyed reads, its privacy
  line). R4 settles the account (CONC's). Lean: the CONC account is a GitHub organization on Team before anything
  goes private, and each repository goes private through its app's privacy plan, which lists those reads; this plan
  only needs the repositories private. An organization can also require approval of fine-grained keys, which keys
  needing Issues (§3) would go through until they are retired.
- **C3, where the button sits.** Lean: DOOR in the sidebar footer, HUB in its header menu, EXPO in its More menu,
  CODEX in its header beside Guides.
- **C4, who is told.** GitHub emails a repository's watchers about each new issue. Lean: Jason watches each repository
  for issues; nothing else.
- **C5, does the picture start on?** R3 says a report carries a picture. DOOR's resident list, Compliance Review and
  plating sheets show names and allergies, and anyone who can read a private repository's files (DOOR's viewing keys
  included) can open the `bug-reports` branch. Those computers already show the same residents, so a picture tells
  them nothing new. Lean: the picture starts on in every app, with the line that it may show names; in DOOR it starts
  off on the resident list, Compliance Review and the plating sheet, where someone can still add it.
- **C6, how a report reaches GitHub once keys are retired (R4, §5a).** Ways:
  - (a) A small relay CONC runs (an Azure Function), which takes a report from someone signed in with Microsoft 365
    and files the issue with a GitHub App installed on CONC's account. No GitHub credential on any computer; the
    picture and §3's steps move to the relay. It is the one piece of HOUSE that runs on a server, so it is Jason's
    call.
  - (b) The signed-in person's Microsoft 365 sends the report by email to Jason (Microsoft Graph, Mail.Send), picture
    attached; nothing reaches GitHub on its own.
  - (c) The report goes to a Microsoft List or SharePoint, beside the other SharePoint work.

  Lean: (a), since it keeps R1 (each app's repository) and Entra is already the access method; (b) as the way a
  report is kept from being lost if the relay is down, in place of today's Copy and Email. Decided with the Entra
  plan, not now.
- **C7, the move changes every app's web address.** A repository's Pages address is its owner's
  (`<owner>.github.io/<repo>/`), and a browser keeps saved data per address. After the move every app opens on a new
  address with nothing saved: DOOR's resident list and overlay on each computer, unsent work in the outboxes, the
  connection keys, the kept copies, and any reports kept here (§4). Not this plan's to solve, but it decides when
  B1 to B4 ship. Lean: a separate HOUSE move plan before R4's first step, choosing one lasting address (a CONC custom
  domain, set at the move, so a later change of owner keeps it) and how each computer's saved work is sent or carried
  over before the old address stops being used.

## 8. Independent review of this plan (2026-12-07, FIX FIRST), folded

- **P1:** a retry could file the same report twice (a POST that landed with its answer lost) or never file it (the
  picture already uploaded): stable report ids, recorded steps, a marker looked for before filing, a 422 on the picture
  read as uploaded (§3). The kept reports were shared by every app on the origin (and EXPO and HUB share one key): each
  record carries its app and repository, a tab sends only its own, under a lock (§4). The private check used an
  editable repository: each app writes its own into the call, and the check fails closed (§3). Pictures will show
  residents: a line under the picture, sent reports deleted at once, call C5.
- **P2:** never drop an unsent report silently; a size cap; per app (§4). The picture embed is checked once on a real
  private repository, and a plain link is always added (§3). Screen capture: Chromium on computers only, a browser tab
  only, the dialog hidden first (§2). Typed `@` and image links neutralised (§3). Key permissions and a key with Issues
  but no Contents (§3). Backoff (§4). No IndexedDB (§4).
- **P3:** email length (§4); error text trimmed (§5); each app's name reader (§2); going private also stops raw reads
  (C2). Rate limits need nothing at this volume.
