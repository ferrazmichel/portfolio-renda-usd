# HTS: exemplo input/schema na descrição + slugs Pinterest validados (19/12/2026)

Preparado para aprovação de Michel. **Nada publicado** (nem Apify, nem Glama, nem Pinterest).

Contexto: Glama avaliou completude/nomenclatura 3/5 — falta exemplo de input/schema
na descrição, então quem chega precisa já saber o formato da chamada. Boost de
US$ 49/mês recusado; esta é a alavanca gratuita.

Achado extra ao conferir a API (somente leitura, 19/12/2026): o
`exampleRunInput` do Actor ainda é o placeholder do template
(`{"helloWorld": 123}`). Trocar pelo exemplo real abaixo provavelmente ajuda
mais que qualquer texto — é o que a vitrine da Apify mostra como exemplo.
Schema abaixo é o real da build latest 0.1.4 (16/12/2026), não inventado.
Stats conferidos na mesma leitura: 10 runs, último em 12/12/2026, 0 reviews.

---

## 1. Bloco pronto para colar no README do Actor HTS

Colar após "## Use cases" e antes de "## Pricing":

````markdown
## Example input

One call = one HTS code (or keyword) + one origin, with optional
multi-country comparison. All fields are optional — defaults shown.

```json
{
  "query": "8507.60",
  "countryOfOrigin": "CN",
  "compareCountries": ["CN", "VN", "MX", "KR"],
  "shipmentValueUsd": 25000,
  "freightAndInsuranceUsd": 1200,
  "transportMode": "ocean",
  "includeChapter99Notes": true,
  "maxResults": 10,
  "outputMode": "detailed"
}
```

| Field | Type | Default | What it does |
|---|---|---|---|
| `query` | string | `"8507.60"` | 6/8/10-digit HTS code (`"8507.60.00.10"`, `"9403.20"`) or product keyword (`"lithium-ion batteries"`, `"solar panels"`) |
| `countryOfOrigin` | string (ISO-2) | `"CN"` | Origin for the landed-cost calculation (`CN`, `VN`, `MX`, `CA`, `KR`, `IN`, `TW`, `DE`, …) |
| `compareCountries` | string[] | `["CN","VN","MX","KR"]` | Origins ranked side by side by landed cost |
| `shipmentValueUsd` | number ≥ 1 | `25000` | Declared customs (FOB) value in USD |
| `freightAndInsuranceUsd` | number ≥ 0 | `1200` | International freight + insurance in USD |
| `transportMode` | `"ocean" \| "air" \| "truck"` | `"ocean"` | HMF (0.125%) applies to ocean only |
| `additionalTariffPercent` | number 0–500 | *(auto)* | Override the Chapter 99 (Section 301/232) additional rate for `countryOfOrigin`; omit to auto-estimate |
| `includeChapter99Notes` | boolean | `true` | Attach related Chapter 99 provisions from the USITC tree |
| `maxResults` | integer 1–100 | `10` | Max HTS lines calculated/returned (this is what you pay per record for) |
| `outputMode` | `"detailed" \| "mcp_summary"` | `"detailed"` | Full dataset records, or a compact summary for MCP agents |

Minimal call (everything else defaults):

```json
{ "query": "9403.20", "countryOfOrigin": "MX" }
```

## Example output

Dataset items (one per HTS line) include:

```json
{
  "htsno": "8507.60.…",
  "description": "<official USITC line description>",
  "generalRateText": "<General/MFN rate as published>",
  "baseDutyPercent": "<number>",
  "countryOfOrigin": "CN",
  "additionalTariffPercent": "<Chapter 99 estimate or your override>",
  "effectiveDutyAndFeePercent": "<duty + MPF/HMF, % of customs value>",
  "totalDutiesAndFeesUsd": "<number>",
  "totalLandedCostUsd": "<customs value + freight/insurance + duties/fees>",
  "bestAlternativeCountry": "<cheapest origin in compareCountries>",
  "maxSourcingSavingsUsd": "<savings vs. current origin>"
}
```

Plus an executive summary (key-value `OUTPUT`): lines evaluated, average
effective duty+fee %, highest-duty line, total duties/fees, best alternative
origin. With `"outputMode": "mcp_summary"` the summary is the primary result —
the mode to use from an MCP client.

## Calling it from an MCP client

Remote endpoint (Apify account required, OAuth or Bearer token):

```
https://mcp.apify.com?tools=ferraz_michel/usitc-hts-tariff-mcp
```

Ask your agent e.g.: *"Use the HTS tariff tool: query 8507.60, origin CN,
compare CN/VN/MX/KR, shipment value 25000 USD, ocean freight 1200 USD,
outputMode mcp_summary. What is the landed cost and the cheapest origin?"*
````

Notas sobre o bloco:
- Nenhum valor de saída inventado: campos de output são os reais da view
  `overview` do dataset; valores são placeholders `<…>` de propósito.
  Se quiser números reais no exemplo, rodar 1 run de teste (custo ~centavos,
  decisão de Michel) e colar o retorno — fica ainda mais convincente.
- `maxResults` ligado ao preço por registro: deixa o custo previsível,
  que é objeção típica de quem avalia Actor pago.

## 2. Trocar o exampleRunInput (placeholder → real)

Na vitrine/console da Apify, substituir `{"helloWorld": 123}` por:

```json
{
  "query": "8507.60",
  "countryOfOrigin": "CN",
  "compareCountries": ["CN", "VN", "MX", "KR"],
  "shipmentValueUsd": 25000,
  "freightAndInsuranceUsd": 1200,
  "transportMode": "ocean",
  "maxResults": 10
}
```

## 3. Inconsistência para corrigir junto (recomendação)

O README atual promete "for one product or a whole batch" e use case
"Catalog repricing: batch-analyze your SKU list", mas o schema aceita **uma**
`query` por run (sem array de SKUs). Quem testar esperando batch se frustra
e a avaliação de completude sofre. Opções, decisão de Michel:
a) suavizar o texto para "one HTS line at a time, up to 100 records per run"
   (grátis, imediato); ou
b) implementar input em lote de verdade (produto, não descrição).
Recomendo (a) agora; (b) só com sinal de demanda.

## 4. Onde aplicar (sessão agrupada de segunda, com ok de Michel)

1. README do Actor na Apify: colar bloco da seção 1 (+ ajuste 3a se aprovado).
2. `exampleRunInput`: trocar pelo JSON da seção 2.
3. Glama: nada a editar manualmente — a tool descoberta reflete o schema do
   Actor; descrição melhor no README ajuda quem clica da listagem para a Apify.
   (A descrição curta do MCP Registry tem limite de 100 caracteres e já está
   no ar na v1.0.1 com ícone; não mexer.)
4. Republicar build só se a Apify exigir para README/example; conferir na hora.

---

## 5. Pinterest HomeEnergyCalcs — slugs validados ao vivo (19/12/2026)

Os 8 destinos distintos do lote 1 foram abertos e estão vivos com o conteúdo
prometido. **Nenhuma correção de slug necessária** — o receio
`/heat-pump-vs-gas-furnace` era de registro antigo do Search Console; o slug
real e atual é `/heat-pump-vs-gas` (hub e `/texas` conferidos), e
`/solar-payback` também é o slug real (hub e `/california` conferidos).

| Pin(s) | Destino validado | Título vivo da página |
|---|---|---|
| 1–4 | https://homeenergycalcs.com/electricity-rates-by-state | Electricity Rates by State, Updated December 2026 (18.17¢ média, HI 48.31¢, NV 13.25¢ — bate com os pins) |
| 5–6 | https://homeenergycalcs.com/heat-pump-vs-gas | Heat Pump vs. Gas Furnace Cost by State (All 50 States + DC) |
| 7 | https://homeenergycalcs.com/heat-pump-vs-gas/texas | Heat Pump vs. Gas Furnace Running Cost in Texas |
| 8 | https://homeenergycalcs.com/ev-charging-cost | EV Charging Cost by State (All 50 States + DC Ranked) |
| 9 | https://homeenergycalcs.com/ev-charging-cost/california | Cost to Charge an EV at Home in California |
| 10 | https://homeenergycalcs.com/ev-charging-cost/texas | Cost to Charge an EV at Home in Texas |
| 11 | https://homeenergycalcs.com/solar-payback | Residential Solar Payback Period by State (All 50 States + DC) |
| 12 | https://homeenergycalcs.com/solar-payback/california | Solar Panel Payback Period & Savings in California |

Ressalva menor de conteúdo (não bloqueia): pin 3 diz "~30–31¢" incluindo RI;
a página viva mostra RI 29.93¢ e ela mesma descreve o grupo ME/MA/CA/RI como
"clusters around 30–31¢" — consistente com a fonte, manter.

Próximo passo Pinterest segue o combinado: publicar depois, com login/claim
agrupado, usando exatamente as URLs da tabela acima.
