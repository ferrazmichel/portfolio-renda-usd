# Shopify Community Ask & Offer — respostas úteis preparadas em 2026-12-18

Status: **rascunhos, nada publicado.** Aguardam aprovação de Michel.
Regras seguidas: sem pitch, sem link de produto, sem menção ao ShopPulse, sem fingir operar loja. Disclosure honesta de cientista de dados quando relevante.
Fonte: listagem Ask & Offer conferida em 2026-12-18 (atividade do dia). Antes de publicar, reconferir se o tópico não ganhou respostas que tornem o texto redundante.

---

## 1. Shopify POS with 2+ locations: reorder per store (0 respostas em 18/12)

URL: https://community.shopify.com/t/shopify-pos-with-2-locations-how-do-you-decide-how-much-to-reorder-for-each-store/741131
Pergunta do autor (ShelfSignal, disclosure no post): o que você precisaria ver ao lado da quantidade sugerida para confiar e pedir?

### Resposta pronta (EN)

Disclosure: I don't run a store — I work with data, so this is from the numbers side, not the shop floor.

What would make me trust a suggested quantity is seeing *why* it is that number, in one line: days of cover at the recent sales rate, what's already incoming, and the lead time it assumed. If those three are visible, the owner can sanity-check the suggestion in seconds; if it's just a number, every order becomes a leap of faith.

Two things I'd add for multi-location specifically:

1. **Show the transfer option before the purchase.** With 2+ locations, the cheapest "reorder" is often moving stock from the store that has 90 days of cover to the one with 6. A suggestion that only says "order 40" when another location is sitting on surplus will lose trust fast. Even a simple flag — "Location B has X weeks of cover on this SKU" — changes the decision.

2. **Flag the SKUs where the average lies.** Days of cover based on a 30-day average breaks on seasonal or spiky items: one bulk sale makes a slow SKU look urgent. Showing the sales in the last 7 vs 30 days, or marking "1 order = 60% of last month's sales", tells the owner when to override the suggestion instead of following it blindly.

A question back: does your suggested qty account for minimum order quantities / case packs per vendor? That's usually where spreadsheet reorder logic dies in practice — the math says 17, the vendor sells cases of 24, and the owner stops trusting the sheet.

---

## 2. Weather Hold: weather-aware shipping feedback (0 respostas em 18/12)

URL: https://community.shopify.com/t/weather-hold-feedback-on-weather-aware-shipping/741595
Pergunta do autor (desenvolvedor): como você decide segurar envio por clima hoje? Pagaria por uma ferramenta assim?

### Resposta pronta (EN)

Disclosure: I don't ship temperature-sensitive products myself — I work with data, so take this as feedback on the decision logic rather than on running a plant/chocolate store.

The part of your design I like is that the output is an action (ship / heat pack / cold pack / wait + earliest safe date), not a weather report. Store owners don't need another dashboard; they need the order tagged with what to do before the carrier cutoff.

Where I'd be careful is the threshold. A single temperature cutoff will generate false holds, because the risk isn't the destination temperature at one moment — it's time × temperature along the route, plus how long the box sits in a warehouse or on a porch. A 2-day shipment through a cold hub is a different risk from overnight to a cold address. If the tool can factor in transit time and show *which leg* is the problem, the hold decision becomes much easier to defend to a customer who's asking why their order hasn't shipped.

On willingness to pay: I'd guess the money question isn't "is this useful" but "how many melted/frozen refunds does it prevent per month". If you can eventually show a store "we held 14 shipments this month, estimated refunds avoided: $X", that's the number that justifies a subscription. Until then, a free check is the right wedge.

One question: when you suggest "wait", do you also draft the customer message? In my experience the operational pain is half the decision, half explaining the delay without losing the sale.

---

## 3. Shopify CSV problem review service — US$59/review (0 respostas em 18/12)

URL: https://community.shopify.com/t/shopify-csv-problem-review-service/741775
Pergunta do autor: já teve problema de importação CSV? Pagaria US$59 por uma revisão pré-importação?

### Resposta pronta (EN)

Disclosure: I don't run a store, but I work with data and CSV pipelines, and product CSVs are exactly the kind of file that looks fine and imports wrong.

On the problems themselves: the failures that hurt aren't the ones Shopify rejects with an error — those are easy. It's the silent ones: handles regenerated from titles creating duplicates instead of updating, a price column parsed with the wrong decimal separator, inventory overwritten to zero because a column was blank instead of absent, variant rows collapsing into one product. A pre-import check only earns its fee if it catches those, which means comparing the file against the store's *current* export (handles, SKUs, prices, inventory), not just validating the file in isolation. A report that says "your CSV is well-formed" is worth little; a report that says "these 312 rows will create duplicates, these 48 will zero out inventory, these 9 prices change by more than 50%" is worth paying for.

On the $59 price: for a one-off migration or a first big import, that seems reasonable — one bad import costs more than that in cleanup time. For routine weekly supplier files, per-file pricing will feel expensive fast, and merchants will ask for a subscription or a self-serve checker instead. So the pricing probably works best aimed at migrations and first imports, where the fear is highest.

A question: does the review include a diff against the live catalog, or only checks within the file? That distinction is basically the whole value proposition.

---

## 4. Duplicate products after CSV import or migration (2 respostas em 18/12)

URL: https://community.shopify.com/t/duplicate-products-after-csv-import-or-migration/729643
Contexto: autor do app DC Delete Duplicates procurando lojas-teste; última pergunta no tópico: lojas com duplicados de migração ou de importações CSV regulares também servem?

### Resposta pronta (EN)

Disclosure: I don't run a store — I work with data, and duplicate cleanup is a problem I see from the file side.

To your question: I'd recruit both, but treat them as two different test cases, because the duplicates look different. Migration duplicates usually come in bulk with a clean pattern — same titles, same SKUs, one copy with order history and one without. Regular CSV-import duplicates are messier: a handful of products, handles that drifted after a title edit, variants split across two listings, inventory split between copies. If the app only gets tested on migration cases, the messy recurring case is where it will surprise you.

One edge case worth testing explicitly: products where the duplicate copies have *different* variant sets — e.g. the original has sizes S/M/L and the import created a second product with only M/L because one row failed. Matching by SKU alone will group them, but "which one to keep" isn't obvious, since deleting either loses something. Showing the variant diff before deletion would be the feature that makes me trust the tool.

And a small thing that prevents the next round: after cleanup, exporting the kept handles as the reference list for the next import. Most recurring duplicates I've seen come from the supplier file regenerating handles from titles, so the fix is making the store's handles the source of truth, not the spreadsheet's.

---

## Ordem sugerida de publicação

1. POS reorder (0 respostas, pergunta direta, tema dados/estoque)
2. CSV review US$59 (0 respostas, feedback de preço — conversa boa para maker)
3. Weather Hold (0 respostas, feedback de produto)
4. Duplicate products (já tem respostas; publicar só se a pergunta final ainda estiver sem resposta)

Espaçar as publicações (limite de velocidade do fórum já apareceu antes) e não publicar as 4 de uma vez sem aprovação.
