# Apify — READMEs novos propostos para 7 Actors (16/12/2026)

Rascunhos para aprovação de Michel — **nada foi publicado**. Padrão: o README aprovado hoje para o `usitc-hts-tariff-mcp` (abertura com pergunta/benefício do comprador, o que você recebe, casos de uso concretos, preço transparente, notas/disclaimer honesto). Dados (título, descrição, readmeSummary, pricing, stats, categorias) lidos via API somente leitura da Apify em 16/12/2026. Nenhuma funcionalidade foi inventada além do que description/readmeSummary afirmam; pontos incertos estão marcados **[verificar]** nas observações de cada Actor (fora do texto do README proposto).

**Preço comum aos 7:** pay-per-event, US$ 0,005 por registro (tiered: US$ 0,0045 Bronze / US$ 0,0040 Silver / US$ 0,0035 Gold) + evento de start. Start = US$ 0,001 em 6 Actors; no USAspending é US$ 0,00005.

**Observações gerais:**
- Todos com 5–9 runs totais, 2 usuários totais, 0 reviews e 0 bookmarks; última run entre 24–25/11/2026. Ou seja: tração ainda ~zero, igual ao HTS antes do novo README.
- Nenhum readmeSummary atual traz preço, exemplo de input/output ou disclaimer — é o que estes rascunhos adicionam. Antes de publicar, vale anexar exemplo real de input/output de uma run (como ficou pendente no HTS).
- Categorias questionáveis para revisar na publicação: EPA está em `REAL_ESTATE`; FMCSA é o único em `LEAD_GENERATION` (faz sentido); SEC/USAspending/1099 em `DEVELOPER_TOOLS` em vez de algo de finanças/negócios [verificar categorias disponíveis na Apify].

---

## 1. osha-safety-compliance-mcp

- **Título atual:** OSHA Safety & Compliance Search (MCP-Ready)
- **Stats:** 9 runs totais (6 nos últimos 30 dias: 5 succeeded, 1 failed), 2 usuários, 0 reviews, 0 bookmarks, última run 25/11/2026. Categorias: AI, AGENTS, AUTOMATION.
- **Preço:** US$ 0,005 por "Inspection Record" (tiered até US$ 0,0035) + start US$ 0,001.
- **Observações:** único dos 7 com uma run failed nos últimos 30 dias — vale checar o erro antes de divulgar. Descrição atual é curta e técnica ("compact MCP summary output"), sem benefício para o comprador.

### README proposto

# OSHA Safety & Compliance Search (MCP-Ready)

**Has this contractor, supplier, or facility been cited by OSHA — and how badly?** This Actor searches official U.S. Department of Labor OSHA workplace inspections, citations, violations, and penalty totals, and returns structured records plus a compact summary your team — or your AI agent — can act on in seconds.

Built for vendor/contractor vetting, insurance and legal due diligence, EHS teams, and AI agents (MCP-ready) that need safety history grounded in the official OSHA record, not a company's own claims.

## What you get

- **Official inspection records**: workplace inspections, citations, and violations from the U.S. DOL OSHA Open Data API, with automatic pagination beyond the API's single-request row cap.
- **Inspections joined with violations**: each inspection linked to its violation records, with per-establishment violation counts.
- **Penalty totals**: initial and current penalty amounts, aggregated for you.
- **Severity breakdown**: violations split by type (e.g. Serious, Willful, Repeat), plus the top-cited OSHA standards.
- **Flexible filters**: company/establishment name, U.S. state, NAICS industry code, and inspection date range.
- **Compact MCP summary**: a token-efficient JSON digest (inspection counts, penalty totals, severity distribution, top standards) optimized for LLM/agent workflows.

## Use cases

- **Contractor vetting**: check a supplier's recent OSHA citations before onboarding them to your site or your supply chain.
- **Insurance / legal due diligence**: pull inspection history and penalty trends for a company — or a whole NAICS industry group in a state — before underwriting or signing.
- **Safety-market intelligence**: find high-hazard facilities or industries by NAICS + state to target safety training, PPE, or EHS software outreach.
- **AI agents / MCP**: give your compliance agent an OSHA lookup tool instead of letting it guess a company's safety record.

## Pricing

Pay per result: **US$ 0.005 per inspection record** (tiered down to US$ 0.0035 on higher Apify plans) plus the standard Actor start event (US$ 0.001). Screening 100 inspections costs about US$ 0.50.

## Notes

- Data comes from the official OSHA Open Data API at query time; records reflect what OSHA has published and can lag real-world events or be amended on contest/settlement.
- This Actor retrieves and aggregates official records — it does not assess current workplace safety. Always confirm material findings in the official OSHA record before making contracting, underwriting, or legal decisions.

---

## 2. epa-echo-environmental-mcp

- **Título atual:** EPA ECHO Environmental Compliance Search (MCP-Ready)
- **Stats:** 6 runs totais (5 nos últimos 30 dias, todas succeeded), 2 usuários, 0 reviews, 0 bookmarks, última run 24/11/2026. Categorias: AI, AGENTS, REAL_ESTATE.
- **Preço:** US$ 0,005 por "Facility Record" (tiered até US$ 0,0035) + start US$ 0,001.
- **Observações:** categoria `REAL_ESTATE` parece errada (talvez intencional para due diligence imobiliária? [verificar intenção]). A descrição do evento de cobrança tem typo: "compliance recordin the default dataset" — corrigir na publicação. Descrição curta não menciona SDWA, mas o readmeSummary menciona Safe Drinking Water Act — mantive no README.

### README proposto

# EPA ECHO Environmental Compliance Search (MCP-Ready)

**Is this facility in trouble with the EPA?** This Actor searches official U.S. EPA ECHO records for regulated facilities and tells you, in one run, who has significant violations, formal enforcement actions, and how much they have paid in penalties — across the Clean Air Act, Clean Water Act, Safe Drinking Water Act, and RCRA (hazardous waste).

Built for environmental due diligence, corporate risk screening, consultants, and AI agents (MCP-ready) that need compliance status from the EPA's own data, not from a facility's brochure. No EPA API key needed.

## What you get

- **Live EPA ECHO data**: queries the EPA ECHO REST services directly (no API key), handling EPA QueryID negotiation and pagination for you.
- **Statute coverage**: Clean Air Act, Clean Water Act, Safe Drinking Water Act, and RCRA compliance in a single search.
- **Risk metrics**: facilities analyzed, facilities in significant non-compliance (SNC), active violations, formal enforcement actions, and total penalties.
- **Flagged high-risk facilities**: the worst offenders listed with facility identification, location, compliance status, penalty totals, and links to the official EPA facility reports.
- **MCP executive summary**: a compact, LLM-optimized summary alongside the detailed records, so an agent can assess environmental risk without burning context.

## Use cases

- **Acquisition / site due diligence**: screen a target company's or property's facilities for SNC status, open violations, and penalty history before you commit.
- **Supplier and counterparty risk**: check whether the plants behind your supply chain carry active EPA enforcement.
- **Portfolio monitoring**: track violations and formal enforcement across a geography or industry segment on a schedule.
- **AI agents / MCP**: give your agent an EPA compliance tool it can call mid-workflow instead of hallucinating a facility's record.

## Pricing

Pay per result: **US$ 0.005 per facility record** (tiered down to US$ 0.0035 on higher Apify plans) plus the standard Actor start event (US$ 0.001). Screening 100 facilities costs about US$ 0.50.

## Notes

- Data comes from the EPA ECHO system at query time; ECHO aggregates state and federal reporting and can lag or contain reporting errors — always confirm material findings in the linked official EPA facility report.
- This Actor retrieves and summarizes official records; it is not an environmental audit and does not replace a Phase I/II assessment or legal advice.

---

## 3. fmcsa-carrier-safety-mcp

- **Título atual:** FMCSA & USDOT Carrier Safety, Authority & Leads (MCP-Ready)
- **Stats:** 6 runs totais (5 nos últimos 30 dias, todas succeeded), 2 usuários, 0 reviews, 0 bookmarks, última run 25/11/2026. Categorias: LEAD_GENERATION, AI, AUTOMATION.
- **Preço:** US$ 0,005 por "Carrier Record" (tiered até US$ 0,0035) + start US$ 0,001.
- **Observações:** descrição atual é das melhores dos 7 (já fala em vetting + leads). README proposto só reorganiza para benefício/preço/disclaimer. [verificar] se os contatos/officers vêm mesmo preenchidos na maioria dos registros — é a promessa mais vendável e a mais fácil de decepcionar.

### README proposto

# FMCSA & USDOT Carrier Safety, Authority & Leads (MCP-Ready)

**Can you trust this carrier with your freight — and if you sell to carriers, who just got their authority?** This Actor vets U.S. motor carriers against official FMCSA/USDOT datasets and returns a clear risk verdict (PASS, CAUTION, HIGH_RISK, DO_NOT_USE) per carrier, with the authority, insurance, and safety evidence behind it. The same data doubles as a lead source: new carriers, fleet size, officers, and contacts.

Built for freight brokers, shippers, insurance agents, factoring firms, B2B sales teams, and AI agents (MCP-ready). No separate external API key setup.

## What you get

- **Risk verdict per carrier**: PASS / CAUTION / HIGH_RISK / DO_NOT_USE, with per-carrier flags for insurance, authority, and safety issues.
- **Authority check**: USDOT status, MC/MX operating authority, pending revocations, and new-authority age (a classic fraud/chameleon-carrier signal).
- **Insurance on file**: BIPD insurance/policy entries from official records.
- **Safety rating**: the carrier's official FMCSA safety rating.
- **Fleet & cargo profile**: fleet size and composition, driver counts, cargo and hazmat authorizations.
- **Contacts for leads**: company officers and contact information, plus aggregate metrics (carriers analyzed, verdict breakdown, total fleet units and drivers).
- **MCP risk summaries**: compact, agent-ready output alongside the detailed records.

## Use cases

- **Carrier vetting before booking**: look up a carrier by USDOT/MC or name and verify authority, insurance, safety rating, and revocation status before tendering a load.
- **New-carrier lead generation**: filter active carriers by location, recent authority, fleet size, and hazmat authorization; extract officers and contacts for insurance, factoring, or B2B outreach.
- **Ongoing compliance checks**: re-screen your carrier pool on a schedule and flag anyone whose authority or insurance lapses.
- **AI agents / MCP**: give your dispatch or compliance agent a carrier-verification tool instead of letting it trust a carrier packet at face value.

## Pricing

Pay per result: **US$ 0.005 per carrier record** (tiered down to US$ 0.0035 on higher Apify plans) plus the standard Actor start event (US$ 0.001). Vetting 100 carriers costs about US$ 0.50.

## Notes

- Data comes from official FMCSA/USDOT open datasets at query time; filings can lag real-world changes (insurance cancellations, revocations in progress). Confirm critical loads against the official FMCSA record before dispatch.
- The risk verdict is a screening aid based on the flags above, not a guarantee of a carrier's legitimacy or performance. Contact fields depend on what the carrier filed and may be incomplete.

---

## 4. us-1099-nec-state-compliance-mcp

- **Título atual:** US 1099-NEC $2,000 Threshold, State Rules & Withholding (MCP)
- **Stats:** 5 runs totais (4 nos últimos 30 dias, todas succeeded), 2 usuários, 0 reviews, 0 bookmarks, última run 24/11/2026. Categorias: AUTOMATION, AI, DEVELOPER_TOOLS.
- **Preço:** US$ 0,005 por "1099-NEC Compliance Record" (tiered até US$ 0,0035) + start US$ 0,001.
- **Observações:** é o Actor com a promessa mais sensível — o limiar federal de US$ 2.000 em 2026 e as regras estaduais são afirmações jurídicas/fiscais da descrição atual [verificar a base legal e a atualização das regras estaduais antes de divulgar; o disclaimer no README é essencial aqui]. Também é o único que não consulta uma API oficial ao vivo (é motor de regras) — o README proposto deixa isso implícito, sem prometer dado oficial em tempo real. Título atual termina em "(MCP)" em vez de "(MCP-Ready)" como os demais — padronizar [verificar se é limite de caracteres].

### README proposto

# US 1099-NEC $2,000 Threshold, State Rules & Withholding (MCP)

**The federal 1099-NEC threshold changed — did your state follow?** For 2026, this Actor audits Form 1099-NEC filing obligations across all 50 states + DC and flags the trap that catches filers every year: no federal filing due at the new $2,000 threshold, but a state filing still due at $600 — sometimes only through the state's own portal, because the IRS Combined Federal/State Filing (CF/SF) program won't transmit it.

Built for CPAs, bookkeepers, AP/ERP teams, platforms paying contractors, and AI agents that need a per-jurisdiction, per-vendor compliance verdict instead of a 51-state spreadsheet.

## What you get

- **51-jurisdiction audit**: single state, full 50-states + DC matrix, or batch vendor evaluation.
- **Federal vs. state thresholds**: the 2026 federal $2,000 threshold compared against lower state thresholds (e.g. California, Pennsylvania, Massachusetts, New Jersey, Missouri, Oregon, Wisconsin, Connecticut), with tax-year comparison (e.g. 2025 vs. 2026).
- **CF/SF vs. direct state filing**: which states accept transmission via IRS CF/SF and which require direct state-portal filing (e.g. myPATH, iWire, MassTaxConnect), flagged per jurisdiction.
- **Backup withholding**: 24% federal backup withholding under IRC §3406 when payee documentation is missing, plus modeled state backup withholding.
- **Exemptions applied**: credit-card payments excluded under the 1099-K rules (IRC §6050W), corporate exemptions, and the attorney/legal-services exception; payment method (card vs. ACH/wire/check/cash) factored in.
- **Penalty exposure**: estimated exposure under IRC §6721, with per-vendor compliance verdicts and withholding totals.

## Use cases

- **Year-end 1099 season**: run your vendor list in batch and get, per vendor, where you must file, where you must not, and where a direct state-portal filing is required.
- **CPA / bookkeeping firms**: audit a client's contractor payments across every state they operate in, in one run instead of 51 lookups.
- **Platforms and marketplaces**: check filing and backup-withholding exposure for contractor payouts before tax season, not during it.
- **AI agents / MCP**: give your accounting agent a jurisdiction-aware 1099 rule engine instead of letting it recite last year's threshold.

## Pricing

Pay per result: **US$ 0.005 per compliance record** (tiered down to US$ 0.0035 on higher Apify plans) plus the standard Actor start event (US$ 0.001). A full 51-jurisdiction matrix costs about US$ 0.26.

## Notes

- Tax rules change: thresholds, CF/SF participation, and state portal requirements are modeled as described above and can be amended by federal or state action. Always confirm filing obligations against current IRS and state guidance for the tax year in question.
- This Actor is a compliance screening and calculation tool, not tax advice. Penalty and withholding figures are estimates based on the inputs you provide; have a qualified tax professional review material filings.

---

## 5. openfda-recall-device-radar

- **Título atual:** FDA Drug, Medical Device & Food Recall Radar (MCP-Ready)
- **Stats:** 5 runs totais (4 nos últimos 30 dias, todas succeeded), 2 usuários, 0 reviews, 0 bookmarks, última run 24/11/2026. Categorias: AI, AGENTS, AUTOMATION.
- **Preço:** US$ 0,005 por "FDA Recall Record" (tiered até US$ 0,0035) + start US$ 0,001.
- **Observações:** readmeSummary diz "Real-time" — openFDA tem defasagem conhecida de publicação; suavizei para "official openFDA data" no README proposto [verificar defasagem típica antes de prometer tempo real]. Nome do Actor (`openfda-recall-device-radar`) é mais estreito que o título (inclui drogas e alimentos) — não dá para renomear sem quebrar URL, só registrar.

### README proposto

# FDA Drug, Medical Device & Food Recall Radar (MCP-Ready)

**Is a product you stock, prescribe, ship, or sell under an FDA recall right now?** This Actor monitors official U.S. FDA recalls and enforcement actions across drugs, medical devices, and food in one search — filterable by firm, product, Class I/II/III severity, ongoing status, state, and date range — and returns normalized records with a pre-computed hazard score (CRITICAL, HIGH, MODERATE, LOW).

Built for hospitals, pharmacies, compliance and legal teams, supply-chain operators, and AI agents (MCP-ready) that need one recall feed instead of three FDA silos.

## What you get

- **One search, three domains**: drugs, medical devices, and food enforcement records from the official openFDA APIs, merged and deduplicated.
- **Precise filters**: firm, product, recall class (I/II/III), ongoing status, state, and date range, with configurable result limits.
- **Hazard risk scores**: every record pre-scored CRITICAL / HIGH / MODERATE / LOW so the dangerous ones surface first.
- **Clean, normalized data**: dates in ISO YYYY-MM-DD, extracted brand names, device names, and product identifiers — no raw FDA formatting to parse.
- **Compact MCP summaries**: machine-consumable digests optimized for healthcare, legal, compliance, and supply-chain agent workflows.

## Use cases

- **Hospital and pharmacy monitoring**: track ongoing, high-severity recalls for the manufacturers and products you actually use (e.g. catheters, pacemakers, insulin).
- **Product-liability and compliance due diligence**: search a firm's enforcement history across drugs, devices, and food simultaneously to support investigations and audits.
- **Supply-chain alerts**: run on a schedule and feed normalized, hazard-scored alerts into your inventory or QA pipeline.
- **AI agents / MCP**: give your agent an FDA recall tool it can query mid-workflow instead of relying on stale training data about what's been recalled.

## Pricing

Pay per result: **US$ 0.005 per recall record** (tiered down to US$ 0.0035 on higher Apify plans) plus the standard Actor start event (US$ 0.001). Pulling 100 recall records costs about US$ 0.50.

## Notes

- Data comes from the official openFDA APIs at query time; FDA enforcement reports are published on the FDA's schedule and can lag the initial recall announcement. Always confirm material recalls in the official FDA enforcement report before acting.
- Hazard scores are a screening aid derived from recall class and status, not a clinical or legal assessment. This Actor does not replace your recall-management obligations or professional advice.

---

## 6. sec-edgar-filings-mcp

- **Título atual:** SEC EDGAR Filings, 8-K Events & XBRL Financials (MCP-Ready)
- **Stats:** 6 runs totais (3 nos últimos 30 dias, todas succeeded), 2 usuários, 0 reviews, 0 bookmarks, última run 25/11/2026. Categorias: AI, AGENTS, DEVELOPER_TOOLS.
- **Preço:** US$ 0,005 por "SEC Filing Record" (tiered até US$ 0,0035) + start US$ 0,001.
- **Observações:** descrição atual já é forte e específica (inclui a alegação "compressing 4MB XBRL files into 2KB MCP summaries" — mantive a ideia sem os números exatos [verificar se 4MB→2KB é típico ou melhor caso]). "Audited" aplicado a XBRL em geral é impreciso (10-Q não é auditado) — no README proposto limitei o termo e adicionei disclaimer de não ser recomendação de investimento.

### README proposto

# SEC EDGAR Filings, 8-K Events & XBRL Financials (MCP-Ready)

**What did this company actually file — and what do its audited numbers say?** This Actor pulls official SEC EDGAR filings (10-K, 10-Q, 8-K, Form 4, DEF 14A proxy statements, S-1) and US-GAAP XBRL financials by stock ticker or CIK, and compresses the SEC's bulky JSON/XBRL feeds into compact, token-efficient summaries your research workflow — or your AI agent — can consume directly. No external API key needed.

Built for equity researchers, financial-data pipelines, and AI financial agents (MCP-ready) that need primary-source SEC data without wrestling raw XBRL.

## What you get

- **Filings by ticker or CIK**: 10-K, 10-Q, 8-K, Form 4, DEF 14A, and S-1 filing metadata with direct references to the official documents.
- **XBRL financial snapshot**: normalized US-GAAP facts — revenue, net income, assets, equity, cash, profitability metrics, and balance-sheet aggregates — parsed from the official XBRL data.
- **8-K events decoded**: cryptic Form 8-K item numbers translated into human-readable material events (earnings results, cybersecurity incidents, executive changes, and more).
- **Token-efficient MCP summaries**: large SEC feeds compressed into compact structured extracts sized for LLM context windows.
- **Polite by default**: built-in request throttling and compliant User-Agent headers, per SEC fair-access rules — no API key setup on your side.

## Use cases

- **AI equity-research agents**: fetch audited GAAP financials and the latest filing references for a ticker mid-analysis, instead of letting the model recite stale figures.
- **Material-event monitoring**: watch 8-K filings for the companies you follow and get the event type decoded, not just an item number.
- **Earnings-season triage**: pull the financial snapshot for a watchlist of tickers in batch and compare revenue, net income, and cash position side by side.
- **Data pipelines**: structured SEC extracts without maintaining your own EDGAR parser and rate-limit handling.

## Pricing

Pay per result: **US$ 0.005 per filing record** (tiered down to US$ 0.0035 on higher Apify plans) plus the standard Actor start event (US$ 0.001). Pulling 100 filing records costs about US$ 0.50.

## Notes

- Data comes directly from official SEC EDGAR endpoints at query time; XBRL facts are as reported by the filer and can contain tagging errors or later restatements. Always confirm material figures in the official filing before acting on them.
- Annual (10-K) financials are audited; quarterly (10-Q) figures generally are not. This Actor retrieves and summarizes public filings — it is not investment advice.

---

## 7. usaspending-federal-contracts-mcp

- **Título atual:** USAspending Federal Contracts & Re-Compete Radar (MCP-Ready)
- **Stats:** 5 runs totais (2 nos últimos 30 dias, ambas succeeded — menor uso recente dos 7), 2 usuários, 0 reviews, 0 bookmarks, última run 25/11/2026. Categorias: AI, AGENTS, DEVELOPER_TOOLS.
- **Preço:** US$ 0,005 por "Federal Award Record" (tiered até US$ 0,0035) + start US$ 0,00005 (único com start diferente — 20x menor que os demais; provavelmente intencional, mas vale padronizar ou confirmar).
- **Observações:** readmeSummary atual tem keyword stuffing explícito ("Keywords for semantic search: ...") visível ao comprador — removido no proposto. Alegação "compact 2KB MCP summaries" da descrição mantida só como "compact" [verificar tamanho típico]. É o Actor mais novo (criado 24/11) e o de menor uso recente.

### README proposto

# USAspending Federal Contracts & Re-Compete Radar (MCP-Ready)

**Which federal contracts in your market expire soon — and who holds them today?** This Actor searches official USAspending.gov contract and grant awards and flags the ones coming up for re-compete, so you can start positioning before the recompete is announced, not after. Filter by keyword, NAICS, agency, state, recipient, award size, and date range — no API key needed.

Built for GovCon business-development teams, capture managers, competitive-intelligence analysts, and AI agents (MCP-ready) that need procurement intelligence from the official award record.

## What you get

- **Re-Compete Radar**: every award enriched with days-until-expiration and a priority label — URGENT_RECOMPETE (0–180 days), UPCOMING_RECOMPETE (181–365 days), or ACTIVE_LONG_TERM.
- **Official award data**: federal contracts and grants from the USAspending.gov API v2, with automatic pagination and direct links to each award on USAspending.gov.
- **Targeted filters**: keyword in award descriptions, NAICS industry code, awarding agency, place of performance (state), recipient, minimum award amount, and date range.
- **Market summary**: total contract volume, top incumbent contractors, top awarding agencies, and urgent re-compete alerts in one compact digest.
- **Compact MCP summaries**: token-efficient output for AI agents and chat workflows, alongside the detailed award records.

## Use cases

- **Re-compete pipeline**: list contracts in your NAICS expiring in the next 6–12 months, ranked by urgency, and start capture work while incumbents are still comfortable.
- **Incumbent tracking**: see who holds the awards in your segment, how much volume they control, and where they're exposed.
- **Agency and geography focus**: monitor which agencies buy what you sell, and where the work is performed, to aim BD effort.
- **AI agents / MCP**: give your GovCon agent a USAspending search tool it can call mid-workflow instead of guessing award values or expiration dates.

## Pricing

Pay per result: **US$ 0.005 per federal award record** (tiered down to US$ 0.0035 on higher Apify plans) plus the standard Actor start event. Pulling 100 award records costs about US$ 0.50.

## Notes

- Data comes from USAspending.gov at query time; award records are reported by federal agencies and can lag modifications, option exercises, or terminations — expiration dates in particular can shift when options are exercised. Confirm material opportunities in the official award record (linked in every result).
- A re-compete flag means the current award period is ending; it does not guarantee the work will be re-competed, or on what timeline or vehicle. This Actor surfaces signals for your capture process — it does not replace SAM.gov opportunity monitoring.

---

*Rascunhos preparados em 16/12/2026 para aprovação de Michel. Nada foi publicado na Apify (token somente leitura). Antes de publicar cada um: anexar exemplo real de input/output, resolver os [verificar] da seção do Actor e confirmar título/categorias.*
