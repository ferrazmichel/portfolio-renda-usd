# Divulgação enxuta — rascunhos para aprovação (2026-12-23)

> **Status (fechamento 2026-12-23 à noite):** Seção A aprovada e rodando. Pacote A+B publicado por Michel (PDF testado em janela anônima) e Pins 7–9 liberados; Pins 1–3 publicados em 23/12, Pins 4–9 no ritmo de 3/dia em dias alternados, só link Share & Save. Artigo Dev.to publicado em 23/12 (link no STATUS_2026-12-23.md). Reddit só em/após 26/12, com checagem de desbloqueio, sem link e com OK final de Michel.
> **Não reativar canais cortados:** diretórios com fila, outreach frio, Quora/Pinterest do HomeEnergyCalcs, Etsy Ads (decisão só no checkpoint 02–04/01, após Payoneer aprovada).

## Contexto registrado (P1/P2 no ar em 2026-12-23)

- Loja Etsy **TaxSheetStudioCo**: https://taxsheetstudioco.etsy.com
  - Produto A — 2026 1099-NEC Contractor Tracker & W-9 Kit, US$ 12,99: https://www.etsy.com/listing/4647045589/1099-contractor-spreadsheet-2026-google
  - Produto B — 2027 Quarterly Tax Estimator & Self-Employed Tax Tracker, US$ 12,99: https://www.etsy.com/listing/4647039170/quarterly-tax-estimator-2027-google
  - Pacote A+B, US$ 19,99: publicado em 23/12/2026 — https://www.etsy.com/listing/4647149028/2026-2027-small-business-tax-spreadsheet
  - Logo, banner, SEO (0 alertas) e Share & Save ativos (6,5% de reembolso até 04/01/2027).
  - Arquivos finais usados: pasta `v2-final/` (PDFs com botão colorido real + 14 PNGs corrigidos + Bundle-AB).
  - Commits: `portfolio-renda-usd` `0d12dbb`; `us-public-data-actors` `be61523`.
- Actor Shopify publicado: https://apify.com/ferraz_michel/shopify-store-tech-stack-audit
  - Build 0.0.5, 3/3 runs determinísticas, pay-per-event US$ 0,004 por loja Shopify confirmada (US$ 4/1k), categorias ECOMMERCE / LEAD_GENERATION / MARKETING.
  - Os 8 Actors antigos seguem intocados/congelados em Web IDE.

---

## A) Monitoramentos e checkpoints (assumidos a partir de 2026-12-23)

| Quando | O que monitorar | Ação ao detectar |
|---|---|---|
| 28–30/12/2026 | E-mail: aprovação final Payoneer / Etsy Payments (prazo informado 3–5 dias úteis) ou pedido de documento | Avisar Michel no mesmo dia; se pedirem documento, dizer exatamente qual, sem enviar nada por ele |
| Fim de dezembro/2026 | irs.gov: anúncio oficial da taxa padrão de milhagem 2027 (Produto B usa hoje US$ 0,76, taxa jul–dez/2026) | Avisar Michel para atualizar via `updateExistingSheet()` nas planilhas existentes — links `/copy` não mudam |
| Toda segunda-feira | Painel enxuto de 10 linhas | Enviar: receita; visualizações/favoritos/vendas Etsy; usuários/runs Apify com destaque para o Actor Shopify; usuários ativos ShopPulse |
| 02–04/01/2027 | Checkpoint: decidir teste Etsy Ads US$ 1–2/dia | Só propor se Payoneer aprovada; proposta com custo, hipótese, métrica e critério de corte; nada ligar sem OK |
| 13/01/2027 | Checkpoint 21 dias Etsy | Se <300 visualizações no período, trazer diagnóstico e opções (repensar/intensificar), não só relatório |
| 06/02/2027 | Checkpoint corte 45 dias | Etsy sem tração e/ou Actor Shopify <10 usuários: propor corte/pivô com dados reais |

Regras permanentes: não publicar, não gastar e não alterar preços/configurações externas sem OK de Michel; não expor tokens/chaves; estimativa nunca disfarçada de dado real.

---

## B1) Etsy — lote enxuto de 9 pins (inglês, 2:3)

**Destino de TODOS os pins (exclusivo, para aproveitar o Share & Save de 6,5% até 04/01):**
https://taxsheetstudioco.etsy.com

**Arte:** 1000×1500 (2:3), reaproveitar artes de `v2-final/` recortadas com título grande legível em miniatura, preço e selo "Google Sheets". Sem promessas de garantia fiscal; rodapé pequeno: "Organizational/planning tool, not tax advice."
**Boards sugeridos:** "Small Business Taxes", "Freelancer Finance", "1099 & Contractor Tips".
**Ritmo sugerido (após OK):** 3 pins/dia em dias alternados, nunca os 9 de uma vez.

### Pins Produto A — 2026 1099-NEC / regra dos US$ 2.000

1. **Title:** 2026 1099-NEC: The New $2,000 Rule, Explained Simply
   **Description:** Paying contractors in 2026? The federal 1099-NEC reporting threshold changed. Track who crosses $2,000, collect W-9s early and see exactly who needs a form — in one Google Sheets tracker. Organizational tool, not tax advice.
   **Arte:** capa A + selo "$2,000 rule".
2. **Title:** Contractor Tracker Spreadsheet for 1099-NEC Season
   **Description:** Legal name, TIN, W-9 status, total paid and next action for every contractor — plus a 1099 summary ready to review before you file. Built for freelancers, agencies and small teams using Google Sheets.
   **Arte:** A2 (Contractors, recortes ampliados).
3. **Title:** Missing W-9s? Request Them Before January
   **Description:** A simple W-9 request email template plus a dashboard that flags who's still missing paperwork, so 1099 season doesn't become a January scramble.
   **Arte:** A5 (W-9 Request Email).

### Pins Produto B — 2027 Quarterly Tax Estimator

4. **Title:** 2027 Quarterly Tax Estimator for the Self-Employed
   **Description:** Estimate federal income tax + self-employment tax, set aside the right percentage of every payment and see your quarterly due dates in one Google Sheets dashboard. Safe-harbor estimate (90% / 100%–110%) included.
   **Arte:** capa B.
5. **Title:** How Much Should You Set Aside for Taxes? (29% Example)
   **Description:** Worked example ($52,000 net profit): ~$13,147 federal (SE + income) + $2,080 state = set aside ~29% of every payment — with $1,550 federal + $520 state per quarter under the safe-harbor estimate. Plug in your own numbers in Google Sheets. Planning tool, not tax advice.
   **Arte:** B2 (Quarterly Taxes, com linha de outra renda/W-2).
6. **Title:** Self-Employed Tax Tracker: Income, Expenses, Mileage, Schedule C
   **Description:** Log income and expenses all year, track business mileage and roll everything into a Schedule C summary — no shoebox of receipts in April.
   **Arte:** B3/B4 (Schedule C Summary / Expenses).

### Pins Pacote A+B — Small business tax bundle

7. **Title:** Small Business Tax Bundle: 1099 Tracker + Quarterly Estimator
   **Description:** Two Google Sheets tools for US freelancers and small businesses: contractor/1099-NEC tracking for 2026 and a quarterly tax estimator for 2027. Bundle price $19.99.
   **Arte:** Bundle-AB de `v2-final/`.
8. **Title:** Freelancer Tax Kit: Contractors, W-9s, Quarterlies, Mileage
   **Description:** If you hire contractors AND pay your own quarterly taxes, this bundle covers both sides of January and April in Google Sheets.
   **Arte:** composição A+B lado a lado.
9. **Title:** January 1099s + April Taxes, One Spreadsheet Bundle
   **Description:** Start the year organized: know who gets a 1099-NEC, how much to set aside each quarter and what your Schedule C looks like — before deadlines sneak up.
   **Arte:** dashboards A+B.

---

## B2) Actor Shopify — rascunho Dev.to (inglês, técnico)

**Title:** Why your Shopify pixel detector misses Meta and GA4 (and how to check properly)
**Tags:** shopify, webdev, analytics, javascript
**Canonical/disclosure:** incluir no fim — "I built the tool linked below."

---

If you audit Shopify stores for a living — migration QA, tracking setups, agency prospecting — you've probably built or used a quick detector: fetch the homepage HTML, regex for `fbq(`, `gtag(`, `GTM-`, done.

That worked until Shopify moved pixels into **Customer Events / Web Pixels**. Custom pixels and app pixels now run in a sandboxed iframe, loaded through Shopify's web pixel manager. The Meta Pixel ID and GA4 measurement ID often **never appear in the page HTML** anymore. Your regex returns "not installed" for stores that are tracking perfectly well — the worst kind of false negative, because it looks like a sales opportunity ("you have no Meta Pixel!") that evaporates on the first call.

### What actually works

Instead of scanning rendered HTML, read the store's own configuration surfaces:

1. **Web Pixels configuration** — the list of pixels Shopify itself will load (Meta, GA4, Google Ads, TikTok, etc.), including their IDs.
2. **Theme/app signals** — installed apps and theme fingerprints from asset URLs.
3. **Catalog endpoints** — `/products.json` and friends, to confirm it's really Shopify and size the catalog.

And one rule that matters more than any regex: **"not detected" ≠ "not installed."** If the pixel list can't be read (blocked request, unusual setup), the honest output is "unknown," not an alert saying Meta/GA4 are missing.

### Three real stores, three different answers

I tested this against three well-known Shopify stores:

- **allbirds.com** — 12 Web Pixels read (status: ok): Meta Pixel, Google Tag Manager, Triple Whale and Reddit.
- **brooklinen.com** — 32 Web Pixels read (status: ok): Meta, GA4, Google Ads and Elevar.
- **gorjana.com** — 16 Web Pixels read (status: ok), including Elevar server-side, so the result produces **zero "missing Meta/GA4" alerts** instead of two false ones.
- **ruggable.com** — headless storefront where the Web Pixels list returns status: "not_found"; the result reports that explicitly and still produces **zero "missing Meta/GA4" alerts**.

That last case is the whole point. A detector that cries wolf on headless setups will burn your credibility with exactly the bigger stores you want to impress.

### Try it in bulk

I packaged this as an Apify Actor that audits a list of store URLs and returns structured JSON per store — platform confirmation, pixels with IDs, apps/theme signals and catalog info. Non-Shopify sites and errors are free; you pay per confirmed Shopify store audited.

👉 https://apify.com/ferraz_michel/shopify-store-tech-stack-audit

*Disclosure: I built this tool. Feedback on edge cases — especially stores where the pixel list can't be read — is very welcome.*

---

## B3) Reddit — post educativo 1099-NEC 2026 (só após 26/12 e se a conta desbloquear)

**Sub sugerido:** r/smallbusiness (alternativa: r/freelance). **Sem link de produto, sem spam.** Se perguntarem nos comentários, responder com disclosure de que vende uma planilha, só se as regras do sub permitirem.
**Título:** 5 common 1099-NEC mistakes I keep seeing for 2026 payments

---

With the federal reporting threshold for 2026 payments now at $2,000 (up from the old $600), a lot of small businesses are re-checking who actually needs a 1099-NEC. A few mistakes come up again and again:

1. **Using the old $600 threshold.** For 2026 payments, the federal threshold is $2,000 per contractor for services. But some states have their own, lower thresholds and separate filing requirements — federal ≠ state.
2. **Forgetting materials incidental to a service.** If a contractor's invoice includes materials incidental to a service (supplies consumed doing the job), that amount generally goes in Box 1 too. Standalone merchandise/goods not incidental to a service are a different story — those aren't reportable on 1099-NEC.
3. **Paying by card and also filing a 1099-NEC.** Payments made by credit card or third-party payment networks are excluded from Form 1099-NEC under the Form 1099-K / IRC §6050W rules (even if the payee stays below the $20,000 / 200-transaction 1099-K threshold). Double-reporting creates a mess for your contractor.
4. **Collecting the W-9 in January.** Get the W-9 (legal name + TIN) before the first payment. Name/TIN mismatches are a top cause of IRS notices and backup-withholding headaches — and if you ever do backup-withhold, that has its own reporting (Box 4 / Form 945) even below the threshold.
5. **Assuming "corporation = never report."** Payments to corporations are generally exempt, but there are exceptions — notably attorneys' fees, which are reportable regardless of entity type.

Practical tip: keep a running total per contractor during the year (even a simple spreadsheet), flag who crosses $2,000, and check your state's filing rule before January. For 2026 forms, the recipient deadline lands on Feb 1, 2027 (Jan 31 is a Sunday).

*Not a CPA — this is general information, not tax advice. When in doubt, ask your accountant.*

Curious how others here track this — spreadsheet, accounting software, or January panic?

---

## Próximos passos (aguardando OK de Michel)

1. Aprovar/ajustar os 9 pins → publicar em ritmo espaçado apontando só para https://taxsheetstudioco.etsy.com.
2. Aprovar/ajustar o rascunho Dev.to → publicar com disclosure.
3. Reddit: verificar desbloqueio em 26/12; só então decidir postar, sem link.
4. Monitoramentos da seção A rodando; primeiro painel de segunda-feira na próxima segunda.
