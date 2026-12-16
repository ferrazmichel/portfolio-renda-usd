# US Tariff, HTS Code & Landed Cost Calculator (MCP-Ready)

**What will this shipment actually cost to land in the US?** This Actor answers that in one run: it looks up official USITC Harmonized Tariff Schedule (HTS) duty rates and computes the complete landed cost — General (MFN) duties, USMCA/FTA exemptions, Chapter 99 (Section 301/232) additional tariffs, and CBP Merchandise Processing Fee (MPF) + Harbor Maintenance Fee (HMF) — for one product or a whole batch, and compares sourcing the same product from multiple countries (e.g. China vs. Vietnam vs. Mexico).

Built for importers, Amazon/e-commerce sellers, customs brokers, sourcing teams, and AI agents (MCP-ready) that need tariff math grounded in the official schedule, not blog posts.

## What you get

- **Official rates**: 10-digit HTS lookup against the USITC HTS REST endpoint, with automatic rate inheritance from the heading tree when a statistical suffix has no rate of its own. No external API keys needed.
- **Complete landed cost**: duty + MPF + HMF + your freight/insurance inputs, per HTS line and in total.
- **Chapter 99 awareness**: Section 301/232 additional duties applied or estimated, with optional manual overrides when you know your exact additional rate.
- **FTA/USMCA handling**: preferential rates and fee exemptions for eligible origins.
- **Multi-country comparison**: same product, several origins, ranked by landed cost with estimated savings vs. your current source.
- **Executive summary**: HTS lines evaluated, average effective duty+fee %, highest-duty line, total duties/fees in USD, best alternative origin.

## Use cases

- **Sourcing decision**: "We import this from China at 25% Section 301 — what if we move to Vietnam or Mexico?" Compare landed costs side by side before committing to a supplier.
- **Quote check**: validate a broker's or supplier's duty estimate against the official schedule.
- **Catalog repricing**: batch-analyze your SKU list's HTS codes to find the lines where tariffs eat the margin.
- **AI agents / MCP**: give your agent a tariff tool it can call mid-workflow instead of hallucinating duty rates.

## Pricing

Pay per result: **US$ 0.005 per HTS tariff record** (tiered down to US$ 0.0035 on higher Apify plans) plus the standard Actor start event. A 100-line batch costs about US$ 0.50 — less than one minute of broker time.

## Notes

- Rates come from the official USITC schedule at query time; always confirm final classification with your customs broker — this tool computes, it does not classify your product for you.
- Section 301/232 figures are estimates unless you pass an exact override; exclusions and product-specific actions can change the effective rate.

---

*Draft prepared 16/12/2026 for Michel's approval. Changes vs. current README: benefit-first opening, concrete sourcing use case, pricing transparency, disclaimer. Example input/output JSON to be added from a real run before publishing.*
