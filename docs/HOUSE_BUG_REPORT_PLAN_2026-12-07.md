# Report a problem: one button in every HOUSE app (plan, 2026-12-07)

Jason, 2026-12-07: "Could we implement a bug submission feature to house apps that send them to Github repo issues?
We're going to be rolling things out shortly and this seems like it would be useful." This plan owns the line's status
(§0). Rulings in §1; the design in §2 to §5; slices in §6; open calls in §7.

## 0. Status

| Slice | What | Status |
|---|---|---|
| B0 | The shared block `blocks/house_bug_report.js`, its gate and pin | planned |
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

## 2. What staff see

- One **Report a problem** button in each app, always in the same place for that app (§7 C3), and on phones.
- A small dialog, in plain words:
  - **What went wrong?** (required, a few lines).
  - **What did you expect?** (optional).
  - **A picture of the screen** (optional, on by default where it works):
    - **Take a picture of this screen**: the browser's own screen-share prompt, set to prefer this tab
      (`getDisplayMedia({ preferCurrentTab: true })`), one frame, then the share stops. Not offered where the browser
      cannot (most tablets and phones).
    - **Choose a picture**: a picture already on the device (a screenshot taken with the device's buttons, a photo).
    - The picture is shown small before sending, with **Remove**.
  - **What is sent with it**, listed in the dialog so nothing is sent unseen: the app and its version, the screen, the
    site, the time, the computer's typed name, the web browser, and the last 20 errors the page logged.
  - One line: "This goes to Jason. Room numbers are fine; please don't type residents' names."
  - **Send** (primary), **Cancel**.
- After Send: "Sent to Jason (#123)", or why it was kept on this computer and what to do (§4).

## 3. Sending, on a computer with a key

The block knows nothing about keys. Each app hands it a function that returns its key (or none) and its repository.

1. **Check the repository is private** (`GET /repos/{repo}`, `private === true`). If it is public, nothing is sent to
   GitHub: the report is kept and offered as Copy and Email (§4), saying "Reports go to GitHub once this app's
   repository is private." So the feature can ship before R1's switch and never puts a picture or words in public.
2. **The picture**, if any: scaled to at most 1600 px wide, JPEG at 0.8 (about 150 to 400 KB), written with the
   Contents API to `reports/<yyyy-mm-dd>/<id>.jpg` on a branch named `bug-reports` (made from the default branch the
   first time). No workflow in DOOR, EXPO, HUB or CODEX runs on that branch (checked 2026-12-07: every `push` trigger
   names `main`, and CODEX also `shared-library`), so a report starts no build and no deploy, and `main` and Pages
   never hold a picture.
3. **The issue** (`POST /repos/{repo}/issues`): title `Report: <first 60 characters of what went wrong>`, label
   `staff-report` (made if missing; the issue is still filed if the label cannot be made), body: the typed words, a
   details table, and the picture linked from the branch (shown to anyone with access to the private repository).
4. On success the dialog says the issue number; on failure (offline, a refused key, a GitHub error) the report is kept
   (§4) and the reason is said in plain words.

**Keys:** each app's connection key needs **Issues: read and write** on its repository, besides the Contents access it
has. Jason adds it when keys are next issued; a key without it is refused at step 3, and the report is kept.

## 4. Kept on the computer

- When there is no key, the repository is public, or sending failed, the report is kept in its own IndexedDB database
  (`house-bug-reports`, not the 5 MB browser storage the apps share), at most 20 reports, the oldest dropped first.
- The dialog then offers:
  - **Copy**: the report as text, ready to paste into a message.
  - **Email**: opens a new email with the report as text, to the address set on this computer (§7 C1). A picture
    can't go in an email link, so **Save picture** downloads it to attach by hand.
- A kept report is sent by itself the next time the app opens on a computer that can send it, or when it comes back
  online, and the computer says "1 report sent". Reports stay on the computer they were made on.

## 5. The shared block

- `blocks/house_bug_report.js`, copied byte for byte into each app between its markers, its sha256 pinned here and in
  every app's gate (the storage blocks' pattern, proven-seams row 11).
- One call: `houseBugReportOpen({ app, version, repo, screen, site, getKey, getName })`. Everything it draws is
  escaped and set as text; it reads no app data and touches none of the app's storage.
- Every call is async and never throws; a failure is said on screen and logged once.
- The last 20 page errors: the block listens for `error` and `unhandledrejection` from the moment it loads, and keeps
  only the message, file name and line (no stack values, no data).

## 6. Slices

- **B0 (this repo):** the block, `tests/house_bug_report_gate.mjs` in Chromium (a stand-in GitHub: a public
  repository keeps the report; a private one gets the picture on `bug-reports` and an issue naming it; a key without
  Issues keeps it; offline keeps it and it sends on the next open; the text is escaped; nothing written outside its
  database), and the pin.
- **B1 to B4:** each app copies the block, adds the button, hands over its key and repository, and pins the digest.
  One PR per app, each with its own gate (the block is the pinned copy; the button opens it; no key reaches the
  block's storage).

## 7. Calls for Jason (each with a lean)

- **C1, who gets the email.** The page is public on GitHub Pages even when its repository is private, so an address
  written into the page is public. Lean: no address in the page; Settings on each computer has "Email reports to", set
  once; blank means Copy only.
- **C2, Pages on private repositories.** GitHub serves Pages from a private repository only on a paid plan (GitHub
  Pro for a personal account), and the site itself stays public. Lean: move to GitHub Pro (or a CONC organization on
  Team) before taking the repositories private, so DOOR, EXPO, HUB and CODEX keep serving.
- **C3, where the button sits.** Lean: DOOR in the sidebar footer, HUB in its header menu, EXPO in its More menu,
  CODEX in its header beside Guides.
- **C4, who is told.** GitHub emails a repository's watchers about each new issue. Lean: Jason watches each repository
  for issues; nothing else.
