// Product B — 2027 Quarterly Tax Estimator & Self-Employed Tax Tracker.
// Run: node --test "products/tests/*.test.mjs"   (Node 22+; no dependencies)
// Tests marked { todo } document defects or rules that still need an official/fiscal decision.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadProduct, serial, parts, near } from './sheets_harness.mjs';

const GS = fileURLToPath(new URL('../etsy-quarterly-tax-estimator/build_quarterly_tax_tracker.gs', import.meta.url));
const LISTING = fs.readFileSync(new URL('../etsy-quarterly-tax-estimator/LISTING.md', import.meta.url), 'utf8');

const GROSS = 'Gross receipts (sales / services)';
const RETURNS = 'Returns & allowances (enter as positive)';
const MEALS = 'Line 24b – Business meals (50%)';
const NOT_DED = 'Not deductible / personal';

function fresh({ today, income = [], expenses = [], miles = [], inputs = {} } = {}) {
  const { book } = loadProduct(GS, { today });
  book.clear('Income', 'A2:F12');
  book.clear('Expenses', 'A2:F17');
  book.clear('Mileage', 'A2:D6');
  for (const n of ['PROJ_INPUT', 'STATE_RATE', 'OTHER_FED_TAX', 'WITHHOLDING', 'PRIOR_TAX', 'PRIOR_AGI']) {
    book.setNamed(n, '');
  }
  book.setNamed('STATE_RATE', 0);
  book.setNamed('OTHER_FED_TAX', 0);
  book.setNamed('WITHHOLDING', 0);
  income.forEach((x, i) => book.setRow('Income', 2 + i, 1,
    [serial(...(x.date ?? [2027, 3, 1])), 'Client', '', x.amount, x.type ?? GROSS, '—']));
  expenses.forEach((x, i) => book.setRow('Expenses', 2 + i, 1,
    [serial(...(x.date ?? [2027, 3, 1])), 'Vendor', '', x.amount, x.category, true]));
  miles.forEach((x, i) => book.setRow('Mileage', 2 + i, 1, [serial(...x.date), 'Client', 'Meeting', x.miles]));
  for (const [k, v] of Object.entries(inputs)) book.setNamed(k, v);
  return book;
}
const est = (inputs, extra = {}) => fresh({ inputs, ...extra });
const line = (book, n) => book.get('Schedule C Summary', 'C' + book.findRow('Schedule C Summary', 'A', (v) => String(v) === n));
const qrow = (book, q) => book.findRow('Quarterly Taxes', 'A', (v) => v === q);
const status = (book, q) => book.get('Quarterly Taxes', 'H' + qrow(book, q));
const kpi = (book, label) => book.get('Dashboard', 'B' + book.findRow('Dashboard', 'A', (v) => v === label));
const seTax = (p, base = 192300) => {
  const ne = Math.max(0, p) * 0.9235;
  return ne < 400 ? 0 : Math.min(ne, base) * 0.124 + ne * 0.029;
};

// ---------------------------------------------------------------- structure, locale, dates
test('locale en_US and New York time zone are committed before any formula', () => {
  const { book } = loadProduct(GS);
  assert.equal(book.locale, 'en_US');
  assert.equal(book.timeZone, 'America/New_York');
  const ev = book.events;
  assert.ok(ev.indexOf('locale') < ev.indexOf('flush') && ev.indexOf('flush') < ev.indexOf('formula'));
});

test('dates are Sheets serials (no JS Date objects)', () => {
  const { book } = loadProduct(GS);
  assert.equal(book.dateObjects, 0);
  assert.equal(book.get('Income', 'A2'), serial(2027, 1, 15));
});

test('8 tabs as promised in the listing', () => {
  const { book } = loadProduct(GS);
  assert.deepEqual(book.order.map((s) => s.name), ['START HERE', 'Dashboard', 'Income', 'Expenses', 'Mileage',
    'Schedule C Summary', 'Quarterly Taxes', 'Settings']);
  assert.match(LISTING, /8 tabs: Start Here, Dashboard, Income, Expenses, Mileage, Schedule C Summary, Quarterly Taxes, Settings/);
});

test('2027 due dates: Apr 15, Jun 15, Sep 15, 2027 and Jan 18, 2028 — all business days', () => {
  const { book } = loadProduct(GS);
  const due = ['Q1_DUE', 'Q2_DUE', 'Q3_DUE', 'Q4_DUE'].map((n) => parts(book.named(n)));
  assert.deepEqual(due.map((d) => [d.y, d.m, d.d]), [[2027, 4, 15], [2027, 6, 15], [2027, 9, 15], [2028, 1, 18]]);
  for (const d of due) assert.ok(d.weekday >= 1 && d.weekday <= 5, JSON.stringify(d));
});

test('Jan 15, 2028 is a Saturday and Jan 17, 2028 is MLK Day (3rd Monday) → Jan 18', () => {
  assert.equal(parts(serial(2028, 1, 15)).weekday, 6);
  const mondays = [];
  for (let d = 1; d <= 31; d++) if (parts(serial(2028, 1, d)).weekday === 1) mondays.push(d);
  assert.equal(mondays[2], 17);
});

test('Q4 2026 payment Jan 15, 2027 falls on a Friday (no shift), as stated in START HERE', () => {
  assert.equal(parts(serial(2027, 1, 15)).weekday, 5);
  const { book } = loadProduct(GS);
  assert.match(book.text('START HERE'), /Jan 15, 2027 — Q4 2026 estimated payment/);
});

test('quarter income periods follow Form 1040-ES (Jan–Mar, Apr–May, Jun–Aug, Sep–Dec)', () => {
  const { book } = loadProduct(GS);
  assert.deepEqual(['Q1', 'Q2', 'Q3', 'Q4'].map((q) => book.get('Quarterly Taxes', 'B' + qrow(book, q))),
    ['Jan 1 – Mar 31', 'Apr 1 – May 31', 'Jun 1 – Aug 31', 'Sep 1 – Dec 31']);
});

test('2027 Social Security wage base default is $192,300', () => {
  const { book } = loadProduct(GS);
  assert.equal(book.named('SS_BASE'), 192300);
  assert.equal(book.named('TAX_YEAR'), 2027);
});

// ---------------------------------------------------------------- sample data = LISTING table
test('sample data reproduces the expected values in LISTING.md (today = Dec 23, 2026)', () => {
  const { book } = loadProduct(GS, { today: serial(2026, 12, 23) });
  assert.equal(line(book, '1'), 21700);
  assert.equal(line(book, '2'), 200);
  assert.equal(line(book, '6'), 500);
  assert.equal(line(book, '7'), 22000);
  assert.ok(near(line(book, '9'), 127.68));
  assert.equal(line(book, '24b'), 43);
  assert.ok(near(line(book, '28'), 4206.67));
  assert.ok(near(line(book, '31'), 17793.33));
  assert.equal(Math.round(book.named('SE_TAX')), 7347);
  assert.equal(Math.round(book.named('INCOME_TAX')), 5799);
  assert.equal(book.named('REQUIRED_ANNUAL'), 6200);
  assert.equal(book.named('FED_Q'), 1550);
  assert.equal(book.named('STATE_TAX') / 4, 520);
  assert.equal(Math.round(book.named('SET_ASIDE') * 100), 29);
  assert.deepEqual(parts(kpi(book, 'Next estimated payment due')).m, 4);
  assert.equal(kpi(book, 'Next payment amount (federal + state)'), 2070);
});

test('START HERE sample-removal ranges match the sample size', () => {
  const { book } = loadProduct(GS);
  assert.match(book.text('START HERE'), /Income A2:F12, Expenses A2:F17 and Mileage A2:D6/);
  assert.ok(book.sheet('Income').get(12, 1) && !book.sheet('Income').get(13, 1));
  assert.ok(book.sheet('Expenses').get(17, 1) && !book.sheet('Expenses').get(18, 1));
  assert.ok(book.sheet('Mileage').get(6, 1) && !book.sheet('Mileage').get(7, 1));
});

// ---------------------------------------------------------------- self-employment tax
test('SE tax: zero, negative and below the $400 net-earnings floor → 0', () => {
  for (const p of [0, -5000, 433]) assert.equal(est({ PROJ_INPUT: p }).named('SE_TAX'), 0, String(p));
});

test('SE tax: just above the $400 floor (profit $434 → NE $400.80)', () => {
  assert.ok(near(est({ PROJ_INPUT: 434 }).named('SE_TAX'), seTax(434)));
  assert.ok(near(seTax(434), 61.32));
});

test('SE tax: 15.3% on 92.35% of profit for typical profit ($52,000 → $7,347.37)', () => {
  assert.ok(near(est({ PROJ_INPUT: 52000 }).named('SE_TAX'), 7347.37));
});

test('SE tax: Social Security part stops at the 2027 wage base ($250,000 → $30,540.575)', () => {
  const v = est({ PROJ_INPUT: 250000 }).named('SE_TAX');
  assert.ok(near(v, 192300 * 0.124 + 250000 * 0.9235 * 0.029), String(v));
  assert.ok(near(v, 30540.575));
});

test('SE tax: wage base is editable (2026 = $184,500)', () => {
  const book = est({ PROJ_INPUT: 250000 });
  book.setNamed('SS_BASE', 184500);
  assert.ok(near(book.named('SE_TAX'), seTax(250000, 184500)));
});

test('[lacuna] Additional Medicare Tax 0.9% above $200k (single) / $250k (MFJ) / $125k (MFS)', {
  todo: 'Não calculado. Lucro de US$ 250.000 (single) deixa de fora ~US$ 277,88. Usar FILING_STATUS para o limite ' +
    'e incluir no total federal, ou avisar no START HERE/anúncio.',
}, () => {
  const book = est({ PROJ_INPUT: 250000, FED_RATE: 0.24 });
  const expected = book.named('SE_TAX') + book.named('INCOME_TAX') + (250000 * 0.9235 - 200000) * 0.009;
  assert.ok(near(book.named('TOTAL_FED'), expected, 1));
});

test('[lacuna] W-2 Social Security wages should reduce the SE wage base (Schedule SE)', {
  todo: 'Sem campo de salário W-2: quem tem emprego e negócio paga SS em dobro na estimativa. Adicionar input ' +
    '"W-2 Social Security wages" e usar MAX(0, SS_BASE - W2) na fórmula.',
}, () => {
  const { book } = loadProduct(GS);
  assert.ok(book.names.W2_SS_WAGES, 'named range W2_SS_WAGES');
});

// ---------------------------------------------------------------- income tax and totals
test('income tax = (profit − half of SE tax) × rate; negative profit → 0', () => {
  const b = est({ PROJ_INPUT: 52000, FED_RATE: 0.22 });
  assert.ok(near(b.named('INCOME_TAX'), (52000 - seTax(52000) / 2) * 0.22));
  assert.equal(est({ PROJ_INPUT: -1000 }).named('INCOME_TAX'), 0);
});

test('projection blank → uses net profit recorded so far', () => {
  const b = fresh({ income: [{ amount: 10000 }] });
  assert.equal(b.named('PROJ_PROFIT'), 10000);
  assert.ok(near(b.named('SE_TAX'), seTax(10000)));
});

test('state tax and set-aside percentage; zero/negative profit → 0%', () => {
  const b = est({ PROJ_INPUT: 52000, STATE_RATE: 0.05 });
  assert.equal(b.named('STATE_TAX'), 2600);
  assert.ok(near(b.named('SET_ASIDE'), (b.named('TOTAL_FED') + 2600) / 52000, 1e-6));
  assert.equal(est({ PROJ_INPUT: 0 }).named('SET_ASIDE'), 0);
  assert.equal(est({ PROJ_INPUT: -500 }).named('SET_ASIDE'), 0);
});

// ---------------------------------------------------------------- safe harbor (Form 1040-ES)
test('no prior-year tax → required = 90% of this year', () => {
  const b = est({ PROJ_INPUT: 52000 });
  assert.equal(b.named('SAFE_HARBOR'), '—');
  assert.ok(near(b.named('REQUIRED_ANNUAL'), 0.9 * b.named('TOTAL_FED')));
});

test('AGI exactly $150,000 → 100% of prior tax; $150,001 → 110%', () => {
  assert.equal(est({ PROJ_INPUT: 52000, PRIOR_TAX: 10000, PRIOR_AGI: 150000 }).named('SAFE_HARBOR'), 10000);
  assert.ok(near(est({ PROJ_INPUT: 52000, PRIOR_TAX: 10000, PRIOR_AGI: 150001 }).named('SAFE_HARBOR'), 11000));
});

test('married filing separately uses the $75,000 AGI line', () => {
  const base = { PROJ_INPUT: 52000, PRIOR_TAX: 10000, FILING_STATUS: 'Married filing separately' };
  assert.equal(est({ ...base, PRIOR_AGI: 75000 }).named('SAFE_HARBOR'), 10000);
  assert.ok(near(est({ ...base, PRIOR_AGI: 75001 }).named('SAFE_HARBOR'), 11000));
  assert.equal(est({ ...base, FILING_STATUS: 'Single', PRIOR_AGI: 75001 }).named('SAFE_HARBOR'), 10000);
});

test('required annual = smaller of 90% current or prior-year safe harbor', () => {
  const b = est({ PROJ_INPUT: 52000, PRIOR_TAX: 20000, PRIOR_AGI: 90000 });
  assert.ok(near(b.named('REQUIRED_ANNUAL'), 0.9 * b.named('TOTAL_FED')));
});

test('prior-year tax of $0 → no estimated payments required; quarters show "Not needed"', () => {
  const b = est({ PROJ_INPUT: 52000, PRIOR_TAX: 0, PRIOR_AGI: 30000 });
  assert.equal(b.named('REQUIRED_ANNUAL'), 0);
  assert.equal(b.named('FED_Q'), 0);
  assert.equal(status(b, 'Q1'), 'Not needed');
});

test('"Do you need estimated payments?" agrees with the $0 prior-year safe harbor', () => {
  const b = est({ PROJ_INPUT: 52000, PRIOR_TAX: 0, PRIOR_AGI: 30000 });
  const r = b.findRow('Quarterly Taxes', 'A', (v) => v === 'Do you need estimated payments?');
  assert.match(b.get('Quarterly Taxes', 'B' + r), /^Probably not/);
});

test('withholding larger than the requirement → nothing left to pay', () => {
  const b = est({ PROJ_INPUT: 52000, WITHHOLDING: 20000 });
  assert.equal(b.named('REMAINING'), 0);
  assert.equal(b.named('FED_Q'), 0);
});

test('W-2 withholding paired with OTHER_FED_TAX does not understate business estimates or distort set-aside %', () => {
  const b = est({ PROJ_INPUT: 52000, OTHER_FED_TAX: 8000, WITHHOLDING: 8000, STATE_RATE: 0.04 });
  const bizFed = b.named('SE_TAX') + b.named('INCOME_TAX');
  assert.ok(near(b.named('TOTAL_FED'), bizFed + 8000, 0.01));
  assert.ok(near(b.named('REMAINING'), 0.9 * (bizFed + 8000) - 8000, 0.05));
  assert.ok(near(b.named('SET_ASIDE'), (bizFed + 52000 * 0.04) / 52000, 1e-6));
});

// ---------------------------------------------------------------- payment status and dashboard
test('status: Upcoming → Due in N days → Due today → Overdue', () => {
  const at = (y, m, d) => status(est({ PROJ_INPUT: 52000 }, { today: serial(y, m, d) }), 'Q1');
  assert.equal(at(2027, 2, 1), 'Upcoming');
  assert.equal(at(2027, 3, 20), 'Due in 26 days');
  assert.equal(at(2027, 4, 15), 'Due today');
  assert.equal(at(2027, 4, 16), 'Overdue');
});

test('status: Paid when federal paid ≥ suggested; Partially paid otherwise', () => {
  const b = est({ PROJ_INPUT: 52000 });
  const r = qrow(b, 'Q1');
  b.set('Quarterly Taxes', 'F' + r, b.get('Quarterly Taxes', 'D' + r));
  assert.equal(status(b, 'Q1'), 'Paid');
  b.set('Quarterly Taxes', 'F' + r, 1000);
  assert.equal(status(b, 'Q1'), 'Partially paid');
});

test('dashboard next payment skips paid quarters and shows "—" when all are paid', () => {
  const b = est({ PROJ_INPUT: 52000, STATE_RATE: 0.04 }, { today: serial(2027, 3, 1) });
  assert.deepEqual(parts(kpi(b, 'Next estimated payment due')).m, 4);
  b.set('Quarterly Taxes', 'F' + qrow(b, 'Q1'), 99999);
  assert.deepEqual(parts(kpi(b, 'Next estimated payment due')).m, 6);
  assert.ok(near(kpi(b, 'Next payment amount (federal + state)'), b.named('FED_Q') + 52000 * 0.04 / 4));
  for (const q of ['Q2', 'Q3', 'Q4']) b.set('Quarterly Taxes', 'F' + qrow(b, q), 99999);
  assert.equal(kpi(b, 'Next estimated payment due'), '—');
  assert.equal(kpi(b, 'Next payment amount (federal + state)'), '');
});

test('"Federal paid" = 0 keeps the unpaid quarter visible on the dashboard', () => {
  const b = est({ PROJ_INPUT: 52000 }, { today: serial(2027, 3, 20) });
  b.set('Quarterly Taxes', 'F' + qrow(b, 'Q1'), 0);
  assert.equal(status(b, 'Q1'), 'Due in 26 days');
  assert.deepEqual(parts(kpi(b, 'Next estimated payment due')).m, 4);
});

test('a partially paid quarter stays on the dashboard showing the remaining amount due', () => {
  const b = est({ PROJ_INPUT: 52000, STATE_RATE: 0.04 }, { today: serial(2027, 3, 20) });
  b.set('Quarterly Taxes', 'F' + qrow(b, 'Q1'), 100);
  assert.equal(status(b, 'Q1'), 'Partially paid');
  assert.deepEqual(parts(kpi(b, 'Next estimated payment due')).m, 4);
  assert.ok(near(kpi(b, 'Next payment amount (federal + state)'), b.named('FED_Q') - 100 + 52000 * 0.04 / 4));
});

test('expected federal balance under $1,000 sets required annual & quarters to 0 ("Not needed")', () => {
  const b = est({ PROJ_INPUT: 5000, WITHHOLDING: 500 }, { today: serial(2027, 3, 20) });
  const r = b.findRow('Quarterly Taxes', 'A', (v) => v === 'Do you need estimated payments?');
  assert.match(b.get('Quarterly Taxes', 'B' + r), /^Probably not/);
  assert.equal(b.named('REQUIRED_ANNUAL'), 0);
  assert.equal(b.named('FED_Q'), 0);
  assert.equal(status(b, 'Q1'), 'Not needed');
  assert.equal(kpi(b, 'Next estimated payment due'), '—');
});

test('dashboard monthly profit adds up to Schedule C line 29 (COGS sits in the Expenses column)', () => {
  const b = fresh({
    income: [{ amount: 5000 }, { amount: 800, type: 'Other business income', date: [2027, 7, 1] }],
    expenses: [{ amount: 1200, category: 'COGS – Cost of goods sold (Part III)' },
      { amount: 300, category: 'Line 22 – Supplies', date: [2027, 7, 2] }],
  });
  let profit = 0;
  let expenses = 0;
  for (let r = 16; r <= 27; r++) {
    profit += b.get('Dashboard', 'D' + r);
    expenses += b.get('Dashboard', 'C' + r);
  }
  assert.equal(profit, line(b, '29'));
  assert.equal(expenses, 1500);
  assert.equal(b.named('TOTAL_EXPENSES'), 300);
});

test('[UX] rows with blank category / income type count on the dashboard but not on Schedule C', {
  todo: 'Despesa sem categoria (G = D) e receita sem tipo entram no gráfico mensal, mas o Schedule C ignora. ' +
    'Marcar a linha como "Pick a category" ou excluir do painel.',
}, () => {
  const b = fresh({ income: [{ amount: 1000, type: '' }], expenses: [{ amount: 400, category: '' }] });
  assert.equal(line(b, '7'), 0);
  assert.equal(line(b, '28'), 0);
  assert.equal(b.get('Dashboard', 'B18'), 0);
  assert.equal(b.get('Dashboard', 'C18'), 0);
});

test('an overdue unpaid quarter stays visible on the dashboard', () => {
  const b = est({ PROJ_INPUT: 52000 }, { today: serial(2027, 4, 16) });
  assert.deepEqual(parts(kpi(b, 'Next estimated payment due')).m, 4);
  assert.equal(kpi(b, 'Days until next payment'), -1);
});

test('[borda] state-only estimated payments have no "State paid" column to clear status', {
  todo: 'Quando o federal devido é $0 (ex.: safe harbor $0 ou retenção) mas o estadual > $0, Status fica preso em ' +
    '"Upcoming"/"Overdue" pois não existe coluna State paid.',
}, () => {
  const { book } = loadProduct(GS);
  const hdrRow = qrow(book, 'Q1') - 1;
  const headers = Array.from({ length: 10 }, (_, i) => book.get('Quarterly Taxes', String.fromCharCode(65 + i) + hdrRow));
  assert.ok(headers.some((h) => /state paid/i.test(String(h || ''))));
});

// ---------------------------------------------------------------- Schedule C mechanics
test('tax-year filter: Dec 31, 2026 and Jan 1, 2028 are excluded from Schedule C', () => {
  const b = fresh({
    income: [{ amount: 3000, date: [2026, 12, 31] }, { amount: 1000, date: [2027, 1, 1] },
      { amount: 500, date: [2027, 12, 31] }, { amount: 700, date: [2028, 1, 1] }],
  });
  assert.equal(line(b, '1'), 1500);
  assert.equal(b.get('Income', 'G2'), 'No – other year');
  assert.equal(b.get('Income', 'G3'), 'Yes');
});

test('returns & allowances reduce line 3 and the monthly dashboard income', () => {
  const b = fresh({ income: [{ amount: 5000 }, { amount: 300, type: RETURNS }] });
  assert.equal(line(b, '3'), 4700);
  const r = b.findRow('Dashboard', 'A', (v) => v === 'Mar');
  assert.equal(b.get('Dashboard', 'B' + r), 4700);
});

test('business meals at 50%, not-deductible at 0', () => {
  const b = fresh({ expenses: [{ amount: 87, category: MEALS }, { amount: 120, category: NOT_DED }] });
  assert.equal(b.get('Expenses', 'G2'), 43.5);
  assert.equal(b.get('Expenses', 'G3'), 0);
  assert.equal(line(b, '28'), 43.5);
});

test('"Not deductible / personal (for reference)" row sums original Expense amounts ($120)', () => {
  const b = fresh({ expenses: [{ amount: 120, category: NOT_DED }] });
  const r = b.findRow('Schedule C Summary', 'B', (v) => v === 'Not deductible / personal (for reference only)');
  assert.equal(b.get('Schedule C Summary', 'C' + r), 120);
});

test('mileage: Jan–Jun uses the first rate and Jul–Dec the second; other years excluded', () => {
  const b = fresh({
    miles: [{ date: [2027, 6, 30], miles: 100 }, { date: [2027, 7, 1], miles: 100 },
      { date: [2026, 12, 31], miles: 100 }],
  });
  b.setNamed('MILEAGE_H1', 0.7);
  b.setNamed('MILEAGE_H2', 0.8);
  assert.equal(b.get('Mileage', 'E2'), 70);
  assert.equal(b.get('Mileage', 'E3'), 80);
  assert.equal(line(b, '9'), 150);
});

test('home office simplified: $5/sq ft capped at 300 sq ft and limited to profit; loss → 0', () => {
  const b = fresh({ income: [{ amount: 10000 }], inputs: {} });
  b.setNamed('HOME_SQFT', 400);
  assert.equal(line(b, '30'), 1500);
  const small = fresh({ income: [{ amount: 1000 }] });
  small.setNamed('HOME_SQFT', 300);
  assert.equal(line(small, '30'), 1000);
  const loss = fresh({ expenses: [{ amount: 500, category: 'Line 22 – Supplies' }] });
  loss.setNamed('HOME_SQFT', 200);
  assert.equal(line(loss, '30'), 0);
  assert.equal(line(loss, '31'), -500);
});

// ---------------------------------------------------------------- copy, claims and settings
test('disclaimer: planning tool, not tax advice, in START HERE and in the listing', () => {
  const { book } = loadProduct(GS);
  assert.match(book.text('START HERE'), /not tax or legal advice/);
  assert.match(LISTING, /not tax or legal advice/);
});

test('listing makes no guarantee/accuracy promises', () => {
  const desc = LISTING.split('**Descrição:**')[1].split('**Configuração:**')[0];
  assert.doesNotMatch(desc, /guarantee|guaranteed|100% accurate|IRS[- ]approved|CPA[- ]approved|penalty[- ]proof/i);
});

test('Settings and START HERE tell 2026 users to update the Social Security wage base ($184,500)', () => {
  const { book } = loadProduct(GS);
  assert.match(JSON.stringify([...book.sheet('Settings').cells.values()]), /184,500/);
  assert.match(book.text('START HERE'), /184,500/);
});

test('START HERE and listing avoid "Penalty-safe" wording (no guarantee implied)', () => {
  const { book } = loadProduct(GS);
  assert.doesNotMatch(book.text('START HERE'), /penalty-safe/i);
  assert.doesNotMatch(LISTING, /penalty-safe/i);
});

test('[dado oficial pendente] 2027 IRS mileage rate not published yet — default is the Jul–Dec 2026 rate', () => {
  const { book } = loadProduct(GS);
  assert.equal(book.named('MILEAGE_H1'), 0.76);
  assert.equal(book.named('MILEAGE_H2'), 0.76);
});
