// Builds or updates the "2027 Quarterly Tax Estimator & Self-Employed Tax Tracker" Google Sheet.
// Run buildTracker() from a STANDALONE project at script.google.com so the delivered sheet has no bound script.
// Run updateExistingSheet() to apply script updates to the already-shared sheet without changing its /copy link.

const CFG = {
  title: '2027 Quarterly Tax Estimator & Self-Employed Tax Tracker',
  existingSheetId: '13Q0qfiYwz6dsnCTMEwY1NwCTatIAilQNMij43eITZU4',
  taxYear: 2027,
  ssWageBase: 192300, // SSA contribution and benefit base for 2027
  mileageRate: 0.76, // latest IRS rate (Jul–Dec 2026); 2027 rate not published yet
  dueDates: [
    [2027, 4, 15],
    [2027, 6, 15],
    [2027, 9, 15],
    [2028, 1, 18], // Jan 15, 2028 is a Saturday and Jan 17 is MLK Day
  ],
  incomeRows: 1000,
  expenseRows: 2000,
  mileageRows: 1000,
};

const COLORS = {
  header: '#1f4d3a',
  headerText: '#ffffff',
  input: '#fff8e1',
  calc: '#edf5f0',
  title: '#1f4d3a',
};

const INCOME_TYPES = [
  'Gross receipts (sales / services)',
  'Returns & allowances (enter as positive)',
  'Other business income',
];
const FORM_1099 = ['—', '1099-NEC', '1099-K', '1099-MISC'];
const CATEGORIES = [
  'COGS – Cost of goods sold (Part III)',
  'Line 8 – Advertising',
  'Line 9 – Car & truck (actual expenses)',
  'Line 10 – Commissions & fees',
  'Line 11 – Contract labor',
  'Line 13 – Depreciation & Section 179',
  'Line 15 – Insurance (not health)',
  'Line 16b – Interest (other)',
  'Line 17 – Legal & professional services',
  'Line 18 – Office expense',
  'Line 20a – Rent: vehicles & equipment',
  'Line 20b – Rent: other business property',
  'Line 21 – Repairs & maintenance',
  'Line 22 – Supplies',
  'Line 23 – Taxes & licenses',
  'Line 24a – Travel',
  'Line 24b – Business meals (50%)',
  'Line 25 – Utilities',
  'Line 26 – Wages',
  'Line 27a – Other expenses (software, subscriptions, fees)',
  'Not deductible / personal',
];
const COGS = CATEGORIES[0];
const MEALS = 'Line 24b – Business meals (50%)';
const NOT_DEDUCTIBLE = 'Not deductible / personal';
const CAR = 'Line 9 – Car & truck (actual expenses)';
const FILING_STATUSES = ['Single', 'Married filing jointly', 'Married filing separately', 'Head of household'];

function buildTracker() {
  const ss = SpreadsheetApp.create(CFG.title);
  populateWorkbook_(ss, false);
  Logger.log('Done: ' + ss.getUrl());
}

// Rebuilds every tab in the already-shared master sheet so the /copy link in the delivery PDF stays the same.
function updateExistingSheet() {
  const ss = SpreadsheetApp.openById(CFG.existingSheetId);
  ss.rename(CFG.title);
  populateWorkbook_(ss, true);
  Logger.log('Updated: ' + ss.getUrl());
}

function populateWorkbook_(ss, resetExisting) {
  // Copies inherit the file locale; a Brazilian account would otherwise ship pt_BR dates and decimals.
  ss.setSpreadsheetLocale('en_US');
  ss.setSpreadsheetTimeZone('America/New_York');
  // Comma-delimited formulas fail to parse unless the en_US locale is committed first.
  SpreadsheetApp.flush();

  const names = ['START HERE', 'Dashboard', 'Income', 'Expenses', 'Mileage', 'Schedule C Summary',
    'Quarterly Taxes', 'Settings'];
  const tabs = resetExisting ? resetSheets_(ss, names) : createSheets_(ss, names);
  const [start, dash, inc, exp, mil, sch, qt, set] = tabs;

  // Named ranges must exist before formulas that use them.
  buildSettings_(ss, set);
  buildIncome_(inc);
  buildExpenses_(exp);
  buildMileage_(mil);
  buildScheduleC_(ss, sch);
  const q = buildQuarterly_(ss, qt);
  buildStart_(start);
  loadSampleData_(inc, exp, mil, qt);
  // Charts infer series from existing values, so build the dashboard after the sample data.
  SpreadsheetApp.flush();
  buildDashboard_(dash, q);

  ss.setActiveSheet(start);
}

function createSheets_(ss, names) {
  const out = [ss.getSheets()[0].setName(names[0])];
  for (let i = 1; i < names.length; i++) out.push(ss.insertSheet(names[i]));
  return out;
}

function resetSheets_(ss, names) {
  ss.getNamedRanges().forEach((nr) => nr.remove());
  const out = names.map((name) => {
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    sh.getCharts().forEach((c) => sh.removeChart(c));
    sh.getProtections(SpreadsheetApp.ProtectionType.RANGE).forEach((p) => p.remove());
    sh.clear();
    sh.clearNotes();
    sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).clearDataValidations();
    sh.setFrozenRows(0);
    sh.setHiddenGridlines(false);
    return sh;
  });
  ss.getSheets().forEach((sh) => {
    if (!names.includes(sh.getName())) ss.deleteSheet(sh);
  });
  out.forEach((sh, i) => {
    ss.setActiveSheet(sh);
    ss.moveActiveSheet(i + 1);
  });
  SpreadsheetApp.flush();
  return out;
}

function buildSettings_(ss, sh) {
  title_(sh, 'Settings', 16);
  const rows = [
    ['Your business name', '', '', 'BUSINESS_NAME'],
    ['Tax year tracked', CFG.taxYear, 'Only entries dated in this year are counted.', 'TAX_YEAR'],
    ['Standard mileage rate — Jan to Jun', CFG.mileageRate,
      'The IRS usually announces the new-year rate in December. Update both rows when it is published. ' +
      'For 2026: 0.725 (Jan–Jun) and 0.76 (Jul–Dec).', 'MILEAGE_H1'],
    ['Standard mileage rate — Jul to Dec', CFG.mileageRate, 'Same as above unless the IRS changes it mid-year.',
      'MILEAGE_H2'],
    ['Social Security wage base', CFG.ssWageBase,
      '2027: $192,300 (SSA). For tax year 2026, enter $184,500. Self-employment Social Security tax (12.4%) ' +
      'stops above this amount.', 'SS_BASE'],
    ['Home office square feet (simplified method)', 0,
      '$5 per sq ft, up to 300 sq ft. Leave 0 if you do not use part of your home regularly and exclusively ' +
      'for business.', 'HOME_SQFT'],
    ['Q1 estimated payment due', dateSerial_(...CFG.dueDates[0]), 'Income earned Jan 1 – Mar 31.', 'Q1_DUE'],
    ['Q2 estimated payment due', dateSerial_(...CFG.dueDates[1]), 'Income earned Apr 1 – May 31.', 'Q2_DUE'],
    ['Q3 estimated payment due', dateSerial_(...CFG.dueDates[2]), 'Income earned Jun 1 – Aug 31.', 'Q3_DUE'],
    ['Q4 estimated payment due', dateSerial_(...CFG.dueDates[3]),
      'Income earned Sep 1 – Dec 31. For tax year 2026 use: Apr 15, Jun 15, Sep 15, 2026 and Jan 15, 2027.',
      'Q4_DUE'],
  ];
  rows.forEach((row, i) => {
    const r = 3 + i;
    sh.getRange(r, 1, 1, 3).setValues([row.slice(0, 3)]);
    ss.setNamedRange(row[3], sh.getRange(r, 2));
  });
  const n = rows.length;
  sh.getRange(3, 1, n, 1).setFontWeight('bold');
  sh.getRange(3, 2, n, 1).setBackground(COLORS.input);
  sh.getRange(3, 3, n, 1).setFontColor('#555555').setWrap(true);
  sh.getRange('B5:B6').setNumberFormat('$0.000');
  sh.getRange('B7').setNumberFormat('$#,##0');
  sh.getRange('B9:B12').setNumberFormat('mmm d, yyyy');
  sh.setColumnWidth(1, 300);
  sh.setColumnWidth(2, 140);
  sh.setColumnWidth(3, 600);
}

function buildIncome_(sh) {
  header_(sh, ['Date', 'Client / source', 'Description', 'Amount', 'Income type', 'Reported on a 1099?',
    'In tax year?']);
  const n = CFG.incomeRows;
  ensureRows_(sh, n + 1);
  sh.getRange(2, 1, n, 6).setBackground(COLORS.input);
  sh.getRange(2, 7, n, 1).setBackground(COLORS.calc);
  fillFormulas_(sh, 7, n, (r) => `=IF(A${r}="","",IF(YEAR(A${r})=TAX_YEAR,"Yes","No – other year"))`);
  dateValidation_(sh.getRange(2, 1, n, 1));
  sh.getRange(2, 4, n, 1).setNumberFormat('$#,##0.00');
  listValidation_(sh.getRange(2, 5, n, 1), INCOME_TYPES);
  listValidation_(sh.getRange(2, 6, n, 1), FORM_1099);
  [120, 200, 240, 120, 280, 150, 130].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  protectCalc_(sh.getRange(2, 7, n, 1));
}

function buildExpenses_(sh) {
  header_(sh, ['Date', 'Vendor', 'Description', 'Amount', 'Schedule C category', 'Receipt saved?',
    'Deductible amount', 'In tax year?']);
  const n = CFG.expenseRows;
  ensureRows_(sh, n + 1);
  sh.getRange(2, 1, n, 6).setBackground(COLORS.input);
  sh.getRange(2, 7, n, 2).setBackground(COLORS.calc);
  fillFormulas_(sh, 7, n, (r) =>
    `=IF(D${r}="","",IF(E${r}="${NOT_DEDUCTIBLE}",0,IF(E${r}="${MEALS}",ROUND(D${r}*0.5,2),D${r})))`);
  fillFormulas_(sh, 8, n, (r) => `=IF(A${r}="","",IF(YEAR(A${r})=TAX_YEAR,"Yes","No – other year"))`);
  dateValidation_(sh.getRange(2, 1, n, 1));
  sh.getRange(2, 4, n, 1).setNumberFormat('$#,##0.00');
  sh.getRange(2, 7, n, 1).setNumberFormat('$#,##0.00');
  listValidation_(sh.getRange(2, 5, n, 1), CATEGORIES);
  sh.getRange(2, 6, n, 1).insertCheckboxes();
  [120, 180, 240, 110, 340, 120, 140, 130].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  protectCalc_(sh.getRange(2, 7, n, 2));
}

function buildMileage_(sh) {
  header_(sh, ['Date', 'Destination', 'Business purpose', 'Miles', 'Deduction', 'In tax year?']);
  const n = CFG.mileageRows;
  ensureRows_(sh, n + 1);
  sh.getRange(2, 1, n, 4).setBackground(COLORS.input);
  sh.getRange(2, 5, n, 2).setBackground(COLORS.calc);
  fillFormulas_(sh, 5, n, (r) =>
    `=IF(D${r}="","",ROUND(D${r}*IF(MONTH(A${r})<=6,MILEAGE_H1,MILEAGE_H2),2))`);
  fillFormulas_(sh, 6, n, (r) => `=IF(A${r}="","",IF(YEAR(A${r})=TAX_YEAR,"Yes","No – other year"))`);
  dateValidation_(sh.getRange(2, 1, n, 1));
  sh.getRange(2, 4, n, 1).setNumberFormat('#,##0.0')
    .setDataValidation(SpreadsheetApp.newDataValidation().requireNumberGreaterThanOrEqualTo(0)
      .setAllowInvalid(false).build());
  sh.getRange(2, 5, n, 1).setNumberFormat('$#,##0.00');
  [120, 220, 300, 90, 120, 130].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  protectCalc_(sh.getRange(2, 5, n, 2));
}

function buildScheduleC_(ss, sh) {
  title_(sh, 'Schedule C Summary', 16);
  sh.getRange('A2').setFormula('="Tax year "&TAX_YEAR&" · line numbers follow IRS Schedule C (Form 1040)"')
    .setFontColor('#555555');
  sh.getRange(3, 1, 1, 3).setValues([['Line', 'Description', 'Amount']]);
  styleHeader_(sh.getRange(3, 1, 1, 3));
  sh.setFrozenRows(3);

  const yr = (s) => `${s}!$A:$A,">="&DATE(TAX_YEAR,1,1),${s}!$A:$A,"<"&DATE(TAX_YEAR+1,1,1)`;
  const inc = (type) => `=SUMIFS(Income!$D:$D,Income!$E:$E,"${type}",${yr('Income')})`;
  const exp = (cat) => `SUMIFS(Expenses!$G:$G,Expenses!$E:$E,"${cat}",${yr('Expenses')})`;
  const at = {};
  let r = 4;
  const add = (line, label, formula, style) => {
    sh.getRange(r, 1, 1, 2).setValues([[line, label]]);
    if (line) at[line] = r;
    if (formula) sh.getRange(r, 3).setFormula(formula);
    if (style === 'section') {
      sh.getRange(r, 1, 1, 3).setFontWeight('bold').setFontColor(COLORS.title).setBackground('#f3f3f3');
    }
    if (style === 'total') sh.getRange(r, 1, 1, 3).setFontWeight('bold').setBackground(COLORS.calc);
    r++;
  };

  add('', 'PART I — INCOME', null, 'section');
  add('1', 'Gross receipts or sales', inc(INCOME_TYPES[0]));
  add('2', 'Returns and allowances', inc(INCOME_TYPES[1]));
  add('3', 'Line 1 minus line 2', `=C${at['1']}-C${at['2']}`);
  add('4', 'Cost of goods sold (Part III)', '=' + exp(COGS));
  add('5', 'Gross profit', `=C${at['3']}-C${at['4']}`);
  add('6', 'Other business income', inc(INCOME_TYPES[2]));
  add('7', 'Gross income', `=C${at['5']}+C${at['6']}`, 'total');
  add('', '', null);
  add('', 'PART II — EXPENSES', null, 'section');

  const first = r;
  CATEGORIES.filter((c) => c !== COGS && c !== NOT_DEDUCTIBLE).forEach((cat) => {
    const m = cat.match(/^Line (\S+) – (.+)$/);
    if (cat === CAR) {
      add(m[1], 'Car & truck expenses (actual expenses + mileage log)',
        `=${exp(cat)}+SUMIFS(Mileage!$E:$E,${yr('Mileage')})`);
    } else {
      add(m[1], m[2], '=' + exp(cat));
    }
  });
  const last = r - 1;

  add('28', 'Total expenses', `=SUM(C${first}:C${last})`, 'total');
  add('29', 'Tentative profit (loss)', `=C${at['7']}-C${at['28']}`);
  add('30', 'Business use of home — simplified method', `=MAX(0,MIN(MIN(HOME_SQFT,300)*5,C${at['29']}))`);
  add('31', 'Net profit (loss)', `=C${at['29']}-C${at['30']}`, 'total');
  add('', '', null);
  add('', 'Not deductible / personal (for reference only)',
    `=SUMIFS(Expenses!$D:$D,Expenses!$E:$E,"${NOT_DEDUCTIBLE}",${yr('Expenses')})`);

  sh.getRange(4, 3, r - 4, 1).setNumberFormat('$#,##0.00;($#,##0.00)');
  sh.getRange(4, 1, r - 4, 1).setHorizontalAlignment('center');
  sh.setColumnWidth(1, 70);
  sh.setColumnWidth(2, 380);
  sh.setColumnWidth(3, 150);

  ss.setNamedRange('GROSS_INCOME', sh.getRange(at['7'], 3));
  ss.setNamedRange('TOTAL_EXPENSES', sh.getRange(at['28'], 3));
  ss.setNamedRange('NET_PROFIT', sh.getRange(at['31'], 3));
}

function buildQuarterly_(ss, sh) {
  title_(sh, 'Quarterly Estimated Taxes', 16);
  sh.getRange('A2').setValue('Federal estimates use IRS Form 1040-ES logic: pay at least 90% of this year\'s ' +
    'tax or 100% of last year\'s (110% if last year\'s AGI was over $150,000) to help avoid an underpayment penalty.')
    .setFontColor('#555555').setWrap(true);
  sh.setRowHeight(2, 46);

  const inputs = [
    ['Filing status', 'Single', '', 'FILING_STATUS'],
    ['Projected net profit for the year (optional)', '',
      'Leave blank to use the net profit recorded so far. Enter a full-year projection for better estimates.',
      'PROJ_INPUT'],
    ['Estimated federal income tax rate on business profit', 0.12,
      'Your expected marginal or effective rate after deductions (many sole proprietors: 10–22%).', 'FED_RATE'],
    ['State income tax rate (optional)', 0, 'Leave 0 if your state has no income tax.', 'STATE_RATE'],
    ['Estimated federal tax on other income (W-2, spouse — optional)', 0,
      'Leave 0 if this business is your only income. If you enter W-2 withholding below, include the federal tax ' +
      'owed on that other income here so business payments are not understated.', 'OTHER_FED_TAX'],
    ['Expected W-2 / other federal withholding this year', 0,
      'Total federal tax withheld from a job or spouse\'s paycheck (pair with the tax on other income above).',
      'WITHHOLDING'],
    ['Last year\'s total federal tax (Form 1040 "total tax")', '',
      'Leave blank if you did not file last year.', 'PRIOR_TAX'],
    ['Last year\'s adjusted gross income (AGI)', '', 'Used only for the 110% safe-harbor rule.', 'PRIOR_AGI'],
  ];
  sh.getRange('A4').setValue('YOUR INPUTS').setFontWeight('bold').setFontColor(COLORS.title);
  inputs.forEach((row, i) => {
    const r = 5 + i;
    sh.getRange(r, 1, 1, 3).setValues([row.slice(0, 3)]);
    sh.getRange(r, 2).setBackground(COLORS.input);
    ss.setNamedRange(row[3], sh.getRange(r, 2));
  });
  listValidation_(sh.getRange('B5'), FILING_STATUSES);
  sh.getRange('B6').setNumberFormat('$#,##0');
  sh.getRange('B7:B8').setNumberFormat('0.0%');
  sh.getRange('B9:B12').setNumberFormat('$#,##0');

  const calcs = [
    ['Net profit recorded so far (Schedule C line 31)', '=NET_PROFIT', '$#,##0', ''],
    ['Net profit used for estimates', '=IF(PROJ_INPUT="",NET_PROFIT,PROJ_INPUT)', '$#,##0', 'PROJ_PROFIT'],
    ['Self-employment tax (Social Security + Medicare)',
      '=IF(MAX(0,PROJ_PROFIT)*0.9235<400,0,MIN(MAX(0,PROJ_PROFIT)*0.9235,SS_BASE)*0.124+' +
      'MAX(0,PROJ_PROFIT)*0.9235*0.029)', '$#,##0', 'SE_TAX'],
    ['Federal income tax on business profit', '=MAX(0,PROJ_PROFIT-SE_TAX/2)*FED_RATE', '$#,##0', 'INCOME_TAX'],
    ['Total estimated federal tax (business + other income)', '=SE_TAX+INCOME_TAX+N(OTHER_FED_TAX)', '$#,##0', 'TOTAL_FED'],
    ['Prior-year safe harbor (100% / 110%)',
      '=IF(PRIOR_TAX="","—",PRIOR_TAX*IF(N(PRIOR_AGI)>IF(FILING_STATUS="Married filing separately",75000,150000),' +
      '1.1,1))', '$#,##0', 'SAFE_HARBOR'],
    ['Required annual payments (safe-harbor estimate)',
      '=IF(TOTAL_FED-N(WITHHOLDING)<1000,0,IF(PRIOR_TAX="",0.9*TOTAL_FED,MIN(0.9*TOTAL_FED,SAFE_HARBOR)))',
      '$#,##0', 'REQUIRED_ANNUAL'],
    ['Still to pay through estimated payments', '=MAX(0,REQUIRED_ANNUAL-N(WITHHOLDING))', '$#,##0', 'REMAINING'],
    ['Federal payment per quarter', '=REMAINING/4', '$#,##0', 'FED_Q'],
    ['Estimated state income tax (annual)', '=MAX(0,PROJ_PROFIT)*STATE_RATE', '$#,##0', 'STATE_TAX'],
    ['Set aside from every business payment you receive',
      '=IF(PROJ_PROFIT<=0,0,(SE_TAX+INCOME_TAX+STATE_TAX)/PROJ_PROFIT)', '0%', 'SET_ASIDE'],
    ['Do you need estimated payments?',
      '=IF(TOTAL_FED-N(WITHHOLDING)<1000,"Probably not — expected federal balance under $1,000",' +
      'IF(REMAINING=0,"Probably not — covered by safe harbor or withholding","Yes — pay each quarter"))',
      '', ''],
  ];
  const calcHeader = 5 + inputs.length + 1; // row 14
  sh.getRange(calcHeader, 1).setValue('ESTIMATES').setFontWeight('bold').setFontColor(COLORS.title);
  const calcStart = calcHeader + 1; // row 15
  calcs.forEach((row, i) => {
    const r = calcStart + i;
    sh.getRange(r, 1).setValue(row[0]);
    const cell = sh.getRange(r, 2).setFormula(row[1]).setBackground(COLORS.calc);
    if (row[2]) cell.setNumberFormat(row[2]);
    if (row[3]) ss.setNamedRange(row[3], sh.getRange(r, 2));
  });
  sh.getRange(calcStart + calcs.length - 2, 1, 2, 2).setFontWeight('bold');

  const hdr = calcStart + calcs.length + 1;
  const headers = ['Payment', 'Income period', 'Due date', 'Suggested federal', 'Suggested state',
    'Federal paid', 'Date paid', 'Status'];
  sh.getRange(hdr, 1, 1, headers.length).setValues([headers]);
  styleHeader_(sh.getRange(hdr, 1, 1, headers.length));
  const periods = ['Jan 1 – Mar 31', 'Apr 1 – May 31', 'Jun 1 – Aug 31', 'Sep 1 – Dec 31'];
  const first = hdr + 1;
  periods.forEach((p, i) => {
    const r = first + i;
    sh.getRange(r, 1, 1, 2).setValues([[`Q${i + 1}`, p]]);
    sh.getRange(r, 3).setFormula(`=Q${i + 1}_DUE`);
    sh.getRange(r, 4).setFormula('=FED_Q');
    sh.getRange(r, 5).setFormula('=STATE_TAX/4');
    sh.getRange(r, 8).setFormula(
      `=IF(AND(D${r}=0,E${r}=0),"Not needed",` +
      `IF(AND(D${r}>0,N(F${r})>=D${r}),"Paid",` +
      `IF(N(F${r})>0,"Partially paid",` +
      `IF(TODAY()>C${r},"Overdue",` +
      `IF(TODAY()=C${r},"Due today",` +
      `IF(C${r}-TODAY()<=30,"Due in "&(C${r}-TODAY())&" days","Upcoming"))))))`);
  });
  sh.getRange(first, 1, 4, 5).setBackground(COLORS.calc);
  sh.getRange(first, 6, 4, 2).setBackground(COLORS.input);
  sh.getRange(first, 8, 4, 1).setBackground(COLORS.calc);
  sh.getRange(first, 3, 4, 1).setNumberFormat('mmm d, yyyy');
  sh.getRange(first, 4, 4, 3).setNumberFormat('$#,##0');
  dateValidation_(sh.getRange(first, 7, 4, 1));
  sh.getRange(first, 7, 4, 1).setNumberFormat('mmm d, yyyy');
  sh.getRange(first + 5, 1).setValue('Pay federal estimates at IRS Direct Pay or your IRS Online Account ' +
    '(choose "1040-ES Estimated Tax"). Check your state revenue department for state due dates.')
    .setFontColor('#555555');

  [420, 150, 120, 140, 130, 120, 120, 150].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  sh.getRange('C5:C12').setFontColor('#555555').setWrapStrategy(SpreadsheetApp.WrapStrategy.OVERFLOW);
  protectCalc_(sh.getRange(calcStart, 2, calcs.length, 1));
  return { first: first, last: first + 3 };
}

function buildDashboard_(sh, q) {
  title_(sh, 'Dashboard', 18);
  sh.getRange('A2').setFormula('="Tax year "&TAX_YEAR&IF(BUSINESS_NAME="",""," · "&BUSINESS_NAME)')
    .setFontColor('#555555');

  const qs = (col) => `'Quarterly Taxes'!${col}${q.first}:${col}${q.last}`;
  const openCrit = `${qs('H')},"<>Paid",${qs('H')},"<>Not needed"`;
  const nextDue = `IF(COUNTIFS(${openCrit})=0,"—",MINIFS(${qs('C')},${openCrit}))`;
  const kpis = [
    ['Gross income (Schedule C line 7)', '=GROSS_INCOME', '$#,##0'],
    ['Deductible expenses (line 28)', '=TOTAL_EXPENSES', '$#,##0'],
    ['Net profit (line 31)', '=NET_PROFIT', '$#,##0'],
    ['Estimated federal tax (self-employment + income)', '=TOTAL_FED', '$#,##0'],
    ['Estimated state tax', '=STATE_TAX', '$#,##0'],
    ['Set aside from every payment you receive', '=SET_ASIDE', '0%'],
    ['Next estimated payment due', '=' + nextDue, 'mmm d, yyyy'],
    ['Next payment amount (federal + state)',
      `=IF(B10="—","",MAX(0,INDEX(${qs('D')},MATCH(B10,${qs('C')},0))-N(INDEX(${qs('F')},MATCH(B10,${qs('C')},0))))` +
      `+INDEX(${qs('E')},MATCH(B10,${qs('C')},0)))`,
      '$#,##0'],
    ['Days until next payment', '=IF(ISNUMBER(B10),B10-TODAY(),"")', '0'],
  ];
  kpis.forEach((k, i) => {
    const r = 4 + i;
    sh.getRange(r, 1).setValue(k[0]).setFontWeight('bold');
    sh.getRange(r, 2).setFormula(k[1]).setNumberFormat(k[2]).setFontSize(14).setFontWeight('bold')
      .setHorizontalAlignment('right');
  });
  sh.getRange(4, 1, kpis.length, 2).setBackground(COLORS.calc)
    .setBorder(true, true, true, true, true, true, '#c5dccf', SpreadsheetApp.BorderStyle.SOLID);

  const top = 15;
  sh.getRange(top, 1, 1, 4).setValues([['Month', 'Income', 'Expenses', 'Profit']]);
  styleHeader_(sh.getRange(top, 1, 1, 4));
  const months = [];
  for (let m = 1; m <= 12; m++) {
    const r = top + m;
    const from = `DATE(TAX_YEAR,${m},1)`;
    const to = `EDATE(DATE(TAX_YEAR,${m},1),1)`;
    const span = (s) => `${s}!$A:$A,">="&${from},${s}!$A:$A,"<"&${to}`;
    months.push([
      `=TEXT(DATE(TAX_YEAR,${m},1),"mmm")`,
      `=SUMIFS(Income!$D:$D,${span('Income')})-2*SUMIFS(Income!$D:$D,Income!$E:$E,"${INCOME_TYPES[1]}",` +
      `${span('Income')})`,
      `=SUMIFS(Expenses!$G:$G,${span('Expenses')})+SUMIFS(Mileage!$E:$E,${span('Mileage')})`,
      `=B${r}-C${r}`,
    ]);
  }
  sh.getRange(top + 1, 1, 12, 4).setFormulas(months);
  sh.getRange(top + 1, 2, 12, 3).setNumberFormat('$#,##0');
  sh.setColumnWidth(1, 340);
  sh.setColumnWidth(2, 150);
  sh.setColumnWidth(3, 120);
  sh.setColumnWidth(4, 120);

  const chart = sh.newChart()
    .setChartType(Charts.ChartType.COLUMN)
    .addRange(sh.getRange(top, 1, 13, 3))
    .setNumHeaders(1)
    .setOption('title', 'Income vs. expenses by month')
    .setOption('colors', ['#1f4d3a', '#e0a526'])
    .setOption('legend', { position: 'bottom' })
    .setPosition(3, 6, 0, 0)
    .build();
  sh.insertChart(chart);
}

function buildStart_(sh) {
  const lines = [
    ['2027 Quarterly Tax Estimator & Self-Employed Tax Tracker', 'title'],
    ['Log income, expenses and business miles. See your Schedule C totals, how much to set aside, and what to ' +
      'pay each quarter — all updated automatically.', ''],
    ['', ''],
    ['QUICK START (10 minutes)', 'h'],
    ['1. Settings: enter your business name. Update the mileage rate when the IRS publishes the 2027 rate.', ''],
    ['2. Quarterly Taxes: fill in the yellow inputs (filing status, tax rate, last year\'s tax and AGI).', ''],
    ['3. Income, Expenses and Mileage: log entries in the yellow columns. Gray columns calculate automatically.', ''],
    ['4. Check the Dashboard for your set-aside percentage and next payment.', ''],
    ['5. Remove the sample data: select Income A2:F12, Expenses A2:F17 and Mileage A2:D6 and press Delete. ' +
      'On Quarterly Taxes, replace the sample inputs (B6, B8, B11, B12) with yours. Do not delete gray columns.', ''],
    ['', ''],
    ['HOW THE ESTIMATES WORK', 'h'],
    ['• Self-employment tax: 15.3% on 92.35% of net profit (Social Security part capped at the wage base in ' +
      'Settings). Not owed if net earnings are under $400.', ''],
    ['• Income tax: (net profit − half of self-employment tax) × your estimated federal rate.', ''],
    ['• Safe-harbor estimate: the smaller of 90% of this year\'s estimate or 100% of last year\'s tax ' +
      '(110% if last year\'s AGI was over $150,000; $75,000 if married filing separately). Estimated payments are ' +
      'generally not required if your expected federal balance after withholding is under $1,000.', ''],
    ['• Business meals are counted at 50%. Mileage uses the IRS standard rate in Settings. Use either the ' +
      'mileage log or actual car expenses for a vehicle — not both.', ''],
    ['• Home office uses the simplified method: $5 per sq ft, up to 300 sq ft, limited to your profit.', ''],
    ['', ''],
    ['KEY DATES', 'h'],
    ['• Jan 15, 2027 — Q4 2026 estimated payment.', ''],
    ['• Apr 15, 2027 — 2026 tax return due and Q1 2027 estimated payment.', ''],
    ['• Jun 15, 2027 — Q2. Sep 15, 2027 — Q3. Jan 18, 2028 — Q4 (Jan 15 is a Saturday, Jan 17 is MLK Day).', ''],
    ['• Tracking 2026 instead? Update the tax year, due dates, mileage rate and Social Security wage base ' +
      '($184,500) in Settings.', ''],
    ['', ''],
    ['IMPORTANT', 'h'],
    ['This spreadsheet is a planning and record-keeping tool, not tax or legal advice. It does not calculate ' +
      'every credit, deduction or special situation (e.g., the qualified business income deduction, the 0.9% ' +
      'Additional Medicare Tax above $200k/$250k/$125k, W-2 Social Security wage-base coordination, or tax credits). ' +
      'Confirm with IRS Form 1040-ES instructions or a tax professional.', ''],
    ['Questions? Send us a message on Etsy.', ''],
  ];
  sh.getRange(1, 1, lines.length, 1).setValues(lines.map((l) => [l[0]])).setWrap(true)
    .setVerticalAlignment('top');
  lines.forEach((l, i) => {
    const cell = sh.getRange(i + 1, 1);
    if (l[1] === 'title') cell.setFontSize(20).setFontWeight('bold').setFontColor(COLORS.title);
    if (l[1] === 'h') cell.setFontWeight('bold').setFontColor(COLORS.title).setFontSize(12);
  });
  sh.setColumnWidth(1, 860);
  sh.setHiddenGridlines(true);
}

function loadSampleData_(inc, exp, mil, qt) {
  const d = (m, day) => dateSerial_(CFG.taxYear, m, day);
  const income = [
    [d(1, 15), 'Acme Outdoor Co.', 'Brand identity project', 3200, INCOME_TYPES[0], '1099-NEC'],
    [d(1, 28), 'Stripe payouts', 'Template shop sales', 1450, INCOME_TYPES[0], '1099-K'],
    [d(2, 10), 'Northwind Bakery', 'Website redesign (deposit)', 2800, INCOME_TYPES[0], '1099-NEC'],
    [d(2, 25), 'Stripe payouts', 'Template shop sales', 900, INCOME_TYPES[0], '1099-K'],
    [d(3, 12), 'Northwind Bakery', 'Website redesign (final)', 3500, INCOME_TYPES[0], '1099-NEC'],
    [d(3, 30), 'Stripe payouts', 'Customer refund', 200, INCOME_TYPES[1], '—'],
    [d(4, 8), 'Lumen Dental', 'Social media kit', 2600, INCOME_TYPES[0], '—'],
    [d(4, 22), 'Design Guild', 'Workshop speaker fee', 500, INCOME_TYPES[2], '—'],
    [d(5, 6), 'Acme Outdoor Co.', 'Packaging design', 4100, INCOME_TYPES[0], '1099-NEC'],
    [d(5, 27), 'Stripe payouts', 'Template shop sales', 1250, INCOME_TYPES[0], '1099-K'],
    [d(6, 18), 'Harbor Realty', 'Listing flyer templates', 1900, INCOME_TYPES[0], '—'],
  ];
  inc.getRange(2, 1, income.length, 6).setValues(income);

  const expenses = [
    [d(1, 3), 'Adobe', 'Creative Cloud subscription', 59.99, 'Line 27a – Other expenses (software, subscriptions, fees)', true],
    [d(1, 5), 'Apple', 'MacBook Pro for client work', 1899, 'Line 13 – Depreciation & Section 179', true],
    [d(1, 10), 'Google', 'Workspace email', 14, 'Line 18 – Office expense', true],
    [d(1, 31), 'WeWork', 'Coworking membership', 250, 'Line 20b – Rent: other business property', true],
    [d(2, 2), 'Meta Ads', 'Portfolio promotion', 120, 'Line 8 – Advertising', true],
    [d(2, 14), 'Blue Bottle Cafe', 'Client lunch — Northwind', 86, MEALS, true],
    [d(2, 20), 'Hiscox', 'General liability insurance', 45, 'Line 15 – Insurance (not health)', true],
    [d(3, 5), 'Staples', 'Printer paper and ink', 63, 'Line 22 – Supplies', true],
    [d(3, 15), 'Verizon', 'Business phone line', 85, 'Line 25 – Utilities', true],
    [d(3, 28), 'Jamie Chen', 'Illustration subcontractor', 600, 'Line 11 – Contract labor', true],
    [d(4, 10), 'CPA Partners LLC', '2026 tax return preparation', 400, 'Line 17 – Legal & professional services', true],
    [d(4, 18), 'Stripe', 'Processing fees', 72, 'Line 10 – Commissions & fees', true],
    [d(5, 2), 'Delta', 'Flight to client workshop', 340, 'Line 24a – Travel', true],
    [d(5, 20), 'State of Texas', 'Business license renewal', 50, 'Line 23 – Taxes & licenses', false],
    [d(6, 1), 'Whole Foods', 'Groceries (personal)', 120, NOT_DEDUCTIBLE, false],
    [d(6, 12), 'Etsy', 'Listing and transaction fees', 38, 'Line 10 – Commissions & fees', true],
  ];
  exp.getRange(2, 1, expenses.length, 6).setValues(expenses);

  const miles = [
    [d(1, 16), 'Acme Outdoor Co. HQ', 'Kickoff meeting', 24],
    [d(2, 11), 'Northwind Bakery', 'On-site photo shoot', 37],
    [d(3, 13), 'Northwind Bakery', 'Final review', 37],
    [d(4, 9), 'Lumen Dental', 'Discovery meeting', 12],
    [d(5, 7), 'Print shop', 'Packaging proofs pickup', 58],
  ];
  mil.getRange(2, 1, miles.length, 4).setValues(miles);

  qt.getRange('B6').setValue(52000);
  qt.getRange('B8').setValue(0.04);
  qt.getRange('B11').setValue(6200);
  qt.getRange('B12').setValue(58000);
}

function title_(sh, text, size) {
  sh.getRange('A1').setValue(text).setFontSize(size).setFontWeight('bold').setFontColor(COLORS.title);
}

function header_(sh, headers) {
  styleHeader_(sh.getRange(1, 1, 1, headers.length).setValues([headers]));
  sh.setFrozenRows(1);
  sh.setRowHeight(1, 40);
}

function styleHeader_(range) {
  range.setFontWeight('bold').setFontColor(COLORS.headerText).setBackground(COLORS.header)
    .setWrap(true).setVerticalAlignment('middle');
}

function ensureRows_(sh, total) {
  const max = sh.getMaxRows();
  if (max < total) sh.insertRowsAfter(max, total - max);
}

// Sheets date serial (days since 1899-12-30); a JS Date would shift a day between script and sheet time zones.
function dateSerial_(y, m, d) {
  return (Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / 86400000;
}

function fillFormulas_(sh, col, rows, fn) {
  const values = [];
  for (let r = 2; r <= rows + 1; r++) values.push([fn(r)]);
  sh.getRange(2, col, rows, 1).setFormulas(values);
}

function listValidation_(range, list) {
  range.setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(list, true)
    .setAllowInvalid(false).build());
}

function dateValidation_(range) {
  range.setNumberFormat('mmm d, yyyy')
    .setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build());
}

function protectCalc_(range) {
  range.protect().setDescription('Formula column — edit with care').setWarningOnly(true);
}
