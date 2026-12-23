# Produto B — 2027 Quarterly Tax Estimator & Self-Employed Tax Tracker (Etsy)

## 1. Gerar a planilha

Mesmo procedimento do produto A (ver [`../etsy-1099-contractor-tracker/LISTING.md`](../etsy-1099-contractor-tracker/LISTING.md)), usando um **novo projeto** em script.google.com com o conteúdo de [`build_quarterly_tax_tracker.gs`](build_quarterly_tax_tracker.gs) e executando `buildTracker`.

**Link de entrega (validado em 22/12/2026; permissão pública confirmada em 23/12/2026):** https://docs.google.com/spreadsheets/d/13Q0qfiYwz6dsnCTMEwY1NwCTatIAilQNMij43eITZU4/copy — não publicar fora do PDF de entrega.

> **Para atualizar a planilha já compartilhada sem mudar o link `/copy`:** cole o novo `build_quarterly_tax_tracker.gs` no projeto standalone e execute **`updateExistingSheet`** (em vez de `buildTracker`).

**Valores esperados com os dados de exemplo (conferência):**

| Onde | Campo | Valor esperado |
|---|---|---|
| Schedule C Summary | Linha 1 / 2 / 6 / 7 | $21,700 / $200 / $500 / $22,000 |
| Schedule C Summary | Linha 9 (carro, 168 milhas × $0,76) | $127.68 |
| Schedule C Summary | Linha 24b (refeição $86 a 50%) | $43.00 |
| Schedule C Summary | Linha 28 / 31 | $4,206.67 / $17,793.33 |
| Schedule C Summary | Not deductible / personal (referência) | $120.00 |
| Quarterly Taxes | Self-employment tax (lucro projetado $52.000) | $7,347 |
| Quarterly Taxes | Federal income tax (12%) | $5,799 |
| Quarterly Taxes | Required annual (safe harbor de $6.200 < 90% de $13.147) | $6,200 |
| Quarterly Taxes | Federal / state por trimestre | $1,550 / $520 |
| Dashboard | Set aside | 29% |
| Dashboard | Próximo pagamento | Apr 15, 2027 — $2,070 |

**Dados verificados em fonte oficial (22/12/2026):** teto da Previdência de 2027 US\$ 192.300 (SSA); taxa por milha de 2026 72,5¢ (jan–jun) e 76¢ (jul–dez) (IRS). A taxa de 2027 ainda não foi publicada — quando sair, atualizar o padrão `mileageRate` no script e a descrição do anúncio.

## 2. Anúncio Etsy

**Preço de lançamento:** US\$ 12,99. Pacote com o produto A: US\$ 19,99.

**Status:** 🟢 **Publicado em 23/12/2026** na loja `TaxSheetStudioCo` — https://www.etsy.com/listing/4647039170/quarterly-tax-estimator-2027-google

**Título publicado (14 palavras, 0 repetições):**
`Quarterly Tax Estimator 2027 Google Sheets, Self Employed Schedule C Spreadsheet, 1099 Bookkeeping Tracker`

**13 tags (≤ 20 caracteres):**
`quarterly tax`, `tax estimator`, `estimated taxes`, `self employed tax`, `schedule c`, `1099 income tracker`, `income expense`, `freelancer taxes`, `mileage tracker`, `bookkeeping sheet`, `small business tax`, `google sheets`, `tax spreadsheet`

**Descrição:**

> Stop guessing how much to set aside. This Google Sheets tracker turns your income, expenses and business miles into Schedule C totals, a set-aside percentage and four quarterly payment amounts — with the due dates already filled in.
>
> ✔ Quarterly estimated tax calculator based on IRS Form 1040-ES rules
> ✔ Safe-harbor estimate: the smaller of 90% of this year's tax or 100%/110% of last year's (and $0 federal estimate if expected balance is under $1,000)
> ✔ Handles side-hustlers with W-2 jobs (optional fields for tax & withholding on other income)
> ✔ Self-employment tax (15.3%) with the 2027 Social Security wage base built in
> ✔ Expenses mapped to Schedule C lines — your summary is ready for tax time
> ✔ Business meals at 50%, mileage log with the IRS standard rate, simplified home office
> ✔ 2027 due dates included: Apr 15, Jun 15, Sep 15, 2027 and Jan 18, 2028
> ✔ Payment tracker with status: Upcoming, Due in X days, Due today, Paid, Partially paid, Overdue
> ✔ Dashboard with monthly income vs. expenses chart
> ✔ Track 1099-NEC and 1099-K income so nothing is missed
>
> WHAT YOU GET
> • 1 PDF with your instant-copy link (Google account required, free)
> • 8 tabs: Start Here, Dashboard, Income, Expenses, Mileage, Schedule C Summary, Quarterly Taxes, Settings
> • Sample data from a freelance designer so you see how it works — delete it in seconds
> • Works for tax year 2026 too (update the year, dates, mileage rate and 2026 Social Security wage base in Settings)
>
> WORKS WITH: Google Sheets (free). You can download it as Excel, but formulas are built and tested for Google Sheets.
>
> PLEASE NOTE: This is a digital download — no physical item ships. This tracker is a planning tool, not tax or legal advice. It does not include every deduction or credit (for example, the qualified business income deduction). Confirm with IRS Form 1040-ES instructions or a tax professional.

**Configuração:** Digital · Feito por mim · Template · Renovação automática · sem variações.

## 3. PDF de entrega

Mesmo modelo do produto A, com o título *Your 2027 Quarterly Tax Estimator* e o link `/copy` desta planilha.

- **Canva editável (Muse):** https://www.canva.com/design/DAHefG7dbaI/qNq0LMEkeMs4uvmoE3uoMA/edit
- **PDF final pronto para upload (v2):** `../etsy-entrega-final-2026-12-23/v2-final/B-delivery-PDF-final.pdf`

## 4. Imagens (5–7)

- **Canva editável (Muse):** https://www.canva.com/design/DAHee0Plle8/0cRsoHx8SFGQFx2yjaJhTQ/edit
- **PNGs 2000×2000 prontos para upload (v2):** `../etsy-entrega-final-2026-12-23/v2-final/B-imagens/B1..B7`

1. Capa: Dashboard (set aside % + próximo pagamento + gráfico) com selo "2027 Ready · Google Sheets".
2. Quarterly Taxes: as 4 parcelas com datas e status.
3. Schedule C Summary com linhas numeradas.
4. Expenses com dropdown de categorias do Schedule C.
5. Mileage log.
6. "What's included" (8 abas).
7. "How it works" em 3 passos.
