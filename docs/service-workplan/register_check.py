"""Check Register.csv against HOUSE.md. Standard library only.

Run from this directory:  python3 register_check.py
build.py runs the same check before it renders anything.

Rules (README.md, "Child slices"):
- Every card in HOUSE.md has one row, in reading order, with the card's
  Slice, Parent, Owner role and Requires, and the PDF page the card is on.
- A child row is a card ID plus one lowercase letter (B20a). Its letters run
  a, b, c with no gap. It sits after its card and that card's earlier
  children, before the next card. It takes its card's Parent and PDF page.
- Requires is "none" or a comma list of rows above it. A card's needs line
  in HOUSE.md may name a child, as long as the child's row is above.
- Status is one of STATUSES. A row is Done only when every row it requires
  is finished, and, when it requires a card, every child of that card too.
  A Done row names its evidence, its reviewer and a SHIP verdict; with SHIP
  WITH FIXES, the fold and the head it was rechecked on. A Withdrawn row
  gives its reason in Findings and fold.
"""
import csv
import re
import sys
from pathlib import Path

CARD = re.compile(r'^## ([A-Z]\d\d) · (.*?) · (.*?) · needs (.*)$', re.M)
CHILD_ID = re.compile(r'^([A-Z]\d\d)([a-z])$')
BAD_CHILD_ID = re.compile(r'^[A-Z]\d\d[A-Z]$')
VERDICT = re.compile(r'^(SHIP WITH FIXES|SHIP)(?=$|[\s,;:.(])')
STATUSES = ('Proposed', 'Awaiting go', 'In progress', 'Review pending', 'Done', 'Withdrawn')
FINISHED = ('Done', 'Withdrawn')


def cards_of(md):
    """[(id, parent, owner, needs, page)] in reading order. Page counts '# ' sections."""
    out = []
    for m in CARD.finditer(md):
        page = 1 + len(re.findall(r'^# ', md[:m.start()], re.M))
        out.append((m.group(1), m.group(2), m.group(3), m.group(4), page))
    return out


def _needs(text):
    return [] if text == 'none' else text.split(', ')


def check(md, rows):
    """Return a list of error strings; empty means the register is good."""
    errors = []
    cards = cards_of(md)
    ids = [c[0] for c in cards]
    for i, (k, _, _, d, _) in enumerate(cards):
        if k in ids[:i]:
            errors.append(f'HOUSE.md: card {k} appears twice')
    by_card = {c[0]: c for c in cards}

    above = []          # row IDs seen so far, in order
    status = {}         # row ID -> Status
    children = {}       # card ID -> [child IDs]
    next_card = 0       # index into cards of the next card row expected
    current = None      # the card whose children may follow
    for n, row in enumerate(rows, 2):   # line 1 is the header
        sid = row.get('Slice', '')
        where = f'Register.csv line {n} ({sid or "no ID"})'
        child = CHILD_ID.match(sid)
        if sid in above:
            errors.append(f'{where}: duplicate row ID')
            continue
        if BAD_CHILD_ID.match(sid):
            errors.append(f'{where}: a child ID ends in a lowercase letter ({sid[:3]}{sid[3].lower()})')
            continue
        if child:
            card_id, letter = child.groups()
            if card_id not in by_card:
                errors.append(f'{where}: child of {card_id}, which is not a card in HOUSE.md')
                continue
            if card_id != current:
                errors.append(f'{where}: a child row goes straight after card {card_id} '
                              f'and its earlier children')
                continue
            have = children.setdefault(card_id, [])
            want = chr(ord('a') + len(have))
            if letter != want:
                errors.append(f'{where}: next child of {card_id} is {card_id}{want}')
            k, parent, _, _, page = by_card[card_id]
            if row.get('Parent') != parent:
                errors.append(f'{where}: Parent is {row.get("Parent")!r}, '
                              f'expected {parent!r} as on card {card_id}')
            if not row.get('Owner role'):
                errors.append(f'{where}: Owner role is empty')
            req = row.get('Requires', '')
            have.append(sid)
        else:
            if next_card >= len(cards):
                errors.append(f'{where}: no card left in HOUSE.md for this row')
                continue
            k, parent, owner, req, page = cards[next_card]
            if sid != k:
                errors.append(f'{where}: expected card {k} here (cards follow HOUSE.md order)')
                if sid in ids[next_card:]:
                    for skipped in ids[next_card + 1:ids.index(sid)]:
                        errors.append(f'Register.csv: card {skipped} has no row')
                    next_card = ids.index(sid)
                    k, parent, owner, req, page = cards[next_card]
                else:
                    continue
            next_card += 1
            current = k
            for col, want in (('Parent', parent), ('Owner role', owner), ('Requires', req)):
                if row.get(col) != want:
                    errors.append(f'{where}: {col} is {row.get(col)!r}, expected {want!r} as in HOUSE.md')
            req = row.get('Requires', '')
        try:
            got = int(row.get('PDF page', ''))
        except ValueError:
            got = None
        if got != page:
            errors.append(f'{where}: PDF page is {row.get("PDF page")!r}, expected {page}')
        if req == '':
            errors.append(f'{where}: Requires is empty (write "none")')
        for r in _needs(req):
            if r not in above:
                errors.append(f'{where}: requires {r}, which is not a row above it')
        st = row.get('Status', '')
        if st not in STATUSES:
            errors.append(f'{where}: Status {st!r} is not one of {", ".join(STATUSES)}')
        above.append(sid)
        status[sid] = st
    for k in ids[next_card:]:
        errors.append(f'Register.csv: card {k} has no row')

    # Done means done: what it requires, and the children of a card it requires.
    for n, row in enumerate(rows, 2):
        sid = row.get('Slice', '')
        if row.get('Status') != 'Done':
            continue
        where = f'Register.csv line {n} ({sid})'
        open_ = []
        for r in _needs(row.get('Requires', '')):
            for dep in [r] + children.get(r, []):
                if dep in status and status[dep] not in FINISHED:
                    open_.append(f'{dep} ({status[dep]})')
        if open_:
            errors.append(f'{where}: Done, but requires unfinished {", ".join(open_)}')
        for col in ('Evidence reference', 'Reviewer'):
            if not row.get(col, '').strip():
                errors.append(f'{where}: Done needs {col}')
        text = row.get('Verdict', '').strip()
        verdict = VERDICT.match(text)
        rest = text[verdict.end():].strip().upper() if verdict else ''
        if not verdict or 'FIX FIRST' in rest or (verdict.group(1) == 'SHIP' and rest.startswith('WITH')):
            errors.append(f'{where}: Done needs a SHIP or SHIP WITH FIXES verdict')
        elif verdict.group(1) == 'SHIP WITH FIXES':
            for col in ('Findings and fold', 'Recheck head'):
                if not row.get(col, '').strip():
                    errors.append(f'{where}: SHIP WITH FIXES needs {col} (the fold, rechecked)')
    for n, row in enumerate(rows, 2):
        if row.get('Status') == 'Withdrawn' and not row.get('Findings and fold', '').strip():
            errors.append(f'Register.csv line {n} ({row.get("Slice")}): Withdrawn needs the reason '
                          f'in Findings and fold')
    return errors


def card_of(slice_id):
    """The card a row belongs to: itself, or the card a child hangs from."""
    m = CHILD_ID.match(slice_id)
    return m.group(1) if m else slice_id


def load(folder='.'):
    folder = Path(folder)
    md = (folder / 'HOUSE.md').read_text(encoding='utf-8')
    with (folder / 'Register.csv').open(encoding='utf-8-sig', newline='') as f:
        rows = list(csv.DictReader(f))
    return md, rows


def main():
    md, rows = load(Path(__file__).parent)
    errors = check(md, rows)
    for e in errors:
        print(e, file=sys.stderr)
    if errors:
        print(f'{len(errors)} register error(s)', file=sys.stderr)
        return 1
    kids = sum(1 for r in rows if CHILD_ID.match(r['Slice']))
    print(f'Register good: {len(rows) - kids} cards, {kids} children')
    return 0


if __name__ == '__main__':
    sys.exit(main())
