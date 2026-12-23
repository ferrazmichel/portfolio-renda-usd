// Product A — 2026 1099-NEC Contractor Tracker & W-9 Kit.
// Run: node --test "products/tests/*.test.mjs"   (Node 22+; no dependencies)
// Tests marked { todo } document defects or rules that still need an official/fiscal decision;
// they run and report, but do not fail the suite.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadProduct, serial, parts } from './sheets_harness.mjs';

const GS = fileURLToPath(new URL('../etsy-1099-contractor-tracker/build_1099_tracker.gs', import.meta.url));
const LISTING = fs.readFileSync(new URL('../etsy-1099-contractor-tracker/LISTING.md', import.meta.url), 'utf8');

const SVC = 'Services (labor & incidental materials)';
const ATTY = 'Attorney – legal services';
const MAT = 'Merchandise / goods (not incidental to a service)';
const RENT = 'Rent (1099-MISC, not NEC)';
const REIMB = 'Reimbursement (adequately accounted for)';
const CARD = 'Credit / debit card';
const TPSO = 'PayPal / Venmo / Stripe (business)';

function fresh({ today, contractors = [], payments = [] } = {}) {
  const { book } = loadProduct(GS, { today });
  book.clear('Contractors', 'A2:J6');
  book.clear('Payments', 'A2:F12');
  contractors.forEach((c, i) => book.setRow('Contractors', 2 + i, 1, [
    c.name, '', 'entity' in c ? c.entity : 'Individual / Sole proprietor', '', '', c.state ?? 'TX', '',
    'w9' in c ? c.w9 : 'Received', '', '',
  ]));
  payments.forEach((p, i) => book.setRow('Payments', 2 + i, 1, [
    serial(...(p.date ?? [2026, 6, 1])), p.name, p.amount, p.method ?? 'Check', p.type ?? SVC, '',
  ]));
  return book;
}

function row(book, name) {
  const r = book.findRow('Contractors', 'A', (v) => v === name);
  assert.ok(r > 0, 'contractor not found: ' + name);
  const g = (col) => book.get('Contractors', col + r);
  return {
    total: g('K'), reportable: g('L'), attorney: g('M'), federal: g('N'), box1: g('O'),
    state: g('P'), backup: g('Q'), next: g('R'),
  };
}

const one = (contractor, payments, extra = {}) =>
  row(fresh({ contractors: [contractor], payments: payments.map((p) => ({ name: contractor.name, ...p })), ...extra }),
    contractor.name);

// ---------------------------------------------------------------- structure, locale, dates
test('locale en_US and New York time zone are committed before any formula', () => {
  const { book } = loadProduct(GS);
  assert.equal(book.locale, 'en_US');
  assert.equal(book.timeZone, 'America/New_York');
  const firstFormula = book.events.indexOf('formula');
  const locale = book.events.indexOf('locale');
  const flush = book.events.indexOf('flush');
  assert.ok(locale >= 0 && locale < flush && flush < firstFormula, book.events.slice(0, 5).join(','));
});

test('dates are written as Sheets serials (no JS Date objects that could shift a day)', () => {
  const { book } = loadProduct(GS);
  assert.equal(book.dateObjects, 0);
  assert.equal(book.get('Payments', 'A2'), serial(2026, 3, 14));
});

test('deadline is Monday Feb 1, 2027 because Jan 31, 2027 is a Sunday', () => {
  const { book } = loadProduct(GS);
  assert.equal(parts(serial(2027, 1, 31)).weekday, 0);
  const d = book.named('DEADLINE');
  assert.deepEqual(parts(d), { y: 2027, m: 2, d: 1, weekday: 1 });
  assert.equal(book.evaluate('=TEXT(DEADLINE,"mmm d, yyyy")', 'Dashboard'), 'Feb 1, 2027');
});

test('7 tabs as promised in the listing', () => {
  const { book } = loadProduct(GS);
  assert.deepEqual(book.order.map((s) => s.name),
    ['START HERE', 'Dashboard', 'Contractors', 'Payments', '1099 Summary', 'W-9 Request Email', 'Settings']);
  assert.match(LISTING, /7 tabs: Start Here, Dashboard, Contractors, Payments, 1099 Summary, W-9 Request Email, Settings/);
});

test('federal threshold $2,000 and backup withholding 24% defaults', () => {
  const { book } = loadProduct(GS);
  assert.equal(book.named('FED_THRESHOLD'), 2000);
  assert.equal(book.named('BW_RATE'), 0.24);
  assert.equal(book.named('TAX_YEAR'), 2026);
});

// ---------------------------------------------------------------- sample data = LISTING table
test('sample data reproduces the expected table in LISTING.md', () => {
  const { book } = loadProduct(GS);
  const exp = {
    'Jordan Rivera': ['YES – file 1099-NEC', 3600, 'Issue 1099-NEC by Feb 1, 2027', 0],
    'Casey Morgan': ['YES – file 1099-NEC', 2500, 'Request W-9 now', 600],
    'Brightline Marketing Inc.': ['Exempt – corporation', '', 'Keep W-9 on file', 0],
    'Summit Legal Group PC': ['YES – attorney fees', 2500, 'Issue 1099-NEC by Feb 1, 2027', 0],
    'Taylor Brooks': ['No – below threshold', '', 'Request W-9 now', 0],
  };
  for (const [name, [fed, box1, next, backup]] of Object.entries(exp)) {
    const r = row(book, name);
    assert.equal(r.federal, fed, name);
    assert.equal(r.box1, box1, name);
    assert.equal(r.next, next, name);
    assert.equal(r.backup, backup, name);
  }
});

test('dashboard KPIs with sample data (today = Dec 23, 2026)', () => {
  const { book } = loadProduct(GS, { today: serial(2026, 12, 23) });
  const kpi = (label) => book.get('Dashboard', 'B' + book.findRow('Dashboard', 'A', (v) => v === label));
  assert.equal(kpi('Days until 1099-NEC deadline'), 40);
  assert.equal(kpi('Contractors tracked'), 5);
  assert.equal(kpi('1099-NEC forms to file'), 3);
  assert.equal(kpi('W-9s still missing'), 2);
  assert.equal(kpi('Total 1099-NEC Box 1'), 8600);
  assert.equal(kpi('Backup withholding exposure (no W-9)'), 600);
  const summary = book.get('1099 Summary', 'A4');
  assert.deepEqual(summary.map((r) => [r[0], r[5]]),
    [['Jordan Rivera', 3600], ['Casey Morgan', 2500], ['Summit Legal Group PC', 2500]]);
});

test('days-until-deadline never goes negative after Feb 1, 2027', () => {
  const book = fresh({ today: serial(2027, 3, 1) });
  assert.equal(book.evaluate('=MAX(0,DEADLINE-TODAY())', 'Dashboard'), 0);
  assert.equal(book.get('Dashboard', 'B4'), 0);
});

test('empty tracker shows the friendly "no forms" message instead of an error', () => {
  const book = fresh();
  assert.equal(book.get('1099 Summary', 'A4'), 'No 1099-NEC forms required yet — add payments on the Payments tab.');
  assert.equal(book.get('Dashboard', 'B6'), 0);
});

test('START HERE sample-removal ranges match the sample size', () => {
  const { book } = loadProduct(GS);
  assert.match(book.text('START HERE'), /Contractors A2:J6 and Payments A2:F12/);
  assert.equal(book.findRow('Contractors', 'A', (v) => v === 'Taylor Brooks'), 6);
  assert.equal(book.sheet('Payments').get(12, 1) !== undefined, true);
  assert.equal(book.sheet('Payments').get(13, 1), undefined);
});

// ---------------------------------------------------------------- $2,000 threshold
test('threshold: exactly $2,000 is reportable, $1,999.99 is not', () => {
  assert.equal(one({ name: 'A' }, [{ amount: 2000 }]).federal, 'YES – file 1099-NEC');
  assert.equal(one({ name: 'B' }, [{ amount: 1999.99 }]).federal, 'No – below threshold');
});

test('threshold: payments are aggregated per contractor across the year', () => {
  const r = one({ name: 'A' }, [{ amount: 900, date: [2026, 1, 1] }, { amount: 1100, date: [2026, 12, 31] }]);
  assert.equal(r.box1, 2000);
});

test('threshold is editable in Settings (inflation-indexed after 2026)', () => {
  const book = fresh({ contractors: [{ name: 'A' }], payments: [{ name: 'A', amount: 2050 }] });
  book.setNamed('FED_THRESHOLD', 2100);
  assert.equal(row(book, 'A').federal, 'No – below threshold');
});

// ---------------------------------------------------------------- tax-year filter
test('only payments dated inside the tax year count (Dec 31, 2025 and Jan 1, 2027 excluded)', () => {
  const r = one({ name: 'A' }, [
    { amount: 5000, date: [2025, 12, 31] }, { amount: 1000, date: [2026, 1, 1] },
    { amount: 1000, date: [2026, 12, 31] }, { amount: 5000, date: [2027, 1, 1] },
  ]);
  assert.equal(r.total, 2000);
  assert.equal(r.box1, 2000);
});

// ---------------------------------------------------------------- payment methods (1099-K)
test('card and PayPal/Venmo/Stripe business payments are excluded (reported on 1099-K)', () => {
  const book = fresh({
    contractors: [{ name: 'A' }],
    payments: [{ name: 'A', amount: 5000, method: CARD }, { name: 'A', amount: 3000, method: TPSO },
    { name: 'A', amount: 1500, method: 'ACH / Bank transfer' }],
  });
  assert.equal(book.get('Payments', 'G2'), 'No – excluded (1099-K rules)');
  assert.equal(book.get('Payments', 'H2'), 0);
  const r = row(book, 'A');
  assert.equal(r.total, 9500);
  assert.equal(r.reportable, 1500);
  assert.equal(r.federal, 'No – below threshold');
});

test('Zelle, cash, wire, check and ACH count toward 1099-NEC (no 1099-K for these)', () => {
  for (const method of ['Zelle', 'Cash', 'Wire', 'Check', 'ACH / Bank transfer']) {
    assert.equal(one({ name: 'A' }, [{ amount: 2000, method }]).federal, 'YES – file 1099-NEC', method);
  }
});

test('payment with no method is treated as reportable (conservative)', () => {
  assert.equal(one({ name: 'A' }, [{ amount: 2500, method: '' }]).box1, 2500);
});

test('negative payment (refund / void) reduces the contractor reportable total', () => {
  const r = one({ name: 'A' }, [{ amount: 2200 }, { amount: -300 }]);
  assert.equal(r.total, 1900);
  assert.equal(r.reportable, 1900);
  assert.equal(r.federal, 'No – below threshold');
});

test('negative payment (refund / void) reduces the contractor reportable total', () => {
  const r = one({ name: 'A' }, [{ amount: 2200 }, { amount: -300 }]);
  assert.equal(r.total, 1900);
  assert.equal(r.reportable, 1900);
  assert.equal(r.federal, 'No – below threshold');
});

// ---------------------------------------------------------------- payment types
test('materials, rent and reimbursements are excluded from Box 1 (current rule)', () => {
  const book = fresh({
    contractors: [{ name: 'A' }],
    payments: [{ name: 'A', amount: 3000, type: MAT }, { name: 'A', amount: 3000, type: RENT },
    { name: 'A', amount: 3000, type: REIMB }, { name: 'A', amount: 1000 }],
  });
  assert.equal(book.get('Payments', 'G2'), 'No – not nonemployee comp');
  assert.equal(row(book, 'A').box1, '');
});

test('START HERE reflects IRS rule: incidental parts/materials are included, only standalone goods excluded', () => {
  const { book } = loadProduct(GS);
  assert.ok(!book.text('START HERE').includes('Excludes separately invoiced materials'));
  assert.match(book.text('START HERE'), /incidental parts or materials/i);
  assert.match(book.text('START HERE'), /standalone merchandise\/goods/i);
});

test('START HERE reflects IRS rule: reimbursements excluded only when adequately accounted for', () => {
  const { book } = loadProduct(GS);
  assert.match(book.text('START HERE'), /reimbursements .*adequately accounted for/i);
});

test('[lacuna] rent of $2,000+ should be flagged for Form 1099-MISC', {
  todo: 'Aluguel é excluído do NEC (correto), mas o comprador não recebe nenhum aviso de 1099-MISC (limite também ' +
    'passou a US$ 2.000).',
}, () => {
  const book = fresh({ contractors: [{ name: 'A' }], payments: [{ name: 'A', amount: 5000, type: RENT }] });
  assert.match(String(row(book, 'A').next), /1099-MISC/);
});

// ---------------------------------------------------------------- corporations and attorneys
test('C corp, S corp and LLC taxed as corporation are exempt for services', () => {
  for (const entity of ['C Corporation', 'S Corporation', 'LLC taxed as C or S Corp']) {
    const r = one({ name: 'Corp', entity }, [{ amount: 10000 }]);
    assert.equal(r.federal, 'Exempt – corporation', entity);
    assert.equal(r.box1, '', entity);
  }
});

test('partnerships, single-member LLCs, estates/trusts and blank entity are NOT exempt', () => {
  for (const entity of ['Partnership / Multi-member LLC', 'Single-member LLC', 'Estate / Trust', '']) {
    assert.equal(one({ name: 'X', entity }, [{ amount: 2000 }]).federal, 'YES – file 1099-NEC', entity || 'blank');
  }
});

test('attorney fees to a corporation are reportable at $2,000; Box 1 holds only the attorney fees', () => {
  const r = one({ name: 'Law PC', entity: 'C Corporation' }, [{ amount: 2500, type: ATTY }, { amount: 3000 }]);
  assert.equal(r.federal, 'YES – attorney fees');
  assert.equal(r.box1, 2500);
});

test('attorney fees to a corporation below $2,000 → exempt', () => {
  assert.equal(one({ name: 'Law', entity: 'S Corporation' }, [{ amount: 1999, type: ATTY }]).federal,
    'Exempt – corporation');
});

test('attorney fees paid by card are excluded (1099-K) even for a law firm', () => {
  assert.equal(one({ name: 'Law', entity: 'C Corporation' }, [{ amount: 5000, type: ATTY, method: CARD }]).federal,
    'Exempt – corporation');
});

test('attorney fees + services to an individual are added together', () => {
  const r = one({ name: 'Solo lawyer' }, [{ amount: 1500, type: ATTY }, { amount: 600 }]);
  assert.equal(r.box1, 2100);
  assert.equal(r.attorney, 1500);
});

test('state check for a corporation with attorney fees uses only attorney fees (no false positive)', () => {
  const book = fresh({
    contractors: [{ name: 'Law PC', entity: 'C Corporation' }],
    payments: [{ name: 'Law PC', amount: 2500, type: ATTY }, { name: 'Law PC', amount: 5000 }],
  });
  book.setNamed('STATE_THRESHOLD', 3000);
  assert.equal(row(book, 'Law PC').state, 'No');
});

test('state check: corporation with attorney fees below $2,000 but above state threshold is flagged', () => {
  const book = fresh({
    contractors: [{ name: 'Law PC', entity: 'C Corporation' }],
    payments: [{ name: 'Law PC', amount: 1000, type: ATTY }],
  });
  book.setNamed('STATE_THRESHOLD', 600);
  assert.equal(row(book, 'Law PC').federal, 'Exempt – corporation');
  assert.equal(row(book, 'Law PC').state, 'Check state filing');
});

test('STATE_THRESHOLD = 0 is ignored instead of flagging $0 contractors', () => {
  const book = fresh({ contractors: [{ name: 'Zero' }], payments: [] });
  book.setNamed('STATE_THRESHOLD', 0);
  assert.equal(row(book, 'Zero').total, 0);
  assert.equal(row(book, 'Zero').state, '—');
});

test('payment without a date is not counted in Contractors (tax-year filter)', () => {
  const book = fresh({ contractors: [{ name: 'A' }], payments: [{ name: 'A', amount: 3000 }] });
  book.clear('Payments', 'A2');
  assert.equal(row(book, 'A').total, 0);
  assert.equal(row(book, 'A').federal, 'No – below threshold');
});

test('Payments tab flags undated and other-year payments instead of showing "Yes"', () => {
  const book = fresh({
    contractors: [{ name: 'A' }],
    payments: [{ name: 'A', amount: 3000 }, { name: 'A', amount: 3000, date: [2025, 12, 1] }],
  });
  book.clear('Payments', 'A2');
  assert.equal(book.get('Payments', 'G2'), 'Enter date (not counted yet)');
  assert.equal(book.get('Payments', 'H2'), 0);
  assert.equal(book.get('Payments', 'G3'), 'No – outside tax year');
  assert.equal(book.get('Payments', 'H3'), 0);
});

test('blank payment type prompts the user instead of silently excluding from Box 1', () => {
  const book = fresh({ contractors: [{ name: 'A' }], payments: [{ name: 'A', amount: 2500, type: '' }] });
  assert.equal(book.get('Payments', 'G2'), 'Select payment type');
  assert.equal(book.get('Payments', 'H2'), 0);
});

test('foreign contractor (state "Outside US") is routed to Form W-8BEN and not flagged for 1099-NEC or W-9', () => {
  const book = fresh({
    contractors: [{ name: 'Ana', state: 'Outside US', w9: 'Not requested' }],
    payments: [{ name: 'Ana', amount: 5000 }],
  });
  book.setNamed('STATE_THRESHOLD', 600);
  const r = row(book, 'Ana');
  assert.equal(r.federal, 'No – foreign (check W-8BEN)');
  assert.equal(r.box1, '');
  assert.equal(r.state, 'No');
  assert.equal(r.backup, 0);
  assert.equal(r.next, 'Collect Form W-8BEN (non-US)');
  assert.equal(book.get('Dashboard', 'B7'), 0); // W-9s still missing excludes Outside US
});

// ---------------------------------------------------------------- W-9 and backup withholding
test('missing W-9 on a reportable contractor → 24% backup withholding exposure, rounded to cents', () => {
  const r = one({ name: 'A', w9: 'Requested' }, [{ amount: 2345.67 }]);
  assert.equal(r.backup, 562.96);
  assert.equal(r.next, 'Request W-9 now');
});

test('missing W-9 below the threshold → no exposure, still asks for the W-9', () => {
  const r = one({ name: 'A', w9: 'Not requested' }, [{ amount: 1500 }]);
  assert.equal(r.backup, 0);
  assert.equal(r.next, 'Request W-9 now');
});

test('blank W-9 status is treated as missing', () => {
  const book = fresh({ contractors: [{ name: 'A', w9: '' }], payments: [{ name: 'A', amount: 3000 }] });
  assert.equal(row(book, 'A').backup, 720);
  assert.equal(book.get('Dashboard', 'B7'), 1);
});

test('exempt corporation without W-9 → no exposure, next action asks for W-9', () => {
  const r = one({ name: 'Corp', entity: 'C Corporation', w9: 'Not requested' }, [{ amount: 9000 }]);
  assert.equal(r.backup, 0);
  assert.equal(r.next, 'Request W-9 now');
});

test('next action wording for received W-9', () => {
  assert.equal(one({ name: 'A' }, [{ amount: 2000 }]).next, 'Issue 1099-NEC by Feb 1, 2027');
  assert.equal(one({ name: 'A' }, [{ amount: 100 }]).next, 'Keep records');
  assert.equal(one({ name: 'C', entity: 'C Corporation' }, [{ amount: 9000 }]).next, 'Keep W-9 on file');
});

test('START HERE states that backup withholding forces a 1099-NEC regardless of amount', () => {
  const { book } = loadProduct(GS);
  assert.match(book.text('START HERE'), /If you do withhold, you must file a 1099-NEC regardless of the amount/);
});

// ---------------------------------------------------------------- state threshold
test('state threshold: blank → "—"; set → flags contractors at or above it; exempt corp → "No"', () => {
  const book = fresh({
    contractors: [{ name: 'Low' }, { name: 'Mid' }, { name: 'Corp', entity: 'C Corporation' }],
    payments: [{ name: 'Low', amount: 500 }, { name: 'Mid', amount: 600 }, { name: 'Corp', amount: 9000 }],
  });
  assert.equal(row(book, 'Mid').state, '—');
  book.setNamed('STATE_THRESHOLD', 600);
  assert.equal(row(book, 'Low').state, 'No');
  assert.equal(row(book, 'Mid').state, 'Check state filing');
  assert.equal(row(book, 'Corp').state, 'No');
  assert.equal(book.get('Dashboard', 'B10'), 1);
});

// ---------------------------------------------------------------- copy and disclaimers
test('START HERE warns about IRIS TCC (up to 45 days) and 10+ return e-file mandate', () => {
  const { book } = loadProduct(GS);
  assert.match(book.text('START HERE'), /TCC/);
  assert.match(book.text('START HERE'), /45 days/);
  assert.match(book.text('START HERE'), /10 or more/);
});
test('disclaimer: organizational tool, not tax advice, in START HERE and in the listing', () => {
  const { book } = loadProduct(GS);
  assert.match(book.text('START HERE'), /organizational tool, not tax or legal advice/);
  assert.match(LISTING, /organizational tool, not tax or legal advice/);
});

test('listing makes no guarantee/accuracy promises', () => {
  const desc = LISTING.split('**Descrição:**')[1].split('**Configuração:**')[0];
  assert.doesNotMatch(desc, /guarantee|guaranteed|100% accurate|IRS[- ]approved|CPA[- ]approved|audit[- ]proof/i);
});
