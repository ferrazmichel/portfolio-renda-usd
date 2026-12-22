// Builds the "2026 1099-NEC Contractor Tracker & W-9 Kit" Google Sheet.
// Run buildTracker() from a STANDALONE project at script.google.com so the delivered sheet has no bound script.

const CFG = {
  title: '2026 1099-NEC Contractor Tracker & W-9 Kit',
  taxYear: 2026,
  fedThreshold: 2000,
  backupRate: 0.24,
  deadline: [2027, 2, 1], // Jan 31, 2027 is a Sunday
  contractorRows: 200,
  paymentRows: 1500,
};

const COLORS = {
  header: '#1f3a5f',
  headerText: '#ffffff',
  input: '#fff8e1',
  calc: '#eef2f7',
  title: '#1f3a5f',
};

const ENTITY_TYPES = [
  'Individual / Sole proprietor',
  'Single-member LLC',
  'Partnership / Multi-member LLC',
  'C Corporation',
  'S Corporation',
  'LLC taxed as C or S Corp',
  'Estate / Trust',
];
const TIN_TYPES = ['SSN', 'EIN', 'ITIN'];
const W9_STATUS = ['Not requested', 'Requested', 'Received'];
const METHODS = [
  'Check',
  'ACH / Bank transfer',
  'Zelle',
  'Cash',
  'Wire',
  'Credit / debit card',
  'PayPal / Venmo / Stripe (business)',
];
const PAY_TYPES = [
  'Services (labor)',
  'Attorney – legal services',
  'Materials / parts (separately invoiced)',
  'Rent (1099-MISC, not NEC)',
  'Reimbursement / other',
];
const STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS',
  'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC',
  'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
  'Outside US',
];

function buildTracker() {
  const ss = SpreadsheetApp.create(CFG.title);
  // Copies inherit the file locale; a Brazilian account would otherwise ship pt_BR dates and decimals.
  ss.setSpreadsheetLocale('en_US');
  ss.setSpreadsheetTimeZone('America/New_York');
  // Comma-delimited formulas fail to parse unless the en_US locale is committed first.
  SpreadsheetApp.flush();
  const start = ss.getSheets()[0].setName('START HERE');
  const dash = ss.insertSheet('Dashboard');
  const con = ss.insertSheet('Contractors');
  const pay = ss.insertSheet('Payments');
  const sum = ss.insertSheet('1099 Summary');
  const w9 = ss.insertSheet('W-9 Request Email');
  const set = ss.insertSheet('Settings');

  // Named ranges must exist before formulas that use them.
  buildSettings_(ss, set);
  buildContractors_(con, pay);
  buildPayments_(pay, con);
  buildSummary_(sum);
  buildW9_(w9);
  buildStart_(start);
  loadSampleData_(con, pay);
  // Charts infer series from existing values, so build the dashboard after the sample data.
  SpreadsheetApp.flush();
  buildDashboard_(dash, con);

  ss.setActiveSheet(start);
  Logger.log('Done: ' + ss.getUrl());
}

function buildSettings_(ss, sh) {
  sh.getRange('A1').setValue('Settings').setFontSize(16).setFontWeight('bold').setFontColor(COLORS.title);
  const rows = [
    ['Your business name', '', ''],
    ['Tax year tracked', CFG.taxYear, 'Only payments dated in this year are counted.'],
    ['Federal 1099-NEC threshold', CFG.fedThreshold,
      'Payments made in 2026 or later (One Big Beautiful Bill Act). Indexed for inflation after 2026 — update for tax year 2027.'],
    ["Your state's 1099-NEC threshold (optional)", '',
      'Some states require their own filing, sometimes at a lower amount. Check your state revenue department and enter it here; leave blank to ignore.'],
    ['Backup withholding rate', CFG.backupRate, 'Applies when a payee does not provide a TIN (Form W-9).'],
    ['1099-NEC deadline (to contractors and IRS)', dateSerial_(...CFG.deadline),
      'Jan 31, 2027 falls on a Sunday, so the deadline is Monday, Feb 1, 2027.'],
  ];
  sh.getRange(3, 1, rows.length, 3).setValues(rows);
  sh.getRange('A3:A8').setFontWeight('bold');
  sh.getRange('B3:B8').setBackground(COLORS.input);
  sh.getRange('B5:B6').setNumberFormat('$#,##0');
  sh.getRange('B7').setNumberFormat('0%');
  sh.getRange('B8').setNumberFormat('mmm d, yyyy');
  sh.getRange('C3:C8').setFontColor('#555555').setWrap(true);
  sh.setColumnWidth(1, 300);
  sh.setColumnWidth(2, 160);
  sh.setColumnWidth(3, 560);

  ss.setNamedRange('BUSINESS_NAME', sh.getRange('B3'));
  ss.setNamedRange('TAX_YEAR', sh.getRange('B4'));
  ss.setNamedRange('FED_THRESHOLD', sh.getRange('B5'));
  ss.setNamedRange('STATE_THRESHOLD', sh.getRange('B6'));
  ss.setNamedRange('BW_RATE', sh.getRange('B7'));
  ss.setNamedRange('DEADLINE', sh.getRange('B8'));
}

function buildContractors_(sh, pay) {
  const headers = [
    'Legal name *', 'Business name / DBA', 'Entity type', 'TIN type', 'TIN (last 4 only)', 'State',
    'Email', 'W-9 status', 'W-9 requested on', 'W-9 received on',
    'Total paid (tax year)', 'Reportable on 1099-NEC', 'Attorney fees (reportable)', 'Federal 1099-NEC?',
    '1099-NEC Box 1 amount', 'State filing check', 'Backup withholding exposure', 'Next action',
  ];
  header_(sh, headers);
  const n = CFG.contractorRows;
  ensureRows_(sh, n + 1);

  sh.getRange(2, 1, n, 10).setBackground(COLORS.input);
  sh.getRange(2, 11, n, 8).setBackground(COLORS.calc);

  const yearFilter = 'Payments!$A:$A,">="&DATE(TAX_YEAR,1,1),Payments!$A:$A,"<"&DATE(TAX_YEAR+1,1,1)';
  const corp = (r) => `OR(C${r}="C Corporation",C${r}="S Corporation",C${r}="LLC taxed as C or S Corp")`;
  fillFormulas_(sh, 11, n, (r) =>
    `=IF(A${r}="","",SUMIFS(Payments!$C:$C,Payments!$B:$B,$A${r},${yearFilter}))`);
  fillFormulas_(sh, 12, n, (r) =>
    `=IF(A${r}="","",SUMIFS(Payments!$H:$H,Payments!$B:$B,$A${r},${yearFilter}))`);
  fillFormulas_(sh, 13, n, (r) =>
    `=IF(A${r}="","",SUMIFS(Payments!$H:$H,Payments!$B:$B,$A${r},Payments!$E:$E,"Attorney – legal services",${yearFilter}))`);
  fillFormulas_(sh, 14, n, (r) =>
    `=IF(A${r}="","",IF(${corp(r)},IF(M${r}>=FED_THRESHOLD,"YES – attorney fees","Exempt – corporation"),` +
    `IF(L${r}>=FED_THRESHOLD,"YES – file 1099-NEC","No – below threshold")))`);
  fillFormulas_(sh, 15, n, (r) =>
    `=IF(LEFT(N${r},3)<>"YES","",IF(N${r}="YES – attorney fees",M${r},L${r}))`);
  fillFormulas_(sh, 16, n, (r) =>
    `=IF(A${r}="","",IF(STATE_THRESHOLD="","—",IF(LEFT(N${r},6)="Exempt","No",` +
    `IF(L${r}>=STATE_THRESHOLD,"Check state filing","No"))))`);
  fillFormulas_(sh, 17, n, (r) =>
    `=IF(A${r}="","",IF(AND(H${r}<>"Received",LEFT(N${r},3)="YES"),ROUND(O${r}*BW_RATE,2),0))`);
  fillFormulas_(sh, 18, n, (r) =>
    `=IF(A${r}="","",IF(H${r}<>"Received","Request W-9 now",IF(LEFT(N${r},6)="Exempt","Keep W-9 on file",` +
    `IF(LEFT(N${r},3)="YES","Issue 1099-NEC by "&TEXT(DEADLINE,"mmm d, yyyy"),"Keep records"))))`);

  listValidation_(sh.getRange(2, 3, n, 1), ENTITY_TYPES);
  listValidation_(sh.getRange(2, 4, n, 1), TIN_TYPES);
  listValidation_(sh.getRange(2, 6, n, 1), STATES);
  listValidation_(sh.getRange(2, 8, n, 1), W9_STATUS);
  sh.getRange(2, 5, n, 1).setNumberFormat('@');
  sh.getRange(2, 9, n, 2).setNumberFormat('mmm d, yyyy');
  sh.getRange(2, 11, n, 3).setNumberFormat('$#,##0.00');
  sh.getRange(2, 15, n, 1).setNumberFormat('$#,##0.00');
  sh.getRange(2, 17, n, 1).setNumberFormat('$#,##0.00');

  const widths = [190, 170, 200, 80, 90, 80, 200, 120, 120, 120, 130, 140, 140, 170, 130, 140, 140, 210];
  widths.forEach((w, i) => sh.setColumnWidth(i + 1, w));
  protectCalc_(sh, sh.getRange(2, 11, n, 8));
}

function buildPayments_(sh, con) {
  const headers = ['Date', 'Contractor (legal name)', 'Amount', 'Payment method', 'Payment type', 'Memo',
    'Reportable on 1099-NEC?', 'Reportable amount'];
  header_(sh, headers);
  const n = CFG.paymentRows;
  ensureRows_(sh, n + 1);

  sh.getRange(2, 1, n, 6).setBackground(COLORS.input);
  sh.getRange(2, 7, n, 2).setBackground(COLORS.calc);

  fillFormulas_(sh, 7, n, (r) =>
    `=IF(C${r}="","",IF(OR(D${r}="Credit / debit card",D${r}="PayPal / Venmo / Stripe (business)"),` +
    `"No – processor reports (1099-K)",IF(OR(E${r}="Services (labor)",E${r}="Attorney – legal services"),` +
    `"Yes","No – not nonemployee comp")))`);
  fillFormulas_(sh, 8, n, (r) => `=IF(C${r}="","",IF(G${r}="Yes",C${r},0))`);

  sh.getRange(2, 1, n, 1).setNumberFormat('mmm d, yyyy')
    .setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build());
  sh.getRange(2, 2, n, 1).setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInRange(con.getRange(2, 1, CFG.contractorRows, 1), true).setAllowInvalid(false).build());
  sh.getRange(2, 3, n, 1).setNumberFormat('$#,##0.00');
  sh.getRange(2, 8, n, 1).setNumberFormat('$#,##0.00');
  listValidation_(sh.getRange(2, 4, n, 1), METHODS);
  listValidation_(sh.getRange(2, 5, n, 1), PAY_TYPES);

  [120, 200, 110, 230, 270, 220, 230, 140].forEach((w, i) => sh.setColumnWidth(i + 1, w));
  protectCalc_(sh, sh.getRange(2, 7, n, 2));
}

function buildSummary_(sh) {
  sh.getRange('A1').setValue('1099-NEC forms to prepare').setFontSize(16).setFontWeight('bold')
    .setFontColor(COLORS.title);
  sh.getRange('A2').setValue('Updates automatically. Box 1 = nonemployee compensation. ' +
    'If you backup-withheld tax, enter it in Box 4 when filing.').setFontColor('#555555');
  const headers = ['Recipient legal name', 'Business name / DBA', 'TIN type', 'TIN (last 4)', 'State',
    'Box 1 – Nonemployee compensation', 'W-9 status'];
  sh.getRange(3, 1, 1, headers.length).setValues([headers]);
  styleHeader_(sh.getRange(3, 1, 1, headers.length));
  sh.setFrozenRows(3);
  const last = CFG.contractorRows + 1;
  sh.getRange('A4').setFormula(
    `=IFERROR(FILTER({Contractors!A2:A${last},Contractors!B2:B${last},Contractors!D2:D${last},` +
    `Contractors!E2:E${last},Contractors!F2:F${last},Contractors!O2:O${last},Contractors!H2:H${last}},` +
    `LEFT(Contractors!N2:N${last},3)="YES"),"No 1099-NEC forms required yet — add payments on the Payments tab.")`);
  sh.getRange('F4:F').setNumberFormat('$#,##0.00');
  [200, 180, 90, 100, 80, 230, 120].forEach((w, i) => sh.setColumnWidth(i + 1, w));
}

function buildDashboard_(sh, con) {
  sh.getRange('A1').setValue('Dashboard').setFontSize(18).setFontWeight('bold').setFontColor(COLORS.title);
  sh.getRange('A2').setFormula('="Tax year "&TAX_YEAR&IF(BUSINESS_NAME="",""," · "&BUSINESS_NAME)')
    .setFontColor('#555555');
  const last = CFG.contractorRows + 1;
  const kpis = [
    ['Days until 1099-NEC deadline', '=MAX(0,DEADLINE-TODAY())', '0'],
    ['Contractors tracked', `=COUNTA(Contractors!A2:A${last})`, '0'],
    ['1099-NEC forms to file', `=COUNTIF(Contractors!N2:N${last},"YES*")`, '0'],
    ['W-9s still missing', `=COUNTIFS(Contractors!A2:A${last},"<>",Contractors!H2:H${last},"<>Received")`, '0'],
    ['Total 1099-NEC Box 1', `=SUM(Contractors!O2:O${last})`, '$#,##0.00'],
    ['Backup withholding exposure (no W-9)', `=SUM(Contractors!Q2:Q${last})`, '$#,##0.00'],
    ['Contractors to check for state filing', `=COUNTIF(Contractors!P2:P${last},"Check state filing")`, '0'],
  ];
  kpis.forEach((k, i) => {
    const row = 4 + i;
    sh.getRange(row, 1).setValue(k[0]).setFontWeight('bold');
    sh.getRange(row, 2).setFormula(k[1]).setNumberFormat(k[2]).setFontSize(14).setFontWeight('bold')
      .setHorizontalAlignment('right');
  });
  sh.getRange(4, 1, kpis.length, 2).setBackground(COLORS.calc)
    .setBorder(true, true, true, true, true, true, '#c5cfdc', SpreadsheetApp.BorderStyle.SOLID);
  sh.setColumnWidth(1, 320);
  sh.setColumnWidth(2, 160);
  buildBox1Chart_(sh);
}

// Visible table + chart: hidden helper columns would not be plotted by default.
function buildBox1Chart_(sh) {
  const last = CFG.contractorRows + 1;
  const top = 13;
  sh.getRange(top, 1, 1, 2).setValues([['Contractors needing a 1099-NEC', 'Box 1 amount']]);
  styleHeader_(sh.getRange(top, 1, 1, 2));
  sh.getRange(top + 1, 1).setFormula(
    `=IFERROR(FILTER({Contractors!A2:A${last},Contractors!O2:O${last}},LEFT(Contractors!N2:N${last},3)="YES"),` +
    `"No 1099-NEC forms required yet")`);
  sh.getRange(top + 1, 2, CFG.contractorRows, 1).setNumberFormat('$#,##0.00');

  const chart = sh.newChart()
    .setChartType(Charts.ChartType.BAR)
    .addRange(sh.getRange(top, 1, CFG.contractorRows + 1, 2))
    .setNumHeaders(1)
    .setOption('title', '1099-NEC Box 1 by contractor')
    .setOption('legend', { position: 'none' })
    .setOption('colors', ['#1f3a5f'])
    .setPosition(3, 4, 0, 0)
    .build();
  sh.insertChart(chart);
}

// One-off: refresh the dashboard of an already-shared sheet so its /copy link stays the same.
function updateExistingDashboard() {
  const sh = SpreadsheetApp.openById('1YUbfys1zUD_AzSE_xBO6oeAmfmY5nyOLv4MLbEOqKkU').getSheetByName('Dashboard');
  sh.getCharts().forEach((c) => sh.removeChart(c));
  buildBox1Chart_(sh);
}

function buildW9_(sh) {
  const lines = [
    ['W-9 request email (copy, paste, personalize)'],
    [''],
    ['Subject: Quick request: Form W-9 for our records'],
    [''],
    ['Hi [Contractor name],'],
    [''],
    ['Thanks for your work with [Your business] this year. To keep our records complete for tax reporting, ' +
      'could you please send us a completed Form W-9?'],
    [''],
    ['You can download the current form from the IRS: https://www.irs.gov/pub/irs-pdf/fw9.pdf'],
    [''],
    ['Because the form includes your taxpayer ID number, please send it through a secure method ' +
      '(a secure upload link or encrypted email) rather than a regular email attachment.'],
    [''],
    ['Thank you!'],
    ['[Your name]'],
    [''],
    ['— Follow-up (if no reply in 7 days) —'],
    [''],
    ['Subject: Following up: Form W-9 needed before [deadline]'],
    [''],
    ['Hi [Contractor name], just a friendly reminder that we still need your Form W-9 to finish our ' +
      'year-end tax filings. Without it, we may be required to withhold 24% from future payments ' +
      '(IRS backup withholding). Thanks for sending it when you can!'],
  ];
  sh.getRange(1, 1, lines.length, 1).setValues(lines).setWrap(true);
  sh.getRange('A1').setFontSize(16).setFontWeight('bold').setFontColor(COLORS.title);
  sh.getRange('A3').setFontWeight('bold');
  sh.getRange('A16').setFontWeight('bold');
  sh.getRange('A18').setFontWeight('bold');
  sh.setColumnWidth(1, 820);
}

function buildStart_(sh) {
  const lines = [
    ['2026 1099-NEC Contractor Tracker & W-9 Kit', 'title'],
    ['Track what you paid each independent contractor in 2026, see who needs a Form 1099-NEC, ' +
      'and chase missing W-9s before the deadline.', ''],
    ['', ''],
    ['QUICK START (5 minutes)', 'h'],
    ['1. Settings tab: enter your business name. Optionally enter your state\'s 1099-NEC threshold.', ''],
    ['2. Contractors tab: add each contractor in the yellow columns. Gray columns calculate automatically.', ''],
    ['3. Payments tab: log every payment — date, contractor, amount, payment method and payment type.', ''],
    ['4. Dashboard and 1099 Summary update automatically. Use the W-9 Request Email tab for missing W-9s.', ''],
    ['5. Remove the sample data: select Contractors A2:J6 and Payments A2:F12 and press Delete. ' +
      'Do not delete the gray formula columns.', ''],
    ['', ''],
    ['WHAT CHANGED FOR 2026', 'h'],
    ['• Payments made in 2026 or later generally need a Form 1099-NEC only when they total $2,000 or more ' +
      'for the year (up from $600). The amount is indexed for inflation after 2026 — update Settings for 2027.', ''],
    ['• Some states have their own reporting rules. Enter your state\'s amount in Settings to flag contractors ' +
      'to check.', ''],
    ['', ''],
    ['HOW THE TRACKER DECIDES', 'h'],
    ['• Counts payments for services and attorney legal fees made by check, ACH, Zelle, cash or wire.', ''],
    ['• Excludes payments by credit/debit card or PayPal, Venmo or Stripe business payments — the payment ' +
      'processor reports those on Form 1099-K.', ''],
    ['• Excludes separately invoiced materials, rent (reported on 1099-MISC) and reimbursements.', ''],
    ['• Corporations (C corp, S corp, LLC taxed as a corporation) are generally exempt — except attorney ' +
      'legal fees.', ''],
    ['• No W-9? You may have to withhold 24% (backup withholding). The tracker estimates that exposure. ' +
      'If you do withhold, you must file a 1099-NEC regardless of the amount.', ''],
    ['', ''],
    ['KEY DATES', 'h'],
    ['• Feb 1, 2027 — give Form 1099-NEC to contractors and file with the IRS for tax year 2026 ' +
      '(Jan 31 falls on a Sunday). The IRS IRIS portal lets you e-file for free.', ''],
    ['• Best practice: collect a W-9 before the first payment, not in January.', ''],
    ['', ''],
    ['IMPORTANT', 'h'],
    ['This spreadsheet is an organizational tool, not tax or legal advice. The rules have exceptions ' +
      '(e.g., medical and health care payments, gross proceeds paid to attorneys). Confirm with the current ' +
      'IRS Instructions for Forms 1099-MISC and 1099-NEC or a tax professional.', ''],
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

function loadSampleData_(con, pay) {
  const d = (m, day) => dateSerial_(CFG.taxYear, m, day);
  const contractors = [
    ['Jordan Rivera', 'Rivera Design Studio', 'Individual / Sole proprietor', 'SSN', '4821', 'TX',
      'jordan@example.com', 'Received', d(1, 5), d(1, 9)],
    ['Casey Morgan', '', 'Single-member LLC', 'EIN', '7710', 'CA',
      'casey@example.com', 'Requested', d(11, 20), ''],
    ['Brightline Marketing Inc.', '', 'C Corporation', 'EIN', '3302', 'NY',
      'billing@example.com', 'Received', d(4, 2), d(4, 6)],
    ['Summit Legal Group PC', '', 'C Corporation', 'EIN', '9154', 'FL',
      'ap@example.com', 'Received', d(7, 1), d(7, 3)],
    ['Taylor Brooks', '', 'Individual / Sole proprietor', '', '', 'OH',
      'taylor@example.com', 'Not requested', '', ''],
  ];
  con.getRange(2, 1, contractors.length, 10).setValues(contractors);

  const payments = [
    [d(3, 14), 'Jordan Rivera', 1500, 'ACH / Bank transfer', 'Services (labor)', 'Logo + brand kit'],
    [d(3, 14), 'Jordan Rivera', 300, 'ACH / Bank transfer', 'Materials / parts (separately invoiced)', 'Print proofs'],
    [d(7, 2), 'Jordan Rivera', 1200, 'Check', 'Services (labor)', 'Website refresh'],
    [d(10, 18), 'Jordan Rivera', 900, 'Zelle', 'Services (labor)', 'Holiday campaign'],
    [d(4, 9), 'Casey Morgan', 1800, 'ACH / Bank transfer', 'Services (labor)', 'Bookkeeping Q1'],
    [d(9, 12), 'Casey Morgan', 700, 'Check', 'Services (labor)', 'Bookkeeping Q3'],
    [d(11, 25), 'Casey Morgan', 600, 'PayPal / Venmo / Stripe (business)', 'Services (labor)', 'Bookkeeping Q4'],
    [d(5, 20), 'Brightline Marketing Inc.', 4000, 'ACH / Bank transfer', 'Services (labor)', 'Ad management'],
    [d(8, 8), 'Summit Legal Group PC', 2500, 'Check', 'Attorney – legal services', 'Contract review'],
    [d(6, 3), 'Taylor Brooks', 850, 'Cash', 'Services (labor)', 'Event setup'],
    [d(12, 2), 'Taylor Brooks', 400, 'Credit / debit card', 'Services (labor)', 'Event teardown'],
  ];
  pay.getRange(2, 1, payments.length, 6).setValues(payments);
}

function header_(sh, headers) {
  styleHeader_(sh.getRange(1, 1, 1, headers.length).setValues([headers]));
  sh.setFrozenRows(1);
  sh.setRowHeight(1, 44);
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

function protectCalc_(sh, range) {
  range.protect().setDescription('Formula column — edit with care').setWarningOnly(true);
}
