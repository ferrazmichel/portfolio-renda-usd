# Correção da validação da ideia 1 — 16/12/2026

## O que mudou

A pesquisa de ideias estimou o Actor “Shopify Store Leads/App Stack” a US$ 0,01–0,05 por loja. A checagem dos concorrentes reais na Apify Store mostra outro mercado:

- Actors exatamente de leads/apps/pixels de lojas Shopify têm **1–3 usuários mensais** nos exemplos encontrados e preços de **US$ 2–6 por 1.000 lojas**; um deles, a US$ 20/1.000, também tinha só 3 usuários mensais (136 no total).
- Os Actors grandes de leads são bancos de dados amplos (milhões de lojas, várias plataformas), a cerca de **US$ 1,40–2,00 por 1.000 leads** — moat de base histórica, não de detecção pontual.
- Fora da Apify, bases como a Store Leads cobram US$ 75–950/mês, com exportação/API a partir de US$ 250/mês: quem paga bem paga por base curada e filtros, não por scraper avulso.

## Matemática corrigida

Meta bruta: US$ 400–450/mês.

- A US$ 2–4/1.000 lojas: seriam **100–225 mil lojas/mês** faturadas.
- A US$ 20/1.000: 20–22,5 mil lojas/mês, mas o concorrente nesse preço tem 3 usuários mensais.

Ou seja: como Actor commodity na Apify, a ideia 1 provavelmente repete o problema dos 8 Actors atuais — listagem num segmento com dezenas de rivais novos e preço de centavos. O critério de kill da própria pesquisa (concorrentes do nicho com <100 usuários/mês) foi acionado para o formato Actor.

## O que ainda vale validar na segunda (21/12)

Não “vocês usariam um Actor?”, e sim o resultado que agência compra:

> Lista curta e curada de lojas Shopify com um sinal acionável (ex.: usa Klaviyo, sem ferramenta de atribuição; pixel duplicado; app removido deixando script), com contato público e o ângulo de abordagem — entregue pronta, sem a agência rodar scraper nenhum.

Perguntas que importam: (1) esse sinal gera conversa com cliente? (2) quantas lojas/mês fariam sentido? (3) pagariam quanto por lista mensal — âncora de serviço (dezenas de US$), não de scraper (centavos)?

Se zero resposta em 14 dias, mata a ideia inteira, não só o formato. Se houver interesse com preço de serviço, o produto é lista curada recorrente (pode até rodar sobre Actors de terceiros no começo), e a Apify vira canal secundário.

## Alternativa se preferir não gastar o segundo e-mail

Cancelar a validação com as agências e usar a segunda para o teste quase grátis da ideia 4 (repacotar HTS/USAspending/SEC no MCPize/RapidAPI) ou a pesquisa de listings da ideia 3 (planilha Etsy). O e-mail de follow-up para as 5 agências é um ativo escasso — vale gastá-lo na pergunta com maior chance de resposta útil.

## Fontes

- Concorrentes de nicho e preços: https://www.apifystats.com/actors/george-the-developer/shopify-dtc-brand-discovery.html · https://www.apifystats.com/actors/pj_pai/shopify-store-detector.html · https://mcpservers.org/servers/apify-com-pennydata-shopify-store-leads-contacts
- Ranking e-commerce Apify: https://scrapeverse.in/tools/apify-store-leaderboard/ecommerce
- Preço do Actor de base ampla: https://getodata.com/tools/store-leads-14m-e-commerce-leads
- Preços fora da Apify: https://storeinspect.com/compare/store-leads
