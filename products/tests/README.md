# Formula & Edge-Case Tests — Etsy Google Sheets Products

Zero-dependency test suite for the two Google Apps Script builders:
- `../etsy-1099-contractor-tracker/build_1099_tracker.gs` (Product A)
- `../etsy-quarterly-tax-estimator/build_quarterly_tax_tracker.gs` (Product B)

## How to run

Requires Node.js 20+ (no `npm install` needed):

```powershell
node --test products/tests/product_a_1099.test.mjs products/tests/product_b_quarterly.test.mjs
```

## How it works

`sheets_harness.mjs` executes the real `.gs` file inside a mock of `SpreadsheetApp`, records every cell value, formula, named range, locale/timezone call and `flush()` order, and evaluates the recorded formulas with a Google Sheets formula evaluator.

- **Passing tests (`✔`)** verify the current behavior of the shipping formulas, locale (`en_US`), timezone (`America/New_York`), date serials (no timezone shift), sample data matching `LISTING.md`, thresholds, safe harbor, due dates and disclaimers.
- **Todo tests (`⚠`)** document concrete bugs, edge-case UX gaps, or items pending official/fiscal confirmation — they run and report without failing the suite until the corresponding `.gs` fix is approved and applied.

## Limitations

This harness does not replace a final end-to-end validation in real Google Sheets (visual formatting, dropdown validations, charts, protected ranges, and testing the delivery PDF `/copy` link in an incognito browser window).
