# Réplica Frec3 — Shopify Community sync stock (preparada 2026-12-22, NÃO publicada)

Tópico: https://community.shopify.com/t/offer-sync-stock-between-your-shopify-stores-or-between-products-with-the-same-sku/743044
Contexto: Frec3 (StockUnison) respondeu em 21/12 às duas perguntas da resposta de Michel (post nº 2): (1) título não serve como sinal de mesmo SKU/item diferente, porque o caso principal é títulos diferentes de propósito (blank tee em 4 designs); preview lista produtos lado a lado, SKU pode ficar de fora, e pergunta "Same item?" quando contagens estão muito distantes ou SKU repete entre tamanhos/cores — sem compartilhar até responder. (2) Venda durante contagem manual: fila por SKU com re-leitura do Shopify, sem last-write-wins; número digitado conta como delta em relação ao que o produto mostrava, então venda no meio da contagem não se perde.
Sem pitch, sem link, sem mencionar ShopPulse. Aguardar ok de Michel com o texto exato antes de publicar.

## Texto exato proposto

> That delta interpretation for hand-typed counts is the right call — treating the typed number as a change from what was shown, instead of an absolute, is exactly what keeps a mid-count sale from being silently undone. And fair point on titles: if different titles are the main case, title mismatch would flag the healthy setups and miss the broken ones. Counts far apart is a much better signal.
>
> One edge on the delta model: it depends on when the baseline was captured. If staff count the shelf first and only open the screen later to type the number in, the "shown" count may already include sales that happened after the physical count — does the delta then subtract those twice, or is there a way to mark "this count is as of an hour ago"?

## Nota
Pergunta genuína no fim (baseline do delta), reconhece as duas respostas dele sem repetir o pitch dele. Se Michel aprovar, publicar como post nº 4 no tópico, conta ferrazmichel, texto verbatim.
