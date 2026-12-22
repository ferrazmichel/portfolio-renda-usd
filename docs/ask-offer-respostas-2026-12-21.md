# Respostas Shopify Ask & Offer — 2026-12-21 (1 e 2 publicadas como post nº 2; 3 opcional/não publicada)

Critério: tópicos novos 20–21/12, 0 respostas na conferência de 21/12 ~15h49 (-03), tema próximo (catálogo/SKU/operação), resposta útil sem pitch nem link, sem mencionar ShopPulse. Publicadas 1 e 2 com aprovação de Michel em 21/12.

## 1. Merge duplicate color/size listings
https://community.shopify.com/t/offer-merge-duplicate-color-size-listings-into-one-product-with-variants-one-time-price-preview-and-undo/743165
0 respostas, 21/12.

> The preview + snapshot/undo is exactly the right shape for this — merges are the operation people are scared to start because there's no way back. Two edge cases I'd test early: (1) the same color/size existing twice with different SKUs, e.g. "Classic Tee - Red" imported from POS and again from a supplier CSV — does the preview flag the collision instead of silently picking one SKU and orphaning the other's stock history? (2) Listings that accumulated reviews or sales on the URL that becomes a draft — the 301 helps shoppers, but review apps keyed to the old product ID can lose the connection. Warning in the preview when a to-be-drafted listing has reviews attached would save a painful surprise. How do you decide which listing survives as the parent — oldest, most sales, or user choice?

## 2. Sync stock / same SKU
https://community.shopify.com/t/offer-sync-stock-between-your-shopify-stores-or-between-products-with-the-same-sku/743044
0 respostas, 20/12.

> Preview mode before going live is the feature that matters most here — inventory sync is where a wrong first run oversells everything at once. One scenario worth surfacing in that preview: the same SKU meaning different things in different stores. It happens a lot after imports — "TEE-BLK-M" is a blank in one store and a printed design in another — and a shared count then quietly couples two unrelated products. Flagging SKUs whose titles/vendors differ a lot across the linked listings would catch that before activation. Also curious how you handle a sale that lands while a manual count adjustment is in flight — last-write-wins, or do you queue adjustments so the sync doesn't overwrite a physical count?

## 3. Order split across suppliers / late shipment
https://community.shopify.com/t/when-one-order-is-split-across-three-suppliers-how-do-you-catch-the-one-that-quietly-has-not-shipped-i-built-a-board-for-this/743099
0 respostas, 21/12.

> The aging view is the core of it — "held for six days" is the number nobody sees in admin. One refinement from how stores usually chase this: age alone creates noise, because suppliers have different normal lead times. A supplier who always ships on day 5 looks identical to one who is late on day 5. If the board learns or lets you set an expected ship-by per supplier, the chase list becomes "past their own normal" instead of "oldest first", which is a much shorter and more honest list. Also worth capturing: partial shipments within one supplier's slice — 3 of 4 items shipped reads as "shipped" everywhere, and the missing item is exactly the one the customer emails about. Do you track at line-item level, or per supplier slice?

## Sequência proposta
Publicar 1 e 2 hoje (catálogo/SKU, mais próximos), 3 opcional/amanhã. Espaçar, sem link/pitch. Aguardar ok de Michel.

## Descartado nesta rodada
- RuleEdge "products Active but shoppers can't find them" (21/12, 0 respostas): autor postou o mesmo tópico 3 vezes no board no mesmo dia; responder pode parecer endosso a spam de vitrine. Pular.
