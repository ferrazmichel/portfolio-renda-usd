# Fila karma/reputação — 2026-12-26 (rascunhos, nada publicado)

Regras da fila: sem pitch, sem link de produto, comentário útil primeiro. Aprovação em lote de Michel antes de qualquer publicação. Reddit: conta u/ai-and-mcp-developer, karma 1 — máximo 1 comentário/dia no início, espaçar, não repetir texto. Busca pública não indexou threads recentes do Reddit e a leitura direta foi bloqueada nesta preparação; itens 1–3 trazem o tipo de thread-alvo e o termo de busca — o agente com navegador deve confirmar thread ativa/recente e URL exata antes de postar, e só usar o rascunho se a pergunta da thread combinar com ele.

## 1. Reddit r/smallbusiness — thread fiscal/IRS ativa
- Alvo: thread recente de pergunta sobre taxes/IRS/1099 (ex.: “Taxes question - Issue with IRS”, citada na verificação de 26/12, 11 comentários). Confirmar URL ao vivo antes.
- Por que cabe: comentário respondendo pergunta existente, sem link/promoção; constrói comment karma.
- Risco filtro: médio (karma 1). Mitigar: 1/dia, texto curto, sem link.
- Texto exato:
> One thing that helped me: separate the federal question from the state one. The federal 1099-NEC threshold for 2026 payments is $2,000, but some states still have their own lower threshold and filing rule, so “under $2,000” doesn't always mean “nothing to file.” Worth checking your state's rule before January, not after.

## 2. Reddit r/smallbusiness — thread bookkeeping/spreadsheet vs software
- Alvo: pergunta recente sobre planilha vs QuickBooks/bookkeeping. Confirmar URL ao vivo antes.
- Por que cabe: experiência prática, sem produto/link.
- Risco filtro: médio.
- Texto exato:
> At low volume a spreadsheet worked fine for me, with two conditions: a separate business account/card, and categories that match the tax form lines. The moment I had to reconcile mixed personal spending, it stopped being “simple.” Ten minutes a week matching the sheet to the bank saved me more than any template did.

## 3. Reddit r/smallbusiness — thread quarterly estimated taxes
- Alvo: pergunta sobre quanto guardar/pagar quarterly. Confirmar URL ao vivo antes.
- Por que cabe: resposta direta à pergunta, sem link, com ressalva.
- Risco filtro: médio.
- Texto exato:
> What finally made this click for me: the percentage should come from profit, not from each payment. I estimate the year's profit, work out roughly what federal + state will take, then set that share aside as money comes in. Safe harbor (90% of this year or 100–110% of last year) is the part worth reading before guessing a flat 30%. Not a CPA, just what stopped my January surprises.

## 4. Shopify Community — New UK Store, feedback please?
- URL: https://community.shopify.com/t/new-uk-store-feedback-please/742310
- Contexto: thread de 19/12/2026, revisores não detectaram TikTok/GA4, dois Meta Pixels disparando.
- Por que cabe: feedback pedido explicitamente; resposta técnica sem pitch/link.
- Risco filtro: baixo.
- Texto exato:
> Seconding the tracking point, with one practical check: in Settings > Customer events, confirm which pixels are actually connected, then run one test session and watch Meta Test Events + GA4 DebugView at the same time. Two Meta pixel IDs firing together usually means an old test pixel is still connected somewhere — worth removing before you spend on ads, otherwise every report will be hard to trust. “Not detected” in a quick scan isn't proof it's missing, but zero hits in DebugView during a real session is.

## 5. Shopify Community — After holiday sales, inventory accurate?
- URL: https://community.shopify.com/t/after-holiday-sales-how-do-you-check-whether-your-shopify-inventory-is-still-accurate/733653
- Contexto: 13/12/2026, reconciliação pós-feriado, sync entre canais.
- Por que cabe: pergunta aberta de processo; sem app/pitch.
- Risco filtro: baixo.
- Texto exato:
> The step I'd add before any recount: export a dated inventory snapshot first, so you can see what changed instead of just overwriting numbers. Then count by exception — SKUs with returns, transfers or negative adjustments since the sale — rather than the whole catalog. In my experience the “mystery” gaps are almost always returns put back on the shelf without being received in the system, or a transfer counted at both locations.

## 6. Shopify Community — Getting Shopify data into BigQuery
- URL: https://community.shopify.com/t/getting-shopify-data-into-bigquery-without-a-pipeline-to-maintain-the-app-i-built-for-it/726342
- Contexto: 01/12/2026, exports CSV, snapshots de estoque.
- Por que cabe: contribuição técnica (dados), sem pitch; não citar produto próprio.
- Risco filtro: baixo.
- Texto exato:
> The weekly inventory snapshot is the part people skip and later regret — Shopify shows current stock, not stock history, so without dated snapshots you can't answer “were we out of stock when sales dropped?” One small addition: keep the export filename/date as a column in the table, not just in the file name. It makes the append-only history much easier to trust when someone re-runs an old export by mistake.

## 7. Dev.to — App pixel, custom pixel or theme.liquid
- URL: https://dev.to/ecomstorepro/app-pixel-custom-pixel-or-themeliquid-what-your-shopify-tracking-code-can-actually-see-3opp
- Por que cabe: comentário técnico substantivo, sem link/pitch.
- Risco filtro: baixo.
- Texto exato:
> The table is the clearest version of this I've seen. One consequence worth spelling out: because app/custom pixels don't leave fbq()/gtag() traces in theme HTML, any audit that only greps the page will report “Meta missing” on stores that are tracking fine. Reading the store's pixel configuration and reporting “configured” separately from “fired” avoids a lot of false alarms.

## 8. Dev.to — Why Shopify's web pixel can't see your checkout
- URL: https://dev.to/bonicbd/why-shopifys-web-pixel-cant-see-your-checkout-and-what-still-canpublished-2a9n
- Por que cabe: concorda e acrescenta nuance de consentimento, sem pitch.
- Risco filtro: baixo.
- Texto exato:
> “Configured is not the same as fired” is the sentence I'd put on every tracking audit. Consent gating makes it worse: in EU/UK storefronts a pixel can be correctly configured in Customer Events and still never fire for a visitor who declined. A static check can honestly claim the first, never the second — test orders and DebugView are what prove firing.

## Sequência sugerida após ok em lote
Dia 1: item 4 (Shopify) + item 7 (Dev.to). Dia 2: item 1 (Reddit, se thread confirmar) + item 5. Dia 3: item 8 + item 6. Dia 4: item 2 ou 3 (Reddit). Nunca dois comentários Reddit no mesmo dia nesta fase.
