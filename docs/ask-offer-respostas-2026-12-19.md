# Respostas Shopify Ask & Offer — 2026-12-19 (preparadas, NÃO publicadas)

Critério: tópicos novos 18–19/12, 0 respostas de terceiros, tema próximo (catálogo/CSV/tracking), resposta útil sem pitch nem link.

## 1. CatalogGuard — catalogue verification
https://community.shopify.com/t/offer-looking-for-shopify-merchants-to-test-a-free-catalogue-verification-tool/742361
0 respostas, 19/12.

> The offline/no-connection angle is the right call for this — catalogue CSVs are exactly the file people hesitate to upload anywhere. One thing I'd test early: how it handles the same product appearing with a changed handle but identical SKU/variant IDs. In bulk updates I've seen handles get regenerated, and a naive diff then reports a missing product + a new product instead of a rename, which sends people hunting for a problem that isn't there. Matching on variant ID first and treating handle as an attribute would catch that. Also worth checking: image URL changes where only the CDN version parameter differs — that's noise, not a missing image. Curious how you're keying the comparison.

## 2. Inventory Reconciliation Workbook
https://community.shopify.com/t/feedback-wanted-excel-workbook-to-compare-shopify-counts-vs-warehouse-3pl-or-physical-count/742193
0 respostas, 18/12.

> Matching by SKU is the right backbone, but the mismatch that bites people at year-end is usually the same SKU existing twice with different variant structures — e.g. a product duplicated during a migration, where one copy holds the inventory and the other holds the sales. A duplicate flag helps, but what really saves time is showing which duplicate has recent movement, so you know which one to keep. If your Action Register doesn't capture that yet, a simple "last sold / last adjusted" column next to each duplicate would turn a flag into a decision. Also: do you normalise SKUs before matching (leading zeros, trailing spaces from warehouse exports)? That's where most false "missing" rows come from in my experience.

## 3. Free tracking check — duplicate pixels
https://community.shopify.com/t/offer-free-tracking-check-for-shopify-stores-duplicate-pixels-broken-ga4-meta-events-lost-click-ids/742178
1 resposta (correção do autor), 18/12.

> Appreciate the correction post — that kind of honesty is rare here. One duplicate pattern worth adding to the homepage check: the same Meta Pixel ID loaded both via Shopify's Facebook channel (Web Pixel sandbox) and via a leftover theme snippet. From the outside they look identical, but only one of them survives checkout, so people "fix" the wrong one and lose purchase events. Flagging *where* each pixel was loaded from (sandbox vs theme) makes the finding actionable. Same for GA4: a measurement ID coming from the Google channel app behaves differently from a hardcoded gtag in theme.liquid. Do you distinguish the source, or just count IDs?

## Sequência proposta
Publicar 1 e 2 hoje (0 respostas), 3 opcional. Espaçar, sem link/pitch. Aguardar ok de Michel.
