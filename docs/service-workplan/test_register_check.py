"""Tests for register_check.py. Standard library only.

Run from this directory:  python3 -m unittest -v test_register_check
The last test runs the whole build on a copy, with a child row added; it
skips unless Pandoc, Node with Playwright and PyMuPDF are installed.
"""
import copy
import csv
import importlib.util
import io
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

import register_check as rc

HERE = Path(__file__).parent
MD, LIVE_ROWS = rc.load(HERE)
# The rule tests start from a neutral copy: the live register's structure with
# every row Proposed and no review recorded, so progress on main never changes
# what a test means. test_main_is_good checks the live register itself.
# The live children are left out too, so a test free to invent B20a never meets a real one (2026-12-15).
PROGRESS = ('Evidence reference', 'Reviewer', 'Verdict', 'Findings and fold', 'Recheck head')
ROWS = [dict(r, Status='Proposed', **{c: '' for c in PROGRESS}) for r in LIVE_ROWS if not rc.CHILD_ID.match(r['Slice'])]


def row_index(rows, sid):
    return [r['Slice'] for r in rows].index(sid)


def child(rows, card, letter, **cols):
    """A child row of card, copied from the card's own row."""
    r = dict(rows[row_index(rows, card)])
    r.update({'Slice': card + letter, 'Outcome': 'Invented child', 'Requires': card,
              'Status': 'Proposed', 'Evidence reference': '', 'Reviewer': '', 'Verdict': ''})
    r.update(cols)
    return r


def insert_after(rows, sid, *new):
    rows = copy.deepcopy(rows)
    i = row_index(rows, sid) + 1
    rows[i:i] = list(new)
    return rows


def done(r, **cols):
    r = dict(r)
    r.update({'Status': 'Done', 'Evidence reference': 'PR #1', 'Reviewer': 'independent session',
              'Verdict': 'SHIP 2026-12-15'})
    r.update(cols)
    return r


def errs(rows, md=MD):
    return rc.check(md, rows)


def one_error(test, rows, fragment, md=MD):
    e = errs(rows, md)
    test.assertTrue(e, 'expected an error')
    test.assertTrue(any(fragment in x for x in e), e)
    return e


class ParentCards(unittest.TestCase):
    def test_main_is_good(self):
        self.assertEqual(errs(LIVE_ROWS), [])

    def test_neutral_copy_is_good(self):
        self.assertEqual(errs(ROWS), [])

    def test_wrong_page_names_the_right_one(self):
        rows = copy.deepcopy(ROWS)
        rows[row_index(rows, 'G00')]['PDF page'] = '8'
        e = errs(rows)
        self.assertEqual(e, ['Register.csv line 2 (G00): PDF page is \'8\', expected 9'])

    def test_parent_owner_requires_still_checked(self):
        for col in ('Parent', 'Owner role', 'Requires'):
            rows = copy.deepcopy(ROWS)
            rows[row_index(rows, 'B20')][col] = 'X9'
            one_error(self, rows, f'{col} is \'X9\'')

    def test_missing_card_row(self):
        rows = [r for r in ROWS if r['Slice'] != 'F31']
        one_error(self, rows, 'card F31 has no row')

    def test_card_rows_out_of_order(self):
        rows = copy.deepcopy(ROWS)
        a, b = row_index(rows, 'B20'), row_index(rows, 'B21')
        rows[a], rows[b] = rows[b], rows[a]
        one_error(self, rows, 'expected card B20 here')

    def test_extra_card_row(self):
        rows = copy.deepcopy(ROWS) + [dict(ROWS[-1], Slice='Z99')]
        one_error(self, rows, 'no card left in HOUSE.md')

    def test_duplicate_card_row(self):
        rows = insert_after(ROWS, 'B20', dict(ROWS[row_index(ROWS, 'B20')]))
        one_error(self, rows, 'duplicate row ID')

    def test_card_needs_must_be_above(self):
        md = MD.replace('## B20 · B2 · HOUSE maintainer · needs G00',
                        '## B20 · B2 · HOUSE maintainer · needs B21')
        rows = copy.deepcopy(ROWS)
        rows[row_index(rows, 'B20')]['Requires'] = 'B21'
        one_error(self, rows, 'requires B21, which is not a row above it', md)

    def test_unknown_status(self):
        rows = copy.deepcopy(ROWS)
        rows[0]['Status'] = 'done'
        one_error(self, rows, "Status 'done' is not one of")


class Children(unittest.TestCase):
    def test_valid_children(self):
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a'),
                            child(ROWS, 'B20', 'b', Requires='B20a', **{'Owner role': 'DOOR maintainer'}))
        self.assertEqual(errs(rows), [])

    def test_child_takes_its_card_page(self):
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a', **{'PDF page': '13'}))
        one_error(self, rows, "PDF page is '13', expected 12")

    def test_child_takes_its_card_parent(self):
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a', Parent='B20'))
        one_error(self, rows, "Parent is 'B20', expected 'B2'")

    def test_duplicate_child(self):
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a'), child(ROWS, 'B20', 'a'))
        one_error(self, rows, 'duplicate row ID')

    def test_orphan_child(self):
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a', Slice='Q55a'))
        one_error(self, rows, 'child of Q55, which is not a card')

    def test_letter_gap(self):
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'b'))
        one_error(self, rows, 'next child of B20 is B20a')

    def test_child_before_its_card(self):
        rows = insert_after(ROWS, 'A20', child(ROWS, 'B20', 'a'))
        one_error(self, rows, 'straight after card B20')

    def test_child_after_the_next_card(self):
        rows = insert_after(ROWS, 'B21', child(ROWS, 'B20', 'a'))
        one_error(self, rows, 'straight after card B20')

    def test_child_requires_unknown_or_below(self):
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a', Requires='B20, R99'))
        one_error(self, rows, 'requires R99, which is not a row above it')
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a', Requires='B21'))
        one_error(self, rows, 'requires B21, which is not a row above it')

    def test_empty_requires(self):
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a', Requires=''))
        one_error(self, rows, 'Requires is empty')

    def test_card_may_need_a_child_above(self):
        md = MD.replace('## B21 · B2 · HOUSE maintainer · needs B20',
                        '## B21 · B2 · HOUSE maintainer · needs B20, B20a')
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a'))
        rows[row_index(rows, 'B21')]['Requires'] = 'B20, B20a'
        self.assertEqual(errs(rows, md), [])

    def test_card_needs_a_child_that_does_not_exist(self):
        md = MD.replace('## B21 · B2 · HOUSE maintainer · needs B20',
                        '## B21 · B2 · HOUSE maintainer · needs B20, B20a')
        rows = copy.deepcopy(ROWS)
        rows[row_index(rows, 'B21')]['Requires'] = 'B20, B20a'
        one_error(self, rows, 'requires B20a, which is not a row above it', md)


class Completion(unittest.TestCase):
    """A card can finish its own work while its children stay open; what
    depends on the card waits for them."""

    def base(self, **child_cols):
        rows = insert_after(ROWS, 'G00', child(ROWS, 'G00', 'a', Requires='none', **child_cols))
        rows[row_index(rows, 'G00')] = done(rows[row_index(rows, 'G00')])
        return rows

    def test_card_done_while_its_child_is_open(self):
        self.assertEqual(errs(self.base()), [])

    def test_dependent_waits_for_the_open_child(self):
        rows = self.base()
        g10 = row_index(rows, 'G10')
        rows[g10] = done(rows[g10])
        one_error(self, rows, 'Done, but requires unfinished G00a (Proposed)')

    def test_dependent_done_once_the_child_is_finished(self):
        for st in ('Done', 'Withdrawn'):
            rows = self.base()
            a = row_index(rows, 'G00a')
            rows[a] = done(rows[a]) if st == 'Done' else dict(rows[a], Status='Withdrawn', **{'Findings and fold': 'not needed'})
            g10 = row_index(rows, 'G10')
            rows[g10] = done(rows[g10])
            self.assertEqual(errs(rows), [], st)

    def test_done_needs_its_requirements_done(self):
        rows = copy.deepcopy(ROWS)
        rows[row_index(rows, 'G10')] = done(rows[row_index(rows, 'G10')])
        one_error(self, rows, 'requires unfinished G00 (Proposed)')

    def test_done_needs_review_and_evidence(self):
        rows = copy.deepcopy(ROWS)
        g = row_index(rows, 'G00')
        rows[g] = done(rows[g], Reviewer='', Verdict='FIX FIRST')
        e = errs(rows)
        self.assertIn('Register.csv line 2 (G00): Done needs Reviewer', e)
        self.assertIn('Register.csv line 2 (G00): Done needs a SHIP or SHIP WITH FIXES verdict', e)


    def test_moved_child_no_longer_holds(self):
        # A finding that does not affect G10 is withdrawn from G00 and filed under F30.
        rows = self.base()
        a = row_index(rows, 'G00a')
        rows[a] = dict(rows[a], Status='Withdrawn', **{'Findings and fold': 'moved to F30a'})
        rows = insert_after(rows, 'F30', child(rows, 'F30', 'a', Requires='none'))
        g10 = row_index(rows, 'G10')
        rows[g10] = done(rows[g10])
        self.assertEqual(errs(rows), [])

    def test_withdrawn_needs_a_reason(self):
        rows = self.base(Status='Withdrawn')
        one_error(self, rows, 'Withdrawn needs the reason')

    def test_ship_with_fixes_needs_the_fold(self):
        rows = copy.deepcopy(ROWS)
        g = row_index(rows, 'G00')
        rows[g] = done(rows[g], Verdict='SHIP WITH FIXES 2026-12-15')
        e = errs(rows)
        self.assertIn('Register.csv line 2 (G00): SHIP WITH FIXES needs Findings and fold (the fold, rechecked)', e)
        self.assertIn('Register.csv line 2 (G00): SHIP WITH FIXES needs Recheck head (the fold, rechecked)', e)
        rows[g] = done(rows[g], Verdict='SHIP WITH FIXES 2026-12-15',
                       **{'Findings and fold': '2 folded', 'Recheck head': 'abc1234'})
        self.assertEqual(errs(rows), [])

    def test_junk_verdicts_fail(self):
        for v in ('SHIPPED? no - FIX FIRST', 'FIX FIRST', 'ship', 'SHIPWITH FIXES', 'SHIP WITH FIX', 'SHIP - FIX FIRST'):
            rows = copy.deepcopy(ROWS)
            g = row_index(rows, 'G00')
            rows[g] = done(rows[g], Verdict=v)
            one_error(self, rows, 'Done needs a SHIP or SHIP WITH FIXES verdict')


class Messages(unittest.TestCase):
    def test_capital_child_letter(self):
        rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'A'))
        one_error(self, rows, 'a child ID ends in a lowercase letter (B20a)')

    def test_each_skipped_card_is_named(self):
        rows = [r for r in ROWS if r['Slice'] not in ('B20', 'B21')]
        e = errs(rows)
        self.assertIn('Register.csv: card B21 has no row', e)
        self.assertTrue(any('expected card B20 here' in x for x in e), e)


class CommandLine(unittest.TestCase):
    def test_exit_codes(self):
        with tempfile.TemporaryDirectory() as d:
            for name in ('HOUSE.md', 'Register.csv', 'register_check.py'):
                shutil.copy(HERE / name, d)
            ok = subprocess.run(['python3', 'register_check.py'], cwd=d, capture_output=True, text=True)
            self.assertEqual(ok.returncode, 0, ok.stderr)
            self.assertRegex(ok.stdout, r'Register good: \d+ cards, \d+ children')
            reg = Path(d, 'Register.csv')
            reg.write_text(reg.read_text(encoding='utf-8-sig').replace('G00,Confirm baseline after Jason’s go,9,',
                                                                     'G00,Confirm baseline after Jason’s go,8,'),
                           encoding='utf-8')
            bad = subprocess.run(['python3', 'register_check.py'], cwd=d, capture_output=True, text=True)
            self.assertEqual(bad.returncode, 1)
            self.assertIn("expected 9", bad.stderr)


def _full_build_tools():
    if not shutil.which('pandoc') or not shutil.which('node'):
        return False
    if importlib.util.find_spec('fitz') is None:
        return False
    return subprocess.run(['node', '-e', "require('playwright')"], capture_output=True).returncode == 0


@unittest.skipUnless(_full_build_tools(), 'needs Pandoc, Node with Playwright and PyMuPDF')
class FullBuild(unittest.TestCase):
    def test_build_with_a_child_row(self):
        with tempfile.TemporaryDirectory() as d:
            for p in HERE.iterdir():
                if p.is_file():
                    shutil.copy(p, d)
            rows = insert_after(ROWS, 'B20', child(ROWS, 'B20', 'a'))
            out = io.StringIO()
            w = csv.DictWriter(out, fieldnames=list(ROWS[0].keys()), lineterminator='\n')
            w.writeheader()
            w.writerows(rows)
            Path(d, 'Register.csv').write_text(out.getvalue(), encoding='utf-8')
            r = subprocess.run(['python3', 'build.py'], cwd=d, capture_output=True, text=True)
            self.assertEqual(r.returncode, 0, r.stdout + r.stderr)
            self.assertIn(f'{len(rc.cards_of(MD))} {len(MD.split(chr(10) + "# "))} {len(rows)}', r.stdout)


if __name__ == '__main__':
    unittest.main()
